import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    ClipboardList,
    Users,
    Wrench,
    Store as StoreIcon,
    Settings
} from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Sidebar from '../../components/layout/Sidebar';
import Navbar from '../../components/layout/Navbar';

// Import Admin Pages
import ADashboard from './ADashboard';
import ManageBooking from './ManageBooking';
import MechanicProfile from './mechanicPages/MechanicProfile';
import SingleMechanic from './mechanicPages/SingleMechanic';
import AddItem from '../store/AddItem';
import InventorySection from '../store/InventorySection';
import UsersDetails from './adminComponent/UsersDetails';

const AdminLayoutModern = () => {
    const location = useLocation();

    // Define Sidebar Items
    const sidebarItems = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
        { icon: ClipboardList, label: "Manage Bookings", path: "/admin/managebooking" },
        { icon: Users, label: "Users", path: "/admin/users" },
        { icon: Wrench, label: "Mechanics", path: "/admin/mechanics" },
        { icon: StoreIcon, label: "Inventory", path: "/admin/inventory" },
        { icon: Settings, label: "Settings", path: "/admin/settings" },
    ];

    // Generate Breadcrumbs based on path
    const getBreadcrumbs = () => {
        const pathSegments = location.pathname.split('/').filter(Boolean);
        // Capitalize first letter
        return pathSegments.map(segment => segment.charAt(0).toUpperCase() + segment.slice(1));
    };

    const sidebarContent = <Sidebar menuItems={sidebarItems} />;

    const navbarContent = (
        <Navbar
            breadcrumbs={getBreadcrumbs()}
            user={{
                name: "Admin User",
                role: "Administrator",
                avatar: "https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff",
                status: "online"
            }}
            notifications={[
                { title: "New booking request", time: "5 min ago", read: false },
                { title: "System update completed", time: "1 hour ago", read: true }
            ]}
            searchEnabled={true}
        />
    );

    return (
        <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
            <Routes>
                <Route path="dashboard" element={<ADashboard />} />
                <Route path="manageBooking" element={<ManageBooking />} />
                <Route path="mechanics">
                    <Route index element={<MechanicProfile />} />
                    <Route path=":userId" element={<SingleMechanic />} />
                </Route>
                <Route path="additem" element={<AddItem />} />
                <Route path="inventory" element={<InventorySection />} />
                <Route path="users" element={<UsersDetails />} />
            </Routes>
        </MainLayout>
    );
};

export default AdminLayoutModern;
