import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Login.css";



export default function Login({ setUser, darkMode, toggleDarkMode }) {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };
const LANGUAGES = [
  { code: "fr", labelKey: "languageFr" },
  { code: "en", labelKey: "languageEn" },
  { code: "ar", labelKey: "languageAr" },
];
  const API_URL = "http://localhost:3001/users";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(API_URL);
      const user = res.data.find(
        u => u.email === email && u.mot_de_passe === password
      );

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        setUser(user);
        setMessage(t("loginSuccess"));
        navigate(user.role === "admin" ? "/admin" : "/");
      } else {
        setMessage(t("loginErrorWrong"));
      }
    } catch (err) {
      setMessage(t("loginErrorServer"));
      console.error(err);
    }
  };
       const lightIcon = (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      
    </svg>
  );

  const darkIcon = (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      
    </svg>
  );
  return (
    <div className="Login-page">
      <div className="Login-card">
        <div className="Login-card-header">
          <button
            type="button"
            className="Login-btn-back"
            onClick={() => navigate("/")}
            aria-label={t("backToHome")}
          >
            <span className="Login-btn-back-arrow">←</span>
          </button>
          <div className="theme-icon" onClick={toggleDarkMode}>
            {darkMode ? darkIcon : lightIcon}
          </div>
          <div className="Login-lang-wrap">
            <select
              className="Login-lang-select"
              value={i18n.language}
              onChange={handleLanguageChange}
              aria-label={t("language")}
            >
              {LANGUAGES.map(({ code, labelKey }) => (
                <option key={code} value={code}>
                  {t(labelKey)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <h1 className="Login-title">MyBank</h1>

        <form onSubmit={handleSubmit}>
          <label>{t("email")} :</label>
          <input
            type="text"
            className="Login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          /><br/>

          <label>{t("password")} :</label>
          <input
            type="password"
            className="Login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          /><br/>

          <button type="submit" className="Login-btn">
            {t("login")}
          </button>
        </form>

        <p className="Login-message">{message}</p>

        <p className="Login-link">
          {t("noAccount")}{" "}
          <span onClick={() => navigate("/inscription")}>
            {t("signUpHere")}
          </span>
        </p>
      </div>
    </div>
  );
}