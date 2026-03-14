import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PostDetails from "./pages/PostDetails";
import CreateForum from "./pages/CreateForum";
import EditForum from "./pages/EditForum";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import Categories from "./pages/Categories";
import Trending from "./pages/Trending";
import Popular from "./pages/Popular";
import NewPosts from "./pages/NewPosts";
import MyPosts from "./pages/MyPosts";
import SavedPosts from "./pages/SavedPosts";
import Activity from "./pages/Activity";
import Stats from "./pages/Stats";
import Help from "./pages/Help";
import SearchResults from "./pages/SearchResults";
import AdminPanel from "./pages/AdminPanel";
import AdminUsers from "./pages/AdminUsers";
import AdminReports from "./pages/AdminReports";
import Followers from "./pages/Followers";
import Following from "./pages/Following";
import Leaderboard from "./pages/Leaderboard";
import UserProfile from "./pages/UserProfile";
import Messages from "./pages/Messages";
import Conversation from "./pages/Conversation";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

export default function AppRoutes() {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      {/* ROOT */}
      <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />

      {/* AUTH */}
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />

      {/* PUBLIC */}
      <Route path="/post/:id" element={<PostDetails />} />
      <Route path="/search" element={<SearchResults />} />

      {/* PROTECTED */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
      <Route path="/create" element={<ProtectedRoute><CreateForum/></ProtectedRoute>} />
      <Route path="/edit/:id" element={<ProtectedRoute><EditForum/></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings/></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications/></ProtectedRoute>} />

      {/* SOCIAL PAGES */}
      <Route path="/categories" element={<ProtectedRoute><Categories/></ProtectedRoute>} />
      <Route path="/trending" element={<ProtectedRoute><Trending/></ProtectedRoute>} />
      <Route path="/popular" element={<ProtectedRoute><Popular/></ProtectedRoute>} />
      <Route path="/new" element={<ProtectedRoute><NewPosts/></ProtectedRoute>} />
      <Route path="/myposts" element={<ProtectedRoute><MyPosts/></ProtectedRoute>} />
      <Route path="/saved" element={<ProtectedRoute><SavedPosts/></ProtectedRoute>} />
      <Route path="/activity" element={<ProtectedRoute><Activity/></ProtectedRoute>} />
      <Route path="/stats" element={<ProtectedRoute><Stats/></ProtectedRoute>} />
      <Route path="/help" element={<ProtectedRoute><Help/></ProtectedRoute>} />

      <Route path="/followers" element={<ProtectedRoute><Followers/></ProtectedRoute>} />
      <Route path="/following" element={<ProtectedRoute><Following/></ProtectedRoute>} />

      <Route path="/leaderboard" element={<Leaderboard/>}/>
      <Route path="/user/:id" element={<ProtectedRoute><UserProfile/></ProtectedRoute>} />
      <Route path="/messages" element={<ProtectedRoute><Messages/></ProtectedRoute>} />
      <Route path="/messages/:otherId" element={<ProtectedRoute><Conversation/></ProtectedRoute>} />

      {/* ADMIN */}
      <Route path="/admin" element={<RoleRoute role="admin"><AdminPanel/></RoleRoute>} />
      <Route path="/admin/users" element={<RoleRoute role="admin"><AdminUsers/></RoleRoute>} />
      <Route path="/admin/reports" element={<RoleRoute role="admin"><AdminReports/></RoleRoute>} />
    </Routes>
  );
}