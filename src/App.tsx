import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import "./App.css";
import { useTranslation } from "react-i18next";

function App() {
  const { i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };
  return (
    <BrowserRouter>
      <header className="lang-switcher">
        🌐
        <button
          onClick={() => changeLanguage("es")}
          className={i18n.language === "es" ? "active" : ""}
        >
          ES
        </button>
        <button
          onClick={() => changeLanguage("en")}
          className={i18n.language === "en" ? "active" : ""}
        >
          EN
        </button>
        <button
          onClick={() => changeLanguage("pt")}
          className={i18n.language === "pt" ? "active" : ""}
        >
          PT
        </button>
      </header>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/producto/:handle" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
