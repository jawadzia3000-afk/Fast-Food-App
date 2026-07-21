import { createContext, useState } from "react";

export const CartContext = createContext()

export default function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([])

    const addToCart = (item, quantity = 1) => {
        const cartIndex = cartItems.findIndex(cartItem => cartItem.id === item.id)

        if (cartIndex === -1) {
            setCartItems([...cartItems, { ...item, quantity, drink: null }])
        } else {
            const copyItems = [...cartItems];
            copyItems[cartIndex] = {
                ...copyItems[cartIndex],
                quantity: copyItems[cartIndex].quantity + quantity,
            };

            setCartItems(copyItems)
        }
    }

    const incrementCartItem = (id) => {
        setCartItems(prev => prev.map(cartItem =>
            cartItem.id === id
                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                : cartItem
        ))
    }

    const decrementCartItem = (id) => {
        setCartItems(prev => prev
            .map(cartItem =>
                cartItem.id === id
                    ? { ...cartItem, quantity: cartItem.quantity - 1 }
                    : cartItem
            )
            .filter(cartItem => cartItem.quantity > 0)
        )
    }

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(cartItem => cartItem.id !== id))
    }

    // drink is either a { id, name, price } object, or null for "no drink"
    const updateCartItemDrink = (id, drink) => {
        setCartItems(prev => prev.map(cartItem =>
            cartItem.id === id
                ? { ...cartItem, drink }
                : cartItem
        ))
    }

    const getLineTotal = (cartItem) =>
        (cartItem.price + (cartItem.drink ? cartItem.drink.price : 0)) * cartItem.quantity

    const cartCount = cartItems.reduce((sum, cartItem) => sum + cartItem.quantity, 0)

    const cartTotal = cartItems.reduce((sum, cartItem) => sum + getLineTotal(cartItem), 0)

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            incrementCartItem,
            decrementCartItem,
            removeFromCart,
            updateCartItemDrink,
            getLineTotal,
            cartCount,
            cartTotal,
        }}>
            {children}
        </CartContext.Provider>
    )

}
