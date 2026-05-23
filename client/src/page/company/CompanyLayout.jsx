import { Outlet } from 'react-router-dom';
import CompanySidebar from './CompanySidebar';

function CompanyLayout() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Main content with sidebar */}
            <div className="flex">
                {/* Sidebar */}
                <CompanySidebar />

                {/* Content area */}
                <main className="flex-1 ml-64 p-6 min-h-screen">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default CompanyLayout;
