const ProductRow = ({ product, deleteProduct, editProduct }) => {
    return (
        <tr className="border-b">
            <td className="p-4">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-14 rounded"
                />
            </td>

            <td className="p-4">{product.name}</td>

            <td className="p-4">${product.price}</td>

            <td className="p-4">{product.stock}</td>

            <td className="p-4">


                <button
                    onClick={() => deleteProduct(product.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                >
                    Delete
                </button>
                <button
                    onClick={() => {
                        console.log("Button clicked");
                        editProduct(product);
                    }}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                    Edit
                </button>
            </td>
        </tr>
    );
};

export default ProductRow;