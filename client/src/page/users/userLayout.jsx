import { Outlet } from 'react-router-dom';
import Header from '../../components/Header';
import SideBar from './sideBar';

function UserLayout() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white shadow-sm">
                <Header />
            </header>

            {/* Main content with sidebar */}
            <div className="flex">
                {/* Sidebar */}
                <SideBar />

                {/* Content area */}
                <main className="flex-1 ml-64 pt-20 p-6 min-h-screen">
                    <div className="">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}

export default UserLayout;
