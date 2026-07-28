const CartItem = ({ item, increaseQuantity, decreaseQuantity, removeItem }) => {
    return (
        <div className="flex items-center justify-between border rounded-lg p-4 shadow-sm">

            <div className="flex items-center gap-4">

                <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-lg object-cover"
                />

                <div>
                    <h2 className="text-xl font-semibold">
                        {item.name}
                    </h2>

                    <p className="text-gray-600">
                        Price: ${item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-2">

                        <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="bg-gray-300 px-3 py-1 rounded"
                        >
                            -
                        </button>

                        <span className="font-medium">
                            {item.quantity}
                        </span>

                        <button
                            onClick={() => increaseQuantity(item.id)}
                            className="bg-green-500 text-white px-3 py-1 rounded"
                        >
                            +
                        </button>

                    </div>
                </div>

            </div>

            <button
                onClick={() => removeItem(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
                Remove
            </button>
        </div>
    );
};

export default CartItem;