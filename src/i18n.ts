import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  es: {
    translation: {
      catalogTitle: "Catálogo de Productos",
      loadingProducts: "Cargando productos...",
      viewDetail: "Ver detalle →",
      previous: "← Anterior",
      next: "Siguiente →",
      page: "Página",
      of: "de",
      backToCatalog: "← Volver al catálogo",
      productNotFound: "Producto no encontrado",
      loadingProduct: "Cargando producto...",
      variants: "Variantes disponibles",
    },
  },
  en: {
    translation: {
      catalogTitle: "Product Catalog",
      loadingProducts: "Loading products...",
      viewDetail: "View details →",
      previous: "← Previous",
      next: "Next →",
      page: "Page",
      of: "of",
      backToCatalog: "← Back to catalog",
      productNotFound: "Product not found",
      loadingProduct: "Loading product...",
      variants: "Available variants",
    },
  },
  pt: {
    translation: {
      catalogTitle: "Catálogo de Produtos",
      loadingProducts: "Carregando produtos...",
      viewDetail: "Ver detalhes →",
      previous: "← Anterior",
      next: "Próximo →",
      page: "Página",
      of: "de",
      backToCatalog: "← Voltar ao catálogo",
      productNotFound: "Produto não encontrado",
      loadingProduct: "Carregando produto...",
      variants: "Variações disponíveis",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "es", // idioma inicial
  fallbackLng: "es",
  interpolation: { escapeValue: false },
});

export default i18n;
