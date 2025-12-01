import Sidebar from "./Sidebar";

const ReadingListPage = () => {
  return (
    <div className="flex min-h-screen bg-white text-black">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-2">My Reading List</h1>
        <p className="text-gray-400 mb-6">Books you want to read (0 books)</p>

        <div className="bg-white p-6 rounded-lg text-center">
          <h2 className="text-xl font-semibold mb-2">Your reading list is empty</h2>
          <p className="text-gray-400">
            Start adding books you want to read from the home page
          </p>
        </div>
      </main>
    </div>
  );
};

export default ReadingListPage;
