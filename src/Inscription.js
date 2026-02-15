import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Inscription.css";

const LANGUAGES = [
  { code: "fr", labelKey: "languageFr" },
  { code: "en", labelKey: "languageEn" },
  { code: "ar", labelKey: "languageAr" },
];

export default function Inscription({ setUser, darkMode, toggleDarkMode }) {
  const { t, i18n } = useTranslation();
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(null); 
  const navigate = useNavigate();

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  const API_URL = "http://localhost:3001/users";
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      nom,
      email,
      mot_de_passe: password,
      role: "client"
    };

    try {
      const res = await axios.get(API_URL);
      const exists = res.data.find(u => u.email === email);
      if (exists) {
        setMessageType("error");
        setMessage(t("emailUsed"));
        return;
      }

      await axios.post(API_URL, newUser);
      setMessageType("success");
      setMessage(t("signUpSuccess"));
      setNom("");
      setEmail("");
      setPassword("");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error(err);
      setMessageType("error");
      setMessage(t("signUpErrorServer"));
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
    <div className="Inscription-page">
      <div className="Inscription-card">
        <div className="Inscription-card-header">
          <button
            type="button"
            className="Inscription-btn-back"
            onClick={() => navigate("/")}
            aria-label={t("backToHome")}
          >
            <span className="Inscription-btn-back-arrow">←</span>
          </button>
          <div className="theme-icon" onClick={toggleDarkMode}>
            {darkMode ? darkIcon : lightIcon}
          </div>
          <div className="Inscription-lang-wrap">
            <select
              className="Inscription-lang-select"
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
        <div className="Inscription-logo">👤</div>

        <h1 className="Inscription-title">{t("welcomeTitle")}</h1>
        <p className="Inscription-subtitle">{t("createAccount")}</p>

        {message && (
          <p
            className={
              messageType === "success"
                ? "Inscription-message success"
                : "Inscription-message error"
            }
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label>{t("name")} :</label>
          <input
            type="text"
            className="Inscription-input"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />

          <label>{t("email")} :</label>
          <input
            type="email"
            className="Inscription-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>{t("password")} :</label>
          <input
            type="password"
            className="Inscription-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="Inscription-btn">
            {t("signUp")}
          </button>
        </form>

        <p className="Inscription-link">
          {t("alreadyHaveAccount")}{" "}
          <span onClick={() => navigate("/login")}>{t("signIn")}</span>
        </p>
      </div>
    </div>
  );
}