import ProductCard from "./ProductCard";


function ProductListing({ products, getQuantity, onAddToCart, onIncrement, onDecrement }) {

    return (
        <div className="grid grid-cols-4 gap-1">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    quantity={getQuantity(product.id)}
                    onAddToCart={onAddToCart}
                    onIncrement={onIncrement}
                    onDecrement={onDecrement}
                />
            ))}
        </div>
    )
}

export default ProductListing;
