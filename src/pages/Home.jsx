import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="text-center py-16 space-y-4">
            <h1 className="text-5xl font-bold">Welcome to FastFood</h1>
            <p className="text-gray-600 text-lg">
                Burgers, pizzas, and more — browse the full menu and order your favorites.
            </p>
            <Link
                to="/collection"
                className="inline-block mt-4 bg-blue-500 text-white rounded-md px-6 py-3 font-semibold hover:bg-blue-600"
            >
                Browse Collection
            </Link>
        </div>
    )
}

export default Home;
