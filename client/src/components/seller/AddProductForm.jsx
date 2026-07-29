import { useState, useEffect } from "react";

const AddProductForm = ({ addProduct, editingProduct }) => {

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [image, setImage] = useState("");

    useEffect(() => {
        if (editingProduct) {
            setName(editingProduct.name);
            setPrice(editingProduct.price);
            setStock(editingProduct.stock);
            setImage(editingProduct.image);
        }
    }, [editingProduct]);

    const handleSubmit = (e) => {

        e.preventDefault();

        if (name.trim() === "") {
            alert("Product name is required");
            return;
        }

        if (Number(price) <= 0) {
            alert("Price must be greater than 0");
            return;
        }

        if (Number(stock) < 0) {
            alert("Stock cannot be negative");
            return;
        }

        if (image.trim() === "") {
            alert("Image URL is required");
            return;
        }
        const newProduct = {
            id: Date.now(),
            name,
            price: Number(price),
            stock: Number(stock),
            image,
        };

        addProduct(newProduct);

        // Clear Form
        setName("");
        setPrice("");
        setStock("");
        setImage("");
    };

    return (
        <div className="bg-white shadow-md rounded-lg p-6 mt-8">

            <h2 className="text-2xl font-bold mb-6">
                Add Product
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border rounded-lg p-3 mb-4"
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border rounded-lg p-3 mb-4"
                />

                <input
                    type="number"
                    placeholder="Stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full border rounded-lg p-3 mb-4"
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full border rounded-lg p-3 mb-4"
                />

                <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-lg"
                >
                    Add Product
                </button>

            </form>

        </div>
    );
};

export default AddProductForm;