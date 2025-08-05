import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
            <h1 className="text-4xl font-bold text-blue-800 mb-4">Welcome to the React App! ⚛️</h1>
            <p className="text-lg text-gray-700 text-center max-w-xl">
                This is the homepage of our multi-page React app using React Router. Explore different pages to see client-side routing in action!
            </p>

            <section className="mt-10 text-center">
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">🚀 Explore the App</h3>
                <p className="text-gray-600 mb-6">
                    Navigate to the About or User page to see React Router in action!
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                

                    <Link
                        to="/user/1"
                        className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
                    >
                        👤 View User 1
                    </Link>

                    <Link
                        to="/user/2"
                        className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
                    >
                        👤 View User 2
                    </Link>

                    <Link
                        to="/user/3"
                        className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg shadow hover:bg-pink-700 transition"
                    >
                        👤 View User 3
                    </Link>
                </div>
            </section>
        </div>
    );
}
