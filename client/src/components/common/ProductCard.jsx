import { Link } from "react-router-dom";

const ProductCard = ({ id, image, name, price })=> {
  return (
    <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
      <img
        src={image}
        alt={name}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold">{name}</h2>

        <p className="mt-2 text-gray-600">{price}</p>

        <Link
  to={`/products/${id}`}
  className="mt-4 block w-full rounded-md bg-black py-2 text-center text-white hover:bg-gray-800"
>
  View Product
</Link>
      </div>
    </div>
  );
};

export default ProductCard;