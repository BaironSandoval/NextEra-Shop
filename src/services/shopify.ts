// src/services/shopify.ts
import axios from "axios";

const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;

export const fetchProductByHandle = async (handle: string) => {
  const query = `
    query getProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        title
        description
        handle
        images(first: 5) {
          edges {
            node {
              url
              altText
            }
          }
        }
        variants(first: 5) {
          edges {
            node {
              id
              title
              price {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await axios.post(
      `https://${domain}/api/2024-07/graphql.json`,
      {
        query,
        variables: { handle },
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Storefront-Access-Token": token,
        },
      }
    );

    return response.data.data.product;
  } catch (error) {
    console.error("Error al obtener el producto:", error);
    return null;
  }
};

export const fetchAllProducts = async () => {
  const query = `
    query {
      products(first: 10) {
        edges {
          node {
            id
            title
            description
            handle
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await axios.post(
      `https://${domain}/api/2024-07/graphql.json`,
      { query },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Storefront-Access-Token": token,
        },
      }
    );

    return response.data.data.products.edges.map((edge: any) => edge.node);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }
};
