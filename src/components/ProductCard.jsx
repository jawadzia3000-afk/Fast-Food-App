import { useNavigate } from "react-router-dom";

function ProductCard(props) {
    const { product, quantity, onAddToCart, onIncrement, onDecrement } = props;
    const navigate = useNavigate();

    const goToDetail = () => {
        navigate(`/collection/${product.id}`);
    };

    // Stop the click from bubbling up to the card's navigate handler
    const stopAndRun = (handler) => (e) => {
        e.stopPropagation();
        handler();
    };

    return (
        <div
            onClick={goToDetail}
            className="max-w-sm border border-gray-300 shadow rounded-xl cursor-pointer hover:shadow-md transition-shadow"
        >
            <img src={product.image} alt="" className="w-100 h-72 object-cover rounded-t-xl" />
            <div className="min-h-40 p-3">
                <h3 className="text-3xl font-semibold">{product.title}</h3>
                <p>{product.description}</p>
                <p className="bg-blue-300">Rating {product.rating}</p>
                <h3 className="text-2xl"> Rs. {product.price}</h3>

                {quantity > 0 ? (
                    <div className="flex items-center gap-3 mt-2">
                        <button
                            type="button"
                            onClick={stopAndRun(() => onDecrement(product))}
                            className="w-8 h-8 flex items-center justify-center border rounded-md text-lg font-semibold hover:bg-gray-100"
                            aria-label={`Decrease quantity of ${product.title}`}
                        >
                            -
                        </button>
                        <span className="min-w-6 text-center font-semibold">{quantity}</span>
                        <button
                            type="button"
                            onClick={stopAndRun(() => onIncrement(product))}
                            className="w-8 h-8 flex items-center justify-center border rounded-md text-lg font-semibold hover:bg-gray-100"
                            aria-label={`Increase quantity of ${product.title}`}
                        >
                            +
                        </button>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={stopAndRun(() => onAddToCart(product))}
                        className="mt-2 w-full bg-blue-500 text-white rounded-md py-2 font-semibold hover:bg-blue-600"
                    >
                        Add to Cart
                    </button>
                )}
            </div>
        </div>
    )
}

export default ProductCard;
