import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
// import AdminDashboard from '../pages/AdminDashboard'; // future step

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            {/* <Route path="/admin" element={<AdminDashboard />} /> */}
        </Routes>
    );
}
