import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Login from "./Login";
import Landing from "./Landing";
import Inscription from "./Inscription";
import Compte from "./Compte";
import Transaction from "./Transaction";
import Historique from "./Historique";
import Admin from "./Admin";
import Statistiques from "./Statistiques";
import Aide from "./Aide";
import Profile from "./Profile";
import AdminMessages from "./AdminMessages";
import "./App.css";
import "./i18n";
import { useTranslation } from "react-i18next";


function App() {


  const { i18n } = useTranslation();
  
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("darkMode", JSON.stringify(!darkMode));
  };



useEffect(() => {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.body.dir = i18n.language === "ar" ? "rtl" : "ltr";
  if (localStorage.getItem("darkMode") === null) {
    setDarkMode(prefersDark);
  }
}, [i18n.language]); 

  return (
    <BrowserRouter>
      <div className={darkMode ? "dark-mode" : "light-mode"}>
        {user && (
          <Navbar
            role={user.role}
            setUser={setUser}
            user={user}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}

        <Routes>
          <Route
            path="/login"
            element={!user ? <Login setUser={setUser} darkMode={darkMode} toggleDarkMode={toggleDarkMode} /> : <Navigate to="/" />}
          />
          <Route
            path="/inscription"
            element={!user ? <Inscription setUser={setUser} darkMode={darkMode} toggleDarkMode={toggleDarkMode} /> : <Navigate to="/" />}
          />
          <Route
            path="/"
            element={
              user?.role === "client" ? (
                <Compte userId={user.id} darkMode={darkMode} />
              ) : user?.role === "admin" ? (
                <Admin darkMode={darkMode} />
              ) : (
                <Landing darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
              )
            }
          />
          <Route
            path="/transaction"
            element={
              user?.role === "client" ? <Transaction user={user} darkMode={darkMode} /> : <Navigate to="/" />
            }
          />
          <Route
            path="/historique"
            element={
              user?.role === "client" ? <Historique userId={user.id} darkMode={darkMode} /> : <Navigate to="/" />
            }
          />
          <Route
            path="/statistiques"
            element={
              user?.role === "client" ? <Statistiques userId={user.id} darkMode={darkMode} /> : <Navigate to="/" />
            }
          />
          <Route
            path="/messages"
            element={user?.role === "client" ? <Aide darkMode={darkMode} /> : <Navigate to="/" />}
          />
          <Route
            path="/admin"
            element={user?.role === "admin" ? <Admin darkMode={darkMode} /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={
              user ? (
                <Profile
                  user={user}
                  setUser={setUser}
                  darkMode={darkMode}
                  toggleDarkMode={toggleDarkMode}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/admin/messages"
            element={user?.role === "admin" ? <AdminMessages darkMode={darkMode} /> : <Navigate to="/login" />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <footer className="App-footer">
          <p>@2026 Tous droits réservés. | Confidentialité & Sécurité.</p>
          <div className="footer-icon-top">
            <a href="#top" className="top-btn">
              ↑
            </a>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
