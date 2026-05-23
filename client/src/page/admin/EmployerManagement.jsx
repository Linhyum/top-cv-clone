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
    message,
    Skeleton,
    Row,
    Col,
    Descriptions,
    Drawer,
    Image,
    Modal,
} from 'antd';

const { TextArea } = Input;
import {
    Search,
    Building2,
    MoreVertical,
    Eye,
    CheckCircle,
    XCircle,
    Ban,
    Unlock,
    Mail,
    Phone,
    MapPin,
    Globe,
    Calendar,
    Users,
    Briefcase,
    RefreshCw,
    User,
} from 'lucide-react';
import dayjs from 'dayjs';
import { requestGetAllCompany, requestUpdateStatusCompany } from '../../config/companyRequest';

const API_URL = import.meta.env.VITE_API_URL;

function EmployerManagement() {
    const [loading, setLoading] = useState(true);
    const [employers, setEmployers] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [selectedEmployer, setSelectedEmployer] = useState(null);
    const [rejectModalVisible, setRejectModalVisible] = useState(false);
    const [rejectingCompany, setRejectingCompany] = useState(null);
    const [rejectReason, setRejectReason] = useState('');
    const [rejecting, setRejecting] = useState(false);

    useEffect(() => {
        fetchEmployers();
    }, []);

    const fetchEmployers = async () => {
        setLoading(true);
        const res = await requestGetAllCompany();
        setEmployers(res.metadata);
        setLoading(false);
    };

    const handleView = (record) => {
        setSelectedEmployer(record);
        setDrawerVisible(true);
    };

    const handleVerify = async (record) => {
        try {
            const status = 'approved';
            await requestUpdateStatusCompany(record._id, { status });
            message.success(`Đã xác thực ${record.companyName}`);
            fetchEmployers();
        } catch (error) {}
    };

    const handleBan = (record) => {
        setRejectingCompany(record);
        setRejectReason('');
        setRejectModalVisible(true);
    };

    const handleRejectSubmit = async () => {
        if (!rejectReason.trim()) {
            message.warning('Vui lòng nhập lý do từ chối');
            return;
        }
        setRejecting(true);
        try {
            await requestUpdateStatusCompany(rejectingCompany._id, {
                status: 'rejected',
                reason: rejectReason,
            });
            message.success(`Đã từ chối công ty ${rejectingCompany.companyName}`);
            setRejectModalVisible(false);
            setDrawerVisible(false);
            fetchEmployers();
        } catch (error) {
            message.error('Có lỗi xảy ra');
        } finally {
            setRejecting(false);
        }
    };

    const handleUnban = (record) => {
        message.success(`Đã mở khóa tài khoản ${record.companyName}`);
        fetchEmployers();
    };

    const statusConfig = {
        approved: { color: 'green', text: 'Đã duyệt' },
        pending: { color: 'orange', text: 'Chờ duyệt' },
        rejected: { color: 'red', text: 'Từ chối' },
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
                onClick: () => window.open(`mailto:${record.companyEmail}`),
            },
        ];

        if (record.status === 'pending') {
            items.push(
                { type: 'divider' },
                {
                    key: 'approve',
                    icon: <CheckCircle size={14} className="text-green-500" />,
                    label: <span className="text-green-600">Duyệt</span>,
                    onClick: () => handleVerify(record),
                },
                {
                    key: 'reject',
                    icon: <XCircle size={14} className="text-red-500" />,
                    label: <span className="text-red-600">Từ chối</span>,
                    onClick: () => handleBan(record),
                },
            );
        }

        if (record.status === 'rejected') {
            items.push({
                key: 'unban',
                icon: <Unlock size={14} className="text-green-500" />,
                label: <span className="text-green-600">Mở lại</span>,
                onClick: () => handleUnban(record),
            });
        }

        return items;
    };

    const columns = [
        {
            title: 'Công ty',
            key: 'company',
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    {record.companyLogo ? (
                        <Image
                            src={`${API_URL}/uploads/logo/${record.companyLogo}`}
                            alt={record.companyName}
                            width={44}
                            height={44}
                            className="rounded-lg object-cover"
                            preview={false}
                        />
                    ) : (
                        <Avatar size={44} className="bg-gradient-to-r from-blue-500 to-purple-500">
                            {record.companyName?.charAt(0)}
                        </Avatar>
                    )}
                    <div>
                        <p className="font-semibold text-gray-800">{record.companyName}</p>
                        <p className="text-xs text-gray-500">{record.industry?.name || 'Chưa cập nhật'}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Liên hệ',
            key: 'contact',
            render: (_, record) => (
                <div className="space-y-1">
                    <p className="text-sm flex items-center gap-1">
                        <Mail size={12} className="text-gray-400" />
                        {record.companyEmail}
                    </p>
                    <p className="text-sm flex items-center gap-1 text-gray-500">
                        <Phone size={12} className="text-gray-400" />
                        {record.companyPhone}
                    </p>
                </div>
            ),
        },
        {
            title: 'Người đăng ký',
            key: 'user',
            render: (_, record) => (
                <div className="space-y-1">
                    <p className="text-sm flex items-center gap-1 font-medium">
                        <User size={12} className="text-gray-400" />
                        {record.userId?.fullName || 'N/A'}
                    </p>
                    <p className="text-xs text-gray-500">{record.userId?.email}</p>
                </div>
            ),
        },
        {
            title: 'Quy mô',
            key: 'companySize',
            render: (_, record) => (
                <span className="flex items-center gap-1">
                    <Users size={14} className="text-purple-500" />
                    {record.companySize || 'N/A'}
                </span>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status) => <Tag color={statusConfig[status]?.color}>{statusConfig[status]?.text}</Tag>,
        },
        {
            title: 'Ngày đăng ký',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date) => dayjs(date).format('DD/MM/YYYY HH:mm'),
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

    const filteredData = employers.filter((emp) => {
        const matchSearch =
            emp.companyName?.toLowerCase().includes(searchText.toLowerCase()) ||
            emp.companyEmail?.toLowerCase().includes(searchText.toLowerCase()) ||
            emp.userId?.fullName?.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'all' || emp.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const stats = [
        { label: 'Tổng', value: employers.length, color: 'text-blue-600' },
        {
            label: 'Đã duyệt',
            value: employers.filter((e) => e.status === 'approved').length,
            color: 'text-green-600',
        },
        { label: 'Chờ duyệt', value: employers.filter((e) => e.status === 'pending').length, color: 'text-orange-600' },
        { label: 'Từ chối', value: employers.filter((e) => e.status === 'rejected').length, color: 'text-red-600' },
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
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý nhà tuyển dụng</h1>
                    <p className="text-gray-500 text-sm mt-1">Quản lý và duyệt tài khoản nhà tuyển dụng</p>
                </div>
                <Button icon={<RefreshCw size={16} />} onClick={fetchEmployers}>
                    Làm mới
                </Button>
            </div>

            {/* Stats */}
            <Row gutter={16}>
                {stats.map((stat, index) => (
                    <Col xs={12} sm={6} key={index}>
                        <Card className="text-center shadow-sm border-0">
                            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                            <p className="text-gray-500 text-sm">{stat.label}</p>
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
                        value={filterStatus}
                        onChange={setFilterStatus}
                        options={[
                            { value: 'all', label: 'Tất cả trạng thái' },
                            { value: 'approved', label: 'Đã duyệt' },
                            { value: 'pending', label: 'Chờ duyệt' },
                            { value: 'rejected', label: 'Từ chối' },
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
                        <Building2 className="text-blue-500" />
                        <span>Chi tiết nhà tuyển dụng</span>
                    </div>
                }
                open={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                width={520}
            >
                {selectedEmployer && (
                    <div className="space-y-6">
                        <div className="text-center">
                            {selectedEmployer.companyLogo ? (
                                <Image
                                    src={`${API_URL}/uploads/logo/${selectedEmployer.companyLogo}`}
                                    alt={selectedEmployer.companyName}
                                    width={80}
                                    height={80}
                                    className="rounded-xl object-cover mx-auto mb-3"
                                />
                            ) : (
                                <Avatar size={80} className="bg-gradient-to-r from-blue-500 to-purple-500 mb-3">
                                    {selectedEmployer.companyName?.charAt(0)}
                                </Avatar>
                            )}
                            <h3 className="text-xl font-bold">{selectedEmployer.companyName}</h3>
                            <Tag color={statusConfig[selectedEmployer.status]?.color} className="mt-2">
                                {statusConfig[selectedEmployer.status]?.text}
                            </Tag>
                        </div>

                        <Descriptions column={1} bordered size="small">
                            <Descriptions.Item label="Email công ty">{selectedEmployer.companyEmail}</Descriptions.Item>
                            <Descriptions.Item label="Điện thoại">{selectedEmployer.companyPhone}</Descriptions.Item>
                            <Descriptions.Item label="Địa chỉ">
                                {selectedEmployer.companyAddress || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Website">
                                {selectedEmployer.companyWebsite ? (
                                    <a
                                        href={selectedEmployer.companyWebsite}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 hover:underline"
                                    >
                                        {selectedEmployer.companyWebsite}
                                    </a>
                                ) : (
                                    'N/A'
                                )}
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngành nghề">
                                {selectedEmployer.industry?.name || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Quy mô">
                                {selectedEmployer.companySize || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Năm thành lập">
                                {selectedEmployer.foundedYear || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngày đăng ký">
                                {dayjs(selectedEmployer.createdAt).format('DD/MM/YYYY HH:mm')}
                            </Descriptions.Item>
                        </Descriptions>

                        {/* User Info */}
                        <div className="bg-gray-50 rounded-xl p-4">
                            <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                <User size={16} />
                                Thông tin người đăng ký
                            </h4>
                            <div className="space-y-2 text-sm">
                                <p>
                                    <span className="text-gray-500">Họ tên:</span> {selectedEmployer.userId?.fullName}
                                </p>
                                <p>
                                    <span className="text-gray-500">Email:</span> {selectedEmployer.userId?.email}
                                </p>
                                <p>
                                    <span className="text-gray-500">SĐT:</span>{' '}
                                    {selectedEmployer.userId?.phone || 'Chưa cập nhật'}
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        {selectedEmployer.companyDescription && (
                            <div className="bg-blue-50 rounded-xl p-4">
                                <h4 className="font-semibold text-gray-700 mb-2">Giới thiệu công ty</h4>
                                <p className="text-sm text-gray-600">{selectedEmployer.companyDescription}</p>
                            </div>
                        )}

                        <div className="flex gap-2">
                            {selectedEmployer.status === 'pending' && (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<CheckCircle size={14} />}
                                        block
                                        onClick={() => handleVerify(selectedEmployer)}
                                    >
                                        Duyệt
                                    </Button>
                                    <Button
                                        danger
                                        icon={<XCircle size={14} />}
                                        block
                                        onClick={() => handleBan(selectedEmployer)}
                                    >
                                        Từ chối
                                    </Button>
                                </>
                            )}
                            <Button
                                icon={<Mail size={14} />}
                                block
                                onClick={() => window.open(`mailto:${selectedEmployer.companyEmail}`)}
                            >
                                Gửi email
                            </Button>
                        </div>
                    </div>
                )}
            </Drawer>

            {/* Reject Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2 text-red-600">
                        <XCircle size={20} />
                        <span>Từ chối xác thực công ty</span>
                    </div>
                }
                open={rejectModalVisible}
                onCancel={() => setRejectModalVisible(false)}
                footer={null}
                destroyOnClose
            >
                {rejectingCompany && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                            {rejectingCompany.companyLogo ? (
                                <Image
                                    src={`${API_URL}/uploads/logo/${rejectingCompany.companyLogo}`}
                                    alt={rejectingCompany.companyName}
                                    width={48}
                                    height={48}
                                    className="rounded-lg object-cover"
                                    preview={false}
                                />
                            ) : (
                                <Avatar size={48} className="bg-gradient-to-r from-blue-500 to-purple-500">
                                    {rejectingCompany.companyName?.charAt(0)}
                                </Avatar>
                            )}
                            <div>
                                <p className="font-semibold">{rejectingCompany.companyName}</p>
                                <p className="text-sm text-gray-500">{rejectingCompany.companyEmail}</p>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Lý do từ chối <span className="text-red-500">*</span>
                            </label>
                            <TextArea
                                rows={4}
                                placeholder="Nhập lý do từ chối xác thực công ty..."
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                                className="rounded-xl"
                            />
                        </div>

                        <div className="flex gap-2 pt-2">
                            <Button block onClick={() => setRejectModalVisible(false)}>
                                Hủy
                            </Button>
                            <Button
                                type="primary"
                                danger
                                block
                                loading={rejecting}
                                onClick={handleRejectSubmit}
                                icon={<XCircle size={14} />}
                            >
                                Xác nhận từ chối
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default EmployerManagement;
