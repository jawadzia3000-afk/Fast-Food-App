import { products } from "./products"

export const getVisibleProducts = (selectedCategories, selectedRating, minPrice, maxPrice) => {
    let filterProducts = products;

    if (selectedCategories.length > 0) {
        filterProducts = filterProducts.filter(product => selectedCategories.includes(product.category))
    }

    if (selectedRating) {
        filterProducts = filterProducts.filter(p => p.rating >= selectedRating)
    }

    if (minPrice !== "" && minPrice !== undefined && minPrice !== null) {
        filterProducts = filterProducts.filter(p => p.price >= Number(minPrice))
    }

    if (maxPrice !== "" && maxPrice !== undefined && maxPrice !== null) {
        filterProducts = filterProducts.filter(p => p.price <= Number(maxPrice))
    }

    return filterProducts
}
