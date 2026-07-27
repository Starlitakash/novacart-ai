import { useParams } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$99",
    image: "https://placehold.co/500x500",
    description:
      "Premium wireless headphones with active noise cancellation.",
  },
  {
    id: 2,
    name: "Gaming Mouse",
    price: "$59",
    image: "https://placehold.co/500x500",
    description:
      "Ergonomic gaming mouse with customizable RGB lighting.",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: "$149",
    image: "https://placehold.co/500x500",
    description:
      "Track your health, fitness, and notifications on the go.",
  },
];

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <MainLayout>
        <h1 className="p-10 text-3xl font-bold">
          Product Not Found
        </h1>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <section className="py-10">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg"
          />

          <div>
            <h1 className="text-4xl font-bold">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-semibold">
              {product.price}
            </p>

            <p className="mt-6 text-gray-600">
              {product.description}
            </p>

            <button className="mt-8 rounded-md bg-black px-6 py-3 text-white">
              Add to Cart
            </button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default ProductDetails;