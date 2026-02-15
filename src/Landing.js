import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Landing.css";

const CAROUSEL_SLIDES = [
  {
    img: "/images/carousel1.png",
    type: "hero",
    titleKey: "landingHeroTitle",
    titleHighlightKey: "landingHeroTitleHighlight",
    subtitleKey: "landingHeroSubtitle",
    buttonKey: "landingStartNow",
    buttonAction: "inscription",
  },
  {
    img: "/images/carousel2.png",
    type: "hero",
    titleKey: "landingHeroTitle",
    titleHighlightKey: "landingHeroTitleHighlight",
    subtitleKey: "landingCarouselParagraph2",
    buttonKey: "landingStartNow",
    buttonAction: "inscription",
  },
];

export default function Landing({ darkMode, toggleDarkMode }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const LANGUAGES = [
    { code: "fr", labelKey: "languageFr" },
    { code: "en", labelKey: "languageEn" },
    { code: "ar", labelKey: "languageAr" },
  ];

  return (
    <div className="Landing">
      <header className="Landing-header">
        <h1 className="Landing-logo">MyBank</h1>
        <div className="Landing-header-actions">
          <select
            className="Landing-lang-select"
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
          <button
            className="Landing-btn-connect"
            onClick={() => navigate("/login")}
          >
            {t("signIn")}
          </button>
        </div>
      </header>

      <main className="Landing-main">
        <section className="Landing-hero-carousel">
          <div className="Landing-carousel-slides">
            {CAROUSEL_SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className={`Landing-carousel-slide ${idx === currentSlide ? "active" : ""}`}
                style={{
                  backgroundImage: `url(${slide.img})`,
                  display: idx === currentSlide ? "flex" : "none",
                }}
              >
                <div className="Landing-carousel-overlay">
                  {slide.type === "hero" && (
                    <div className="Landing-hero-content">
                      <h2 className="Landing-hero-title">
                        {t(slide.titleKey)}<span className="highlight">{t(slide.titleHighlightKey)}</span>
                      </h2>
                      <p className="Landing-hero-subtitle">{t(slide.subtitleKey)}</p>
                      <button
                        className="Landing-btn-primary"
                        onClick={() => navigate(slide.buttonAction === "inscription" ? "/inscription" : "/login")}
                      >
                        {t(slide.buttonKey)} →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="Landing-carousel-dots">
            {CAROUSEL_SLIDES.map((_, idx) => (
              <button
                key={idx}
                className={`Landing-carousel-dot ${idx === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </section>

        <section id="features" className="Landing-features">
          <h2 className="Landing-features-title">{t("landingFeaturesTitle")}</h2>
          <p className="Landing-features-subtitle">{t("landingFeaturesSubtitle")}</p>
          <div className="Landing-features-grid">
            <div className="Landing-feature-card">
              <div className="Landing-feature-icon">🛡️</div>
              <h3>{t("landingFeatureSecurity")}</h3>
              <p>{t("landingFeatureSecurityDesc")}</p>
            </div>
            <div className="Landing-feature-card">
              <div className="Landing-feature-icon">📱</div>
              <h3>{t("landingFeatureAccessible")}</h3>
              <p>{t("landingFeatureAccessibleDesc")}</p>
            </div>
            <div className="Landing-feature-card">
              <div className="Landing-feature-icon">📈</div>
              <h3>{t("landingFeatureStats")}</h3>
              <p>{t("landingFeatureStatsDesc")}</p>
            </div>
            <div className="Landing-feature-card">
              <div className="Landing-feature-icon">⚡</div>
              <h3>{t("landingFeatureInstant")}</h3>
              <p>{t("landingFeatureInstantDesc")}</p>
            </div>
            <div className="Landing-feature-card">
              <div className="Landing-feature-icon">💳</div>
              <h3>{t("landingFeatureMultiAccount")}</h3>
              <p>{t("landingFeatureMultiAccountDesc")}</p>
            </div>
            <div className="Landing-feature-card">
              <div className="Landing-feature-icon">📊</div>
              <h3>{t("landingFeatureTools")}</h3>
              <p>{t("landingFeatureToolsDesc")}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
