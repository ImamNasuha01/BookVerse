import Navbar from "../components/layout/Navbar";

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <section className="max-w-6xl mx-auto text-center py-24 px-6">
        <h1 className="text-5xl font-bold">
          Discover Your Next Book
        </h1>

        <p className="text-gray-600 mt-6 text-lg">
          Read, upload, and share PDF books with everyone.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Explore Books
          </button>

          <button className="border px-6 py-3 rounded-lg hover:bg-gray-200">
            Upload Book
          </button>
        </div>
      </section>
    </div>
  );
}

export default HomePage;