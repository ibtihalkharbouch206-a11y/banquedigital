import { useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import "./Profile.css";

const API = "http://localhost:3001";

const LANGUAGES = [
  { code: "fr", labelKey: "languageFr" },
  { code: "en", labelKey: "languageEn" },
  { code: "ar", labelKey: "languageAr" },
];

export default function Profile({ user, setUser, darkMode, toggleDarkMode }) {
  const { t, i18n } = useTranslation();
  const [editMode, setEditMode] = useState(false);
  const [success, setSuccess] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [successPassword, setSuccessPassword] = useState("");

  const [show2FA, setShow2FA] = useState(false);
  const [phone, setPhone] = useState("");

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        nom: user.nom || "",
        email: user.email || "",
        role: user.role || "client",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await axios.patch(`${API}/users/${user.id}`, {
        nom: formData.nom,
        email: formData.email,
      });

      const { data } = await axios.get(`${API}/users/${user.id}`);
      setUser(data);

      setEditMode(false);
      setSuccess(t("successProfile"));
    } catch (err) {
      console.error(err);
    }
  };

  const handlePasswordChange = async () => {
    if (!password) return;
    try {
      await axios.patch(`${API}/users/${user.id}`, { mot_de_passe: password });
      const { data } = await axios.get(`${API}/users/${user.id}`);
      setUser(data);
      setPassword("");
      setShowPassword(false);
      setSuccessPassword(t("successPassword"));
    } catch (err) {
      console.error(err);
    }
  };

  const handle2FA = async () => {
    if (!phone) return;
    try {
      await axios.patch(`${API}/users/${user.id}`, { phone2FA: phone });
      const { data } = await axios.get(`${API}/users/${user.id}`);
      setUser(data);
      setPhone("");
      setShow2FA(false);
      alert(t("success2FA"));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  if (!user) return <p>{t("loadingProfile")}</p>;

  const lightIcon = (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2V4M12 20V22M4 12H2M6.31412 6.31412L4.8999 4.8999
           M17.6859 6.31412L19.1001 4.8999M6.31412 17.69L4.8999 19.1042
           M17.6859 17.69L19.1001 19.1042M22 12H20
           M17 12C17 14.7614 14.7614 17 12 17
           C9.23858 17 7 14.7614 7 12
           C7 9.23858 9.23858 7 12 7
           C14.7614 7 17 9.23858 17 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const darkIcon = (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path
        d="M21 12.79A9 9 0 1111.21 3
           A7 7 0 0021 12.79Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h2>{t("profile")}</h2>
      </div>

      <p className="subtitle">{t("manageProfile")}</p>

      {success && <div className="success">{success}</div>}

      <div className="profile-grid">
        <div className="profile-card">
          <div className="avatar">{user.nom?.[0]}</div>
          <h3>{user.nom}</h3>
          <p>{user.email}</p>
          <span className="badge">{user.role}</span>
        </div>

        <div className="profile-info">
          <div className="header">
            <h3>{t("personalInfo")}</h3>

            {!editMode ? (
              <button className="btn-link" onClick={() => setEditMode(true)}>
                {t("edit")}
              </button>
            ) : (
              <div className="actions">
                <button className="btn-primary" onClick={handleSave}>
                  {t("save")}
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => setEditMode(false)}
                >
                  {t("cancel")}
                </button>
              </div>
            )}
          </div>

          <div className="form-grid">
            <div>
              <label>{t("name")}</label>
              <input
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="full">
              <label>{t("email")}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="full">
              <label>{t("role")}</label>
              <input name="role" value={formData.role} disabled />
            </div>
          </div>
        </div>
      </div>

      <div className="security-card">
        <h3>{t("accountSecurity")}</h3>

        {successPassword && <div className="success">{successPassword}</div>}

        <div className="security-item">
          <div>
            <strong>{t("password")}</strong>
            <p>{t("lastChangeUnknown")}</p>
          </div>

          {!showPassword ? (
            <button
              className="btn-outline"
              onClick={() => setShowPassword(true)}
            >
              {t("changePassword")}
            </button>
          ) : (
            <div className="password-edit">
              <input
                type="password"
                placeholder={t("newPassword")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button className="btn-primary" onClick={handlePasswordChange}>
                {t("save")}
              </button>
              <button
                className="btn-secondary"
                onClick={() => {
                  setShowPassword(false);
                  setPassword("");
                }}
              >
                {t("cancel")}
              </button>
            </div>
          )}
        </div>

        <div className="security-item">
          <div>
            <strong>{t("twoFactorAuth")}</strong>
            <p>{t("twoFactorDesc")}</p>
          </div>

          {!show2FA ? (
            <button className="btn-outline" onClick={() => setShow2FA(true)}>
              {t("enable")}
            </button>
          ) : (
            <div className="password-edit">
              <input
                type="tel"
                placeholder={t("phonePlaceholder")}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <button className="btn-primary" onClick={handle2FA}>
                {t("save")}
              </button>
              <button
                className="btn-secondary"
                onClick={() => {
                  setShow2FA(false);
                  setPhone("");
                }}
              >
                {t("cancel")}
              </button>
            </div>
          )}
        </div>

        <div className="security-alert">
          ⚠️ {t("securityAdvice")} {t("securityAdvice2")}
        </div>
           

      </div>   
             <div className="Preferences-card">

            <div className="theme-setting" onClick={toggleDarkMode}>
           <strong>
                {darkMode ? t("darkMode") : t("lightMode")}
           </strong>
           <br/>
          <span className="theme-icon">
             {darkMode ? darkIcon : lightIcon}
          </span>
          </div>
          <div className="profile-langue">
            <label htmlFor="profile-lang-select">{t("languagePreference")}</label>
            <select
              id="profile-lang-select"
              className="profile-lang-select"
              value={i18n.language}
              onChange={handleLanguageChange}
            >
              {LANGUAGES.map(({ code, labelKey }) => (
                <option key={code} value={code}>
                  {t(labelKey)}
                </option>
              ))}
            </select>
          </div>
          </div>
    </div>
  );
}