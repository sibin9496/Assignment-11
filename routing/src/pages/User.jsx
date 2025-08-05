import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';


export default function User() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setUser(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    

    if (loading) return <p className="text-blue-500">Loading user data...</p>;

    if (!user) return <p className="text-red-500">User not found.</p>;

    return (
        <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-blue-700">👤 User Details</h2>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> <a className="text-blue-500 underline" href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>

            <div className="mt-4">
                <h3 className="text-lg font-semibold">🏠 Address</h3>
                <p>{user.address.street}, {user.address.suite}</p>
                <p>{user.address.city} - {user.address.zipcode}</p>
                <p><strong>Geo:</strong> {user.address.geo.lat}, {user.address.geo.lng}</p>
            </div>

            <div className="mt-4">
                <h3 className="text-lg font-semibold">🏢 Company</h3>
                <p><strong>Name:</strong> {user.company.name}</p>
                <p><strong>CatchPhrase:</strong> {user.company.catchPhrase}</p>
                <p><strong>BS:</strong> {user.company.bs}</p>
            </div>
        </div>
    );
}
