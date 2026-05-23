import { useState, useEffect } from 'react';
import {
    Card,
    Table,
    Tag,
    Button,
    Input,
    Select,
    Space,
    Modal,
    Form,
    DatePicker,
    TimePicker,
    Radio,
    message,
    Tabs,
    Avatar,
    Dropdown,
    Drawer,
    Descriptions,
    Timeline,
    Tooltip,
    Skeleton,
    Empty,
    Row,
    Col,
} from 'antd';
import {
    Search,
    Filter,
    Eye,
    CheckCircle,
    XCircle,
    Calendar,
    Clock,
    MoreVertical,
    Download,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    GraduationCap,
    FileText,
    Video,
    Building2,
    User,
    Send,
    RefreshCw,
} from 'lucide-react';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { rejectApplication } from '../../config/companyRequest';
import {
    requestAcceptJobApplication,
    requestGetAllJobApplications,
    requestRejectJobApplication,
} from '../../config/applicationRequest';

function CVManagement() {
    const [selectedCV, setSelectedCV] = useState(null);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [interviewModal, setInterviewModal] = useState(false);
    const [rejectModal, setRejectModal] = useState(false);
    const [cvPreviewModal, setCvPreviewModal] = useState(false);
    const [previewCvUrl, setPreviewCvUrl] = useState('');
    const [activeTab, setActiveTab] = useState('all');
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterPosition, setFilterPosition] = useState('all');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Data from API
    const [applications, setApplications] = useState([]);
    const [jobs, setJobs] = useState([]);

    const [interviewForm] = Form.useForm();
    const [rejectForm] = Form.useForm();

    // Fetch data on mount
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const res = await requestGetAllJobApplications();
        setApplications(res.metadata);
        setLoading(false);
    };

    // Job position options from API
    const positions = [
        { value: 'all', label: 'Tất cả vị trí' },
        ...jobs.map((job) => ({ value: job._id, label: job.title })),
    ];

    const statusConfig = {
        pending: { color: 'gold', text: 'Chờ xem xét', icon: <Clock size={12} /> },
        accepted: { color: 'green', text: 'Đã chấp nhận', icon: <CheckCircle size={12} /> },
        rejected: { color: 'red', text: 'Từ chối', icon: <XCircle size={12} /> },
        interviewing: { color: 'blue', text: 'Đang phỏng vấn', icon: <Calendar size={12} /> },
    };

    const handleAccept = (record) => {
        console.log(record);

        setSelectedCV(record);
        setInterviewModal(true);
    };

    const handleReject = (record) => {
        setSelectedCV(record);
        setRejectModal(true);
    };

    const handleViewCV = async (record) => {
        setSelectedCV(record);
        setDrawerVisible(true);
    };

    const submitInterview = async (values) => {
        if (!selectedCV) return;

        const scheduledAt = dayjs(values.date).hour(values.time.hour()).minute(values.time.minute()).toISOString();

        const data = {
            scheduledAt,
            location: values.address,
            notes: values.note,
            time: dayjs(values.time).hour(values.time.hour()).minute(values.time.minute()).toISOString(),
            date: dayjs(values.date).toISOString(),
            cvId: selectedCV._id,
        };

        try {
            await requestAcceptJobApplication(data);
            toast.success(`Đã chấp nhận ứng viên`);
            setInterviewModal(false);
            interviewForm.resetFields();
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Không thể chấp nhận');
        }
    };

    const submitReject = async (values) => {
        if (!selectedCV) return;

        setSubmitting(true);

        const data = {
            cvId: selectedCV._id,
            reason: values.reason,
        };

        try {
            await requestRejectJobApplication(data);
            toast.success(`Đã từ chối ứng viên`);
            setRejectModal(false);
            rejectForm.resetFields();
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Không thể từ chối');
        } finally {
            setSubmitting(false);
        }
        // try {
        //     const response = await rejectApplication(selectedCV._id, values.reason);
        //     if (response.success) {
        //         message.success(`Đã từ chối ứng viên`);
        //         setRejectModal(false);
        //         rejectForm.resetFields();
        //         fetchData();
        //     }
        // } catch (error) {
        //     message.error(error.response?.data?.message || 'Không thể từ chối');
        // } finally {
        //     setSubmitting(false);
        // }
    };

    // Transform API data to display format
    const cvList = applications.map((app) => ({
        key: app._id,
        _id: app._id,
        name: app.fullName || 'N/A',
        email: app.email || '',
        phone: app.phone || '',
        avatar: '',
        position: app.jobId?.title || 'N/A',
        jobId: app.jobId?._id,
        jobInfo: app.jobId, // Full job info
        appliedDate: dayjs(app.createdAt).format('YYYY-MM-DD'),
        status: app.status === 'interview' ? 'interviewing' : app.status,
        cvFileName: app.cvId || '',
        cvUrl: app.cvId ? `${import.meta.env.VITE_API_URL}/uploads/cv/${app.cvId}` : '',
        coverLetter: app.coverLetter || '',
        interview: app.interview,
        rejection: app.rejection,
    }));

    // Handle CV preview
    const handlePreviewCV = (cvUrl) => {
        window.open(cvUrl);
        setPreviewCvUrl(cvUrl);
        // setCvPreviewModal(true);
    };

    const getActionItems = (record) => {
        const items = [
            {
                key: 'view',
                icon: <Eye size={14} />,
                label: 'Xem chi tiết',
                onClick: () => handleViewCV(record),
            },
            {
                key: 'download',
                icon: <Download size={14} />,
                label: 'Tải CV',
                onClick: () => window.open(record.cvUrl),
            },
        ];

        if (record.status === 'pending') {
            items.push(
                { type: 'divider' },
                {
                    key: 'accept',
                    icon: <CheckCircle size={14} className="text-green-500" />,
                    label: <span className="text-green-600">Chấp nhận & Lên lịch PV</span>,
                    onClick: () => handleAccept(record),
                },
                {
                    key: 'reject',
                    icon: <XCircle size={14} className="text-red-500" />,
                    label: <span className="text-red-600">Từ chối</span>,
                    onClick: () => handleReject(record),
                },
            );
        }

        if (record.status === 'accepted' || record.status === 'interviewing') {
            items.push(
                { type: 'divider' },
                {
                    key: 'email',
                    icon: <Mail size={14} />,
                    label: 'Gửi email',
                    onClick: () => window.open(`mailto:${record.email}`),
                },
            );
        }

        return items;
    };

    const columns = [
        {
            title: 'Ứng viên',
            key: 'candidate',
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <Avatar src={record.avatar} size={40}>
                        {record.name.charAt(0)}
                    </Avatar>
                    <div>
                        <p className="font-medium text-gray-800">{record.name}</p>
                        <p className="text-xs text-gray-500">{record.email}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Vị trí ứng tuyển',
            dataIndex: 'position',
            key: 'position',
            render: (text) => (
                <Tag color="blue" className="flex items-center gap-1 w-fit">
                    <Briefcase size={12} />
                    {text}
                </Tag>
            ),
        },
        {
            title: 'SĐT',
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
            title: 'CV',
            key: 'cv',
            width: 120,
            render: (_, record) =>
                record.cvFileName ? (
                    <Button
                        type="link"
                        size="small"
                        icon={<Eye size={14} />}
                        onClick={() => handlePreviewCV(record.cvUrl)}
                        className="flex items-center gap-1 text-blue-600 p-0"
                    >
                        Xem CV
                    </Button>
                ) : (
                    <span className="text-gray-400">Chưa có</span>
                ),
        },
        {
            title: 'Ngày ứng tuyển',
            dataIndex: 'appliedDate',
            key: 'appliedDate',
            render: (date) => dayjs(date).format('DD/MM/YYYY'),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={statusConfig[status]?.color || 'default'} className="flex items-center gap-1 w-fit">
                    {statusConfig[status]?.icon}
                    {statusConfig[status]?.text || status}
                </Tag>
            ),
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 100,
            render: (_, record) => (
                <Dropdown menu={{ items: getActionItems(record) }} trigger={['click']} placement="bottomRight">
                    <Button type="text" icon={<MoreVertical size={16} />} />
                </Dropdown>
            ),
        },
    ];

    const filteredData = cvList.filter((item) => {
        const matchSearch =
            item.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.email.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'all' || item.status === filterStatus;
        const matchPosition = filterPosition === 'all' || item.position === filterPosition;
        const matchTab =
            activeTab === 'all' ||
            (activeTab === 'pending' && item.status === 'pending') ||
            (activeTab === 'interviewing' && (item.status === 'accepted' || item.status === 'interviewing'));
        return matchSearch && matchStatus && matchPosition && matchTab;
    });

    const tabItems = [
        { key: 'all', label: `Tất cả (${cvList.length})` },
        { key: 'pending', label: `Chờ xem xét (${cvList.filter((c) => c.status === 'pending').length})` },
        {
            key: 'interviewing',
            label: `Đang phỏng vấn (${
                cvList.filter((c) => c.status === 'accepted' || c.status === 'interviewing').length
            })`,
        },
    ];

    // Loading state
    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <Row gutter={16}>
                    {[1, 2, 3, 4].map((i) => (
                        <Col span={6} key={i}>
                            <Skeleton.Button active block style={{ height: 60 }} />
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
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý CV</h1>
                    <p className="text-gray-500 text-sm mt-1">Xem và quản lý CV ứng viên</p>
                </div>
                <Button icon={<RefreshCw size={16} />} onClick={fetchData}>
                    Làm mới
                </Button>
            </div>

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
                            { value: 'pending', label: 'Chờ xem xét' },
                            { value: 'accepted', label: 'Đã chấp nhận' },
                            { value: 'interviewing', label: 'Đang phỏng vấn' },
                            { value: 'rejected', label: 'Từ chối' },
                        ]}
                        className="w-48"
                    />
                    <Select value={filterPosition} onChange={setFilterPosition} options={positions} className="w-48" />
                </div>
            </Card>

            {/* CV Table */}
            <Card className="shadow-md border-0">
                <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} className="mb-4" />
                {filteredData.length > 0 ? (
                    <Table columns={columns} dataSource={filteredData} pagination={{ pageSize: 10 }} rowKey="_id" />
                ) : (
                    <Empty description="Chưa có CV ứng tuyển nào" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                )}
            </Card>

            {/* Interview Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <Calendar className="text-blue-500" />
                        <span>Lên lịch phỏng vấn</span>
                    </div>
                }
                open={interviewModal}
                onCancel={() => setInterviewModal(false)}
                footer={null}
                width={500}
            >
                {selectedCV && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                            <Avatar src={selectedCV.avatar} size={48}>
                                {selectedCV.name.charAt(0)}
                            </Avatar>
                            <div>
                                <p className="font-semibold">{selectedCV.name}</p>
                                <p className="text-sm text-gray-500">{selectedCV.position}</p>
                            </div>
                        </div>
                    </div>
                )}

                <Form form={interviewForm} layout="vertical" onFinish={submitInterview}>
                    <Form.Item
                        name="date"
                        label="Ngày phỏng vấn"
                        rules={[{ required: true, message: 'Chọn ngày phỏng vấn' }]}
                    >
                        <DatePicker
                            className="w-full"
                            format="DD/MM/YYYY"
                            disabledDate={(current) => current && current < dayjs().startOf('day')}
                        />
                    </Form.Item>

                    <Form.Item
                        name="time"
                        label="Giờ phỏng vấn"
                        rules={[{ required: true, message: 'Chọn giờ phỏng vấn' }]}
                    >
                        <TimePicker className="w-full" format="HH:mm" minuteStep={15} />
                    </Form.Item>

                    <Form.Item
                        name="type"
                        label="Hình thức"
                        rules={[{ required: true, message: 'Chọn hình thức phỏng vấn' }]}
                    >
                        <Radio.Group>
                            <Radio.Button value="offline">
                                <Building2 size={14} className="inline mr-1" /> Offline
                            </Radio.Button>
                        </Radio.Group>
                    </Form.Item>

                    <Form.Item
                        noStyle
                        shouldUpdate={(prevValues, currentValues) => prevValues.type !== currentValues.type}
                    >
                        {({ getFieldValue }) =>
                            getFieldValue('type') === 'online' ? (
                                <Form.Item name="link" label="Link meeting">
                                    <Input placeholder="https://meet.google.com/..." />
                                </Form.Item>
                            ) : (
                                <Form.Item name="address" label="Địa điểm">
                                    <Input placeholder="Địa chỉ phỏng vấn" />
                                </Form.Item>
                            )
                        }
                    </Form.Item>

                    <Form.Item name="note" label="Ghi chú">
                        <Input.TextArea rows={3} placeholder="Ghi chú thêm cho ứng viên..." />
                    </Form.Item>

                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setInterviewModal(false)}>Hủy</Button>
                        <Button type="primary" htmlType="submit" icon={<Send size={14} />}>
                            Gửi lịch phỏng vấn
                        </Button>
                    </div>
                </Form>
            </Modal>

            {/* Reject Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2 text-red-500">
                        <XCircle />
                        <span>Từ chối CV</span>
                    </div>
                }
                open={rejectModal}
                onCancel={() => setRejectModal(false)}
                footer={null}
                width={450}
            >
                {selectedCV && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                        <p className="font-semibold">{selectedCV.name}</p>
                        <p className="text-sm text-gray-500">{selectedCV.position}</p>
                    </div>
                )}

                <Form form={rejectForm} layout="vertical" onFinish={submitReject}>
                    <Form.Item
                        name="reason"
                        label="Lý do từ chối"
                        rules={[{ required: true, message: 'Nhập lý do từ chối' }]}
                    >
                        <Input.TextArea rows={4} placeholder="Nhập lý do từ chối..." />
                    </Form.Item>

                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setRejectModal(false)}>Hủy</Button>
                        <Button type="primary" danger htmlType="submit">
                            Xác nhận từ chối
                        </Button>
                    </div>
                </Form>
            </Modal>

            {/* CV Detail Drawer */}
            <Drawer
                title="Chi tiết CV"
                placement="right"
                width={600}
                onClose={() => setDrawerVisible(false)}
                open={drawerVisible}
                extra={
                    selectedCV?.cvUrl && (
                        <Button
                            type="primary"
                            icon={<Eye size={14} />}
                            onClick={() =>
                                handlePreviewCV(`${import.meta.env.VITE_API_URL}/uploads/cv/${selectedCV.cvUrl}`)
                            }
                        >
                            Xem CV
                        </Button>
                    )
                }
            >
                {selectedCV && (
                    <div className="space-y-6">
                        {/* Header */}
                        <div className="flex items-center gap-4 pb-4 border-b">
                            <Avatar src={selectedCV.avatar} size={80}>
                                {selectedCV.name.charAt(0)}
                            </Avatar>
                            <div>
                                <h2 className="text-xl font-bold">{selectedCV.name}</h2>
                                <Tag color={statusConfig[selectedCV.status]?.color || 'default'}>
                                    {statusConfig[selectedCV.status]?.text || selectedCV.status}
                                </Tag>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <Descriptions title="Thông tin liên hệ" column={1}>
                            <Descriptions.Item
                                label={
                                    <span className="flex items-center gap-2">
                                        <Mail size={14} /> Email
                                    </span>
                                }
                            >
                                <a href={`mailto:${selectedCV.email}`} className="text-blue-600">
                                    {selectedCV.email}
                                </a>
                            </Descriptions.Item>
                            <Descriptions.Item
                                label={
                                    <span className="flex items-center gap-2">
                                        <Phone size={14} /> Điện thoại
                                    </span>
                                }
                            >
                                <a href={`tel:${selectedCV.phone}`} className="text-blue-600">
                                    {selectedCV.phone}
                                </a>
                            </Descriptions.Item>
                        </Descriptions>

                        {/* Application Info */}
                        <Descriptions title="Thông tin ứng tuyển" column={1}>
                            <Descriptions.Item
                                label={
                                    <span className="flex items-center gap-2">
                                        <Briefcase size={14} /> Vị trí ứng tuyển
                                    </span>
                                }
                            >
                                <Tag color="blue">{selectedCV.position}</Tag>
                            </Descriptions.Item>
                            <Descriptions.Item
                                label={
                                    <span className="flex items-center gap-2">
                                        <Calendar size={14} /> Ngày ứng tuyển
                                    </span>
                                }
                            >
                                {dayjs(selectedCV.appliedDate).format('DD/MM/YYYY')}
                            </Descriptions.Item>
                            <Descriptions.Item
                                label={
                                    <span className="flex items-center gap-2">
                                        <FileText size={14} /> File CV
                                    </span>
                                }
                            >
                                {selectedCV.cvFileName ? (
                                    <Button
                                        type="link"
                                        size="small"
                                        icon={<Eye size={14} />}
                                        onClick={() => handlePreviewCV(selectedCV.cvUrl)}
                                        className="flex items-center gap-1 text-blue-600 p-0"
                                    >
                                        Xem CV ({selectedCV.cvFileName})
                                    </Button>
                                ) : (
                                    <span className="text-gray-400">Chưa có</span>
                                )}
                            </Descriptions.Item>
                        </Descriptions>

                        {/* Cover Letter */}
                        {selectedCV.coverLetter && (
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                    <FileText size={16} className="text-green-600" />
                                    Thư giới thiệu
                                </h4>
                                <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap">
                                    {selectedCV.coverLetter}
                                </div>
                            </div>
                        )}

                        {/* Interview Info */}
                        {selectedCV.interview?.scheduledAt && (
                            <Card className="bg-blue-50 border-blue-200">
                                <h4 className="font-semibold mb-3 flex items-center gap-2">
                                    <Calendar className="text-blue-500" size={16} />
                                    Lịch phỏng vấn
                                </h4>
                                <div className="space-y-2 text-sm">
                                    <p>
                                        <strong>Ngày:</strong>{' '}
                                        {dayjs(selectedCV.interview.scheduledAt).format('DD/MM/YYYY')}
                                    </p>
                                    <p>
                                        <strong>Giờ:</strong> {dayjs(selectedCV.interview.scheduledAt).format('HH:mm')}
                                    </p>
                                    {selectedCV.interview.type && (
                                        <p>
                                            <strong>Hình thức:</strong>{' '}
                                            {selectedCV.interview.type === 'online' ? 'Online' : 'Offline'}
                                        </p>
                                    )}
                                    {selectedCV.interview.meetingLink && (
                                        <p>
                                            <strong>Link:</strong>{' '}
                                            <a
                                                href={selectedCV.interview.meetingLink}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-blue-600"
                                            >
                                                {selectedCV.interview.meetingLink}
                                            </a>
                                        </p>
                                    )}
                                    {selectedCV.interview.location && (
                                        <p>
                                            <strong>Địa điểm:</strong> {selectedCV.interview.location}
                                        </p>
                                    )}
                                    {selectedCV.interview.notes && (
                                        <p>
                                            <strong>Ghi chú:</strong> {selectedCV.interview.notes}
                                        </p>
                                    )}
                                </div>
                            </Card>
                        )}

                        {/* Reject Reason */}
                        {selectedCV.rejection?.reason && (
                            <Card className="bg-red-50 border-red-200">
                                <h4 className="font-semibold mb-2 text-red-600">Lý do từ chối</h4>
                                <p className="text-sm text-gray-600">{selectedCV.rejection.reason}</p>
                            </Card>
                        )}

                        {/* Actions */}
                        {selectedCV.status === 'pending' && (
                            <div className="flex gap-2 pt-4 border-t">
                                <Button
                                    type="primary"
                                    icon={<CheckCircle size={14} />}
                                    onClick={() => {
                                        setDrawerVisible(false);
                                        handleAccept(selectedCV);
                                    }}
                                >
                                    Chấp nhận & Lên lịch PV
                                </Button>
                                <Button
                                    danger
                                    icon={<XCircle size={14} />}
                                    onClick={() => {
                                        setDrawerVisible(false);
                                        handleReject(selectedCV);
                                    }}
                                >
                                    Từ chối
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </Drawer>

            {/* CV Preview Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <FileText className="text-blue-500" />
                        <span>Xem CV</span>
                    </div>
                }
                open={cvPreviewModal}
                onCancel={() => setCvPreviewModal(false)}
                footer={[
                    <Button key="download" icon={<Download size={14} />} onClick={() => window.open(previewCvUrl)}>
                        Tải về
                    </Button>,
                    <Button key="close" type="primary" onClick={() => setCvPreviewModal(false)}>
                        Đóng
                    </Button>,
                ]}
                width={900}
                style={{ top: 20 }}
                bodyStyle={{ height: '80vh', padding: 0 }}
            >
                {previewCvUrl && (
                    <iframe
                        src={`https://docs.google.com/gview?url=${encodeURIComponent(previewCvUrl)}&embedded=true`}
                        style={{ width: '100%', height: '100%', border: 'none' }}
                        title="CV Preview"
                    />
                )}
            </Modal>
        </div>
    );
}

export default CVManagement;
