import React, { useState, useEffect } from "react";
import { Router, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Section from "./components/Section";
import CreateProduct from "./components/Create";

function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [error, setError] = useState(null);
  const [serch, setSerch] = useState("");

  useEffect(() => {
    fetch("https://productapi.shardweb.app/getproducts")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error in request: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setAllProducts(data);
      })
      .catch((err) => {
        setError(err);
      });
  }, []);

  const filteredProducts = allProducts.filter((producst) => {
    return producst.name.toLowerCase().includes(serch.toLowerCase());
  });

  const handleDeleteProduct = (productId) => {
    console.log("Tentando deletar o ID:", productId);
    fetch(`https://productapi.shardweb.app/deleteproducts?id=${productId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: productId }),
    }).then((response) => {
      if (!response.ok) throw new Error(`Error in request: ${response.status}`);

      const updatedProducts = allProducts.filter(
        (products) => products.id !== productId
      );
      setAllProducts(updatedProducts);
    });
  };

  const handleCreateProduct = (newProduct) => {
    console.log("Produto criado");
  };

  return (
    <>
      <Header
        serchValue={serch}
        onChangeSearch={(e) => setSerch(e.target.value)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Section
              products={filteredProducts}
              error={error}
              onDetele={handleDeleteProduct}
            />
          }
        />
        <Route
          path="/create"
          element={<CreateProduct onCreateProduct={handleCreateProduct} />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
