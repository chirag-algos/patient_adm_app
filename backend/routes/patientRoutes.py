from typing import Optional
from fastapi import APIRouter, Query
from controllers.patientController import (
    add_patient,
    change_patient_status,
    edit_patient,
    get_all_patients,
    remove_patient,
)
from models.patientModel import PatientBase, PatientUpdate, StatusUpdate

router = APIRouter(prefix="/api/patients", tags=["Patients"])


@router.get("")
def list_patients_route(
    search: Optional[str] = Query(default=None),
    ward: Optional[str] = Query(default=None),
    department: Optional[str] = Query(default=None),
    doctor: Optional[str] = Query(default=None),
):
    return get_all_patients(search=search, ward=ward, department=department, doctor=doctor)


@router.post("", status_code=201)
def create_patient_route(payload: PatientBase):
    return add_patient(payload)


@router.put("/{patient_id}")
def update_patient_route(patient_id: str, payload: PatientUpdate):
    return edit_patient(patient_id, payload)


@router.patch("/{patient_id}/status")
def update_status_route(patient_id: str, payload: StatusUpdate):
    return change_patient_status(patient_id, payload)


@router.delete("/{patient_id}")
def delete_patient_route(patient_id: str):
    return remove_patient(patient_id)