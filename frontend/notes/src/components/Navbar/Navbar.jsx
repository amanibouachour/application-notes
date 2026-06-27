import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import ProfileInfo from "../cards/ProfileInfo";
import SearchBar from "../SearchBar/SearchBar";

const Navbar = () => {

  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <nav style={styles.navbar}>
      <div style={styles.leftSection}>
        <img src={logo} alt="Logo" style={styles.logoImg} />
        <h2 style={styles.logoText}>Notes</h2>
      </div>

      <div style={styles.centerSection}>
        <SearchBar />
      </div>

      <div style={styles.rightSection}>
        {isLoggedIn ? (
          <ProfileInfo />
        ) : (
          <>
            <Link to="/login" style={styles.link}>
              Déconnexion
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: "#2B85FF",
    padding: "10px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
  },
  leftSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logoImg: {
    height: "40px",
    width: "auto",
  },
  logoText: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "bold",
  },
  centerSection: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    padding: "8px 12px",
    backgroundColor: "#1e6fd9",
    borderRadius: "6px",
    transition: "background 0.3s",
  },
};

export default Navbar;
