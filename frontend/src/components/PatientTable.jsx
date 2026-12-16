export default function PatientTable({
  patients,
  loading,
  onEdit,
  onMarkDischarged,
  onDelete,
}) {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Age</th>
              <th className="py-3 px-4">Gender</th>
              <th className="py-3 px-4">Ward</th>
              <th className="py-3 px-4">Department</th>
              <th className="py-3 px-4">Doctor</th>
              <th className="py-3 px-4">Admission Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {loading ? (
              <tr>
                <td colSpan="9" className="py-8 text-center text-slate-500">
                  Loading patients...
                </td>
              </tr>
            ) : patients.length === 0 ? (
              <tr>
                <td colSpan="9" className="py-8 text-center text-slate-500">
                  No matching patient records found.
                </td>
              </tr>
            ) : (
              patients.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-medium text-slate-900">
                    {p.name}
                  </td>
                  <td className="py-3 px-4">{p.age}</td>
                  <td className="py-3 px-4">{p.gender}</td>
                  <td className="py-3 px-4">{p.ward}</td>
                  <td className="py-3 px-4">{p.department}</td>
                  <td className="py-3 px-4">{p.doctor}</td>
                  <td className="py-3 px-4">{p.admission_date}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        p.status === "Admitted"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onEdit(p)}
                      className="px-2.5 py-1 rounded bg-sky-50 text-sky-700 hover:bg-sky-100 text-xs font-medium cursor-pointer"
                    >
                      Edit
                    </button>
                    {p.status !== "Discharged" && (
                      <button
                        type="button"
                        onClick={() => onMarkDischarged(p)}
                        className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-medium cursor-pointer"
                      >
                        Discharge
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDelete(p)}
                      className="px-2.5 py-1 rounded bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-medium cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}