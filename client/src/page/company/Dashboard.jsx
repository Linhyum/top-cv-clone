import { useState, useEffect } from 'react';
import { Card, Row, Col, Progress, Table, Tag, Skeleton, Avatar, Empty } from 'antd';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import {
    Users,
    FileText,
    Briefcase,
    Eye,
    CheckCircle,
    Clock,
    XCircle,
    Calendar,
    Wallet,
    RefreshCw,
    TrendingUp,
    UserCheck,
} from 'lucide-react';
import dayjs from 'dayjs';
import { getDashboardStats } from '../../config/companyRequest';

function Dashboard() {
    const [loading, setLoading] = useState(true);
    const [dashboardData, setDashboardData] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        setLoading(true);
        try {
            const response = await getDashboardStats();
            if (response.success) {
                setDashboardData(response.data);
            }
        } catch (error) {
            console.error('Error fetching dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatMoney = (amount) => {
        return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
    };

    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num?.toLocaleString('vi-VN') || '0';
    };

    // Stats cards data
    const stats = dashboardData
        ? [
              {
                  title: 'Tổng CV nhận được',
                  value: dashboardData.stats.totalApplications,
                  icon: <FileText size={24} />,
                  color: 'from-blue-500 to-blue-600',
                  bgLight: 'bg-blue-50',
              },
              {
                  title: 'Tin tuyển dụng',
                  value: dashboardData.stats.totalJobs,
                  subValue: `${dashboardData.stats.activeJobs} đang tuyển`,
                  icon: <Briefcase size={24} />,
                  color: 'from-emerald-500 to-emerald-600',
                  bgLight: 'bg-emerald-50',
              },
              {
                  title: 'Lượt xem tin',
                  value: dashboardData.stats.totalViews,
                  icon: <Eye size={24} />,
                  color: 'from-purple-500 to-purple-600',
                  bgLight: 'bg-purple-50',
              },
              {
                  title: 'Số dư ví',
                  value: formatMoney(dashboardData.stats.walletBalance),
                  isText: true,
                  icon: <Wallet size={24} />,
                  color: 'from-amber-500 to-amber-600',
                  bgLight: 'bg-amber-50',
              },
          ]
        : [];

    // CV status pie chart data
    const cvStatusData = dashboardData
        ? [
              { name: 'Chờ xem xét', value: dashboardData.stats.pendingApplications, color: '#faad14' },
              { name: 'Đang phỏng vấn', value: dashboardData.stats.interviewApplications, color: '#1890ff' },
              {
                  name: 'Đã xử lý',
                  value: Math.max(
                      0,
                      dashboardData.stats.totalApplications -
                          dashboardData.stats.pendingApplications -
                          dashboardData.stats.interviewApplications,
                  ),
                  color: '#52c41a',
              },
          ]
        : [];

    // Trend data from API (7 ngày gần đây)
    const trendData = dashboardData?.trendData || [];

    // Recent applications
    const recentApplications =
        dashboardData?.recentApplications?.map((app, index) => ({
            key: app._id || index,
            name: app.userId?.fullName || app.cvId?.profile?.fullName || 'N/A',
            avatar: app.userId?.avatar,
            position: app.jobId?.title || 'N/A',
            date: dayjs(app.createdAt).format('DD/MM/YYYY'),
            status: app.status,
        })) || [];

    // Upcoming interviews
    const upcomingInterviews =
        dashboardData?.upcomingInterviews?.map((app, index) => ({
            key: app._id || index,
            candidate: app.userId?.fullName || 'N/A',
            avatar: app.userId?.avatar,
            position: app.jobId?.title || 'N/A',
            time: app.interview?.scheduledAt ? dayjs(app.interview.scheduledAt).format('HH:mm - DD/MM/YYYY') : 'N/A',
            type: app.interview?.type === 'online' ? 'Online' : 'Offline',
        })) || [];

    const statusConfig = {
        pending: { color: 'gold', text: 'Chờ xem xét', icon: <Clock size={12} /> },
        reviewing: { color: 'blue', text: 'Đang xem xét', icon: <Eye size={12} /> },
        accepted: { color: 'green', text: 'Đã chấp nhận', icon: <CheckCircle size={12} /> },
        rejected: { color: 'red', text: 'Từ chối', icon: <XCircle size={12} /> },
        interview: { color: 'purple', text: 'Phỏng vấn', icon: <Calendar size={12} /> },
    };

    const applicationColumns = [
        {
            title: 'Ứng viên',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <div className="flex items-center gap-2">
                    <Avatar size={36} src={record.avatar} className="bg-gradient-to-br from-blue-400 to-blue-600">
                        {text?.charAt(0)}
                    </Avatar>
                    <span className="font-medium text-gray-700">{text}</span>
                </div>
            ),
        },
        {
            title: 'Vị trí',
            dataIndex: 'position',
            key: 'position',
            render: (text) => <span className="text-gray-600">{text}</span>,
        },
        {
            title: 'Ngày ứng tuyển',
            dataIndex: 'date',
            key: 'date',
            render: (text) => <span className="text-gray-500 text-sm">{text}</span>,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const config = statusConfig[status] || statusConfig.pending;
                return (
                    <Tag color={config.color} className="flex items-center gap-1 w-fit px-2 py-0.5">
                        {config.icon}
                        {config.text}
                    </Tag>
                );
            },
        },
    ];

    const interviewColumns = [
        {
            title: 'Ứng viên',
            dataIndex: 'candidate',
            key: 'candidate',
            render: (text, record) => (
                <div className="flex items-center gap-2">
                    <Avatar size={36} src={record.avatar} className="bg-gradient-to-br from-purple-400 to-purple-600">
                        {text?.charAt(0)}
                    </Avatar>
                    <span className="font-medium text-gray-700">{text}</span>
                </div>
            ),
        },
        {
            title: 'Vị trí',
            dataIndex: 'position',
            key: 'position',
        },
        {
            title: 'Thời gian',
            dataIndex: 'time',
            key: 'time',
            render: (text) => (
                <span className="flex items-center gap-1 text-blue-600 font-medium">
                    <Calendar size={14} />
                    {text}
                </span>
            ),
        },
        {
            title: 'Hình thức',
            dataIndex: 'type',
            key: 'type',
            render: (type) => (
                <Tag color={type === 'Online' ? 'blue' : 'green'} className="font-medium">
                    {type}
                </Tag>
            ),
        },
    ];

    // Loading state
    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <Row gutter={[16, 16]}>
                    {[1, 2, 3, 4].map((i) => (
                        <Col xs={24} sm={12} lg={6} key={i}>
                            <Skeleton.Button active block style={{ height: 140 }} />
                        </Col>
                    ))}
                </Row>
                <Skeleton active paragraph={{ rows: 8 }} />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <TrendingUp className="text-emerald-500" size={28} />
                        Tổng quan
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">Xem thống kê hoạt động tuyển dụng của công ty</p>
                </div>
                <button
                    onClick={fetchDashboard}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
                >
                    <RefreshCw size={16} />
                    Làm mới
                </button>
            </div>

            {/* Stats Cards */}
            <Row gutter={[16, 16]}>
                {stats.map((stat, index) => (
                    <Col xs={24} sm={12} lg={6} key={index}>
                        <Card className="hover:shadow-lg transition-all border-0 shadow-md rounded-2xl overflow-hidden">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm mb-2">{stat.title}</p>
                                    <p className="text-3xl font-bold text-gray-800">
                                        {stat.isText ? stat.value : formatNumber(stat.value)}
                                    </p>
                                    {stat.subValue && (
                                        <p className="text-sm text-emerald-500 mt-1 flex items-center gap-1">
                                            <UserCheck size={14} />
                                            {stat.subValue}
                                        </p>
                                    )}
                                </div>
                                <div
                                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}
                                >
                                    {stat.icon}
                                </div>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Charts Row */}
            <Row gutter={[16, 16]}>
                {/* Trend Chart */}
                <Col xs={24} lg={16}>
                    <Card
                        title={
                            <div className="flex items-center gap-2">
                                <TrendingUp size={18} className="text-blue-500" />
                                <span>Xu hướng CV & Lượt xem (7 ngày)</span>
                            </div>
                        }
                        className="shadow-md border-0 rounded-2xl h-full"
                    >
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorCv" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                                    <YAxis stroke="#9ca3af" fontSize={12} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            border: '1px solid #e5e7eb',
                                            borderRadius: 12,
                                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="cv"
                                        name="CV nhận"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorCv)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="views"
                                        name="Lượt xem"
                                        stroke="#10b981"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorViews)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

                {/* Pie Chart */}
                <Col xs={24} lg={8}>
                    <Card
                        title={
                            <div className="flex items-center gap-2">
                                <FileText size={18} className="text-purple-500" />
                                <span>Trạng thái CV</span>
                            </div>
                        }
                        className="shadow-md border-0 rounded-2xl h-full"
                    >
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={cvStatusData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {cvStatusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-2 mt-4">
                            {cvStatusData.map((item, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <span className="text-gray-600 text-sm">{item.name}</span>
                                    </div>
                                    <span className="font-semibold text-gray-800">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Tables Row */}
            <Row gutter={[16, 16]}>
                {/* Recent Applications */}
                <Col xs={24} lg={14}>
                    <Card
                        title={
                            <div className="flex items-center gap-2">
                                <Users size={18} className="text-blue-500" />
                                <span>CV ứng tuyển gần đây</span>
                            </div>
                        }
                        className="shadow-md border-0 rounded-2xl"
                    >
                        {recentApplications.length > 0 ? (
                            <Table
                                columns={applicationColumns}
                                dataSource={recentApplications}
                                pagination={false}
                                size="small"
                            />
                        ) : (
                            <Empty description="Chưa có CV ứng tuyển" />
                        )}
                    </Card>
                </Col>

                {/* Upcoming Interviews */}
                <Col xs={24} lg={10}>
                    <Card
                        title={
                            <div className="flex items-center gap-2">
                                <Calendar size={18} className="text-purple-500" />
                                <span>Lịch phỏng vấn sắp tới</span>
                            </div>
                        }
                        className="shadow-md border-0 rounded-2xl"
                    >
                        {upcomingInterviews.length > 0 ? (
                            <Table
                                columns={interviewColumns}
                                dataSource={upcomingInterviews}
                                pagination={false}
                                size="small"
                            />
                        ) : (
                            <Empty description="Chưa có lịch phỏng vấn" />
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
}

export default Dashboard;
