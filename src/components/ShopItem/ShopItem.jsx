export default function ShopItem({ product }) {
  return (
    <div className="product-item">
      <img className="product-item__img" src={product.img} />
      <h2 className="product-item__title">{product.name}</h2>
      <h3 className="product-item__color">{product.color}</h3> 
      <div className="product-item__price">${product.price}</div>
      <button className="product-item__btn-add" onClick={() => console.log("add")}>
        Add to cart
      </button> 
    </div>
  );
}