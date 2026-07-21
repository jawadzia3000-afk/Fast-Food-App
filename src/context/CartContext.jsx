import { createContext, useContext, useState } from "react";
import { products as allProducts } from "../data/products";

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState({});

    const onAddToCart = (productId) => {
        setCart(prevCart => ({ ...prevCart, [productId]: 1 }));
    };

    const onIncrement = (productId) => {
        setCart(prevCart => ({
            ...prevCart,
            [productId]: (prevCart[productId] || 0) + 1,
        }));
    };

    const onDecrement = (productId) => {
        setCart(prevCart => {
            const currentQty = prevCart[productId] || 0;

            if (currentQty <= 1) {
                const updatedCart = { ...prevCart };
                delete updatedCart[productId];
                return updatedCart;
            }

            return { ...prevCart, [productId]: currentQty - 1 };
        });
    };

    const onRemoveFromCart = (productId) => {
        setCart(prevCart => {
            const updatedCart = { ...prevCart };
            delete updatedCart[productId];
            return updatedCart;
        });
    };

    const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

    const cartTotal = Object.entries(cart).reduce((sum, [productId, qty]) => {
        const product = allProducts.find(p => p.id === Number(productId));
        return sum + (product ? product.price * qty : 0);
    }, 0);

    const cartItems = Object.entries(cart)
        .map(([productId, qty]) => {
            const product = allProducts.find(p => p.id === Number(productId));
            return product ? { ...product, quantity: qty } : null;
        })
        .filter(Boolean);

    const value = {
        cart,
        cartItems,
        cartCount,
        cartTotal,
        onAddToCart,
        onIncrement,
        onDecrement,
        onRemoveFromCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
