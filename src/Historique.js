import { useEffect, useState } from "react";
import axios from "axios";
import "./Historique.css";
import { useTranslation } from "react-i18next";
export default function Historique({userId , darkMode, toggleDarkMode}) {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { t, i18n } = useTranslation();
  const API_URL = "http://localhost:3001/transactions";


useEffect(() => {
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}?user_id=${userId}`);
      setTransactions(res.data || []);
    } catch (err) {
      setError("Erreur lors du chargement de l'historique");
    } finally {
      setLoading(false);
    }
  };
  fetchTransactions();
}, [userId]);



  const totalDepots = transactions
    .filter((t) => t.type === "depot")
    .reduce((sum, t) => sum + Number(t.montant), 0);

  const totalRetraits = transactions
    .filter((t) => t.type === "retrait")
    .reduce((sum, t) => sum + Number(t.montant), 0);

  const totalVirements = transactions
    .filter((t) => t.type === "virement")
    .reduce((sum, t) => sum + Number(t.montant), 0);


  const filteredTransactions = transactions.filter((t) => {
    const typeMatch = t.type
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const dateOnly = t.date
      ? new Date(t.date).toISOString().slice(0, 10)
      : "";

    const dateMatch = dateOnly.includes(search);

    return typeMatch || dateMatch;
  });


  const getBadgeClass = (type) => {
    switch (type) {
      case "depot":
        return "badge badge-depot";
      case "retrait":
        return "badge badge-retrait";
      case "virement":
        return "badge badge-virement";
      default:
        return "badge";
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
    <div className="historique-container">
      <center><h1>{t("transactionhistory")}</h1>
      <p className="historique-subtitle">
        {t("ViewbankOperation")}
      </p></center>
 <div className="theme-icon" onClick={toggleDarkMode}>
          {darkMode ? darkIcon : lightIcon}
        </div>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-title">{t("totaldeposit")}</div>
          <div className="stat-value stat-depot">
            + {totalDepots.toFixed(2)} MAD
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">{t("totalretrait")}</div>
          <div className="stat-value stat-retrait">
            - {totalRetraits.toFixed(2)} MAD
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-title">{t("totaltransfer")}</div>
          <div className="stat-value stat-virement">
            {totalVirements.toFixed(2)} MAD
          </div>
        </div>
      </div>


      <div className="search-bar">
        <input
          type="text"
          placeholder={t("searchtypedate")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>


      {error && <div className="error">{error}</div>}
      {loading && <div className="loading">{t("loading")}</div>}


      {!loading && !error && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>{t("typeColumn")}</th>
                <th>{t("descriptionColumn")}</th>
                <th>{t("sourceColumn")}</th>
                <th>{t("destinationColumn")}</th>
                <th>{t("amountColumn")}</th>
                <th>{t("dateColumn")}</th>
                <th>{t("statusColumn")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <span className={getBadgeClass(t.type)}>
                        {t.type}
                      </span>
                    </td>

                    <td>{t.description || "-"}</td>
                    <td>{t.compte_source || "-"}</td>
                    <td>{t.compte_dest || "-"}</td>

                    <td
                      className={
                        t.type === "retrait"
                          ? "montant-minus"
                          : "montant-plus"
                      }
                    >
                      {t.type === "retrait" ? "-" : "+"}
                      {Number(t.montant).toFixed(2)} MAD
                    </td>

                    <td>
                      {t.date
                        ? new Date(t.date).toLocaleString()
                        : "-"}
                    </td>

                    <td>
                      <span className="statut">
                        {t.statut || "Complété"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty">
                    Aucune transaction trouvée
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}