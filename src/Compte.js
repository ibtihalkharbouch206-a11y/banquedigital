import { useEffect, useState } from "react";
import axios from "axios";
import "./Compte.css";
import { useTranslation } from "react-i18next";

export default function Compte({ userId , darkMode, toggleDarkMode }) { 

  const [comptes, setComptes] = useState([]);
  const [banques, setBanques] = useState([]);
  const { t, i18n } = useTranslation();
  const [rib, setRib] = useState("");
  const [solde, setSolde] = useState("");
  const [type, setType] = useState("courant");
  const [banqueId, setBanqueId] = useState("");

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
  const API = "http://localhost:3001";


  const fetchComptes = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${API}/comptes?user_id=${userId}`
      );

      setComptes(res.data);

    } catch {
      setError("Erreur chargement comptes");
    } finally {
      setLoading(false);
    }
  };


  const fetchBanques = async () => {
    const res = await axios.get(`${API}/banques`);
    setBanques(res.data);
  };


  useEffect(() => {
    if (userId) {         
      fetchComptes();
      fetchBanques();
    }
  }, [userId]);


  const totalSolde = comptes.reduce(
    (sum, c) => sum + Number(c.solde || 0),
    0
  );


  const getBanqueName = (id) =>
    banques.find(b => b.id == id)?.nom || "Banque inconnue";



  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!rib || !solde || !banqueId) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    const newCompte = {
      rib,
      solde: Number(solde),
      type,
      banque_id: banqueId,

      user_id: userId
    };

    try {
      const res = await axios.post(`${API}/comptes`, newCompte);
      setComptes(prev => [...prev, res.data]);

      setShowForm(false);
      setRib("");
      setSolde("");
      setBanqueId("");

    } catch {
      setError("Erreur ajout compte");
    }
  };


  const deleteCompte = async (id) => {
    const Compted = comptes.find(c => c.id === id);

    if (!Compted) return;

    if (Compted.solde === 0) {
      if (!window.confirm(" Attention : La suppression de ce compte est irréversible. Continuer ?")) return;

      await axios.delete(`${API}/comptes/${id}`);
      setComptes(prev => prev.filter(c => c.id !== id));
    } else {
      window.alert(
        ` Impossible de supprimer ce compte. Il contient encore ${Compted.solde} DH. ` +
        "Veuillez retirer vos fonds avant de supprimer le compte."
      );
    }
  };


  const filteredComptes = comptes.filter(c =>
    c.rib.toLowerCase().includes(search.toLowerCase()) ||
    getBanqueName(c.banque_id).toLowerCase().includes(search.toLowerCase())
  );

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
    <div className="Compte-page">

      <h1>{t('account')} </h1>
 <div className="theme-icon" onClick={toggleDarkMode}>
          {darkMode ? darkIcon : lightIcon}
        </div>
      <div className="top-cards">

        <div className="Banque-card">
          <img src="/Mybank1.png" alt="carte bancaire" />
        </div>

        <div className="Solde-card">
          <p>{t("totalBalance")}</p>
          <h2>{totalSolde.toFixed(2)} MAD</h2>
          <span>{comptes.length} {t("account(s)")}</span>
        </div>

      </div>


      <input
        className="search-input"
        placeholder={t("searchRib")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="Add-btn" onClick={() => setShowForm(!showForm)}>
  {showForm ? t("cancelAccount") : t("addAccount")}
</button>

      {error && <div className="error-box">{error}</div>}

      {showForm && (
        <form className="Compte-form" onSubmit={handleSubmit}>
          <input placeholder={t("RIB")} value={rib} onChange={e => setRib(e.target.value)} />
          <input type="number" placeholder={t("balance")} value={solde} onChange={e => setSolde(e.target.value)} />

          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="courant">{t("current")}</option>
            <option value="épargne">{t("savings")}</option>
          </select>

          <select value={banqueId} onChange={e => setBanqueId(e.target.value)}>
            <option value="">{t("chooseBank")}</option>
            {banques.map(b => (
              <option key={b.id} value={b.id}>{b.nom}</option>
            ))}
          </select>

          <button className="valider-btn" type="submit">{t("confirmbtn")}</button>
        </form>
      )}



      {loading ? (
        <p>{t("loading")}</p>
      ) : (
        filteredComptes.map(c => (
          <div key={c.id} className="Compte-card">

            <div className="card-left">
              <strong>{getBanqueName(c.banque_id)}</strong>
              <p>{c.rib}</p>
              <span className={`badge ${c.type}`}>{c.type}</span>
            </div>

            <div className="card-right">
              <h3>{Number(c.solde).toFixed(2)} MAD</h3>

              <button
                className="delete-btn"
                onClick={() => deleteCompte(c.id)}
              >
                {t("deleteAccount")}
              </button>
            </div>

          </div>
        ))
      )}

    </div>
  );
}