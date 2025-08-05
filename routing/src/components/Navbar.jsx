import { NavLink } from 'react-router-dom';

export default function Navbar() {
    const navStyle = ({ isActive }) =>
        `px-4 py-2 font-medium rounded-md transition ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-100'
        }`;

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600">ZenoTech</h1>
                <div className="space-x-4">
                    <NavLink to="/" className={navStyle}>Home</NavLink>
                    <NavLink to="/about" className={navStyle}>About</NavLink>
                    <NavLink to="/user/1" className={navStyle}>User</NavLink>
                    
                </div>
            </div>
        </nav>
    );
}
