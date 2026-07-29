import ProductRow from "./ProductRow";

const ProductTable = ({ products ,deleteProduct,editProduct}) => {
    return (
        <div className="bg-white shadow rounded-lg mt-8 overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-4 text-left">Image</th>
                        <th className="p-4 text-left">Name</th>
                        <th className="p-4 text-left">Price</th>
                        <th className="p-4 text-left">Stock</th>
                        <th className="p-4 text-left">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <ProductRow
                            key={product.id}
                            product={product}
                            deleteProduct={deleteProduct}
                            editProduct={editProduct}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;