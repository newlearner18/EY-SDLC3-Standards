import React, { useEffect, useRef, useState } from "react";
import { fetchProducts, updateProductStock } from "./api.js";
import Calculator from "./Calculator.jsx";

export default function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [stockDrafts, setStockDrafts] = useState({});
  const [stockUpdateStates, setStockUpdateStates] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState("products");
  const isMounted = useRef(true);
  const stockUpdateVersion = useRef(0);
  const latestStockUpdates = useRef({});

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      const stockUpdateVersionAtStart = stockUpdateVersion.current;
      try {
        setIsLoading(true);
        const result = await fetchProducts(searchTerm);
        if (isMounted) {
          setProducts(result.map((product) => {
            const latestUpdate = latestStockUpdates.current[product.id];
            return latestUpdate && latestUpdate.version > stockUpdateVersionAtStart
              ? { ...product, stock_quantity: latestUpdate.product.stock_quantity }
              : product;
          }));
          setErrorMessage("");
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error.message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    return () => {
      isMounted = false;
    };
  }, [searchTerm]);

  async function handleStockUpdate(event, product) {
    event.preventDefault();
    const rawQuantity = stockDrafts[product.id] ?? String(product.stock_quantity);
    const quantity = Number(rawQuantity);

    if (rawQuantity === "" || !Number.isInteger(quantity) || quantity < 0) {
      setStockUpdateStates((current) => ({
        ...current,
        [product.id]: { error: "Enter a non-negative whole number." },
      }));
      return;
    }

    setStockUpdateStates((current) => ({
      ...current,
      [product.id]: { isSaving: true },
    }));

    try {
      const updatedProduct = await updateProductStock(product.id, quantity);
      if (isMounted.current) {
        stockUpdateVersion.current += 1;
        latestStockUpdates.current[product.id] = {
          version: stockUpdateVersion.current,
          product: updatedProduct,
        };
        setProducts((current) =>
          current.map((item) => item.id === updatedProduct.id ? updatedProduct : item),
        );
        setStockDrafts((current) => ({
          ...current,
          [product.id]: String(updatedProduct.stock_quantity),
        }));
        setStockUpdateStates((current) => ({
          ...current,
          [product.id]: { success: "Stock quantity updated." },
        }));
      }
    } catch (error) {
      if (isMounted.current) {
        setStockUpdateStates((current) => ({
          ...current,
          [product.id]: { error: error.message },
        }));
      }
    }
  }

  return (
    <main style={{ fontFamily: "Arial, sans-serif", margin: "2rem auto", maxWidth: 900, padding: "0 1rem" }}>
      <h1>Reliance Digital – Store Operations</h1>
      <nav aria-label="Main navigation" style={{ display: "flex", gap: "0.5rem", margin: "1rem 0" }}>
        <button
          type="button"
          aria-pressed={activeView === "products"}
          onClick={() => setActiveView("products")}
        >
          Products
        </button>
        <button
          type="button"
          aria-pressed={activeView === "calculator"}
          onClick={() => setActiveView("calculator")}
        >
          Calculator
        </button>
      </nav>

      {activeView === "calculator" ? (
        <Calculator />
      ) : (
        <>
          <p>Product catalogue and inventory overview</p>

          <label htmlFor="product-search">Search products</label>
          <input
            id="product-search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by product name"
            style={{ display: "block", margin: "0.5rem 0 1.5rem", padding: "0.6rem", width: "min(100%, 360px)" }}
          />

          {isLoading && <p>Loading products...</p>}
          {errorMessage && <p role="alert">{errorMessage}</p>}

          {!isLoading && !errorMessage && (
            <table cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th align="left">Product</th>
                  <th align="left">Category</th>
                  <th align="right">Price (INR)</th>
                  <th align="right">Available stock</th>
                  <th align="left">Update stock</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} style={{ borderTop: "1px solid #ddd" }}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td align="right">{product.price.toLocaleString("en-IN")}</td>
                    <td align="right">{product.stock_quantity}</td>
                    <td>
                      <form onSubmit={(event) => handleStockUpdate(event, product)}>
                        <label htmlFor={`stock-quantity-${product.id}`}>New quantity</label>
                        <input
                          id={`stock-quantity-${product.id}`}
                          type="number"
                          min="0"
                          step="1"
                          required
                          value={stockDrafts[product.id] ?? product.stock_quantity}
                          onChange={(event) => setStockDrafts((current) => ({
                            ...current,
                            [product.id]: event.target.value,
                          }))}
                        />
                        <button
                          type="submit"
                          disabled={stockUpdateStates[product.id]?.isSaving}
                        >
                          {stockUpdateStates[product.id]?.isSaving ? "Updating..." : "Update"}
                        </button>
                        {stockUpdateStates[product.id]?.success && (
                          <p role="status">{stockUpdateStates[product.id].success}</p>
                        )}
                        {stockUpdateStates[product.id]?.error && (
                          <p role="alert">{stockUpdateStates[product.id].error}</p>
                        )}
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!isLoading && !errorMessage && products.length === 0 && <p>No products found.</p>}
        </>
      )}
    </main>
  );
}
