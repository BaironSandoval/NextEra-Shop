import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAllProducts } from "../services/shopify";

interface Product {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: { edges: { node: { url: string; altText?: string } }[] };
}

export default function ProductList() {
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

  if (loading) return <p className="loading">Cargando productos...</p>;

  // Calcular índices de paginación
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div className="catalog-container">
      <h1 className="catalog-title">Catálogo de Productos</h1>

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
                  Ver detalle →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controles de paginación */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          ← Anterior
        </button>

        <span>
          Página {currentPage} de {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
}
