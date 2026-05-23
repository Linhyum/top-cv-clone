import { useState, useEffect } from 'react';
import {
    Card,
    Table,
    Tag,
    Button,
    Input,
    Select,
    Dropdown,
    Avatar,
    Skeleton,
    Row,
    Col,
    message,
    Drawer,
    Descriptions,
    Badge,
} from 'antd';
import {
    Search,
    MoreVertical,
    Eye,
    Ban,
    Unlock,
    Mail,
    Phone,
    MapPin,
    Calendar,
    FileText,
    Briefcase,
    User,
    RefreshCw,
    UserCheck,
    UserX,
} from 'lucide-react';
import dayjs from 'dayjs';

function UserManagement() {
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterRole, setFilterRole] = useState('all');
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        setLoading(true);
        setTimeout(() => {
            setUsers([
                {
                    key: '1',
                    _id: '1',
                    fullName: 'Nguyễn Văn A',
                    email: 'nguyenvana@gmail.com',
                    phone: '0901234567',
                    avatar: null,
                    role: 'candidate',
                    status: 'active',
                    totalCVs: 3,
                    totalApplications: 15,
                    address: 'TP. Hồ Chí Minh',
                    createdAt: '2024-01-15',
                    lastLogin: '2024-01-20 14:30',
                },
                {
                    key: '2',
                    _id: '2',
                    fullName: 'Trần Thị B',
                    email: 'tranthib@gmail.com',
                    phone: '0912345678',
                    avatar: 'https://i.pravatar.cc/150?img=5',
                    role: 'candidate',
                    status: 'active',
                    totalCVs: 2,
                    totalApplications: 8,
                    address: 'Hà Nội',
                    createdAt: '2024-01-10',
                    lastLogin: '2024-01-19 09:15',
                },
                {
                    key: '3',
                    _id: '3',
                    fullName: 'Lê Văn C',
                    email: 'levanc@gmail.com',
                    phone: '0923456789',
                    avatar: null,
                    role: 'employer',
                    status: 'active',
                    totalCVs: 0,
                    totalApplications: 0,
                    address: 'Đà Nẵng',
                    createdAt: '2024-01-05',
                    lastLogin: '2024-01-20 11:00',
                },
                {
                    key: '4',
                    _id: '4',
                    fullName: 'Phạm Thị D',
                    email: 'phamthid@gmail.com',
                    phone: '0934567890',
                    avatar: null,
                    role: 'candidate',
                    status: 'banned',
                    totalCVs: 1,
                    totalApplications: 3,
                    address: 'Cần Thơ',
                    createdAt: '2023-12-20',
                    lastLogin: '2024-01-01 08:00',
                },
                {
                    key: '5',
                    _id: '5',
                    fullName: 'Hoàng Văn E',
                    email: 'hoangvane@gmail.com',
                    phone: '0945678901',
                    avatar: 'https://i.pravatar.cc/150?img=8',
                    role: 'admin',
                    status: 'active',
                    totalCVs: 0,
                    totalApplications: 0,
                    address: 'TP. Hồ Chí Minh',
                    createdAt: '2023-11-01',
                    lastLogin: '2024-01-20 16:45',
                },
            ]);
            setLoading(false);
        }, 1000);
    };

    const handleView = (record) => {
        setSelectedUser(record);
        setDrawerVisible(true);
    };

    const handleBan = (record) => {
        message.success(`Đã khóa tài khoản ${record.fullName}`);
        fetchUsers();
    };

    const handleUnban = (record) => {
        message.success(`Đã mở khóa tài khoản ${record.fullName}`);
        fetchUsers();
    };

    const statusConfig = {
        active: { color: 'green', text: 'Hoạt động' },
        banned: { color: 'red', text: 'Đã khóa' },
        inactive: { color: 'default', text: 'Không hoạt động' },
    };

    const roleConfig = {
        candidate: { color: 'blue', text: 'Ứng viên' },
        employer: { color: 'purple', text: 'Nhà tuyển dụng' },
        admin: { color: 'red', text: 'Admin' },
    };

    const getActionItems = (record) => {
        const items = [
            {
                key: 'view',
                icon: <Eye size={14} />,
                label: 'Xem chi tiết',
                onClick: () => handleView(record),
            },
            {
                key: 'email',
                icon: <Mail size={14} />,
                label: 'Gửi email',
                onClick: () => window.open(`mailto:${record.email}`),
            },
        ];

        if (record.role !== 'admin') {
            items.push({ type: 'divider' });
            if (record.status !== 'banned') {
                items.push({
                    key: 'ban',
                    icon: <Ban size={14} className="text-red-500" />,
                    label: <span className="text-red-600">Khóa tài khoản</span>,
                    onClick: () => handleBan(record),
                });
            } else {
                items.push({
                    key: 'unban',
                    icon: <Unlock size={14} className="text-green-500" />,
                    label: <span className="text-green-600">Mở khóa</span>,
                    onClick: () => handleUnban(record),
                });
            }
        }

        return items;
    };

    const columns = [
        {
            title: 'Người dùng',
            key: 'user',
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <Avatar size={44} src={record.avatar} className="bg-gradient-to-r from-green-500 to-blue-500">
                        {record.fullName?.charAt(0)}
                    </Avatar>
                    <div>
                        <p className="font-semibold text-gray-800">{record.fullName}</p>
                        <p className="text-xs text-gray-500">{record.email}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Điện thoại',
            dataIndex: 'phone',
            key: 'phone',
            render: (phone) => (
                <span className="flex items-center gap-1 text-gray-600">
                    <Phone size={14} />
                    {phone}
                </span>
            ),
        },
        {
            title: 'Vai trò',
            dataIndex: 'role',
            key: 'role',
            render: (role) => <Tag color={roleConfig[role]?.color}>{roleConfig[role]?.text}</Tag>,
        },
        {
            title: 'CV',
            dataIndex: 'totalCVs',
            key: 'totalCVs',
            render: (num) => (
                <span className="flex items-center gap-1">
                    <FileText size={14} className="text-blue-500" />
                    {num}
                </span>
            ),
        },
        {
            title: 'Ứng tuyển',
            dataIndex: 'totalApplications',
            key: 'totalApplications',
            render: (num) => (
                <span className="flex items-center gap-1">
                    <Briefcase size={14} className="text-purple-500" />
                    {num}
                </span>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Badge status={status === 'active' ? 'success' : 'error'} text={statusConfig[status]?.text} />
            ),
        },
        {
            title: 'Đăng nhập lần cuối',
            dataIndex: 'lastLogin',
            key: 'lastLogin',
            render: (date) => <span className="text-gray-500 text-sm">{date}</span>,
        },
        {
            title: '',
            key: 'action',
            width: 60,
            render: (_, record) => (
                <Dropdown menu={{ items: getActionItems(record) }} trigger={['click']}>
                    <Button type="text" icon={<MoreVertical size={16} />} />
                </Dropdown>
            ),
        },
    ];

    const filteredData = users.filter((user) => {
        const matchSearch =
            user.fullName?.toLowerCase().includes(searchText.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'all' || user.status === filterStatus;
        const matchRole = filterRole === 'all' || user.role === filterRole;
        return matchSearch && matchStatus && matchRole;
    });

    const stats = [
        { label: 'Tổng người dùng', value: users.length, icon: <User size={20} />, color: 'text-blue-600' },
        {
            label: 'Ứng viên',
            value: users.filter((u) => u.role === 'candidate').length,
            icon: <UserCheck size={20} />,
            color: 'text-green-600',
        },
        {
            label: 'Nhà tuyển dụng',
            value: users.filter((u) => u.role === 'employer').length,
            icon: <Briefcase size={20} />,
            color: 'text-purple-600',
        },
        {
            label: 'Bị khóa',
            value: users.filter((u) => u.status === 'banned').length,
            icon: <UserX size={20} />,
            color: 'text-red-600',
        },
    ];

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <Skeleton active paragraph={{ rows: 8 }} />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý người dùng</h1>
                    <p className="text-gray-500 text-sm mt-1">Quản lý tài khoản người dùng trong hệ thống</p>
                </div>
                <Button icon={<RefreshCw size={16} />} onClick={fetchUsers}>
                    Làm mới
                </Button>
            </div>

            {/* Stats */}
            <Row gutter={16}>
                {stats.map((stat, index) => (
                    <Col xs={12} sm={6} key={index}>
                        <Card className="shadow-sm border-0">
                            <div className="flex items-center gap-3">
                                <div className={`${stat.color}`}>{stat.icon}</div>
                                <div>
                                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                                    <p className="text-gray-500 text-xs">{stat.label}</p>
                                </div>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Filters */}
            <Card className="shadow-md border-0">
                <div className="flex flex-wrap items-center gap-4">
                    <Input
                        placeholder="Tìm theo tên, email..."
                        prefix={<Search size={16} className="text-gray-400" />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        className="w-64"
                    />
                    <Select
                        value={filterRole}
                        onChange={setFilterRole}
                        options={[
                            { value: 'all', label: 'Tất cả vai trò' },
                            { value: 'candidate', label: 'Ứng viên' },
                            { value: 'employer', label: 'Nhà tuyển dụng' },
                            { value: 'admin', label: 'Admin' },
                        ]}
                        className="w-48"
                    />
                    <Select
                        value={filterStatus}
                        onChange={setFilterStatus}
                        options={[
                            { value: 'all', label: 'Tất cả trạng thái' },
                            { value: 'active', label: 'Hoạt động' },
                            { value: 'banned', label: 'Đã khóa' },
                        ]}
                        className="w-48"
                    />
                </div>
            </Card>

            {/* Table */}
            <Card className="shadow-md border-0">
                <Table columns={columns} dataSource={filteredData} pagination={{ pageSize: 10 }} rowKey="_id" />
            </Card>

            {/* Detail Drawer */}
            <Drawer
                title={
                    <div className="flex items-center gap-2">
                        <User className="text-blue-500" />
                        <span>Chi tiết người dùng</span>
                    </div>
                }
                open={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                width={450}
            >
                {selectedUser && (
                    <div className="space-y-6">
                        <div className="text-center">
                            <Avatar
                                size={80}
                                src={selectedUser.avatar}
                                className="bg-gradient-to-r from-green-500 to-blue-500 mb-3"
                            >
                                {selectedUser.fullName?.charAt(0)}
                            </Avatar>
                            <h3 className="text-xl font-bold">{selectedUser.fullName}</h3>
                            <div className="flex items-center justify-center gap-2 mt-2">
                                <Tag color={roleConfig[selectedUser.role]?.color}>
                                    {roleConfig[selectedUser.role]?.text}
                                </Tag>
                                <Badge
                                    status={selectedUser.status === 'active' ? 'success' : 'error'}
                                    text={statusConfig[selectedUser.status]?.text}
                                />
                            </div>
                        </div>

                        <Descriptions column={1} bordered size="small">
                            <Descriptions.Item label="Email">{selectedUser.email}</Descriptions.Item>
                            <Descriptions.Item label="Điện thoại">{selectedUser.phone}</Descriptions.Item>
                            <Descriptions.Item label="Địa chỉ">{selectedUser.address || 'N/A'}</Descriptions.Item>
                            <Descriptions.Item label="Ngày đăng ký">
                                {dayjs(selectedUser.createdAt).format('DD/MM/YYYY')}
                            </Descriptions.Item>
                            <Descriptions.Item label="Đăng nhập lần cuối">{selectedUser.lastLogin}</Descriptions.Item>
                        </Descriptions>

                        {selectedUser.role === 'candidate' && (
                            <Row gutter={16}>
                                <Col span={12}>
                                    <Card className="text-center bg-blue-50">
                                        <FileText className="mx-auto text-blue-500 mb-1" />
                                        <p className="text-xl font-bold">{selectedUser.totalCVs}</p>
                                        <p className="text-xs text-gray-500">CV đã tạo</p>
                                    </Card>
                                </Col>
                                <Col span={12}>
                                    <Card className="text-center bg-purple-50">
                                        <Briefcase className="mx-auto text-purple-500 mb-1" />
                                        <p className="text-xl font-bold">{selectedUser.totalApplications}</p>
                                        <p className="text-xs text-gray-500">Đã ứng tuyển</p>
                                    </Card>
                                </Col>
                            </Row>
                        )}

                        <div className="flex gap-2">
                            <Button
                                icon={<Mail size={14} />}
                                block
                                onClick={() => window.open(`mailto:${selectedUser.email}`)}
                            >
                                Gửi email
                            </Button>
                            {selectedUser.role !== 'admin' && selectedUser.status !== 'banned' && (
                                <Button danger icon={<Ban size={14} />} block onClick={() => handleBan(selectedUser)}>
                                    Khóa TK
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </Drawer>
        </div>
    );
}

export default UserManagement;
