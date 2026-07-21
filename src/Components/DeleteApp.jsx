function DeleteApp() {
  return (
    <div className="flex flex-col gap-5 items-center">
      <h2 className="text-2xl font-bold text-red-600">
        Delete Application?
      </h2>

      <p className="text-center text-gray-600">
        Are you sure you want to delete this application?
        <br />
        This action cannot be undone.
      </p>

      <div className="flex gap-4 mt-2">
        <button className="px-5 py-2 rounded-lg bg-gray-300">
          Cancel
        </button>

        <button className="px-5 py-2 rounded-lg bg-red-600 text-white">
          Delete
        </button>
      </div>
    </div>
  );
}

export default DeleteApp;