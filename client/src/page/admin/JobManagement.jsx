import { useState, useEffect } from 'react';
import {
    Card,
    Table,
    Tag,
    Button,
    Input,
    Select,
    Dropdown,
    Skeleton,
    Row,
    Col,
    message,
    Drawer,
    Descriptions,
    Avatar,
    Tooltip,
} from 'antd';
import {
    Search,
    MoreVertical,
    Eye,
    CheckCircle,
    XCircle,
    Ban,
    MapPin,
    DollarSign,
    Users,
    Briefcase,
    RefreshCw,
    TrendingUp,
    Clock,
    Crown,
} from 'lucide-react';
import dayjs from 'dayjs';
import { requestUpdateStatusJob } from '../../config/jobRequest';
import { useStore } from '../../hooks/useStore';

function AdminJobManagement() {
    const [loading, setLoading] = useState(false);

    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [drawerVisible, setDrawerVisible] = useState(false);

    const [selectedJob, setSelectedJob] = useState(null);

    const { jobs, fetchJobs } = useStore();

    const handleView = (record) => {
        setSelectedJob(record);
        setDrawerVisible(true);
    };

    const handleApprove = async (record) => {
        try {
            await requestUpdateStatusJob(record._id, 'active');
            message.success(`Đã duyệt tin "${record.title}"`);
            fetchJobs();
        } catch (error) {
            message.error(`Lỗi khi duyệt tin "${record.title}"`);
        }
    };

    const handleReject = async (record) => {
        try {
            await requestUpdateStatusJob(record._id, 'rejected');
            message.success(`Đã từ chối tin "${record.title}"`);
            fetchJobs();
        } catch (error) {
            message.error(`Lỗi khi từ chối tin "${record.title}"`);
        }
    };

    const handleRemove = (record) => {
        message.success(`Đã gỡ tin "${record.title}"`);
        fetchJobs();
    };

    const statusConfig = {
        active: { color: 'green', text: 'Đang hiển thị' },
        pending: { color: 'orange', text: 'Chờ duyệt' },
        rejected: { color: 'red', text: 'Từ chối' },
        closed: { color: 'default', text: 'Đã đóng' },
    };

    const typeConfig = {
        'full-time': { color: 'blue', text: 'Toàn thời gian' },
        'part-time': { color: 'purple', text: 'Bán thời gian' },
        internship: { color: 'cyan', text: 'Thực tập' },
        contract: { color: 'orange', text: 'Hợp đồng' },
    };

    const formatSalary = (min, max) => {
        if (!min && !max) return 'Thỏa thuận';
        return `${(min / 1000000).toFixed(0)} - ${(max / 1000000).toFixed(0)} triệu`;
    };

    const getActionItems = (record) => {
        const items = [
            {
                key: 'view',
                icon: <Eye size={14} />,
                label: 'Xem chi tiết',
                onClick: () => handleView(record),
            },
        ];

        if (record.status === 'pending') {
            items.push(
                { type: 'divider' },
                {
                    key: 'approve',
                    icon: <CheckCircle size={14} className="text-green-500" />,
                    label: <span className="text-green-600">Duyệt tin</span>,
                    onClick: () => handleApprove(record),
                },
                {
                    key: 'reject',
                    icon: <XCircle size={14} className="text-red-500" />,
                    label: <span className="text-red-600">Từ chối</span>,
                    onClick: () => handleReject(record),
                },
            );
        }

        if (record.status === 'active') {
            items.push(
                { type: 'divider' },
                {
                    key: 'remove',
                    icon: <Ban size={14} className="text-red-500" />,
                    label: <span className="text-red-600">Gỡ tin</span>,
                    onClick: () => handleRemove(record),
                },
            );
        }

        return items;
    };

    const getCompanyLogo = (record) => {
        if (record.companyLogo) {
            return `${import.meta.env.VITE_API_URL}/uploads/logo/${record.companyLogo}`;
        }
        return record.companyId?.companyLogo;
    };

    const getCompanyName = (record) => {
        return record.companyId?.companyName || record.companyName || 'Không xác định';
    };

    const columns = [
        {
            title: 'Tin tuyển dụng',
            key: 'job',
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <Avatar
                        size={44}
                        src={`${import.meta.env.VITE_API_URL}/uploads/logo/${record.companyId.companyLogo}`}
                        className="bg-gradient-to-r from-blue-500 to-purple-500"
                    >
                        {getCompanyName(record)?.charAt(0)}
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-2">
                            <p className="font-semibold text-gray-800">{record.title}</p>
                            {record.isBoosted && (
                                <Tooltip title={`TOP đến ${dayjs(record.boostExpiry).format('DD/MM')}`}>
                                    <Tag color="orange" className="text-xs">
                                        <Crown size={10} className="inline mr-1" />
                                        TOP
                                    </Tag>
                                </Tooltip>
                            )}
                        </div>
                        <p className="text-xs text-gray-500">{getCompanyName(record)}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Địa điểm',
            dataIndex: 'location',
            key: 'location',
            render: (text) => (
                <span className="flex items-center gap-1 text-gray-600">
                    <MapPin size={14} />
                    {text}
                </span>
            ),
        },
        {
            title: 'Mức lương',
            key: 'salary',
            render: (_, record) => (
                <span className="flex items-center gap-1 text-green-600 font-medium">
                    <DollarSign size={14} />
                    {formatSalary(record.salaryMin, record.salaryMax)}
                </span>
            ),
        },
        {
            title: 'Ứng viên',
            dataIndex: 'applicants',
            key: 'applicants',
            render: (num) => (
                <span className="flex items-center gap-1">
                    <Users size={14} className="text-blue-500" />
                    {num}
                </span>
            ),
        },
        {
            title: 'Lượt xem',
            dataIndex: 'views',
            key: 'views',
            render: (num) => (
                <span className="flex items-center gap-1">
                    <TrendingUp size={14} className="text-purple-500" />
                    {num?.toLocaleString()}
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
            title: 'Ngày đăng',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date) => dayjs(date).format('DD/MM/YYYY'),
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

    const filteredData = jobs.filter((job) => {
        const companyName = getCompanyName(job);
        const matchSearch =
            job.title?.toLowerCase().includes(searchText.toLowerCase()) ||
            companyName?.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'all' || job.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const stats = [
        { label: 'Tổng tin', value: jobs.length, icon: <Briefcase size={20} />, color: 'text-blue-600' },
        {
            label: 'Đang hiển thị',
            value: jobs.filter((j) => j.status === 'active').length,
            icon: <CheckCircle size={20} />,
            color: 'text-green-600',
        },
        {
            label: 'Chờ duyệt',
            value: jobs.filter((j) => j.status === 'pending').length,
            icon: <Clock size={20} />,
            color: 'text-orange-600',
        },
        {
            label: 'Đã từ chối',
            value: jobs.filter((j) => j.status === 'rejected').length,
            icon: <XCircle size={20} />,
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
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý tin tuyển dụng</h1>
                    <p className="text-gray-500 text-sm mt-1">Duyệt và quản lý tin tuyển dụng trên hệ thống</p>
                </div>
                <Button icon={<RefreshCw size={16} />} onClick={fetchJobs}>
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
                        placeholder="Tìm theo tiêu đề, công ty..."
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
                            { value: 'active', label: 'Đang hiển thị' },
                            { value: 'pending', label: 'Chờ duyệt' },
                            { value: 'rejected', label: 'Từ chối' },
                            { value: 'closed', label: 'Đã đóng' },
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
                        <Briefcase className="text-blue-500" />
                        <span>Chi tiết tin tuyển dụng</span>
                    </div>
                }
                open={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                width={700}
            >
                {selectedJob && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <Avatar
                                size={60}
                                src={`${import.meta.env.VITE_API_URL}/uploads/logo/${
                                    selectedJob.companyId.companyLogo
                                }`}
                                className="bg-gradient-to-r from-blue-500 to-purple-500"
                            >
                                {getCompanyName(selectedJob)?.charAt(0)}
                            </Avatar>
                            <div>
                                <h3 className="text-lg font-bold">{selectedJob.title}</h3>
                                <p className="text-gray-500">{getCompanyName(selectedJob)}</p>
                                <div className="flex items-center gap-2 mt-1 flex-wrap">
                                    <Tag color={statusConfig[selectedJob.status]?.color}>
                                        {statusConfig[selectedJob.status]?.text}
                                    </Tag>
                                    <Tag color={typeConfig[selectedJob.type]?.color}>
                                        {typeConfig[selectedJob.type]?.text}
                                    </Tag>
                                    {selectedJob.isBoosted && (
                                        <Tag color="orange">
                                            <Crown size={10} className="inline mr-1" />
                                            TOP
                                        </Tag>
                                    )}
                                </div>
                            </div>
                        </div>

                        <Descriptions column={1} bordered size="small">
                            <Descriptions.Item label="Địa điểm">{selectedJob.location}</Descriptions.Item>
                            <Descriptions.Item label="Mức lương">
                                {selectedJob.salaryNegotiable
                                    ? 'Thỏa thuận'
                                    : formatSalary(selectedJob.salaryMin, selectedJob.salaryMax)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Kinh nghiệm">
                                {selectedJob.experience ? `${selectedJob.experience} năm` : 'Không yêu cầu'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Học vấn">
                                {selectedJob.education || 'Không yêu cầu'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngày đăng">
                                {dayjs(selectedJob.createdAt).format('DD/MM/YYYY HH:mm')}
                            </Descriptions.Item>
                            <Descriptions.Item label="Hạn nộp">
                                {dayjs(selectedJob.deadline).format('DD/MM/YYYY')}
                            </Descriptions.Item>
                            <Descriptions.Item label="Cập nhật lần cuối">
                                {dayjs(selectedJob.updatedAt).format('DD/MM/YYYY HH:mm')}
                            </Descriptions.Item>
                            {selectedJob.rejectReason && (
                                <Descriptions.Item label="Lý do từ chối">
                                    <span className="text-red-500">{selectedJob.rejectReason}</span>
                                </Descriptions.Item>
                            )}
                        </Descriptions>

                        <Row gutter={16}>
                            <Col span={12}>
                                <Card className="text-center bg-blue-50">
                                    <Users className="mx-auto text-blue-500 mb-1" />
                                    <p className="text-xl font-bold">{selectedJob.applicants || 0}</p>
                                    <p className="text-xs text-gray-500">Ứng viên</p>
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card className="text-center bg-purple-50">
                                    <TrendingUp className="mx-auto text-purple-500 mb-1" />
                                    <p className="text-xl font-bold">{selectedJob.views?.toLocaleString() || 0}</p>
                                    <p className="text-xs text-gray-500">Lượt xem</p>
                                </Card>
                            </Col>
                        </Row>

                        {/* Mô tả công việc */}
                        {selectedJob.description && (
                            <div>
                                <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                    <Briefcase size={16} className="text-blue-500" />
                                    Mô tả công việc
                                </h4>
                                <div
                                    className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{ __html: selectedJob.description }}
                                />
                            </div>
                        )}

                        {/* Yêu cầu ứng viên */}
                        {selectedJob.requirements && (
                            <div>
                                <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                    <CheckCircle size={16} className="text-green-500" />
                                    Yêu cầu ứng viên
                                </h4>
                                <div
                                    className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{ __html: selectedJob.requirements }}
                                />
                            </div>
                        )}

                        {/* Quyền lợi */}
                        {selectedJob.benefits && (
                            <div>
                                <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                    <DollarSign size={16} className="text-yellow-500" />
                                    Quyền lợi
                                </h4>
                                <div
                                    className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{ __html: selectedJob.benefits }}
                                />
                            </div>
                        )}

                        {/* Skills */}
                        {selectedJob.skills && selectedJob.skills.length > 0 && (
                            <div>
                                <h4 className="font-semibold text-gray-800 mb-2">Kỹ năng yêu cầu</h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedJob.skills.map((skill, index) => (
                                        <Tag key={index} color="blue">
                                            {skill}
                                        </Tag>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex gap-2">
                            {selectedJob.status === 'pending' && (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<CheckCircle size={14} />}
                                        block
                                        onClick={() => handleApprove(selectedJob)}
                                    >
                                        Duyệt tin
                                    </Button>
                                    <Button
                                        danger
                                        icon={<XCircle size={14} />}
                                        block
                                        onClick={() => handleReject(selectedJob)}
                                    >
                                        Từ chối
                                    </Button>
                                </>
                            )}
                            {selectedJob.status === 'active' && (
                                <Button danger icon={<Ban size={14} />} block onClick={() => handleRemove(selectedJob)}>
                                    Gỡ tin
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </Drawer>
        </div>
    );
}

export default AdminJobManagement;
