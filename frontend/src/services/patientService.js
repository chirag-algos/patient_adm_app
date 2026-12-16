const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(
  /\/+$/,
  ""
);

async function parseResponse(res, fallbackMessage) {
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(data.detail || fallbackMessage);
  }
  return data;
}

export async function fetchPatients({ search = "", ward = "All", department = "All", doctor = "All" }) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (ward && ward !== "All") params.set("ward", ward);
  if (department && department !== "All") params.set("department", department);
  if (doctor && doctor !== "All") params.set("doctor", doctor);

  const queryString = params.toString();
  const url = queryString
    ? `${API_BASE}/api/patients?${queryString}`
    : `${API_BASE}/api/patients`;

  const res = await fetch(url);
  return parseResponse(res, "Failed to fetch patients.");
}

export async function createPatient(payload) {
  const res = await fetch(`${API_BASE}/api/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse(res, "Failed to add patient.");
}

export async function updatePatient(patientId, payload) {
  const res = await fetch(`${API_BASE}/api/patients/${patientId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse(res, "Failed to update patient.");
}

export async function updatePatientStatus(patientId, status) {
  const res = await fetch(`${API_BASE}/api/patients/${patientId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return parseResponse(res, "Failed to update patient status.");
}

export async function deletePatient(patientId) {
  const res = await fetch(`${API_BASE}/api/patients/${patientId}`, {
    method: "DELETE",
  });
  return parseResponse(res, "Failed to delete patient.");
}
