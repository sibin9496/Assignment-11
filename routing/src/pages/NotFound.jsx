import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="text-center">
            <h2 className="text-4xl font-bold text-red-500 mb-2">404 - Page Not Found</h2>
            <p className="mb-4">Oops! This route doesn’t exist.</p>
            <Link to="/" className="text-blue-600 underline">Back to Home</Link>
        </div>
    );
}
