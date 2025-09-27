import ShopItem from "../ShopItem/ShopItem";

export default function ListView({ products }) {
  return (
    <div className="list-view">
      {products.map((item, index) => (
        <ShopItem key={index} product={item} />
      ))}        
    </div>
  );
}