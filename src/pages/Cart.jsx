import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartProvider";
import { drinks } from "../data/drinks";


function Cart() {
    const {
        cartItems,
        incrementCartItem,
        decrementCartItem,
        removeFromCart,
        updateCartItemDrink,
        getLineTotal,
        cartTotal,
    } = useContext(CartContext)

    const onChangeDrink = (productId, e) => {
        const drinkId = e.target.value;
        const drink = drinkId === "" ? null : drinks.find(d => d.id === Number(drinkId));
        updateCartItemDrink(productId, drink);
    }

    if (cartItems.length === 0) {
        return (
            <div className="p-6 text-center space-y-3">
                <h1 className="text-3xl font-semibold">Your cart is empty</h1>
                <Link to="/collection" className="text-blue-500 underline">Browse the collection</Link>
            </div>
        )
    }

    return (
        <div className="p-4 max-w-3xl mx-auto space-y-4">
            <h1 className="text-3xl font-bold">Cart Items</h1>

            <div className="space-y-3">
                {cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4 border rounded-xl p-3">
                        <img src={item.image} alt="" className="w-20 h-20 object-cover rounded-lg" />

                        <div className="flex-1">
                            <Link to={`/collection/${item.id}`} className="font-semibold text-lg hover:underline">
                                {item.title}
                            </Link>
                            <p className="text-gray-600">Rs. {item.price}</p>

                            <div className="mt-2">
                                <label className="text-sm text-gray-500 mr-2">Add a drink:</label>
                                <select
                                    value={item.drink ? item.drink.id : ""}
                                    onChange={(e) => onChangeDrink(item.id, e)}
                                    className="border rounded px-2 py-1 text-sm"
                                >
                                    <option value="">None</option>
                                    {drinks.map(drink => (
                                        <option key={drink.id} value={drink.id}>
                                            {drink.name} (+Rs. {drink.price})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => decrementCartItem(item.id)}
                                className="w-8 h-8 flex items-center justify-center border rounded-md text-lg font-semibold hover:bg-gray-100"
                                aria-label={`Decrease quantity of ${item.title}`}
                            >
                                -
                            </button>
                            <span className="min-w-6 text-center font-semibold">{item.quantity}</span>
                            <button
                                type="button"
                                onClick={() => incrementCartItem(item.id)}
                                className="w-8 h-8 flex items-center justify-center border rounded-md text-lg font-semibold hover:bg-gray-100"
                                aria-label={`Increase quantity of ${item.title}`}
                            >
                                +
                            </button>
                        </div>

                        <p className="w-28 text-right font-semibold">Rs. {getLineTotal(item)}</p>

                        <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 font-semibold"
                            aria-label={`Remove ${item.title} from cart`}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className="flex justify-end items-center gap-4 border-t pt-4">
                <span className="text-xl font-semibold">Total: Rs. {cartTotal}</span>
            </div>
        </div>
    )
}

export default Cart;
