import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function RoleRoute({ role, children }) {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" />;

  // role hierarchy
  const roles = {
    user: 1,
    manager: 2,
    admin: 3
  };

  // if user role level < required role → block
  if (roles[user.role] < roles[role]) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

