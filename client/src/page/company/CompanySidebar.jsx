import { BarChart3, Building2, FileText, Briefcase, LogOut, ChevronLeft, Wallet } from 'lucide-react';
import { Menu, Avatar, Tag } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getMyCompany } from '../../config/companyRequest';

function CompanySidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);
    const [companyData, setCompanyData] = useState({
        name: 'Công ty',
        logo: null,
        email: '',
    });

    // Fetch company data on mount
    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const response = await getMyCompany();
                if (response.success && response.data) {
                    setCompanyData({
                        name: response.data.companyName || 'Công ty',
                        logo: response.data.companyLogo,
                        email: response.data.companyEmail,
                    });
                }
            } catch (error) {
                console.error('Error fetching company:', error);
            }
        };
        fetchCompany();
    }, []);

    const menuItems = [
        {
            key: '/company',
            icon: <BarChart3 className="w-5 h-5" />,
            label: 'Thống kê',
        },
        {
            key: '/company/info',
            icon: <Building2 className="w-5 h-5" />,
            label: 'Thông tin công ty',
        },
        {
            key: '/company/cv-management',
            icon: <FileText className="w-5 h-5" />,
            label: 'Quản lý CV',
        },
        {
            key: '/company/jobs',
            icon: <Briefcase className="w-5 h-5" />,
            label: 'Quản lý tin tuyển dụng',
        },
        {
            key: '/company/messager',
            icon: <Briefcase className="w-5 h-5" />,
            label: 'Quản lý tin nhắn',
        },
        {
            key: '/company/wallet',
            icon: <Wallet className="w-5 h-5" />,
            label: (
                <span className="flex items-center gap-2">
                    Ví & Nạp tiền
                    <Tag color="gold" className="text-xs px-1">
                        HOT
                    </Tag>
                </span>
            ),
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            icon: <LogOut className="w-5 h-5" />,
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
        <aside
            className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 shadow-lg z-40 transition-all duration-300 ${
                collapsed ? 'w-20' : 'w-64'
            }`}
        >
            {/* Logo & Company Name */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-blue-700">
                <div className="flex items-center gap-3 overflow-hidden">
                    <Avatar size={40} className="bg-white text-blue-600 font-bold flex-shrink-0" src={companyData.logo}>
                        {companyData.name?.charAt(0)}
                    </Avatar>
                    {!collapsed && (
                        <div className="min-w-0">
                            <p className="text-white font-semibold truncate text-sm">{companyData.name}</p>
                            <p className="text-blue-200 text-xs truncate">Nhà tuyển dụng</p>
                        </div>
                    )}
                </div>
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="text-white/80 hover:text-white p-1 rounded transition-colors"
                >
                    <ChevronLeft className={`w-5 h-5 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
                </button>
            </div>

            {/* Navigation Menu */}
            <div className="py-4">
                <Menu
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    onClick={handleMenuClick}
                    items={menuItems}
                    inlineCollapsed={collapsed}
                    className="border-none"
                    style={{ fontWeight: 500 }}
                />
            </div>

            {/* Footer */}
            {!collapsed && (
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400 text-center">© 2024 JobFinder</div>
                </div>
            )}
        </aside>
    );
}

export default CompanySidebar;
