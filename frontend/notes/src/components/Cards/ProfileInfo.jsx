import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileInfo = () => {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "Utilisateur";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div>
      <span>Bonjour, {username} </span>
      <button onClick={handleLogout}>Déconnexion</button>
    </div>
  );
};

export default ProfileInfo;
