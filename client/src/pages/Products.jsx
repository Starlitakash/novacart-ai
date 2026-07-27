import MainLayout from "@/components/layout/MainLayout";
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
    name: "Gaming Mouse",
    price: "$59",
    image: "https://placehold.co/300x300",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: "$149",
    image: "https://placehold.co/300x300",
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: "$39",
    image: "https://placehold.co/300x300",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: "$129",
    image: "https://placehold.co/300x300",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: "$89",
    image: "https://placehold.co/300x300",
  },
];

const Products = () => {
  return (
    <MainLayout>
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-8 text-4xl font-bold">
            All Products
          </h1>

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
        </div>
      </section>
    </MainLayout>
  );
};

export default Products;