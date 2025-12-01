import { useState } from "react";
import { Camera, Edit2, LogOut, UserPlus } from "lucide-react";
import SocialFeedPost from "./SocialFeedPost";

export default function ProfilePage({
  user,
  onUpdateProfile,
  onLogout,
  onSwitchAccount,
  userPosts = [],
  readingList = [],
  userBooks = []
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);
  const [activeTab, setActiveTab] = useState("reading-list");

  const handleSave = () => {
    onUpdateProfile(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const handleSwitchToWriter = () => {
    setEditedUser({ ...editedUser, role: "writer" });
  };

  const stats = {
    posts: userPosts.length,
    followers: 123,
    following: 456,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gray-800 text-white rounded-lg p-6 mb-6 shadow">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-purple-600 flex items-center justify-center text-2xl font-bold">
              {editedUser?.name
                ? editedUser.name.split(" ").map((n) => n[0]).join("").toUpperCase()
                : "U"}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 bg-purple-600 text-white rounded-full p-2 hover:bg-purple-700">
                <Camera className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 space-y-4">
            {isEditing ? (
              <>
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium">Name</label>
                  <input
                    id="name"
                    className="w-full p-2 rounded bg-gray-700 text-white"
                    value={editedUser?.name || ""}
                    onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="w-full p-2 rounded bg-gray-700 text-white"
                    value={editedUser?.email || ""}
                    onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="bio" className="block text-sm font-medium">Bio</label>
                  <textarea
                    id="bio"
                    rows={3}
                    className="w-full p-2 rounded bg-gray-700 text-white"
                    value={editedUser?.bio || ""}
                    onChange={(e) => setEditedUser({ ...editedUser, bio: e.target.value })}
                  />
                </div>
                {editedUser?.role === "reader" && (
                  <button
                    onClick={handleSwitchToWriter}
                    className="px-4 py-2 rounded-full border border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white"
                  >
                    Switch to Writer Account
                  </button>
                )}
              </>
            ) : (
              <>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-2xl">{user?.name || "User"}</h1>
                    <span className="px-3 py-1 rounded-full bg-gray-700 text-sm">
                      {user?.role === "writer" ? "✍️ Writer" : "📚 Reader"}
                    </span>
                  </div>
                  <div className="flex gap-6 mt-4">
                    <div className="text-center">
                      <div className="text-xl">{stats.posts}</div>
                      <div className="text-sm text-gray-400">Posts</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl">{stats.followers}</div>
                      <div className="text-sm text-gray-400">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl">{stats.following}</div>
                      <div className="text-sm text-gray-400">Following</div>
                    </div>
                  </div>
                </div>
                {user?.bio && <p className="text-gray-200">{user.bio}</p>}
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 w-full md:w-auto">
            {isEditing ? (
              <>
                <button onClick={handleSave} className="px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white">
                  Save Changes
                </button>
                <button onClick={handleCancel} className="px-4 py-2 rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700">
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setIsEditing(true)} className="px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-2">
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </button>
                <button onClick={onSwitchAccount} className="px-4 py-2 rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700 flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  Switch Account
                </button>
                <button onClick={onLogout} className="px-4 py-2 rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700 flex items-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-6">
        <div className="flex gap-2">
          {user?.role === "writer" && (
            <button
              onClick={() => setActiveTab("my-books")}
              className={`px-4 py-2 rounded-full ${activeTab === "my-books" ? "bg-purple-600 text-white" : "bg-gray-700 text-white"}`}
            >
              My Books ({userBooks.length})
            </button>
          )}
          <button
            onClick={() => setActiveTab("reading-list")}
            className={`px-4 py-2 rounded-full ${activeTab === "reading-list" ? "bg-purple-600 text-white" : "bg-gray-700 text-white"}`}
          >
            Reading List ({readingList.length})
          </button>
          <button
            onClick={() => setActiveTab("posts")}
            className={`px-4 py-2 rounded-full ${activeTab === "posts" ? "bg-purple-600 text-white" : "bg-gray-700 text-white"}`}
          >
            Posts ({userPosts.length})
          </button>
        </div>

        {/* My Books */}
        {activeTab === "my-books" && user?.role === "writer" && (
          <div className="space-y-4">
            {userBooks.length === 0 ? (
              <div className="bg-gray-800 p-8 text-center rounded-lg">
                <p className="text-gray-400">You haven't published any books yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {userBooks.map((book) => (
                  <div key={book.id} className="group cursor-pointer">
                    <div className="aspect-[2/3] bg-gray-700 rounded-lg overflow-hidden mb-2 shadow-md hover:shadow-lg">
                      <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-medium text-sm">{book.title}</h3>
                    <p className="text-xs text-gray-400">{book.genre}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Reading List */}
        {activeTab === "reading-list" && (
          <div className="space-y-4">
            {readingList.length === 0 ? (
              <div className="bg-gray-800 p-8 text-center rounded-lg">
                <p className="text-gray-400">Your reading list is empty.</p>
              </div>
            ) : (
              readingList.map((book) => (
                <div key={book.id} className="bg-gray-800 p-4 rounded-lg flex gap-4">
                  <img src={book.coverImage} alt={book.title} className="w-20 h-28 object-cover rounded-lg" />
                  <div>
                    <h3 className="font-medium text-white">{book.title}</h3>
                    <p className="text-sm text-gray-400">{book.author}</p>
                    <p className="text-sm text-gray-400 mt-2 line-clamp-2">{book.description}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Posts */}
        {activeTab === "posts" && (
          <div className="space-y-4">
            {userPosts.length === 0 ? (
              <div className="bg-gray-800 p-8 text-center rounded-lg">
                <p className="text-gray-400">You haven't shared any posts yet.</p>
              </div>
            ) : (
              userPosts.map((post) => <SocialFeedPost key={post.id} post={post} />)
            )}
          </div>
        )}
      </div>
    </div>
  );
}
