import {
  DEPARTMENTS,
  DOCTORS,
  GENDERS,
  WARDS,
  getTodayISO,
} from "../constants/hospitalOptions";

const NAME_PATTERN = /^[A-Za-z\s]+$/;

export function validatePatientForm(form) {
  const errors = {};
  const trimmedName = (form.name || "").trim().replace(/\s+/g, " ");

  if (!trimmedName) {
    errors.name = "Name is required.";
  } else if (!NAME_PATTERN.test(trimmedName)) {
    errors.name = "Name must contain letters and spaces only.";
  }

  const rawAge = String(form.age ?? "").trim();
  const ageNum = Number(rawAge);
  if (rawAge === "" || Number.isNaN(ageNum)) {
    errors.age = "Age is required.";
  } else if (!Number.isInteger(ageNum) || ageNum < 0 || ageNum > 120) {
    errors.age = "Age must be a whole number between 0 and 120.";
  }

  if (!GENDERS.includes(form.gender)) {
    errors.gender = "Please select a valid gender.";
  }

  if (!WARDS.includes(form.ward)) {
    errors.ward = "Please select a valid ward.";
  }

  if (!DEPARTMENTS.includes(form.department)) {
    errors.department = "Please select a valid department.";
  }

  if (!DOCTORS.includes(form.doctor)) {
    errors.doctor = "Please select a valid doctor.";
  }

  const today = getTodayISO();
  if (!form.admission_date) {
    errors.admission_date = "Admission date is required.";
  } else if (form.admission_date > today) {
    errors.admission_date = "Admission date cannot be a future date.";
  }

  return errors;
}

export function buildPatientPayload(form) {
  return {
    name: form.name.trim().replace(/\s+/g, " "),
    age: Number(form.age),
    gender: form.gender,
    ward: form.ward,
    department: form.department,
    doctor: form.doctor,
    admission_date: form.admission_date,
    status: form.status || "Admitted",
  };
}