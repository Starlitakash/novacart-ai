import { useState } from "react";
import CartItem from "../components/cart/CartItem"
import CartSummary from "../components/cart/CartSummary";

const Cart = () => {

    const [cartItems, setCartItems] = useState([
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99,
        quantity: 2,
        image: "https://placehold.co/150x150"
    },
    {
        id: 2,
        name: "Gaming Mouse",
        price: 49,
        quantity: 1,
        image: "https://placehold.co/150x150"
    }
]);

const increaseQuantity = (id) => {

    const updatedCart = cartItems.map((item) => {

        if (item.id === id) {
            return {
                ...item,
                quantity: item.quantity + 1
            };
        }

        return item;
    });

    setCartItems(updatedCart);
};

const decreaseQuantity = (id) => {

    const updatedCart = cartItems.map((item) => {

        if (item.id === id) {

            return {
                ...item,
                quantity: item.quantity > 1
                    ? item.quantity - 1
                    : 1
            };
        }

        return item;
    });

    setCartItems(updatedCart);
};

const removeItem = (id) => {

    const updatedCart = cartItems.filter((item) => item.id !== id);

    setCartItems(updatedCart);

};



    return (
        <div className="max-w-6xl mx-auto px-6 py-10">

            <h1 className="text-3xl font-bold mb-8">
                My Cart
            </h1>

            <div className="space-y-6">

                {cartItems.map((item) => (
                    <CartItem
                        key={item.id}
                        item={item}
                        increaseQuantity={increaseQuantity}
                        decreaseQuantity={decreaseQuantity}
                        removeItem={removeItem}
                    />
                ))}

            </div>

            <CartSummary cartItems={cartItems} />

        </div>
    );
};

export default Cart;