function AddApp() {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-bold text-sky-900">
        Add New Application
      </h2>

      <input
        type="text"
        placeholder="Company Name"
        className="border rounded-lg p-3 outline-none"
      />

      <input
        type="text"
        placeholder="Job Role"
        className="border rounded-lg p-3 outline-none"
      />

      <select className="border rounded-lg p-3 outline-none">
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <input
        type="date"
        className="border rounded-lg p-3 outline-none"
      />

      <textarea
        rows="4"
        placeholder="Notes..."
        className="border rounded-lg p-3 outline-none resize-none"
      ></textarea>

      <div className="flex justify-end gap-3 mt-2">
        <button className="px-5 py-2 rounded-lg bg-gray-300">
          Cancel
        </button>

        <button className="px-5 py-2 rounded-lg bg-sky-900 text-white">
          Save
        </button>
      </div>
    </div>
  );
}

export default AddApp;