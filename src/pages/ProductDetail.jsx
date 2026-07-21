import { useParams } from "react-router-dom"
import { products } from "../data/products"
import { useContext, useState } from "react"
import { CartContext } from "../context/CartProvider"


function ProductDetail() {
    const { id } = useParams()

    let [quantity, setQuantity] = useState(1)
    const { addToCart } = useContext(CartContext)

    const product = products.find(product => product.id === +id)

    if (!product) {
        return <h1> Oops! Page not found</h1>
    }

    return (
        <div>
            <h1> Product Detail</h1>
            <h2>Title: {product.title} </h2>
            <h2>Description: {product.description} </h2>
            <img src={product.image} width="300" />
            <hr />
            <div className="p-3">
                <button className="border p-2" onClick={() => setQuantity(q => q + 1)}>+</button>
                {quantity}
                <button className="border p-2" disabled={quantity === 1} onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
            </div>
            <button onClick={() => addToCart(product, quantity)} className="border border-blue-600 p-3 mx-3 hover:bg-blue-200 cursor-pointer">Add to Cart</button>
            <p className="text-sm text-gray-500 mx-3">You can add an optional drink for this item from the Cart page.</p>
        </div>
    )
}

export default ProductDetail;
