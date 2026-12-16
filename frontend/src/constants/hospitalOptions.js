export const GENDERS = ["Male", "Female", "Other"];

export const WARDS = ["General Ward", "ICU", "Semi-Private", "Private"];

export const DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "General Medicine",
  "Pediatrics",
];

export const DOCTORS = [
  "Dr. Aarav Sharma",
  "Dr. Priya Nair",
  "Dr. Rohan Verma",
  "Dr. Meera Iyer",
];

export const STATUSES = ["Admitted", "Discharged"];

export const getTodayISO = () => new Date().toISOString().split("T")[0];

export const createEmptyPatientForm = () => ({
  name: "",
  age: "",
  gender: "",
  ward: "",
  department: "",
  doctor: "",
  admission_date: getTodayISO(),
  status: "Admitted",
});