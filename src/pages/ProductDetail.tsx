import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductByHandle } from "../services/shopify";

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

  if (loading) return <p className="loading">Cargando producto...</p>;
  if (!product) return <p>Producto no encontrado</p>;

  const image = product.images.edges[0]?.node.url;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <img src={image} alt={product.title} className="detail-image" />
        <div className="detail-content">
          <h2>{product.title}</h2>
          <p className="detail-description">{product.description}</p>

          <h3>Variantes disponibles</h3>
          <ul>
            {product.variants.edges.map(({ node }) => (
              <li key={node.id}>
                {node.title} — <strong>{node.price.amount} {node.price.currencyCode}</strong>
              </li>
            ))}
          </ul>

          <Link to="/" className="btn-back">
            ← Volver al catálogo
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
