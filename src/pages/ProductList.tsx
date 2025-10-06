import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAllProducts } from "../services/shopify";
import { useTranslation } from "react-i18next";

interface Product {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: { edges: { node: { url: string; altText?: string } }[] };
}

export default function ProductList() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  useEffect(() => {
    const fetchAll = async () => {
      const results = await fetchAllProducts();
      setProducts(results);
      setLoading(false);
    };
    fetchAll();
  }, []);

  if (loading) return <p className="loading">{t("loadingProducts")}</p>;

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div className="catalog-container">
      <h1 className="catalog-title">{t("catalogTitle")}</h1>

      <div className="product-grid">
        {currentProducts.map((product) => {
          const image = product.images.edges[0]?.node.url;
          return (
            <div key={product.id} className="product-card">
              <img
                src={image}
                alt={product.images.edges[0]?.node.altText || product.title}
                className="product-image"
              />
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-description">
                  {product.description.slice(0, 80)}...
                </p>
                <Link to={`/producto/${product.handle}`} className="btn-detail">
                  {t("viewDetail")}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          {t("previous")}
        </button>

        <span>
          {t("page")} {currentPage} {t("of")} {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          {t("next")}
        </button>
      </div>
    </div>
  );
}
