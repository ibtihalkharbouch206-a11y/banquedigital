import { useState, useEffect } from "react";
import axios from "axios";
import "./Transaction.css";
import { useTranslation } from "react-i18next";

export default function Transaction({ user, onUpdateStats , darkMode, toggleDarkMode  }) {
  const [type, setType] = useState("depot");
  const [source, setSource] = useState("");
  const [dest, setDest] = useState("");
  const [montant, setMontant] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [mesComptes, setMesComptes] = useState([]);
  const { t, i18n } = useTranslation();
  const API_URL = "http://localhost:3001/transactions";
  const COMPTES_URL = "http://localhost:3001/comptes";

  useEffect(() => {
    fetchUserComptes();
  }, []);

  const fetchUserComptes = async () => {
    try {
      const res = await axios.get(`${COMPTES_URL}?user_id=${user.id}`);
      setMesComptes(res.data);
    } catch {
      console.log("Erreur comptes");
    }
  };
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if ((type === "virement" && (!source || !dest)) || (!montant && type !== "depot")) {
      setError("Tous les champs obligatoires doivent être remplis");
      return;
    }

    try {
      const montantNum = Number(montant);

      const comptesRes = await axios.get(COMPTES_URL);
      const comptes = comptesRes.data;

      const sourceCompte = comptes.find(c => c.rib === source);
      const destCompte = comptes.find(c => c.rib === dest);

   if (type === "depot") {
  if (!sourceCompte || !destCompte) return setError("Compte introuvable");
  if (sourceCompte.solde < montantNum) return setError("Solde insuffisant");

  await axios.patch(`${COMPTES_URL}/${sourceCompte.id}`, {
    solde: Number(sourceCompte.solde) - montantNum
  });
  await axios.patch(`${COMPTES_URL}/${destCompte.id}`, {
    solde: Number(destCompte.solde) + montantNum
  });
}
      if (type === "virement") {
        if (!sourceCompte || !destCompte) return setError("Compte introuvable");
        if (sourceCompte.solde < montantNum) return setError("Solde insuffisant");

        await axios.patch(`${COMPTES_URL}/${sourceCompte.id}`, {
          solde: Number(sourceCompte.solde) - montantNum
        });
        await axios.patch(`${COMPTES_URL}/${destCompte.id}`, {
          solde: Number(destCompte.solde) + montantNum
        });
      }

      await axios.post(API_URL, {
        type,
        compte_source: type !== "depot" ? source : null,
        compte_dest: type !== "retrait" ? dest : null,
        montant: montantNum,
        description: description || null,
        date: new Date().toISOString(),
        user_id: user.id,
        statut:  "validé" 
      });

      setSource("");
      setDest("");
      setMontant("");
      setDescription("");

      fetchUserComptes();

      if (onUpdateStats) onUpdateStats();

    } catch {
      setError("Erreur lors de la transaction");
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
    <div className="Transaction-page">
      <h1>{t("makeTransaction")}</h1>
          <p className="subtitle">{t("manage")}</p>
          <div className="theme-icon" onClick={toggleDarkMode}>
          {darkMode ? darkIcon : lightIcon}
        </div>
      <div className="tabs">
        <button className={type === "depot" ? "active" : ""} onClick={() => setType("depot")}>{t("depot")}</button>
        <button className={type === "virement" ? "active" : ""} onClick={() => setType("virement")}>{t("transfert")}</button>

      </div>
<div className="transaction-card">

{type === "depot" && (
  <form onSubmit={handleSubmit}>
    <label>{t("sourceAccount")}:</label>
    <select value={source} onChange={(e) => setSource(e.target.value)} required>
      <option value="">{t("choosesourceAccount")}</option>
      {mesComptes.map(c => (
        <option key={c.id} value={c.rib}>
          {c.type} - {c.rib} ({c.solde} DH)
        </option>
      ))}
    </select>

    <label>{t("choosedestinationAccount")}:</label>
    <select value={dest} onChange={(e) => setDest(e.target.value)} required>
      <option value="">{t("choosedestinationAccount")}</option>
      {mesComptes.map(c => (
        <option key={c.id} value={c.rib}>
          {c.type} - {c.rib} ({c.solde} DH)
        </option>
      ))}
    </select>

    <input
      type="number"
      placeholder={t("amount")}
      value={montant}
      onChange={(e) => setMontant(e.target.value)}
      required
    />

    <textarea
      placeholder={t("description")}
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />

    <button className="confirm-btn" type="submit">{t("choosesourceAccount")}</button>
    {error && <p className="error">{error}</p>}
  </form>
)}


  {type === "virement" && (
    <form onSubmit={handleSubmit}>
      <select value={source} onChange={(e) => setSource(e.target.value)} required>
        <option value="">{t("choosesourceAccount")}</option>
        {mesComptes.map(c => (
          <option key={c.id} value={c.rib}>{c.rib}</option>
        ))}
      </select>

      <input
        placeholder={t("choosedestinationAccount")}
        value={dest}
        onChange={(e) => setDest(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder={t("amount")}
        value={montant}
        onChange={(e) => setMontant(e.target.value)}
        required
      />

      <textarea
        placeholder={t("description")}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="confirm-btn" type="submit">{t("confirmbtn")}</button>
      {error && <p className="error">{error}</p>}
    </form>
  )}



        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}