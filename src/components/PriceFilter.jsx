function PriceFilter({ minPrice, maxPrice, priceBounds, onChangeMinPrice, onChangeMaxPrice }) {
    const { min: boundMin, max: boundMax } = priceBounds;

    const handleMinChange = (e) => {
        const value = Math.min(Number(e.target.value), maxPrice - 1)
        onChangeMinPrice(value)
    }

    const handleMaxChange = (e) => {
        const value = Math.max(Number(e.target.value), minPrice + 1)
        onChangeMaxPrice(value)
    }

    const range = boundMax - boundMin || 1
    const minPercent = ((minPrice - boundMin) / range) * 100
    const maxPercent = ((maxPrice - boundMin) / range) * 100

    return (
        <div>
            <h3 className="text-3xl font-semibold">Price Filter</h3>

            <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>Rs. {minPrice}</span>
                <span>Rs. {maxPrice}</span>
            </div>

            <div className="relative h-4 mt-1">
                {/* base track */}
                <div className="absolute w-full h-1 top-1/2 -translate-y-1/2 bg-gray-200 rounded" />
                {/* active track between the two handles */}
                <div
                    className="absolute h-1 top-1/2 -translate-y-1/2 bg-blue-500 rounded"
                    style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
                />

                <input
                    type="range"
                    min={boundMin}
                    max={boundMax}
                    value={minPrice}
                    onChange={handleMinChange}
                    className="price-range-thumb absolute top-1/2 -translate-y-1/2 w-full h-1 m-0"
                    style={{ zIndex: minPrice > boundMax - 10 ? 5 : 3 }}
                    aria-label="Minimum price"
                />
                <input
                    type="range"
                    min={boundMin}
                    max={boundMax}
                    value={maxPrice}
                    onChange={handleMaxChange}
                    className="price-range-thumb absolute top-1/2 -translate-y-1/2 w-full h-1 m-0"
                    style={{ zIndex: 4 }}
                    aria-label="Maximum price"
                />
            </div>
        </div>
    )
}

export default PriceFilter;
