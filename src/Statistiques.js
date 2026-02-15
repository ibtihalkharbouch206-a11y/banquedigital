import { useEffect, useState } from "react";
import axios from "axios";
import "./Statistiques.css";
import { useTranslation } from "react-i18next";

export default function Statistiques({ userId, darkMode, toggleDarkMode }) {
  const [comptes, setComptes] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { t } = useTranslation();

  const API = "http://localhost:3001";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [comptesRes, transRes, statsRes] = await Promise.all([
          axios.get(`${API}/comptes?user_id=${userId}`),
          axios.get(`${API}/transactions?user_id=${userId}`),
          axios.get(`${API}/stats/${userId}`)
        ]);

        setComptes(comptesRes.data);
        setTransactions(transRes.data);
        setStats(statsRes.data);
      } catch {
        setError(t("errorLoadingStats"));
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [userId, t]);

  if (loading) return <div className="loading">{t("loadingStats")}</div>;
  if (error) return <div className="error">{error}</div>;
  if (!stats) return null;

  const totalSolde = comptes.reduce((sum, c) => sum + (c.solde || 0), 0);
  const averageSolde = comptes.length ? totalSolde / comptes.length : 0;

  const byType = transactions.reduce((acc, t) => {
    const type = t.type.toLowerCase();
    acc[type] = (acc[type] || 0) + t.montant;
    return acc;
  }, {});

  const totalDepot = byType.depot || 0;
  const totalVirement = byType.virement || 0;
  const totalRetrait = byType.retrait || 0;

  const transactionsParJour = transactions.reduce((acc, t) => {
    const date = t.date.split("T")[0];
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});
  const transactionsParJourArr = Object.entries(transactionsParJour).map(([date, nb]) => ({ date, nb }));

  const lightIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none"></svg>;
  const darkIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none"></svg>;

  return (
    <div className="statistiques-container">
      <center>
        <h1>{t("personalStats")}</h1>
        <p className="statistiques-subtitle">{t("statsSubtitle")}</p>
        <div className="theme-icon" onClick={toggleDarkMode}>
          {darkMode ? darkIcon : lightIcon}
        </div>
      </center>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{t("totalTransactions")}</h3>
          <p className="total-number">{transactions.length}</p>
        </div>

        <div className="stat-card">
          <h3>{t("mostReceivedAccount")}</h3>
          {stats.favori ? (
            <>
              <p className="label">{t("rib")}</p>
              <p className="value">{stats.favori.compte_dest}</p>
              <p className="label">{t("totalReceived")}</p>
              <p className="amount positive">+ {stats.favori.total.toFixed(2)} MAD</p>
            </>
          ) : <p className="empty">{t("noData")}</p>}
        </div>

        <div className="stat-card">
          <h3>{t("frequentContact")}</h3>
          {stats.contact_frequent ? (
            <>
              <p className="label">{t("rib")}</p>
              <p className="value">{stats.contact_frequent.compte_source}</p>
              <p className="label">{t("totalSent")}</p>
              <p className="amount negative">- {stats.contact_frequent.total.toFixed(2)} MAD</p>
            </>
          ) : <p className="empty">{t("noData")}</p>}
        </div>

        <div className="stat-card">
          <h3>{t("totalBalance")}</h3>
          <p className="amount positive">{totalSolde.toFixed(2)} MAD</p>
        </div>

        <div className="stat-card">
          <h3>{t("averageBalance")}</h3>
          <p className="amount positive">{averageSolde.toFixed(2)} MAD</p>
        </div>

        <div className="stat-card">
          <h3>{t("totaldeposit")}</h3>
          <p className="amount positive">{totalDepot.toFixed(2)} MAD</p>
        </div>

        <div className="stat-card">
          <h3>{t("totaltransfer")}</h3>
          <p className="amount negative">{totalVirement.toFixed(2)} MAD</p>
        </div>

        <div className="stat-card">
          <h3>{t("totalretrait")}</h3>
          <p className="amount negative">{totalRetrait.toFixed(2)} MAD</p>
        </div>

        <div className="stat-card">
          <h3>{t("transactionsPerDay")}</h3>
          {transactionsParJourArr.length ? transactionsParJourArr.map((t, i) => (
            <div key={i} className="bar-container">
              <span className="bar-label">{t.date}</span>
              <div className="bar" style={{ width: `${t.nb * 20}px` }}></div>
              <span className="bar-value">{t.nb}</span>
            </div>
          )) : <p className="empty">{t("noData")}</p>}
        </div>
      </div>
    </div>
  );
}
