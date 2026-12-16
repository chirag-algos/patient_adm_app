import re
from typing import Optional
from bson import ObjectId
from bson.errors import InvalidId
from fastapi import HTTPException
from config.db import patients_col
from models.patientModel import (
    PatientBase,
    PatientUpdate,
    StatusUpdate,
    serialize_patient,
)


def _parse_object_id(patient_id: str) -> ObjectId:
    try:
        return ObjectId(patient_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid patient ID format")


def get_all_patients(
    search: Optional[str] = None,
    ward: Optional[str] = None,
    department: Optional[str] = None,
    doctor: Optional[str] = None,
):
    query: dict = {}
    if search and search.strip():
        query["name"] = {"$regex": re.escape(search.strip()), "$options": "i"}
    if ward and ward != "All":
        query["ward"] = ward
    if department and department != "All":
        query["department"] = department
    if doctor and doctor != "All":
        query["doctor"] = doctor

    docs = patients_col.find(query).sort("_id", -1)
    return [serialize_patient(d) for d in docs]


def add_patient(payload: PatientBase):
    record = payload.model_dump()
    record["admission_date"] = payload.admission_date.isoformat()
    result = patients_col.insert_one(record)
    created = patients_col.find_one({"_id": result.inserted_id})
    return serialize_patient(created)


def edit_patient(patient_id: str, payload: PatientUpdate):
    oid = _parse_object_id(patient_id)
    record = payload.model_dump()
    record["admission_date"] = payload.admission_date.isoformat()
    updated = patients_col.find_one_and_update(
        {"_id": oid},
        {"$set": record},
        return_document=True,
    )
    if not updated:
        raise HTTPException(status_code=404, detail="Patient not found")
    return serialize_patient(updated)


def change_patient_status(patient_id: str, payload: StatusUpdate):
    oid = _parse_object_id(patient_id)
    updated = patients_col.find_one_and_update(
        {"_id": oid},
        {"$set": {"status": payload.status}},
        return_document=True,
    )
    if not updated:
        raise HTTPException(status_code=404, detail="Patient not found")
    return serialize_patient(updated)


def remove_patient(patient_id: str):
    oid = _parse_object_id(patient_id)
    deleted = patients_col.find_one_and_delete({"_id": oid})
    if not deleted:
        raise HTTPException(status_code=404, detail="Patient not found")
    return {"message": "Patient deleted successfully", "id": patient_id}