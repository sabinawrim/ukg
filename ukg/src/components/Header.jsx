import React from "react";

function Header({ darkMode, setDarkMode }) {
  return (
    <nav className={`navbar ${darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"} shadow`}>
      <div className="container d-flex justify-content-between">
        <h2 className="navbar-brand">Student Task Tracker</h2>

        <button className="btn btn-outline-secondary" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Header;
