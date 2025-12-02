import { useState } from "react";

export default function CreatePostModal({ onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !description.trim() || !imageFile) {
      setError("Please select an image and fill in title and review.");
      return;
    }

    const newPost = {
      id: Date.now(),
      bookTitle: title.trim(),
      review: description.trim(),
      bookCover: URL.createObjectURL(imageFile),
      likes: 0,
      comments: [],
      timestamp: "Just now",
      isWriterPost: false,
    };

    onCreate(newPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-900 text-white rounded-xl p-6 w-full max-w-md shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Create a Book Post</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Book Cover Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full bg-gray-800 p-2 rounded text-white"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Book Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-800 p-2 rounded text-white"
              placeholder="Enter book title"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Description or Review</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-gray-800 p-2 rounded text-white"
              placeholder="Share your thoughts..."
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-gray-700 hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-gray-900 dark:bg-purple-600 hover:bg-gray-800 dark:hover:bg-purple-700 text-white"
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
