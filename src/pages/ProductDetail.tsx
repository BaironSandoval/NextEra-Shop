import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductByHandle } from "../services/shopify";
import { useTranslation } from "react-i18next";

interface Product {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: { edges: { node: { url: string; altText?: string } }[] };
  variants: {
    edges: {
      node: { id: string; title: string; price: { amount: string; currencyCode: string } };
    }[];
  };
}

const ProductDetail: React.FC = () => {
  const { t } = useTranslation();
  const { handle } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      if (handle) {
        const data = await fetchProductByHandle(handle);
        setProduct(data);
        setLoading(false);
      }
    };
    getProduct();
  }, [handle]);

  if (loading) return <p className="loading">{t("loadingProduct")}</p>;
  if (!product) return <p>{t("productNotFound")}</p>;

  const image = product.images.edges[0]?.node.url;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <img src={image} alt={product.title} className="detail-image" />
        <div className="detail-content">
          <h2>{product.title}</h2>
          <p className="detail-description">{product.description}</p>

          <h3>{t("variants")}</h3>
          <ul>
            {product.variants.edges.map(({ node }) => (
              <li key={node.id}>
                {node.title} —{" "}
                <strong>
                  {node.price.amount} {node.price.currencyCode}
                </strong>
              </li>
            ))}
          </ul>

          <Link to="/" className="btn-back">
            {t("backToCatalog")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
