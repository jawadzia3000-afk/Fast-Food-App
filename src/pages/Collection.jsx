import { useContext, useState } from "react";
import ProductListing from "../components/ProductListing";
import CategoryFilter from "../components/CategoryFilter";
import RatingFilter from "../components/RatingFilter";
import PriceFilter from "../components/PriceFilter";
import { getVisibleProducts } from "../data/product-filter";
import { products as allProducts } from "../data/products";
import { CartContext } from "../context/CartProvider";

const priceBounds = {
  min: Math.min(...allProducts.map(p => p.price)),
  max: Math.max(...allProducts.map(p => p.price)),
}

function Collection() {
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedRating, setSelectedRating] = useState("")
  const [minPrice, setMinPrice] = useState(priceBounds.min)
  const [maxPrice, setMaxPrice] = useState(priceBounds.max)

  const { cartItems, addToCart, incrementCartItem, decrementCartItem } = useContext(CartContext);

  const getQuantity = (productId) =>
    cartItems.find(item => item.id === productId)?.quantity || 0

  const onAddToCart = (product) => addToCart(product, 1)
  const onIncrement = (product) => incrementCartItem(product.id)
  const onDecrement = (product) => decrementCartItem(product.id)

  const onChangeCategoryHandler = (category, isChecked) => {
    if (isChecked) {
      setSelectedCategories([...selectedCategories, category])
    } else {
      setSelectedCategories(selectedCategories.filter(c => c !== category))
    }
  }

  const onChangeRatingHandler = (rating) => {
    setSelectedRating(prevRating => (prevRating === rating ? "" : rating))
  }

  const onChangeMinPrice = (value) => {
    setMinPrice(value)
  }

  const onChangeMaxPrice = (value) => {
    setMaxPrice(value)
  }

  const onClearFilters = () => {
    setSelectedCategories([])
    setSelectedRating("")
    setMinPrice(priceBounds.min)
    setMaxPrice(priceBounds.max)
  }

  const products = getVisibleProducts(selectedCategories, selectedRating, minPrice, maxPrice)

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onClearFilters}
          className="border border-gray-300 rounded-full px-4 py-2 font-semibold hover:bg-gray-100"
        >
          Clear
        </button>
      </div>

      <div className="grid grid-cols-12 gap-2">
        {/* filters  */}
        <div className="col-span-2 border p-3 space-y-3">
          <CategoryFilter
            selectedCategories={selectedCategories}
            onChangeCategoryHandler={onChangeCategoryHandler}
          />

          <RatingFilter
            selectedRating={selectedRating}
            onChangeRating={onChangeRatingHandler}
          />

          <PriceFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            priceBounds={priceBounds}
            onChangeMinPrice={onChangeMinPrice}
            onChangeMaxPrice={onChangeMaxPrice}
          />
        </div>

        {/* products listing  */}
        <div className="col-span-10">
          <ProductListing
            products={products}
            getQuantity={getQuantity}
            onAddToCart={onAddToCart}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
          />
        </div>
      </div>
    </div>
  )
}

export default Collection;
