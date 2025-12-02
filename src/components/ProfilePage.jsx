import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Camera, Edit2, LogOut, UserPlus } from "lucide-react";
import SocialFeedPost from "./SocialFeedPost";
import ReviewForm from "./reviews/ReviewForm";
import ReviewList from "./reviews/ReviewList";
import ReviewDetailModal from "./reviews/ReviewDetailModal";
import { useShelves } from "../context/ShelvesContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import {
  updateProfile as updateProfileApi,
  updateProfilePicture,
  deleteProfilePicture,
  getMyReviews,
} from "../api/users";
import {
  createReview,
  updateReview as updateReviewApi,
  deleteReview as deleteReviewApi,
} from "../api/reviews";

export default function ProfilePage({
  user,
  onLogout,
  onSwitchAccount,
  userPosts = [],
  userBooks = [],
}) {
  const { user: authUser, refreshProfile } = useAuth();
  const baseUser = user || authUser;
  const { shelves, loading: shelvesLoading } = useShelves();
  const [profile, setProfile] = useState(baseUser);
  const [editedUser, setEditedUser] = useState(baseUser);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("shelves");
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState(null);
  const [profileMessage, setProfileMessage] = useState(null);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const avatarInputRef = useRef(null);

  useEffect(() => {
    setProfile(baseUser);
    setEditedUser(baseUser);
  }, [baseUser]);

  const loadProfile = useCallback(async () => {
    setProfileLoading(true);
    setProfileError(null);
    try {
      const freshProfile = await refreshProfile();
      setProfile(freshProfile);
      // firstName və surname-ə görə name-i düzəldirik
      const fullName = freshProfile.firstName 
        ? `${freshProfile.firstName}${freshProfile.surname ? ` ${freshProfile.surname}` : ""}`.trim()
        : freshProfile.name || "";
      setEditedUser({
        ...freshProfile,
        name: fullName,
      });
    } catch (err) {
      setProfileError(err.message || "Profil yüklənmədi");
    } finally {
      setProfileLoading(false);
    }
  }, [refreshProfile]);

  const loadReviews = useCallback(async () => {
    setReviewsLoading(true);
    setReviewsError(null);
    try {
      const data = await getMyReviews();
      setReviews(data);
    } catch (err) {
      setReviewsError(err.message || "Review-lar yüklənmədi");
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
    loadReviews();
  }, [loadProfile, loadReviews]);

  const handleProfileSave = async () => {
    if (!editedUser?.name?.trim()) {
      setProfileMessage("Ad boş ola bilməz");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (editedUser.email && !emailRegex.test(editedUser.email)) {
      setProfileMessage("Email formatı düzgün deyil");
      return;
    }
    try {
      setProfileMessage(null);
      // name-i firstName və surname-ə ayırırıq
      const nameParts = editedUser.name.trim().split(/\s+/);
      const firstName = nameParts[0] || "";
      const surname = nameParts.slice(1).join(" ") || "";
      await updateProfileApi({
        name: firstName,
        surname: surname,
        email: editedUser.email,
        bio: editedUser.bio,
      });
      await loadProfile();
      setIsEditing(false);
      setProfileMessage("Profil yeniləndi");
    } catch (err) {
      setProfileMessage(err.message || "Profil yenilənmədi");
    }
  };

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setAvatarUploading(true);
    try {
      await updateProfilePicture(file);
      await loadProfile();
      setProfileMessage("Profil şəkli yeniləndi");
    } catch (err) {
      setProfileMessage(err.message || "Şəkil yüklənmədi");
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleAvatarReset = async () => {
    setAvatarUploading(true);
    try {
      await deleteProfilePicture();
      await loadProfile();
    } catch (err) {
      setProfileMessage(err.message || "Şəkil silinmədi");
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleReviewSubmit = async (values) => {
    if (editingReview) {
      await updateReviewApi(editingReview.id, values);
      setEditingReview(null);
    } else {
      await createReview(values);
    }
    await loadReviews();
  };

  const handleReviewDelete = async (review) => {
    await deleteReviewApi(review.id);
    if (selectedReview?.id === review.id) {
      setSelectedReview(null);
    }
    await loadReviews();
  };

  const stats = {
    posts: userPosts.length,
    reviews: reviews.length,
    shelves: shelves?.length || 0,
  };

  const tabs = [
    { id: "shelves", label: `Shelves (${stats.shelves})` },
    { id: "reviews", label: `Reviews (${stats.reviews})` },
    { id: "posts", label: `Posts (${stats.posts})` },
  ];
  if ((profile || {}).role === "writer") {
    tabs.unshift({ id: "my-books", label: `My Books (${userBooks.length})` });
  }

  const renderShelvesTab = () => {
    if (shelvesLoading) {
      return (
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded text-gray-700 dark:text-gray-300">
          Shelflər yüklənir...
        </div>
      );
    }
    if (!shelves?.length) {
      return (
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded text-gray-600 dark:text-gray-400 text-center">
          Hələ Shelf əlavə olunmayıb.
        </div>
      );
    }
    return (
      <div className="space-y-4">
        {shelves.map((shelf) => (
          <div key={shelf.id} className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {shelf.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {shelf.books?.length || 0} kitab
                </p>
              </div>
            </div>
                {shelf.books?.length ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {shelf.books.slice(0, 3).map((book) => (
                  <div
                    key={book.id}
                    className="p-3 rounded bg-white dark:bg-gray-900 text-sm border border-gray-200 dark:border-gray-700"
                  >
                    <p className="font-medium text-gray-900 dark:text-white">{book.title}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{book.author}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600 dark:text-gray-500">Shelf boşdur</p>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderReviewsTab = () => (
    <div className="space-y-4">
      <ReviewForm
        initialValues={
          editingReview
            ? {
                bookId: editingReview.book?.id || editingReview.bookId,
                rating: editingReview.rating,
                text: editingReview.text,
              }
            : undefined
        }
        onSubmit={handleReviewSubmit}
        onCancel={() => setEditingReview(null)}
      />
      <ReviewList
        reviews={reviews}
        loading={reviewsLoading}
        error={reviewsError}
        onSelect={setSelectedReview}
        onEdit={setEditingReview}
        onDelete={handleReviewDelete}
      />
      <ReviewDetailModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        onEdit={(review) => {
          setEditingReview(review);
          setSelectedReview(null);
        }}
        onDelete={(review) => handleReviewDelete(review)}
      />
    </div>
  );

  const renderPostsTab = () => (
    <div className="space-y-4">
      {userPosts.length === 0 ? (
        <div className="bg-gray-100 dark:bg-gray-800 p-8 text-center rounded-lg text-gray-600 dark:text-gray-400">
          Hələ paylaşım yoxdur.
        </div>
      ) : (
        userPosts.map((post) => <SocialFeedPost key={post.id} post={post} />)
      )}
    </div>
  );

  const renderMyBooksTab = () => (
    <div className="space-y-4">
      {userBooks.length === 0 ? (
        <div className="bg-gray-100 dark:bg-gray-800 p-8 text-center rounded-lg text-gray-600 dark:text-gray-400">
          Hələ kitab dərc etməmisən.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {userBooks.map((book) => (
            <div key={book.id} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-3">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">{book.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">{book.genre}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleAvatarChange}
      />
      <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg p-6 mb-6 shadow border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="relative">
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile?.name}
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-900 dark:bg-purple-600 flex items-center justify-center text-2xl font-bold text-white">
                {profile?.name
                  ? profile.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                  : "U"}
              </div>
            )}
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-2 -right-2 bg-gray-900 dark:bg-purple-600 text-white rounded-full p-2 hover:bg-gray-800 dark:hover:bg-purple-700"
              disabled={avatarUploading}
            >
              <Camera className="w-4 h-4" />
            </button>
            {profile?.avatarUrl && (
              <button
                onClick={handleAvatarReset}
                className="mt-2 text-xs text-gray-300 underline"
                disabled={avatarUploading}
              >
                Şəkli sil
              </button>
            )}
          </div>

          <div className="flex-1 space-y-4">
            {profileLoading ? (
              <p className="text-gray-400">Profil yüklənir...</p>
            ) : isEditing ? (
              <>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Ad</label>
                  <input
                    className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600"
                    value={editedUser?.name || ""}
                    onChange={(e) =>
                      setEditedUser({ ...editedUser, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Email</label>
                  <input
                    className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600"
                    type="email"
                    value={editedUser?.email || ""}
                    onChange={(e) =>
                      setEditedUser({ ...editedUser, email: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Bio</label>
                  <textarea
                    rows={3}
                    className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600"
                    value={editedUser?.bio || ""}
                    onChange={(e) =>
                      setEditedUser({ ...editedUser, bio: e.target.value })
                    }
                  />
                </div>
                {/* Writer/Reader ol butonu */}
                <div className="mt-4">
                  {editedUser?.role !== "writer" ? (
                    <button
                      onClick={async () => {
                        try {
                          const nameParts = editedUser?.name?.trim().split(/\s+/) || [];
                          const firstName = nameParts[0] || "";
                          const surname = nameParts.slice(1).join(" ") || "";
                          await updateProfileApi({
                            name: firstName,
                            surname: surname,
                            email: editedUser.email,
                            bio: editedUser.bio,
                            role: "writer",
                          });
                          await loadProfile();
                          setProfileMessage("Writer hesabına keçdiniz!");
                        } catch (err) {
                          setProfileMessage(err.message || "Xəta baş verdi");
                        }
                      }}
                      className="px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white font-medium"
                    >
                      ✍️ Writer ol
                    </button>
                  ) : (
                    <button
                      onClick={async () => {
                        try {
                          const nameParts = editedUser?.name?.trim().split(/\s+/) || [];
                          const firstName = nameParts[0] || "";
                          const surname = nameParts.slice(1).join(" ") || "";
                          await updateProfileApi({
                            name: firstName,
                            surname: surname,
                            email: editedUser.email,
                            bio: editedUser.bio,
                            role: "reader",
                          });
                          await loadProfile();
                          setProfileMessage("Reader hesabına qayıtdınız!");
                        } catch (err) {
                          setProfileMessage(err.message || "Xəta baş verdi");
                        }
                      }}
                      className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium"
                    >
                      📚 Reader ol
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {profile?.name || "User"}
                  </h1>
                  <span className="px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white text-sm">
                    {profile?.role === "writer" ? "✍️ Writer" : "📚 Reader"}
                  </span>
                </div>
                {profile?.bio && (
                  <p className="text-gray-300 text-sm">{profile.bio}</p>
                )}
                <div className="flex gap-6 mt-4 text-center">
                  <div>
                    <div className="text-xl">{stats.posts}</div>
                    <div className="text-sm text-gray-400">Posts</div>
                  </div>
                  <div>
                    <div className="text-xl">{stats.reviews}</div>
                    <div className="text-sm text-gray-400">Reviews</div>
                  </div>
                  <div>
                    <div className="text-xl">{stats.shelves}</div>
                    <div className="text-sm text-gray-400">Shelves</div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2 w-full md:w-auto">
            {isEditing ? (
              <>
                <button
                  onClick={handleProfileSave}
                  className="px-4 py-2 rounded-full bg-gray-900 dark:bg-purple-600 hover:bg-gray-800 dark:hover:bg-purple-700 text-white"
                >
                  Yadda saxla
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditedUser(profile);
                  }}
                  className="px-4 py-2 rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  Ləğv et
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Profili redaktə et
                </button>
                <button
                  onClick={onSwitchAccount}
                  className="px-4 py-2 rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700 flex items-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  Hesabı dəyiş
                </button>
                <button
                  onClick={onLogout}
                  className="px-4 py-2 rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Çıxış
                </button>
              </>
            )}
          </div>
        </div>
        {profileError && (
          <div className="mt-4 text-sm text-red-300 bg-red-900/30 p-3 rounded">
            {profileError}
          </div>
        )}
        {profileMessage && (
          <div className="mt-4 text-sm text-green-300 bg-green-900/30 p-3 rounded">
            {profileMessage}
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full ${
                activeTab === tab.id ? "bg-gray-900 dark:bg-purple-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "shelves" && renderShelvesTab()}
        {activeTab === "reviews" && renderReviewsTab()}
        {activeTab === "posts" && renderPostsTab()}
        {activeTab === "my-books" && renderMyBooksTab()}
      </div>
    </div>
  );
}
