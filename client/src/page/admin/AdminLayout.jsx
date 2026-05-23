import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

function AdminLayout() {
    return (
        <div className="flex min-h-screen bg-[#f8fafc]">
            <AdminSidebar />
            <main className="flex-1 p-8 overflow-auto">
                <div className="">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default AdminLayout;
