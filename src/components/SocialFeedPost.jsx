export default function SocialFeedPost({ post }) {
  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold">
          {post.username?.split(" ").map((n) => n[0]).join("").toUpperCase()}
        </div>
        <div className="text-sm text-gray-300">{post.username} · {post.timestamp}</div>
      </div>
      {post.bookCover && (
        <img src={post.bookCover} alt={post.bookTitle} className="w-full max-h-80 object-cover rounded-lg mb-3" />
      )}
      <h3 className="text-lg font-semibold">{post.bookTitle}</h3>
      <p className="text-gray-300 mt-1">{post.review}</p>
    </div>
  );
}
