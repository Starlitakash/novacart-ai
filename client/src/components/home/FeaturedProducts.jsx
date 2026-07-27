import ProductCard from "@/components/common/ProductCard";
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$99",
    image: "https://placehold.co/300x300",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "$149",
    image: "https://placehold.co/300x300",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: "$59",
    image: "https://placehold.co/300x300",
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: "$39",
    image: "https://placehold.co/300x300",
  },
];

const FeaturedProducts = () => {
  return (
   <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
  {products.map((product) => (
    <ProductCard
      key={product.id}
      id={product.id}
      image={product.image}
      name={product.name}
      price={product.price}
    />
  ))}
</div>
  );
};

export default FeaturedProducts;