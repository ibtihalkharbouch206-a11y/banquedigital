import { useState, useEffect } from "react";
import axios from "axios";
import "./Admin.css";
import { useTranslation } from "react-i18next";

export default function Admin({darkMode, toggleDarkMode}) {
  const [users, setUsers] = useState([]);
  const [comptes, setComptes] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedTable, setSelectedTable] = useState("users");
  const { t, i18n } = useTranslation();
  const API_COMPTES = "http://localhost:3001/comptes";
  const API_TRANSACTIONS = "http://localhost:3001/transactions";
  const API_USERS = "http://localhost:3001/users";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resComptes, resTransactions, resUsers] = await Promise.all([
        axios.get(API_COMPTES),
        axios.get(API_TRANSACTIONS),
        axios.get(API_USERS),
      ]);

      setComptes(resComptes.data || []);
      setTransactions(resTransactions.data || []);
      setUsers(resUsers.data || []); 

    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des données admin");
    } finally {
      setLoading(false);
    }
  };

  const supprimerCompte = async (id) => {
    if (!window.confirm("Supprimer ce compte ?")) return;
    try {
      await axios.delete(`${API_COMPTES}/${id}`);
      setComptes(comptes.filter((c) => c.id !== id));
    } catch {
      alert("Impossible de supprimer le compte");
    }
  };

  const supprimerTransaction = async (id) => {
    if (!window.confirm("Supprimer cette transaction ?")) return;
    try {
      await axios.delete(`${API_TRANSACTIONS}/${id}`);
      setTransactions(transactions.filter((tr) => tr.id !== id));
    } catch {
      alert("Impossible de supprimer la transaction");
    }
  };

  const supprimerUser = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    try {
      await axios.delete(`${API_USERS}/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Impossible de supprimer l'utilisateur");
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

  const totalSolde = comptes.reduce((sum, c) => sum + Number(c.solde || 0), 0);
  const totalUsers = users.length;
  const totalClients = users.filter(u => u.role === "client").length;
  const totalAdmins = users.filter(u => u.role === "admin").length;

  if (loading) return <div className="loading">{t("loading")}</div>;
  if (error) return <div className="error">{error}</div>;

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
    <div className="admin-page">
      <div className="admin-container">
        <h1>{t("dashboard")}</h1>
        <p className="admin-subtitle">{t("overview")}</p>
        <div className="theme-icon" onClick={toggleDarkMode}>
          {darkMode ? darkIcon : lightIcon}
        </div>
        <div className="admin-stats">
          <div className="admin-card blue">
            <h3>{t("totaluser")}</h3>
            <p className="big">{totalUsers}</p>
            <span>{totalClients} clients, {totalAdmins} admin{totalAdmins > 1 ? "s" : ""}</span>
          </div>

          <div className="admin-card green">
            <h3>{t("activeAccount")}</h3>
            <p className="big">{comptes.length}</p>
            <span>{t("allType")}</span>
          </div>

          <div className="admin-card purple">
            <h3>{t("totalTransactions")}</h3>
            <p className="big">{transactions.length}</p>
            <span>{t("allTime")}</span>
          </div>

          <div className="admin-card orange">
            <h3>{t("totalBalanceStats")}</h3>
            <p className="big">{totalSolde.toFixed(2)} MAD</p>
            <span>{t("allaccount")}</span>
          </div>
        </div>

        <div className="table-selector-container">
          <div className="pill-wrapper">
            <button
              className={selectedTable === 'users' ? 'active' : ''}
              onClick={() => setSelectedTable('users')}
            >
              {t("users")}
            </button>

            <button
              className={selectedTable === 'comptes' ? 'active' : ''}
              onClick={() => setSelectedTable('comptes')}
            >
              {t("Comptes")}
            </button>

            <button
              className={selectedTable === 'transactions' ? 'active' : ''}
              onClick={() => setSelectedTable('transactions')}
            >
              {t("Transactions")}
            </button>
          </div>
        </div>

        {selectedTable === "users" && (
          <div className="table-box">
            <h2>{t("users")}</h2>
            <table>
              <thead>
                <tr>
                  <th>{t("name")}</th>
                  <th>{t("email")}</th>
                  <th>{t("role")}</th>
                  <th>{t("action")}</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.nom}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td className="actions">
                      <button className="btn delete" onClick={() => supprimerUser(u.id)}>
                        {t("supprimer")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedTable === "comptes" && (
          <div className="table-box">
            <h2>{t("Comptes")}</h2>
            <table>
              <thead>
                <tr>
                  <th>{t("RIB")}</th>
                  <th>{t("balance")}</th>
                  <th>{t("type")}</th>
                  <th>{t("bank")}</th>
                  <th>{t("action")}</th>
                </tr>
              </thead>
              <tbody>
                {comptes.map(c => (
                  <tr key={c.id}>
                    <td>{c.rib}</td>
                    <td>{Number(c.solde).toFixed(2)} MAD</td>
                    <td>{c.type}</td>
                    <td>{c.nom_banque || "-"}</td>
                    <td className="actions">
                      <button className="btn delete" onClick={() => supprimerCompte(c.id)}>
                        {t("supprimer")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedTable === "transactions" && (
          <div className="table-box">
            <h2>{t("Transactions")}</h2>
            <table>
              <thead>
                <tr>
                  <th>{t("type")}</th>
                  <th>{t("source")}</th>
                  <th>{t("destination")}</th>
                  <th>{t("montant")}</th>
                  <th>{t("date")}</th>
                  <th>{t("action")}</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(transaction => (
                  <tr key={transaction.id}>
                    <td>{transaction.type}</td>
                    <td>{transaction.compte_source || "-"}</td>
                    <td>{transaction.compte_dest || "-"}</td>
                    <td>{Number(transaction.montant).toFixed(2)} MAD</td>
                    <td>{transaction.date ? new Date(transaction.date).toLocaleString() : "-"}</td>
                    <td className="actions">
                      <button className="btn delete" onClick={() => supprimerTransaction(transaction.id)}>
                        {t("supprimer")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
