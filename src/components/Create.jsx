import React, { useState } from "react";
import { BrowserRouter, Route } from "react-router-dom";
import styles from "../styles/CreateProduct.module.css";

export default function CreateProduct() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !desc || !price || !selectedFile) {
      setError("Por favor, preencha todos os campos.");
      return;
    }

    setError("");

    const reader = new FileReader();
    reader.onload = () => {
      const base64Image = reader.result;

      const newProduct = {
        name: name,
        desc: desc,
        price: price,
        imgUrl: base64Image,
      };

      console.log("Novo Produto Pronto para API:", newProduct);

      // PRÓXIMO PASSO: Em vez do console.log, chamaríamos uma função
      // (ex: props.aoCriarProduto(newProduct)) que viria do App.js.
    };

    reader.onerror = (error) => {
      console.log(`Erro ao ler o arquivo: ${error}`);
      setError("Não foi possível ler o arquivo");
    };

    reader.readAsDataURL(selectedFile);
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.formTitle}>Cadastre Sua Nova Receita</h1>

      <form onSubmit={handleSubmit} className={styles.productForm}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.formLabel}>
            Nome da Receita
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.formInput}
            placeholder="Ex: Pizza Margherita"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="image" className={styles.formLabel}>
            Imagem da Receita
          </label>
          <input
            type="file"
            id="image/png, image/jpeg"
            onChange={handleFileChange}
            className={styles.formInputFile}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="desc" className={styles.formLabel}>
            Descrição
          </label>
          <textarea
            id="desc"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className={styles.formTextarea}
            placeholder="Ex: Molho de tomate fresco, mussarela e manjericão."
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="price" className={styles.formLabel}>
            Preço (R$)
          </label>
          <input
            type="number"
            id="price"
            min="0.01"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={styles.formInput}
            placeholder="Ex: 29.99"
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.submitButton}>
            Salvar Receita
          </button>
        </div>
      </form>
    </div>
  );
}
