function CartSummary({ cartCount, cartTotal }) {

    return (
        <div className="flex items-center gap-3 border rounded-full px-4 py-2 shadow-sm w-fit ml-auto">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.977-4.756 2.531-7.331.129-.598-.34-1.169-.964-1.169H5.25M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
            </svg>
            <span className="font-semibold">Cart</span>
            <span className="bg-blue-500 text-white rounded-full min-w-6 h-6 flex items-center justify-center text-sm px-1">
                {cartCount}
            </span>
            {cartTotal > 0 && (
                <span className="text-sm text-gray-600">Rs. {cartTotal}</span>
            )}
        </div>
    )
}

export default CartSummary;
