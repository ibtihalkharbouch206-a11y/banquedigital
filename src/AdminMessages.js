import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminMessages.css";
import { useTranslation } from "react-i18next";

const MESSAGES_API = "http://localhost:3001/messages";
const TRANSACTIONS_API = "http://localhost:3001/transactions";

export default function AdminDashboard({ darkMode, toggleDarkMode }) {
  const [messages, setMessages] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t, i18n } = useTranslation();
  const [searchMsg, setSearchMsg] = useState("");
  const [searchTrans, setSearchTrans] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [msgRes, transRes] = await Promise.all([
        axios.get(MESSAGES_API),
        axios.get(TRANSACTIONS_API),
      ]);
      setMessages(msgRes.data);
      setTransactions(transRes.data);
      setLoading(false);
    } catch (error) {
      console.error(t("errorLoadingData"), error);
      setLoading(false);
    }
  };

  const handleReadMsg = async (msg) => {
    if (msg.statut === "résolu") return;

    try {
      const updatedMsg = { ...msg, statut: "résolu" };
      await axios.put(`${MESSAGES_API}/${msg.id}`, updatedMsg);

      setMessages(prev =>
        prev.map(m => (m.id === msg.id ? { ...m, statut: "résolu" } : m))
      );
    } catch (error) {
      console.error(t("errorUpdatingStatus"), error);
    }
  };

  const deleteMsg = async (id) => {
    if (!window.confirm(t("confirmDeleteMsg"))) return;

    try {
      await axios.delete(`${MESSAGES_API}/${id}`);
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch (error) {
      console.error(t("errorDeletingMsg"), error);
    }
  };

  const deleteTransaction = async (id) => {
    if (!window.confirm(t("confirmDeleteTransaction"))) return;

    try {
      await axios.delete(`${TRANSACTIONS_API}/${id}`);
      setTransactions(prev => prev.filter(tr => tr.id !== id));
    } catch (error) {
      console.error(t("errorDeletingTransaction"), error);
    }
  };

  if (loading) return <p>{t("loading")}</p>;

  const lightIcon = (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    </svg>
  );

  const darkIcon = (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    </svg>
  );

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

  return (
    <div className="messages-page">
      <div className="admin-messages">

        <div className="theme-icon" onClick={toggleDarkMode}>
          {darkMode ? darkIcon : lightIcon}
        </div>

        {/* Messages */}
        <div className="top-bar">
          <h2>{t("messagesNonLus", { count: messages.filter(m => m.statut === "en_attente").length })}</h2>
          <input
            type="text"
            placeholder={t("searchByEmail")}
            value={searchMsg}
            onChange={e => setSearchMsg(e.target.value)}
          />
        </div>

        <table className="messages-table">
          <thead>
            <tr>
              <th>{t("email")}</th>
              <th>{t("subject")}</th>
              <th>{t("message")}</th>
              <th>{t("date")}</th>
              <th>{t("statut")}</th>
              <th>{t("action")}</th>
            </tr>
          </thead>
          <tbody>
            {messages
              .filter(m => m.email.toLowerCase().includes(searchMsg.toLowerCase()))
              .map(msg => (
                <tr key={msg.id} className={msg.statut === "résolu" ? "resolved" : "clickable"}>
                  <td>{msg.email}</td>
                  <td>{msg.sujet}</td>
                  <td className="message-text">{msg.message}</td>
                  <td>{new Date(msg.date_creation).toLocaleString()}</td>
                  <td>
                    <span
                      className={`status ${msg.statut}`}
                      style={{ cursor: msg.statut === "en_attente" ? "pointer" : "default", opacity: msg.statut === "résolu" ? 0.6 : 1 }}
                      onClick={() => handleReadMsg(msg)}
                    >
                      {t(msg.statut)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={(e) => { e.stopPropagation(); deleteMsg(msg.id); }}
                    >
                      {t("supprimer")}
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {/* Transactions */}
        <div className="top-bar" style={{ marginTop: "2rem" }}>
          <h2>{t("transactionHistory")}</h2>
          <input
            type="text"
            placeholder={t("searchByAccount")}
            value={searchTrans}
            onChange={e => setSearchTrans(e.target.value)}
          />
        </div>

        <table className="messages-table">
          <thead>
            <tr>
              <th>{t("type")}</th>
              <th>{t("compte")}</th>
              <th>{t("montant")}</th>
              <th>{t("date")}</th>
              <th>{t("statut")}</th>
              <th>{t("action")}</th>
            </tr>
          </thead>
          <tbody>
            {transactions
              .filter(tr => ((tr.compte_source || tr.compte_dest || "").toLowerCase()).includes(searchTrans.toLowerCase()))
              .map(tr => (
                <tr key={tr.id}>
                  <td>{tr.type}</td>
                  <td>{tr.type === "depot" ? tr.compte_dest : tr.compte_source}</td>
                  <td>{tr.montant} DH</td>
                  <td>{new Date(tr.date).toLocaleString()}</td>
                  <td><span className={`status ${tr.statut}`}>{t(tr.statut)}</span></td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteTransaction(tr.id)}>{t("supprimer")}</button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}
