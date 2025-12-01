import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navigation from "./components/Navigatin";
import Sidebar from "./components/Sidebar";
import HomePage from "./components/HomePage";
import SocialFeedPage from "./components/SocialFeedPage";
import ReadingListPage from "./components/ReadingListPage";
import AllBooksPage from "./components/AllBooksPage";
import ProfilePage from "./components/ProfilePage";
import LoginPage from "./components/LoginPage";
import SignUpPage from "./components/SignUp";
import CreatePostModal from "./components/CreatePostModal";
import CreateBookModal from "./components/CreateBookModal";
import mockBooks from "./components/mockBooks";
import "./index.css";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [posts, setPosts] = useState([]);
  const [userPosts, setUserPosts] = useState([]);

  const [books, setBooks] = useState(mockBooks);

  const [userBooks, setUserBooks] = useState([]); 

  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showCreateBook, setShowCreateBook] = useState(false);

  const handleDarkModeToggle = () => setIsDarkMode((prev) => !prev);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleSignUp = (userObj) => {
    const user = {
      name: `${userObj.name} ${userObj.surname}`,
      email: userObj.email,
      role: userObj.role || "reader",
    };
    setCurrentUser(user);
    setShowSignUp(false);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const handleCreatePost = (newPost) => {
    const postWithUser = { ...newPost, username: currentUser?.name || "Guest" };
    setPosts((prev) => [postWithUser, ...prev]);
    setUserPosts((prev) => [postWithUser, ...prev]);
  };

  const handleCreateBook = (newBook) => {
    setBooks((prev) => [newBook, ...prev]); // All Books siyahısına əlavə et
    if (currentUser?.role === "writer") {
      setUserBooks((prev) => [newBook, ...prev]); // Writer hesabında My Books‑a əlavə et
    }
  };

  const handleAddComment = (postId, commentText) => {
    const newComment = {
      id: Date.now().toString(),
      username: currentUser?.name || "Guest",
      text: commentText,
      timestamp: "Just now",
    };
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: [...post.comments, newComment] } : post
      )
    );
  };

  const handleDeleteComment = (postId, commentId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: post.comments.filter((c) => c.id !== commentId) } : post
      )
    );
  };

  const handleBookClick = (book) => {
    alert(`You clicked on ${book.title}`);
  };

  if (!isLoggedIn) {
    return (
      <div className={isDarkMode ? "bg-gray-900 text-white min-h-screen" : "bg-gray-50 text-black min-h-screen"}>
        {showSignUp ? (
          <SignUpPage onSignUp={handleSignUp} onSwitchToSignIn={() => setShowSignUp(false)} />
        ) : (
          <LoginPage onLogin={handleLogin} onSwitchToSignUp={() => setShowSignUp(true)} />
        )}
      </div>
    );
  }

  return (
    <Router>
      <div className={isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-black"}>
        <Navigation isGuest={false} />
        <Sidebar
          onDarkModeToggle={handleDarkModeToggle}
          isDarkMode={isDarkMode}
          onCreatePost={() => setShowCreatePost(true)}
          onCreateBook={() => setShowCreateBook(true)}
        />

        <main className="ml-64 pt-16 p-6 min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage books={books} onBookClick={handleBookClick} />} />
            <Route
              path="/social"
              element={
                <SocialFeedPage
                  posts={posts}
                  currentUsername={currentUser?.name || "Guest"}
                  onAddComment={handleAddComment}
                  onDeleteComment={handleDeleteComment}
                />
              }
            />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route path="/books" element={<AllBooksPage books={books} onBookClick={handleBookClick} />} />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  user={currentUser}
                  onUpdateProfile={(updated) => setCurrentUser(updated)}
                  onLogout={handleLogout}
                  onSwitchAccount={() => console.log("Switch account")}
                  userPosts={userPosts}
                  readingList={[]}
                  userBooks={userBooks}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {showCreatePost && (
          <CreatePostModal onClose={() => setShowCreatePost(false)} onCreate={handleCreatePost} />
        )}
        {showCreateBook && (
          <CreateBookModal onClose={() => setShowCreateBook(false)} onCreate={handleCreateBook} />
        )}
      </div>
    </Router>
  );
}

export default App;
