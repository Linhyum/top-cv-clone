import { User, Briefcase, FileText, LogOut, MessageCircle, Heart } from 'lucide-react';
import { Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';

function SideBar() {
    const navigate = useNavigate();
    const location = useLocation();

    const { dataUser } = useStore();

    const menuItems = [
        {
            key: '/user/profile',
            icon: <User className="w-4 h-4" />,
            label: 'Hồ sơ của tôi',
        },
        {
            key: '/user/applied-jobs',
            icon: <Briefcase className="w-4 h-4" />,
            label: 'Việc làm ứng tuyển',
        },
        {
            key: '/user/my-cv',
            icon: <FileText className="w-4 h-4" />,
            label: 'CV của tôi',
        },
        {
            key: '/user/messager',
            icon: <MessageCircle className="w-4 h-4" />,
            label: 'Tin nhắn',
        },
        {
            key: '/user/favourite',
            icon: <Heart className="w-4 h-4" />,
            label: 'Yêu thích',
        },
        {
            key: 'logout',
            icon: <LogOut className="w-4 h-4" />,
            label: 'Đăng xuất',
            danger: true,
        },
    ];

    const handleMenuClick = ({ key }) => {
        if (key === 'logout') {
            // Xử lý đăng xuất
            console.log('Logout clicked');
            navigate('/login');
        } else {
            navigate(key);
        }
    };

    return (
        <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 shadow-sm overflow-y-auto z-40">
            {/* User info */}
            <div className="p-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-lg">
                        {dataUser?.fullName?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{dataUser?.fullName}</p>
                        <p className="text-xs text-gray-500 truncate">{dataUser?.email}</p>
                    </div>
                </div>
            </div>

            {/* Menu */}
            <Menu
                mode="inline"
                selectedKeys={[location.pathname]}
                onClick={handleMenuClick}
                items={menuItems}
                className="border-none mt-2"
                style={{ fontWeight: 500 }}
            />
        </aside>
    );
}

export default SideBar;
