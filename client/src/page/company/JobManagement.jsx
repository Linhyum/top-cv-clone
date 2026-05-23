import { useState, useEffect } from 'react';
import {
    Card,
    Table,
    Tag,
    Button,
    Input,
    Select,
    Modal,
    Form,
    Row,
    Col,
    Switch,
    message,
    Dropdown,
    Space,
    Tooltip,
    InputNumber,
    Popconfirm,
    Skeleton,
    Empty,
    AutoComplete,
} from 'antd';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    MoreVertical,
    Briefcase,
    MapPin,
    DollarSign,
    Clock,
    Users,
    Calendar,
    Copy,
    Power,
    TrendingUp,
    Zap,
    Rocket,
    Crown,
    RefreshCw,
} from 'lucide-react';
import dayjs from 'dayjs';
import {
    getCompanyJobs,
    createJob,
    updateJob,
    deleteJob,
    toggleJobStatus,
    duplicateJob,
    boostJob,
} from '../../config/companyRequest';

import axios from 'axios';
import useDebounce from '../../hooks/useDebounce';
import { useStore } from '../../hooks/useStore';
import { requestGetAllJobApplications } from '../../config/applicationRequest';
import { getAllPackage, upToJob } from '../../config/packageRequest';

function JobManagement() {
    const [modalVisible, setModalVisible] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [boostModal, setBoostModal] = useState(false);
    const [selectedJobForBoost, setSelectedJobForBoost] = useState(null);
    const [selectedBoostPackage, setSelectedBoostPackage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [valueSearch, setValueSearch] = useState('');
    const [dataSearch, setDataSearch] = useState([]);
    const [mapQuery, setMapQuery] = useState('Lăng Chủ tịch Hồ Chí Minh');

    const [form] = Form.useForm();

    const { dataCategory, dataUser } = useStore();

    // Data from API
    const [jobs, setJobs] = useState([]);

    // Boost packages

    const [boostPackages, setBoostPackages] = useState([]);

    const fetchPackage = async () => {
        const res = await getAllPackage();
        setBoostPackages(res.metadata);
    };

    const debounceAddress = useDebounce(valueSearch, 800);

    useEffect(() => {
        const fetchAddress = async () => {
            if (!debounceAddress || debounceAddress.trim() === '') {
                setDataSearch([]);
                return;
            }
            try {
                const res = await axios.get(`https://rsapi.goong.io/Place/AutoComplete`, {
                    params: {
                        input: debounceAddress,
                        api_key: import.meta.env.VITE_GOONG_API_KEY,
                    },
                });
                setDataSearch(res.data.predictions || []);
            } catch (error) {
                console.error('Error fetching address:', error);
                setDataSearch([]);
            }
        };
        fetchAddress();
    }, [debounceAddress]);

    const handleLocationSearch = (searchText) => {
        setValueSearch(searchText);
    };

    // Handler for selecting an item from AutoComplete
    const handleLocationSelect = (selectedValue) => {
        form.setFieldsValue({ address: selectedValue });
        setMapQuery(selectedValue);
    };

    // Fetch data on mount
    useEffect(() => {
        fetchData();
        fetchPackage();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [jobsRes] = await Promise.all([getCompanyJobs()]);
            if (jobsRes.success) {
                setJobs(jobsRes.data.jobs || []);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            message.error('Không thể tải dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    const statusConfig = {
        active: { color: 'green', text: 'Đang tuyển' },
        pending: { color: 'default', text: 'Chờ duyệt' },
        rejected: { color: 'red', text: 'Từ chối' },
    };

    const jobTypeConfig = {
        'full-time': { color: 'blue', text: 'Toàn thời gian' },
        'part-time': { color: 'purple', text: 'Bán thời gian' },
        internship: { color: 'cyan', text: 'Thực tập' },
        contract: { color: 'orange', text: 'Hợp đồng' },
    };

    const handleCreate = () => {
        setEditingJob(null);
        form.resetFields();
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingJob(record);
        form.setFieldsValue({
            ...record,
            salaryMin: record.salaryMin,
            salaryMax: record.salaryMax,
            deadline: record.deadline ? dayjs(record.deadline) : null,
        });
        setModalVisible(true);
    };

    const handleDelete = async (record) => {
        try {
            const response = await deleteJob(record._id);
            if (response.success) {
                message.success('Đã xóa tin tuyển dụng');
                fetchData();
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Không thể xóa tin');
        }
    };

    const handleDuplicate = async (record) => {
        try {
            const response = await duplicateJob(record._id);
            if (response.success) {
                message.success('Đã sao chép tin tuyển dụng');
                fetchData();
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Không thể sao chép tin');
        }
    };

    const handleToggleStatus = async (record) => {
        try {
            const response = await toggleJobStatus(record._id);
            if (response.success) {
                message.success(response.message);
                fetchData();
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Không thể thay đổi trạng thái');
        }
    };

    const handleBoost = (record) => {
        setSelectedJobForBoost(record);
        setSelectedBoostPackage(null);
        setBoostModal(true);
    };

    const confirmBoost = async () => {
        const data = {
            jobId: selectedJobForBoost._id,
            packageId: selectedBoostPackage,
        };
        if (!selectedBoostPackage) {
            message.warning('Vui lòng chọn gói đẩy tin');
            return;
        }

        setSubmitting(true);
        try {
            const res = await upToJob(data);
            console.log(res);
        } catch (error) {
            message.error(error.response?.data?.message || 'Không thể đẩy tin');
        } finally {
            setSubmitting(false);
        }
    };

    const formatMoney = (amount) => {
        return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
    };

    const handleSubmit = async (values) => {
        const jobData = {
            ...values,
            salaryMin: values.salaryMin,
            salaryMax: values.salaryMax,
            deadline: values.deadline,
        };

        setSubmitting(true);
        try {
            if (editingJob) {
                const response = await updateJob(editingJob._id, jobData);
                if (response.success) {
                    message.success('Đã cập nhật tin tuyển dụng');
                }
            } else {
                const response = await createJob(jobData);
                if (response.success) {
                    message.success('Đã tạo tin tuyển dụng mới');
                }
            }
            setModalVisible(false);
            form.resetFields();
            fetchData();
        } catch (error) {
            message.error(error.response?.data?.message || 'Có lỗi xảy ra');
        } finally {
            setSubmitting(false);
        }
    };

    // Format salary for display
    const formatSalaryDisplay = (record) => {
        if (record.salaryNegotiable) return 'Thỏa thuận';
        if (!record.salaryMin && !record.salaryMax) return 'Thỏa thuận';
        const min = (record.salaryMin / 1000000).toFixed(0);
        const max = (record.salaryMax / 1000000).toFixed(0);
        return `${min} - ${max} triệu`;
    };

    // Loading state
    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <Row gutter={16}>
                    {[1, 2, 3, 4].map((i) => (
                        <Col span={6} key={i}>
                            <Skeleton.Button active block style={{ height: 80 }} />
                        </Col>
                    ))}
                </Row>
                <Skeleton active paragraph={{ rows: 8 }} />
            </div>
        );
    }

    // Filtered jobs - now filtering from API data
    const filteredJobs = jobs.filter((job) => {
        const matchSearch = job.title?.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'all' || job.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const getActionItems = (record) => [
        {
            key: 'edit',
            icon: <Edit size={14} />,
            label: 'Chỉnh sửa',
            onClick: () => handleEdit(record),
        },

        record.isBoosted
            ? {
                  key: 'boosted',
                  icon: <Crown size={14} className="text-orange-500" />,
                  label: (
                      <span className="text-orange-500 font-medium flex items-center gap-1">
                          <Zap size={12} /> Đang TOP đến {dayjs(record.boostExpiry).format('DD/MM/YYYY')}
                      </span>
                  ),
                  disabled: true,
              }
            : {
                  key: 'boost',
                  icon: <Rocket size={14} className="text-orange-500" />,
                  label: (
                      <span className="text-orange-500 font-medium flex items-center gap-1">
                          <Zap size={12} /> Đẩy tin lên TOP
                      </span>
                  ),
                  onClick: () => handleBoost(record),
              },
        { type: 'divider' },
        {
            key: 'delete',
            icon: <Trash2 size={14} className="text-red-500" />,
            label: <span className="text-red-500">Xóa</span>,
            onClick: () => handleDelete(record),
        },
    ];

    const columns = [
        {
            title: 'Vị trí tuyển dụng',
            key: 'title',
            render: (_, record) => (
                <div className="flex items-start gap-2">
                    <div>
                        <div className="flex items-center gap-2">
                            <p className="font-semibold text-gray-800">{record.title}</p>
                            {record.isBoosted && (
                                <Tooltip title={`TOP đến ${dayjs(record.boostExpiry).format('DD/MM/YYYY')}`}>
                                    <Tag color="orange" className="flex items-center gap-1 text-xs">
                                        <Crown size={10} /> TOP
                                    </Tag>
                                </Tooltip>
                            )}
                        </div>
                        <p className="text-xs text-gray-500">{record.department}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Địa điểm',
            dataIndex: 'location',
            key: 'location',
            render: (location) => (
                <span className="flex items-center gap-1 text-gray-600">
                    <MapPin size={14} />
                    {location}
                </span>
            ),
        },
        {
            title: 'Loại hình',
            dataIndex: 'type',
            key: 'type',
            render: (type) => <Tag color={jobTypeConfig[type]?.color}>{jobTypeConfig[type]?.text}</Tag>,
        },
        {
            title: 'Mức lương',
            key: 'salary',
            render: (_, record) => (
                <span className="flex items-center gap-1 text-green-600 font-medium">
                    <DollarSign size={14} />
                    {formatSalaryDisplay(record)}
                </span>
            ),
        },
        {
            title: 'Ứng viên',
            dataIndex: 'applicants',
            key: 'applicants',
            render: (num) => (
                <Tooltip title="Số lượng ứng viên">
                    <span className="flex items-center gap-1">
                        <Users size={14} className="text-blue-500" />
                        {num}
                    </span>
                </Tooltip>
            ),
        },
        {
            title: 'Lượt xem',
            dataIndex: 'views',
            key: 'views',
            render: (num) => (
                <Tooltip title="Lượt xem">
                    <span className="flex items-center gap-1">
                        <TrendingUp size={14} className="text-purple-500" />
                        {(num || 0).toLocaleString()}
                    </span>
                </Tooltip>
            ),
        },
        {
            title: 'Hạn nộp',
            dataIndex: 'deadline',
            key: 'deadline',
            render: (date) => {
                const isExpired = dayjs(date).isBefore(dayjs());
                return (
                    <span className={`flex items-center gap-1 ${isExpired ? 'text-red-500' : 'text-gray-600'}`}>
                        <Calendar size={14} />
                        {dayjs(date).format('DD/MM/YYYY')}
                    </span>
                );
            },
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status) => <Tag color={statusConfig[status]?.color}>{statusConfig[status]?.text}</Tag>,
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 80,
            render: (_, record) => (
                <Dropdown menu={{ items: getActionItems(record) }} trigger={['click']} placement="bottomRight">
                    <Button type="text" icon={<MoreVertical size={16} />} />
                </Dropdown>
            ),
        },
    ];

    // Stats
    const stats = [
        { label: 'Đang tuyển', value: jobs.filter((j) => j.status === 'active').length, color: 'text-green-600' },
        { label: 'Tạm dừng', value: jobs.filter((j) => j.status === 'paused').length, color: 'text-orange-600' },
        { label: 'Đã đóng', value: jobs.filter((j) => j.status === 'closed').length, color: 'text-gray-500' },
        {
            label: 'Tổng ứng viên',
            value: jobs.reduce((sum, j) => sum + (j.applicants || 0), 0),
            color: 'text-blue-600',
        },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý tin tuyển dụng</h1>
                    <p className="text-gray-500 text-sm mt-1">Tạo và quản lý các tin tuyển dụng</p>
                </div>
                <div className="flex gap-2">
                    <Button icon={<RefreshCw size={16} />} onClick={fetchData}>
                        Làm mới
                    </Button>
                    <Button type="primary" icon={<Plus size={16} />} onClick={handleCreate}>
                        Đăng tin mới
                    </Button>
                </div>
            </div>

            {/* Quick Stats */}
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
                        placeholder="Tìm theo tên vị trí..."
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
                            { value: 'active', label: 'Đang tuyển' },
                            { value: 'paused', label: 'Tạm dừng' },
                            { value: 'closed', label: 'Đã đóng' },
                        ]}
                        className="w-48"
                    />
                </div>
            </Card>

            {/* Jobs Table */}
            <Card className="shadow-md border-0">
                {filteredJobs.length > 0 ? (
                    <Table columns={columns} dataSource={filteredJobs} pagination={{ pageSize: 10 }} rowKey="_id" />
                ) : (
                    <Empty description="Chưa có tin tuyển dụng nào" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                )}
            </Card>

            {/* Create/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <Briefcase className="text-blue-500" />
                        <span>{editingJob ? 'Chỉnh sửa tin tuyển dụng' : 'Tạo tin tuyển dụng mới'}</span>
                    </div>
                }
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                footer={null}
                width={700}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit} className="mt-4">
                    <Form.Item
                        name="title"
                        label="Tiêu đề vị trí"
                        rules={[{ required: true, message: 'Nhập tiêu đề vị trí' }]}
                    >
                        <Input placeholder="VD: Senior Frontend Developer" />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="category" label="Ngành nghề">
                                <Select placeholder="Chọn ngành nghề">
                                    {dataCategory.map((item) => (
                                        <Select.Option key={item._id} value={item._id}>
                                            {item.name}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="location"
                                label="Địa chỉ làm việc"
                                rules={[{ required: true, message: 'Vui lòng nhập hoặc chọn địa chỉ' }]}
                            >
                                <AutoComplete
                                    options={dataSearch?.map((item) => ({ value: item.description }))}
                                    onSearch={handleLocationSearch}
                                    onSelect={handleLocationSelect}
                                    onChange={(value) => {
                                        form.setFieldsValue({ address: value });
                                        setMapQuery(value || 'Lăng Chủ tịch Hồ Chí Minh');
                                    }}
                                    placeholder="Nhập địa chỉ hoặc chọn từ gợi ý..."
                                >
                                    <Input />
                                </AutoComplete>
                            </Form.Item>
                        </Col>
                    </Row>

                    <div>
                        {mapQuery && (
                            <iframe
                                className="mb-4"
                                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                                width="100%"
                                height="250"
                                style={{ border: 0, borderRadius: '8px' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Property Location"
                            />
                        )}
                    </div>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="type"
                                label="Loại hình công việc"
                                rules={[{ required: true, message: 'Chọn loại hình' }]}
                            >
                                <Select
                                    options={[
                                        { value: 'full-time', label: 'Toàn thời gian' },
                                        { value: 'part-time', label: 'Bán thời gian' },
                                        { value: 'internship', label: 'Thực tập' },
                                        { value: 'contract', label: 'Hợp đồng' },
                                    ]}
                                    placeholder="Chọn loại hình"
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="experience" label="Kinh nghiệm yêu cầu">
                                <Input placeholder="VD: 2-3 năm" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="salaryMin" label="Lương tối thiểu (VNĐ)">
                                <InputNumber
                                    className="w-full"
                                    style={{ width: '100%' }}
                                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    parser={(value) => value.replace(/\$\s?|(,*)/g, '')}
                                    placeholder="15,000,000"
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="salaryMax" label="Lương tối đa (VNĐ)">
                                <InputNumber
                                    className="w-full"
                                    style={{ width: '100%' }}
                                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    parser={(value) => value.replace(/\$\s?|(,*)/g, '')}
                                    placeholder="25,000,000"
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item name="deadline" label="Hạn nộp hồ sơ">
                        <Input type="date" />
                    </Form.Item>
                    <div className="mt-4">
                        <Form.Item name="description" label="Mô tả công việc">
                            <ReactQuill theme="snow" style={{ height: 250 }} />
                        </Form.Item>
                    </div>
                    <div className="mt-15">
                        <Form.Item name="requirements" label="Yêu cầu ứng viên">
                            <ReactQuill theme="snow" style={{ height: 250 }} />
                        </Form.Item>
                    </div>
                    <div className="mt-15">
                        <Form.Item name="benefits" label="Quyền lợi">
                            <ReactQuill theme="snow" style={{ height: 250 }} />
                        </Form.Item>
                    </div>

                    <div className="flex justify-end gap-2 pt-10 border-t">
                        <Button onClick={() => setModalVisible(false)}>Hủy</Button>
                        <Button type="primary" htmlType="submit">
                            {editingJob ? 'Cập nhật' : 'Đăng tin'}
                        </Button>
                    </div>
                </Form>
            </Modal>

            {/* Boost Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <Rocket className="text-orange-500" />
                        <span>Đẩy tin lên TOP</span>
                    </div>
                }
                open={boostModal}
                onCancel={() => {
                    setBoostModal(false);
                    setSelectedJobForBoost(null);
                    setSelectedBoostPackage(null);
                }}
                footer={null}
                width={550}
            >
                {selectedJobForBoost && (
                    <div className="space-y-6 py-4">
                        {/* Selected Job Info */}
                        <Card className="bg-gray-50 border-gray-200">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                    <Briefcase className="text-blue-500" size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold">{selectedJobForBoost.title}</p>
                                    <p className="text-sm text-gray-500">{selectedJobForBoost.department}</p>
                                </div>
                            </div>
                        </Card>

                        {/* Wallet Balance */}
                        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg mt-2">
                            <span className="text-gray-600">Số dư ví:</span>
                            <span className="font-bold text-blue-600 text-lg">
                                {dataUser.balance.toLocaleString()} VNĐ
                            </span>
                        </div>

                        {/* Boost Packages */}
                        <div>
                            <p className="font-medium mb-3">Chọn gói đẩy tin:</p>
                            <Row gutter={[12, 12]}>
                                {boostPackages.map((pkg) => (
                                    <Col span={12} key={pkg._id}>
                                        <Card
                                            className={`cursor-pointer text-center transition-all relative ${
                                                selectedBoostPackage === pkg._id
                                                    ? 'border-orange-500 bg-orange-50 shadow-md'
                                                    : 'border-gray-200 hover:border-orange-300'
                                            }`}
                                            bodyStyle={{ padding: 16 }}
                                            onClick={() => setSelectedBoostPackage(pkg._id)}
                                        >
                                            <div className="flex items-center justify-center gap-1 mb-2">
                                                <Zap size={16} className="text-orange-500" />
                                                <span className="font-semibold">{pkg.name}</span>
                                            </div>
                                            <p className="text-xl font-bold text-orange-600">
                                                {formatMoney(pkg.price)}
                                            </p>
                                            {dataUser.balance < pkg.price && (
                                                <p className="text-xs text-red-500 mt-1">Không đủ số dư</p>
                                            )}
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </div>

                        {/* Benefits */}
                        <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
                            <p className="font-medium mb-2 flex items-center gap-2">
                                <Crown className="text-orange-500" size={16} />
                                Quyền lợi khi đẩy tin TOP:
                            </p>
                            <ul className="text-sm text-gray-600 space-y-1 ml-6 list-disc">
                                <li>Hiển thị đầu tiên trong danh sách tìm kiếm</li>
                                <li>Tăng 300% lượt xem tin tuyển dụng</li>
                                <li>Thu hút nhiều ứng viên chất lượng hơn</li>
                                <li>Icon TOP nổi bật trong kết quả tìm kiếm</li>
                            </ul>
                        </Card>

                        {/* Actions */}
                        <div className="flex justify-end gap-2 pt-2">
                            <Button onClick={() => setBoostModal(false)}>Hủy</Button>
                            <Button
                                type="primary"
                                className="bg-orange-500 hover:bg-orange-600"
                                onClick={confirmBoost}
                                disabled={
                                    !selectedBoostPackage ||
                                    dataUser.balance < boostPackages.find((p) => p.id === selectedBoostPackage)?.price
                                }
                            >
                                <Rocket size={14} className="mr-1" />
                                Đẩy tin ngay
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default JobManagement;
