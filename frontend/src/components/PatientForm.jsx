import {
  DEPARTMENTS,
  DOCTORS,
  GENDERS,
  STATUSES,
  WARDS,
  getTodayISO,
} from "../constants/hospitalOptions";

export default function PatientForm({
  form,
  formErrors,
  editingId,
  submitting,
  onChange,
  onSubmit,
  onCancelEdit,
}) {
  const today = getTodayISO();

  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800">
          {editingId ? "Edit Patient Record" : "Admit New Patient"}
        </h2>
        {editingId && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm text-slate-600 hover:text-slate-900 underline cursor-pointer"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <form
        onSubmit={onSubmit}
        noValidate
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Name *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="e.g. Riya Verma"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {formErrors.name && (
            <p className="text-xs text-rose-600 mt-1">{formErrors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Age *
          </label>
          <input
            type="number"
            name="age"
            min="0"
            max="120"
            step="1"
            value={form.age}
            onChange={onChange}
            placeholder="0 - 120"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {formErrors.age && (
            <p className="text-xs text-rose-600 mt-1">{formErrors.age}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Gender *
          </label>
          <select
            name="gender"
            value={form.gender}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Select Gender</option>
            {GENDERS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {formErrors.gender && (
            <p className="text-xs text-rose-600 mt-1">{formErrors.gender}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Ward *
          </label>
          <select
            name="ward"
            value={form.ward}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Select Ward</option>
            {WARDS.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
          {formErrors.ward && (
            <p className="text-xs text-rose-600 mt-1">{formErrors.ward}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Department *
          </label>
          <select
            name="department"
            value={form.department}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Select Department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          {formErrors.department && (
            <p className="text-xs text-rose-600 mt-1">{formErrors.department}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Doctor *
          </label>
          <select
            name="doctor"
            value={form.doctor}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Select Doctor</option>
            {DOCTORS.map((doc) => (
              <option key={doc} value={doc}>
                {doc}
              </option>
            ))}
          </select>
          {formErrors.doctor && (
            <p className="text-xs text-rose-600 mt-1">{formErrors.doctor}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Admission Date *
          </label>
          <input
            type="date"
            name="admission_date"
            max={today}
            value={form.admission_date}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {formErrors.admission_date && (
            <p className="text-xs text-rose-600 mt-1">
              {formErrors.admission_date}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Status
          </label>
          <select
            name="status"
            value={form.status}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-4 flex justify-end gap-3 pt-2">
          {editingId && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
          >
            {submitting
              ? "Saving..."
              : editingId
              ? "Update Patient"
              : "Add Patient"}
          </button>
        </div>
      </form>
    </section>
  );
}