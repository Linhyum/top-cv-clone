import {
    BarChart3,
    Building2,
    Users,
    Briefcase,
    LogOut,
    ChevronLeft,
    Package,
    FileText,
    Shield,
    Settings,
    Bell,
    Search,
    Layers,
} from 'lucide-react';
import { Avatar, Badge, Tooltip } from 'antd';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from '../../hooks/useStore';

function AdminSidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);

    const { jobs } = useStore();

    const menuItems = [
        {
            key: '/admin',
            icon: <BarChart3 size={20} />,
            label: 'Tổng quan',
            description: 'Thống kê hệ thống',
        },
        {
            key: '/admin/employers',
            icon: <Building2 size={20} />,
            label: 'Nhà tuyển dụng',
            description: 'Quản lý công ty',
            badge: 3,
        },
        {
            key: '/admin/users',
            icon: <Users size={20} />,
            label: 'Người dùng',
            description: 'Quản lý tài khoản',
        },
        {
            key: '/admin/jobs',
            icon: <Briefcase size={20} />,
            label: 'Tin tuyển dụng',
            description: 'Duyệt và quản lý tin',
            badge:
                jobs.filter((job) => job.status === 'pending').length > 0
                    ? jobs.filter((job) => job.status === 'pending').length
                    : null,
        },
        {
            key: '/admin/industries',
            icon: <Layers size={20} />,
            label: 'Ngành nghề',
            description: 'Quản lý danh mục',
        },
        {
            key: '/admin/packages',
            icon: <Package size={20} />,
            label: 'Gói dịch vụ',
            description: 'Quản lý gói & giá',
        },
        {
            key: '/admin/articles',
            icon: <FileText size={20} />,
            label: 'Bài viết',
            description: 'Quản lý nội dung',
        },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <aside
            className={`${
                collapsed ? 'w-[80px]' : 'w-[280px]'
            } min-h-screen bg-[#0f172a] flex flex-col transition-all duration-300 ease-in-out relative`}
        >
            {/* Toggle Button */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-7 w-6 h-6 bg-[#6366f1] shadow-lg rounded-full flex items-center justify-center hover:bg-[#4f46e5] transition-all z-10 border-2 border-[#0f172a]"
            >
                <ChevronLeft
                    className={`w-3 h-3 text-white transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
                />
            </button>

            {/* Logo Header */}
            <div className={`p-5 ${collapsed ? 'px-4' : ''}`}>
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
                        <Shield className="w-6 h-6 text-white" />
                    </div>
                    {!collapsed && (
                        <div className="overflow-hidden">
                            <h1 className="font-bold text-white text-lg tracking-tight">JobPortal</h1>
                            <p className="text-xs text-slate-500">Admin Dashboard</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Search Bar */}
            {!collapsed && (
                <div className="px-4 mb-2">
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors cursor-pointer">
                        <Search size={16} className="text-slate-500" />
                        <span className="text-sm text-slate-500">Tìm kiếm...</span>
                        <span className="ml-auto text-xs text-slate-600 bg-slate-800 px-1.5 py-0.5 rounded">⌘K</span>
                    </div>
                </div>
            )}

            {/* Menu Label */}
            {!collapsed && (
                <div className="px-5 py-3">
                    <span className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider">
                        Menu chính
                    </span>
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 px-3 space-y-1">
                {menuItems.map((item) => (
                    <Tooltip key={item.key} title={collapsed ? item.label : ''} placement="right">
                        <Link
                            to={item.key}
                            className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative ${
                                isActive(item.key)
                                    ? 'bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white shadow-lg shadow-indigo-500/25'
                                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                            }`}
                        >
                            <span
                                className={`flex-shrink-0 ${
                                    isActive(item.key) ? 'text-white' : 'text-slate-500 group-hover:text-white'
                                }`}
                            >
                                {item.icon}
                            </span>
                            {!collapsed && (
                                <>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-sm">{item.label}</p>
                                        {!isActive(item.key) && (
                                            <p className="text-[11px] text-slate-600 truncate">{item.description}</p>
                                        )}
                                    </div>
                                    {item.badge && (
                                        <span
                                            className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                                                isActive(item.key)
                                                    ? 'bg-white/20 text-white'
                                                    : 'bg-red-500/10 text-red-400'
                                            }`}
                                        >
                                            {item.badge}
                                        </span>
                                    )}
                                </>
                            )}
                            {collapsed && item.badge && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                    {item.badge}
                                </span>
                            )}
                        </Link>
                    </Tooltip>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="p-3 space-y-1">
                {/* Settings */}
                <Tooltip title={collapsed ? 'Cài đặt' : ''} placement="right">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all">
                        <Settings size={20} className="text-slate-500 flex-shrink-0" />
                        {!collapsed && <span className="text-sm font-medium">Cài đặt</span>}
                    </button>
                </Tooltip>

                {/* Logout */}
                <Tooltip title={collapsed ? 'Đăng xuất' : ''} placement="right">
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-all"
                    >
                        <LogOut size={20} className="flex-shrink-0" />
                        {!collapsed && <span className="text-sm font-medium">Đăng xuất</span>}
                    </button>
                </Tooltip>
            </div>

            {/* User Profile Card */}
            <div className={`p-3 border-t border-slate-800 ${collapsed ? 'flex justify-center' : ''}`}>
                {collapsed ? (
                    <Tooltip title="Super Admin" placement="right">
                        <div className="relative">
                            <Avatar size={40} className="bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] cursor-pointer">
                                SA
                            </Avatar>
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#0f172a] rounded-full"></span>
                        </div>
                    </Tooltip>
                ) : (
                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-xl">
                        <div className="relative flex-shrink-0">
                            <Avatar size={44} className="bg-gradient-to-br from-[#6366f1] to-[#8b5cf6]">
                                SA
                            </Avatar>
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#0f172a] rounded-full"></span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-white text-sm truncate">Super Admin</p>
                            <p className="text-xs text-slate-500 truncate">admin@jobportal.vn</p>
                        </div>
                        <button className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors">
                            <Bell size={18} className="text-slate-500" />
                        </button>
                    </div>
                )}
            </div>
        </aside>
    );
}

export default AdminSidebar;
