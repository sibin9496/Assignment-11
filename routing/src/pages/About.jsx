export default function About() {
    return (
        <div className="text-gray-800">
            <h1 className="text-4xl font-bold text-center text-purple-700 mb-6">📘 About ZenoTech App</h1>

            <div className="max-w-3xl mx-auto text-lg text-gray-700 space-y-6">
                <p>
                    ZenoTech is a sample React application created to demonstrate the core features of React Router DOM, such as routing, dynamic URL parameters, and 404 error handling. It uses the JSONPlaceholder API to fetch and display dynamic user data.
                </p>

                <p>
                    The app is fully styled using Tailwind CSS, ensuring a modern and responsive layout across all devices. It includes reusable components like a navbar, pages for navigation, and smart loading/error handling on the user page.
                </p>

                <p>
                    This project can be a great starting point for building larger-scale applications like blog platforms, admin dashboards, CRMs, or even e-commerce frontends. The routing structure and component organization follow best practices in React development.
                </p>

                <div className="bg-purple-100 border-l-4 border-purple-500 text-purple-700 p-4 rounded-md shadow-sm">
                    <p><strong>Key Concepts Demonstrated:</strong></p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Component-based architecture</li>
                        <li>Route-based navigation</li>
                        <li>Dynamic routing using URL parameters</li>
                        <li>REST API integration</li>
                        <li>Loading and error states</li>
                    </ul>
                </div>

                <p>
                    Whether you're just getting started with React or brushing up on React Router, ZenoTech gives you a real-world template to work with.
                </p>
            </div>
        </div>
    );
}
