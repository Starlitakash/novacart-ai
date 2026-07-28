const CartSummary = ({ cartItems }) => {

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="mt-10 border rounded-lg p-6 shadow-md">

            <h2 className="text-2xl font-bold mb-4">
                Order Summary
            </h2>

            <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${subtotal}</span>
            </div>

            <div className="flex justify-between mb-6">
                <span>Shipping</span>
                <span>Free</span>
            </div>

            <hr className="mb-6" />

            <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${subtotal}</span>
            </div>

            <button className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800">
                Proceed to Checkout
            </button>

        </div>
    );
};

export default CartSummary;