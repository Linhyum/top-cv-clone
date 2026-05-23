import { useState, useEffect } from 'react';
import { Card, Row, Col, Table, Tag, Progress, Skeleton, Avatar, Empty } from 'antd';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import {
    Users,
    Building2,
    Briefcase,
    FileText,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Eye,
    UserCheck,
    Clock,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    Calendar,
    Activity,
    Zap,
    Target,
    Award,
    RefreshCw,
} from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';
import { getAdminStats } from '../../config/adminRequest';

dayjs.extend(relativeTime);
dayjs.locale('vi');

function AdminDashboard() {
    const [loading, setLoading] = useState(true);
    const [dashboardData, setDashboardData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await getAdminStats();
            console.log('Admin stats response:', response);
            setDashboardData(response.metadata);
        } catch (error) {
            console.error('Error fetching admin dashboard:', error);
            setError(error.response?.data?.message || error.message || 'Lỗi kết nối server');
        } finally {
            setLoading(false);
        }
    };

    const formatMoney = (amount) => {
        if (amount >= 1000000000) return (amount / 1000000000).toFixed(1) + 'B';
        if (amount >= 1000000) return (amount / 1000000).toFixed(0) + 'M';
        if (amount >= 1000) return (amount / 1000).toFixed(0) + 'K';
        return new Intl.NumberFormat('vi-VN').format(amount);
    };

    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num?.toLocaleString('vi-VN') || '0';
    };

    const getRelativeTime = (date) => {
        return dayjs(date).fromNow();
    };

    // Extract data from API response
    const stats = dashboardData?.stats || {};
    const quickStats = dashboardData?.quickStats || {};
    const weeklyRevenue = dashboardData?.weeklyRevenue || [];
    const recentActivities = dashboardData?.recentActivities || [];
    const topEmployers = dashboardData?.topEmployers || [];

    // Calculate total weekly revenue
    const totalWeeklyRevenue = weeklyRevenue.reduce((sum, item) => sum + (item.amount || 0), 0);

    if (loading) {
        return (
            <div className="space-y-6 p-2">
                <Skeleton active paragraph={{ rows: 2 }} />
                <div className="grid grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton.Button key={i} active block style={{ height: 140 }} />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
                <div className="text-6xl">⚠️</div>
                <h2 className="text-xl font-semibold text-gray-700">Không thể tải dữ liệu</h2>
                <p className="text-gray-500">{error}</p>
                <button
                    onClick={fetchDashboard}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-all"
                >
                    <RefreshCw size={16} />
                    Thử lại
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Xin chào, Admin! 👋</h1>
                    <p className="text-gray-500 mt-1">Đây là tổng quan hoạt động của hệ thống hôm nay.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchDashboard}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
                    >
                        <RefreshCw size={16} />
                        Làm mới
                    </button>
                    <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-4 py-2 rounded-xl shadow-sm">
                        <Calendar size={16} />
                        <span>{dayjs().format('dddd, DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Users Card */}
                <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white shadow-lg shadow-blue-500/30">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                    <div className="relative">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                <Users size={24} />
                            </div>
                            <div
                                className={`flex items-center gap-1 text-sm px-2 py-1 rounded-full ${
                                    stats.userGrowth >= 0 ? 'bg-white/20' : 'bg-red-400/30'
                                }`}
                            >
                                {stats.userGrowth >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                <span>{Math.abs(stats.userGrowth || 0)}%</span>
                            </div>
                        </div>
                        <p className="text-blue-100 text-sm mb-1">Tổng người dùng</p>
                        <p className="text-3xl font-bold">{formatNumber(stats.totalUsers)}</p>
                    </div>
                </div>

                {/* Employers Card */}
                <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-5 text-white shadow-lg shadow-emerald-500/30">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                    <div className="relative">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                <Building2 size={24} />
                            </div>
                            <div className="flex items-center gap-1 text-sm bg-white/20 px-2 py-1 rounded-full">
                                <Briefcase size={14} />
                                <span>{stats.activeJobs || 0} tin</span>
                            </div>
                        </div>
                        <p className="text-emerald-100 text-sm mb-1">Nhà tuyển dụng</p>
                        <p className="text-3xl font-bold">{formatNumber(stats.totalEmployers)}</p>
                    </div>
                </div>

                {/* Jobs Card */}
                <div className="relative overflow-hidden bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg shadow-violet-500/30">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                    <div className="relative">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                <Briefcase size={24} />
                            </div>
                            <div
                                className={`flex items-center gap-1 text-sm px-2 py-1 rounded-full ${
                                    stats.jobGrowth >= 0 ? 'bg-white/20' : 'bg-red-400/30'
                                }`}
                            >
                                {stats.jobGrowth >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                <span>{Math.abs(stats.jobGrowth || 0)}%</span>
                            </div>
                        </div>
                        <p className="text-violet-100 text-sm mb-1">Tin tuyển dụng</p>
                        <p className="text-3xl font-bold">{formatNumber(stats.totalJobs)}</p>
                    </div>
                </div>

                {/* Revenue Card */}
                <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-5 text-white shadow-lg shadow-amber-500/30">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                    <div className="relative">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                <DollarSign size={24} />
                            </div>
                            <div
                                className={`flex items-center gap-1 text-sm px-2 py-1 rounded-full ${
                                    stats.revenueGrowth >= 0 ? 'bg-white/20' : 'bg-red-400/30'
                                }`}
                            >
                                {stats.revenueGrowth >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                <span>{Math.abs(stats.revenueGrowth || 0)}%</span>
                            </div>
                        </div>
                        <p className="text-amber-100 text-sm mb-1">Doanh thu tháng</p>
                        <p className="text-3xl font-bold">{formatMoney(stats.monthlyRevenue || 0)}</p>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    {
                        icon: <Clock size={20} />,
                        label: 'Chờ duyệt',
                        value: quickStats.pendingApproval || 0,
                        color: 'text-amber-600 bg-amber-50',
                    },
                    {
                        icon: <UserCheck size={20} />,
                        label: 'Mới hôm nay',
                        value: quickStats.newToday || 0,
                        color: 'text-blue-600 bg-blue-50',
                    },
                    {
                        icon: <Zap size={20} />,
                        label: 'Đang hoạt động',
                        value: quickStats.activeNow || 0,
                        color: 'text-emerald-600 bg-emerald-50',
                    },
                    {
                        icon: <Target size={20} />,
                        label: 'Ứng tuyển tháng',
                        value: quickStats.completedThisMonth || 0,
                        color: 'text-violet-600 bg-violet-50',
                    },
                ].map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color}`}>
                                {item.icon}
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">{formatNumber(item.value)}</p>
                                <p className="text-xs text-gray-500">{item.label}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-gray-900">Doanh thu tuần này</h3>
                            <p className="text-sm text-gray-500">Tổng: {formatMoney(totalWeeklyRevenue)}đ</p>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreHorizontal size={20} className="text-gray-400" />
                        </button>
                    </div>
                    {weeklyRevenue.length > 0 ? (
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={weeklyRevenue} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.9} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
                                    <YAxis
                                        stroke="#9ca3af"
                                        fontSize={12}
                                        tickFormatter={(value) => {
                                            if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
                                            if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                                            return value;
                                        }}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            border: '1px solid #e5e7eb',
                                            borderRadius: 12,
                                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                        }}
                                        formatter={(value) => [
                                            `${new Intl.NumberFormat('vi-VN').format(value)}đ`,
                                            'Doanh thu',
                                        ]}
                                        labelFormatter={(label) => `Ngày: ${label}`}
                                    />
                                    <Bar
                                        dataKey="amount"
                                        fill="url(#colorRevenue)"
                                        radius={[6, 6, 0, 0]}
                                        maxBarSize={50}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <Empty description="Chưa có dữ liệu doanh thu" />
                    )}
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-gray-900">Hoạt động gần đây</h3>
                        <Activity size={18} className="text-gray-400" />
                    </div>
                    {recentActivities.length > 0 ? (
                        <div className="space-y-4 max-h-[280px] overflow-y-auto">
                            {recentActivities.slice(0, 8).map((activity, index) => (
                                <div key={activity.id || index} className="flex items-center gap-3">
                                    {activity.avatar ? (
                                        <Avatar src={activity.avatar} size={40} className="flex-shrink-0">
                                            {activity.name?.charAt(0)}
                                        </Avatar>
                                    ) : (
                                        <div
                                            className={`w-10 h-10 ${activity.color} rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                                        >
                                            {activity.name?.charAt(0) || '?'}
                                        </div>
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">{activity.title}</p>
                                        <p className="text-xs text-gray-500 truncate">{activity.name}</p>
                                    </div>
                                    <span className="text-xs text-gray-400 flex-shrink-0">
                                        {getRelativeTime(activity.time)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <Empty description="Chưa có hoạt động" />
                    )}
                </div>
            </div>

            {/* Top Employers */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center">
                            <Award size={20} className="text-white" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900">Top nhà tuyển dụng</h3>
                            <p className="text-sm text-gray-500">Hoạt động tích cực nhất tháng này</p>
                        </div>
                    </div>
                    <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Xem tất cả →</button>
                </div>
                {topEmployers.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <th className="pb-4">Công ty</th>
                                    <th className="pb-4">Ngành nghề</th>
                                    <th className="pb-4 text-center">Tin đăng</th>
                                    <th className="pb-4 text-center">Lượt xem</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {topEmployers.map((employer, index) => (
                                    <tr key={employer._id || index} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4">
                                            <div className="flex items-center gap-3">
                                                {employer.logo ? (
                                                    <Avatar
                                                        src={`${import.meta.env.VITE_API_URL}/uploads/${employer.logo}`}
                                                        size={40}
                                                        className="rounded-xl"
                                                    >
                                                        {employer.name?.charAt(0)}
                                                    </Avatar>
                                                ) : (
                                                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-sm font-bold">
                                                        {employer.name?.charAt(0) || '?'}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-medium text-gray-900">{employer.name}</p>
                                                    <p className="text-xs text-gray-500">#{index + 1} trong tháng</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4">
                                            <Tag color="blue" className="rounded-full">
                                                {employer.industry || 'Chưa phân loại'}
                                            </Tag>
                                        </td>
                                        <td className="py-4 text-center">
                                            <span className="font-semibold text-gray-900">{employer.jobs || 0}</span>
                                        </td>
                                        <td className="py-4 text-center">
                                            <span className="text-gray-600">
                                                {(employer.views || 0).toLocaleString()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <Empty description="Chưa có dữ liệu nhà tuyển dụng" />
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;
