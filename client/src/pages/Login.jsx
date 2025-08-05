import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate(); // ✅ React Router hook

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('token', data.token); // ✅ Store token
                setMessage('Login successful');
                navigate('/projects'); // ✅ Redirect to /projects
            } else {
                setMessage(data.error || 'Login failed');
            }
        } catch (error) {
            setMessage('An error occurred');
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-base-200 px-4">
            <form onSubmit={handleLogin} className="bg-white shadow p-6 rounded w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>
                <input
                    type="email"
                    className="input input-bordered w-full mb-4"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    className="input input-bordered w-full mb-4"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button className="btn btn-primary w-full">Login</button>
                {message && <p className="mt-4 text-center text-red-600">{message}</p>}
            </form>
        </div>
    );
}
