import { useCallback, useEffect, useState } from "react";
import PatientFilters from "./components/PatientFilters";
import PatientForm from "./components/PatientForm";
import PatientTable from "./components/PatientTable";
import { createEmptyPatientForm } from "./constants/hospitalOptions";
import {
  createPatient,
  deletePatient,
  fetchPatients,
  updatePatient,
  updatePatientStatus,
} from "./services/patientService";
import {
  buildPatientPayload,
  validatePatientForm,
} from "./utils/patientValidation";

export default function App() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(createEmptyPatientForm);
  const [formErrors, setFormErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [banner, setBanner] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterWard, setFilterWard] = useState("All");
  const [filterDept, setFilterDept] = useState("All");
  const [filterDoctor, setFilterDoctor] = useState("All");

  const loadPatients = useCallback(async () => {
    setLoading(true);
    setApiError("");
    try {
      const data = await fetchPatients({
        search,
        ward: filterWard,
        department: filterDept,
        doctor: filterDoctor,
      });
      setPatients(data);
    } catch (err) {
      setApiError(err.message || "Error loading patients.");
    } finally {
      setLoading(false);
    }
  }, [search, filterWard, filterDept, filterDoctor]);

  useEffect(() => {
    const timer = setTimeout(loadPatients, 200);
    return () => clearTimeout(timer);
  }, [loadPatients]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(createEmptyPatientForm());
    setFormErrors({});
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBanner("");
    setApiError("");

    const errors = validatePatientForm(form);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = buildPatientPayload(form);
      if (editingId) {
        await updatePatient(editingId, payload);
        setBanner("Patient record updated.");
      } else {
        await createPatient(payload);
        setBanner("Patient admitted successfully.");
      }
      setForm(createEmptyPatientForm());
      setFormErrors({});
      setEditingId(null);
      await loadPatients();
    } catch (err) {
      setApiError(err.message || "Failed to save patient record.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (patient) => {
    setEditingId(patient.id);
    setForm({
      name: patient.name,
      age: String(patient.age),
      gender: patient.gender,
      ward: patient.ward,
      department: patient.department,
      doctor: patient.doctor,
      admission_date: patient.admission_date,
      status: patient.status,
    });
    setFormErrors({});
    setApiError("");
    setBanner("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMarkDischarged = async (patient) => {
    setApiError("");
    setBanner("");
    try {
      await updatePatientStatus(patient.id, "Discharged");
      setBanner(`${patient.name} marked as Discharged.`);
      await loadPatients();
    } catch (err) {
      setApiError(err.message || "Could not mark patient as discharged.");
    }
  };

  const handleDelete = async (patient) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${patient.name}'s admission record?`
    );
    if (!confirmed) return;

    setApiError("");
    setBanner("");
    try {
      await deletePatient(patient.id);
      if (editingId === patient.id) {
        handleCancelEdit();
      }
      setBanner(`${patient.name} removed.`);
      await loadPatients();
    } catch (err) {
      setApiError(err.message || "Could not delete patient record.");
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setFilterWard("All");
    setFilterDept("All");
    setFilterDoctor("All");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-teal-700 text-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Patient Admission Management
            </h1>
            <p className="text-teal-100 text-sm">
              Hospital Ward &amp; Admission Desk
            </p>
          </div>
          <div className="text-sm bg-teal-800/80 px-3 py-1.5 rounded-lg self-start sm:self-auto">
            Showing: <strong>{patients.length}</strong> patient(s)
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {banner && (
          <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm font-medium">
            {banner}
          </div>
        )}
        {apiError && (
          <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-sm font-medium">
            {apiError}
          </div>
        )}

        <PatientForm
          form={form}
          formErrors={formErrors}
          editingId={editingId}
          submitting={submitting}
          onChange={handleFormChange}
          onSubmit={handleSubmit}
          onCancelEdit={handleCancelEdit}
        />

        <PatientFilters
          search={search}
          ward={filterWard}
          department={filterDept}
          doctor={filterDoctor}
          onSearchChange={setSearch}
          onWardChange={setFilterWard}
          onDepartmentChange={setFilterDept}
          onDoctorChange={setFilterDoctor}
          onReset={handleResetFilters}
        />

        <PatientTable
          patients={patients}
          loading={loading}
          onEdit={handleEdit}
          onMarkDischarged={handleMarkDischarged}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}