import re
from datetime import date
from typing import Literal
from pydantic import BaseModel, Field, field_validator

ALLOWED_GENDERS = {"Male", "Female", "Other"}
ALLOWED_WARDS = {"General Ward", "ICU", "Semi-Private", "Private"}
ALLOWED_DEPARTMENTS = {
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "General Medicine",
    "Pediatrics",
}
ALLOWED_DOCTORS = {
    "Dr. Aarav Sharma",
    "Dr. Priya Nair",
    "Dr. Rohan Verma",
    "Dr. Meera Iyer",
}
NAME_REGEX = re.compile(r"^[A-Za-z\s]+$")


class PatientBase(BaseModel):
    name: str = Field(..., min_length=1)
    age: int
    gender: str
    ward: str
    department: str
    doctor: str
    admission_date: date
    status: Literal["Admitted", "Discharged"] = "Admitted"

    @field_validator("name")
    @classmethod
    def validate_name(cls, v: str) -> str:
        cleaned = " ".join(v.strip().split())
        if not cleaned:
            raise ValueError("Name is required")
        if not NAME_REGEX.fullmatch(cleaned):
            raise ValueError("Name must contain letters and spaces only")
        return cleaned

    @field_validator("age")
    @classmethod
    def validate_age(cls, v: int) -> int:
        if isinstance(v, bool) or v < 0 or v > 120:
            raise ValueError("Age must be a number between 0 and 120")
        return v

    @field_validator("gender")
    @classmethod
    def validate_gender(cls, v: str) -> str:
        if v not in ALLOWED_GENDERS:
            raise ValueError(f"Gender must be one of: {', '.join(sorted(ALLOWED_GENDERS))}")
        return v

    @field_validator("ward")
    @classmethod
    def validate_ward(cls, v: str) -> str:
        if v not in ALLOWED_WARDS:
            raise ValueError(f"Ward must be one of: {', '.join(sorted(ALLOWED_WARDS))}")
        return v

    @field_validator("department")
    @classmethod
    def validate_department(cls, v: str) -> str:
        if v not in ALLOWED_DEPARTMENTS:
            raise ValueError(f"Department must be one of: {', '.join(sorted(ALLOWED_DEPARTMENTS))}")
        return v

    @field_validator("doctor")
    @classmethod
    def validate_doctor(cls, v: str) -> str:
        if v not in ALLOWED_DOCTORS:
            raise ValueError(f"Doctor must be one of: {', '.join(sorted(ALLOWED_DOCTORS))}")
        return v

    @field_validator("admission_date")
    @classmethod
    def validate_admission_date(cls, v: date) -> date:
        if v > date.today():
            raise ValueError("Admission date cannot be in the future")
        return v


class PatientUpdate(PatientBase):
    pass


class StatusUpdate(BaseModel):
    status: Literal["Admitted", "Discharged"]


def serialize_patient(doc: dict) -> dict:
    adm_date = doc.get("admission_date")
    adm_str = adm_date.isoformat() if isinstance(adm_date, date) else str(adm_date)
    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "age": doc["age"],
        "gender": doc["gender"],
        "ward": doc["ward"],
        "department": doc["department"],
        "doctor": doc["doctor"],
        "admission_date": adm_str,
        "status": doc.get("status", "Admitted"),
    }