import { useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import "./Aide.css";

export default function Aide({ darkMode, toggleDarkMode }) {
  const { t } = useTranslation(); 

  const [openSections, setOpenSections] = useState({
    Comptes: false,
    Transactions: false,
    Sécurité: false,
    "Historique & Statistiques": false,
  });

  const [openQuestions, setOpenQuestions] = useState({});

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleQuestion = (question) => {
    setOpenQuestions((prev) => ({ ...prev, [question]: !prev[question] }));
  };

  const [contact, setContact] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const API = "http://localhost:3001/messages";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API, {
        ...contact,
        statut: "en_attente",
        date_creation: new Date().toISOString(),
      });
      setSuccess(t("messageSent"));
      setContact({ nom: "", email: "", sujet: "", message: "" });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setSuccess(t("sendError"));
    }
  };

  const faqData = [
    {
      section: t("Comptes"),
      questions: [
        { q: t("faq.accounts.consult"), a: t("faq.accounts.consultAnswer") },
        { q: t("faq.accounts.types"), a: t("faq.accounts.typesAnswer") },
        { q: t("faq.accounts.rib"), a: t("faq.accounts.ribAnswer") },
      ],
    },
    {
      section: t("Transactions"),
      questions: [
        { q: t("faq.transactions.deposit"), a: t("faq.transactions.depositAnswer") },
        { q: t("faq.transactions.cancel"), a: t("faq.transactions.cancelAnswer") },
        { q: t("faq.transactions.limits"), a: t("faq.transactions.limitsAnswer") },
        { q: t("faq.transactions.transfer"), a: t("faq.transactions.transferAnswer") },
      ],
    },
    {
      section: t("Sécurité"),
      questions: [
        { q: t("faq.security.secure"), a: t("faq.security.secureAnswer") },
        { q: t("faq.security.suspect"), a: t("faq.security.suspectAnswer") },
        { q: t("faq.security.protect"), a: t("faq.security.protectAnswer") },
      ],
    },
    {
      section: t("Historique & Statistiques"),
      questions: [
        { q: t("faq.history.view"), a: t("faq.history.viewAnswer") },
        { q: t("faq.history.autoUpdate"), a: t("faq.history.autoUpdateAnswer") },
        { q: t("faq.history.export"), a: t("faq.history.exportAnswer") },
      ],
    },
  ];

  const lightIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none"></svg>;
  const darkIcon = <svg width="32" height="32" viewBox="0 0 24 24" fill="none"></svg>;

  return (
    <div className="aide-container">
      <div className="theme-icon" onClick={toggleDarkMode}>
        {darkMode ? darkIcon : lightIcon}
      </div>

      <div className="card faq-card">
        <h2>{t("faqTitle")}</h2>
        <p>{t("faqSubtitle")}</p>
        {faqData.map((section) => {
          const isOpen = openSections[section.section];
          return (
            <div key={section.section} className="faq-section">
              <h3 onClick={() => toggleSection(section.section)}>
                {section.section} <span>{isOpen ? "-" : "+"}</span>
              </h3>
              {isOpen && (
                <ul className="faq-questions">
                  {section.questions.map((item, idx) => {
                    const isQOpen = openQuestions[item.q];
                    return (
                      <li key={idx}>
                        <p className="question" onClick={() => toggleQuestion(item.q)}>
                          {item.q} <span>{isQOpen ? "-" : "+"}</span>
                        </p>
                        {isQOpen && <p className="answer">{item.a}</p>}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <div className="card support-card">
  <h2>{t("supportTitle")}</h2>

  <div className="support-item phone">
    <div className="icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.0497 6C15.0264 6.19057 15.924 6.66826 16.6277 7.37194C17.3314 8.07561 17.8091 8.97326 17.9997 9.95M14.0497 2C16.0789 2.22544 17.9713 3.13417 19.4159 4.57701C20.8606 6.01984 21.7717 7.91101 21.9997 9.94M10.2266 13.8631C9.02506 12.6615 8.07627 11.3028 7.38028 9.85323C7.32041 9.72854 7.29048 9.66619 7.26748 9.5873C7.18576 9.30695 7.24446 8.96269 7.41447 8.72526C7.46231 8.65845 7.51947 8.60129 7.63378 8.48698C7.98338 8.13737 8.15819 7.96257 8.27247 7.78679C8.70347 7.1239 8.70347 6.26932 8.27247 5.60643C8.15819 5.43065 7.98338 5.25585 7.63378 4.90624L7.43891 4.71137C6.90747 4.17993 6.64174 3.91421 6.35636 3.76987C5.7888 3.4828 5.11854 3.4828 4.55098 3.76987C4.2656 3.91421 3.99987 4.17993 3.46843 4.71137L3.3108 4.86901C2.78117 5.39863 2.51636 5.66344 2.31411 6.02348C2.08969 6.42298 1.92833 7.04347 1.9297 7.5017C1.93092 7.91464 2.01103 8.19687 2.17124 8.76131C3.03221 11.7947 4.65668 14.6571 7.04466 17.045C9.43264 19.433 12.295 21.0575 15.3284 21.9185C15.8928 22.0787 16.1751 22.1588 16.588 22.16C17.0462 22.1614 17.6667 22 18.0662 21.7756C18.4263 21.5733 18.6911 21.3085 19.2207 20.7789L19.3783 20.6213C19.9098 20.0898 20.1755 19.8241 20.3198 19.5387C20.6069 18.9712 20.6069 18.3009 20.3198 17.7333C20.1755 17.448 19.9098 17.1822 19.3783 16.6508L19.1835 16.4559C18.8339 16.1063 18.6591 15.9315 18.4833 15.8172C17.8204 15.3862 16.9658 15.3862 16.3029 15.8172C16.1271 15.9315 15.9523 16.1063 15.6027 16.4559C15.4884 16.5702 15.4313 16.6274 15.3644 16.6752C15.127 16.8453 14.7828 16.904 14.5024 16.8222C14.4235 16.7992 14.3612 16.7693 14.2365 16.7094C12.7869 16.0134 11.4282 15.0646 10.2266 13.8631Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <span>{t("supportPhone")}</span>
  </div>

  <div className="support-item email">
    <div className="icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.5 18L14.8571 12M9.14286 12L2.50003 18M2 7L10.1649 12.7154C10.8261 13.1783 11.1567 13.4097 11.5163 13.4993C11.8339 13.5785 12.1661 13.5785 12.4837 13.4993C12.8433 13.4097 13.1739 13.1783 13.8351 12.7154L22 7M6.8 20H17.2C18.8802 20 19.7202 20 20.362 19.673C20.9265 19.3854 21.3854 18.9265 21.673 18.362C22 17.7202 22 16.8802 22 15.2V8.8C22 7.11984 22 6.27976 21.673 5.63803C21.3854 5.07354 20.9265 4.6146 20.362 4.32698C19.7202 4 18.8802 4 17.2 4H6.8C5.11984 4 4.27976 4 3.63803 4.32698C3.07354 4.6146 2.6146 5.07354 2.32698 5.63803C2 6.27976 2 7.11984 2 8.8V15.2C2 16.8802 2 17.7202 2.32698 18.362C2.6146 18.9265 3.07354 19.3854 3.63803 19.673C4.27976 20 5.11984 20 6.8 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <span>{t("supportEmail")}</span>
  </div>

  <div className="support-item hours">
    <div className="icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 6V12L16 14M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <span>{t("supportHours")}</span>
  </div>
</div>


      <div className="card contact-form">
        <h3>{t("contactUs")}</h3>
        {success && <p className="success">{success}</p>}
        <form onSubmit={handleSubmit}>
          <input type="text" name="nom" placeholder={t("yourName")} value={contact.nom} onChange={handleChange} required />
          <input type="email" name="email" placeholder={t("yourEmail")} value={contact.email} onChange={handleChange} required />
          <input type="text" name="sujet" placeholder={t("subject")} value={contact.sujet} onChange={handleChange} required />
          <textarea name="message" placeholder={t("describeProblem")} value={contact.message} onChange={handleChange} required />
          <button type="submit">{t("sendMessage")}</button>
        </form>
      </div>
    </div>
  );
}
