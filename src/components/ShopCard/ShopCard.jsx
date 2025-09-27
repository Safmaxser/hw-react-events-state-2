export default function ShopCard({ product }) {
  return (
    <div className="product-card">
      <h2 className="product-card__title">{product.name}</h2>        
      <h3 className="product-card__color">{product.color}</h3> 
      <img className="product-card__img" src={product.img} />
      <div className="product-card__footer">
        <div className="product-card__price">${product.price}</div>
        <button className="product-card__btn-add" onClick={() => console.log("add")}>
          Add to cart
        </button> 
      </div>
    </div>
  );
}