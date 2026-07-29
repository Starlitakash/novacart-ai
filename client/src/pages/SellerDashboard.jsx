import React from 'react'
import { useState } from "react";
import DashboardCard from "../components/seller/DashboardCard";
import ProductTable from "../components/seller/ProductTable";
import AddProductForm from "../components/seller/AddProductForm";


const SellerDashboard = () => {

    const [editingProduct, setEditingProduct] = useState(null);

    const editProduct = (product) => {
    console.log("Inside SellerDashboard", product);
    setEditingProduct(product);
};

    const [products, setProducts] = useState([
        {
            id: 1,
            image: "https://via.placeholder.com/60",
            name: "Wireless Headphones",
            price: 99,
            stock: 15,
        },
        {
            id: 2,
            image: "https://via.placeholder.com/60",
            name: "Gaming Mouse",
            price: 49,
            stock: 30,
        },
        {
            id: 3,
            image: "https://via.placeholder.com/60",
            name: "Mechanical Keyboard",
            price: 79,
            stock: 12,
        },
    ]);

    const deleteProduct = (id) => {
        const updatedProducts = products.filter(
            (product) => product.id !== id
        );

        setProducts(updatedProducts);
    };
    const addProduct = (newProduct) => {

        setProducts([...products, newProduct]);

    };


    return (
        <>
            <div className="max-w-7xl mx-auto p-6">

                <h1 className="text-3xl font-bold mb-8">
                    Seller Dashboard
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <DashboardCard
                        title="Products"
                        value={25}
                    />

                    <DashboardCard
                        title="Orders"
                        value={12}
                    />

                    <DashboardCard
                        title="Revenue"
                        value="$3,240"
                    />

                </div>

            </div>
            <ProductTable
                products={products}
                deleteProduct={deleteProduct}
                editProduct={editProduct}
            />

            <AddProductForm
                addProduct={addProduct}
                editingProduct={editingProduct}
            />
        </>
    );
};

export default SellerDashboard;