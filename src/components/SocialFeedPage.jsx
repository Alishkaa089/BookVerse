import React, { useState } from "react";

export default function SocialFeedPage({ posts, currentUsername, onAddComment, onDeleteComment }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">Social Feed</h1>
      {posts.length === 0 ? (
        <div className="bg-gray-800 p-8 text-center rounded-lg text-gray-300">
          No posts yet. Create one from the sidebar!
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold">
                  {post.username?.split(" ").map((n) => n[0]).join("").toUpperCase()}
                </div>
                <div className="text-sm text-gray-300">
                  {post.username} · {post.timestamp}
                </div>
              </div>
              {post.bookCover && (
                <img
                  src={post.bookCover}
                  alt={post.bookTitle}
                  className="w-full max-h-80 object-cover rounded-lg mb-3"
                />
              )}
              <h3 className="text-lg font-semibold">{post.bookTitle}</h3>
              <p className="text-gray-300 mt-1">{post.review}</p>

              {/* Comments */}
              <div className="mt-4 space-y-2">
                {post.comments.map((c) => (
                  <div key={c.id} className="flex items-center justify-between bg-gray-700 rounded p-2">
                    <span className="text-sm text-gray-200">
                      <strong>{c.username}:</strong> {c.text} —{" "}
                      <span className="text-gray-400">{c.timestamp}</span>
                    </span>
                    {c.username === currentUsername && (
                      <button
                        className="text-xs text-red-300 hover:text-red-400"
                        onClick={() => onDeleteComment(post.id, c.id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))}
                <CommentInput onAdd={(text) => onAddComment(post.id, text)} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CommentInput({ onAdd }) {
  const [value, setValue] = useState("");

  return (
    <form
      className="flex gap-2 mt-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) {
          onAdd(value.trim());
          setValue("");
        }
      }}
    >
      <input
        className="flex-1 p-2 rounded bg-gray-700 text-white"
        placeholder="Write a comment..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        type="submit"
        className="px-3 rounded bg-purple-600 hover:bg-purple-700"
      >
        Send
      </button>
    </form>
  );
}
