function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-600">
          📚 BookVerse
        </h1>

        <div className="flex gap-4">
          <button className="px-4 py-2 rounded-lg hover:bg-gray-100">
            Login
          </button>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Upload
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;