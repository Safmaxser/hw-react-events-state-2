import ShopCard from "../ShopCard/ShopCard";

export default function CardsView({ products }) {
  return (
    <div className="card-view">
      {products.map((item, index) => (
        <ShopCard key={index} product={item} />
      ))}        
    </div>
  );
}