import style from "../styles/Section.module.css";

export default function Section({ products, error, onDetele }) {
  if (error) {
    return <p className={style["error-message"]}>Erro: {error.message}</p>;
  }
  return (
    <>
      <h1 className={style["products-list-header"]}>Lista de Produtos</h1>

      <div className={style["products-list"]}>
        {products.map((product) => (
          <article key={product.id} className={style["product-card"]}>
            <div className={style["product-image-container"]}>
              <img
                src={product.imgUrl}
                alt={product.name}
                className={style["product-image"]}
              />
            </div>

            <div className={style["product-info"]}>
              <h3
                id={`product-name-${product.id}`}
                className={style["product-name"]}
              >
                {product.name}
              </h3>

              <p className={style["product-description"]}>
                <i>{product.desc}</i>
              </p>
              <span className={style["product-price"]}>R$ {product.price}</span>

              <button
                className={style["delete-button"]}
                onClick={() => onDetele(product.id)}
              >
                Deletar receita
              </button>
            </div>

            <div className={style["product-details"]}>
              <small className={style["product-date"]}>
                Criado em: {product.createdAt}
              </small>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
