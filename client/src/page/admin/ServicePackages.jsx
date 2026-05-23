import { useState, useEffect } from 'react';
import {
    Card,
    Table,
    Button,
    Input,
    Modal,
    Form,
    InputNumber,
    Skeleton,
    Row,
    Col,
    message,
    Popconfirm,
    Empty,
} from 'antd';
import { Plus, Edit, Trash2, Package, DollarSign, RefreshCw, Zap, Clock } from 'lucide-react';
import { createPackage, getAllPackage } from '../../config/packageRequest';

const { TextArea } = Input;

function ServicePackages() {
    const [loading, setLoading] = useState(true);
    const [packages, setPackages] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingPackage, setEditingPackage] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [form] = Form.useForm();

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        setLoading(true);
        try {
            // TODO: Call API to get packages
            // const res = await getPackages();
            // setPackages(res.metadata);

            // Demo data matching model: { name, price, description, durationDays }
            setTimeout(async () => {
                const res = await getAllPackage();
                setPackages(res.metadata);
                setLoading(false);
            }, 500);
        } catch (error) {
            message.error('Không thể tải danh sách gói');
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingPackage(null);
        form.resetFields();
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingPackage(record);
        form.setFieldsValue(record);
        setModalVisible(true);
    };

    const handleDelete = async (record) => {
        try {
            // TODO: Call API to delete package
            // await deletePackage(record._id);
            message.success(`Đã xóa gói "${record.name}"`);
            fetchPackages();
        } catch (error) {
            message.error('Không thể xóa gói');
        }
    };

    const handleSubmit = async (values) => {
        setSubmitting(true);
        try {
            if (editingPackage) {
                // TODO: Call API to update package
                // await updatePackage(editingPackage._id, values);
                message.success('Đã cập nhật gói dịch vụ');
            } else {
                // TODO: Call API to create package
                // await createPackage(values);
                await createPackage(values);
                message.success('Đã tạo gói dịch vụ mới');
            }
            setModalVisible(false);
            form.resetFields();
            fetchPackages();
        } catch (error) {
            message.error(error.response?.data?.message || 'Có lỗi xảy ra');
        } finally {
            setSubmitting(false);
        }
    };

    const formatMoney = (amount) => {
        return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
    };

    const columns = [
        {
            title: 'Gói dịch vụ',
            key: 'package',
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
                        <Zap className="text-blue-500" size={20} />
                    </div>
                    <div>
                        <p className="font-semibold text-gray-800">{record.name}</p>
                        <p className="text-xs text-gray-500 max-w-md truncate">{record.description}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Giá',
            dataIndex: 'price',
            key: 'price',
            width: 140,
            render: (price) => <span className="font-bold text-green-600 text-lg">{formatMoney(price)}</span>,
        },
        {
            title: 'Thời hạn',
            dataIndex: 'durationDays',
            key: 'durationDays',
            width: 120,
            render: (days) => (
                <span className="flex items-center gap-1 text-blue-600 font-medium">
                    <Clock size={14} />
                    {days} ngày
                </span>
            ),
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            key: 'description',
            ellipsis: true,
            render: (text) => <span className="text-gray-600">{text}</span>,
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 120,
            render: (_, record) => (
                <div className="flex gap-1">
                    <Button
                        type="text"
                        icon={<Edit size={16} />}
                        onClick={() => handleEdit(record)}
                        className="text-blue-500 hover:text-blue-600"
                    />
                    <Popconfirm
                        title="Xác nhận xóa gói này?"
                        onConfirm={() => handleDelete(record)}
                        okText="Xóa"
                        cancelText="Hủy"
                    >
                        <Button type="text" danger icon={<Trash2 size={16} />} />
                    </Popconfirm>
                </div>
            ),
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
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Package className="text-blue-500" />
                        Quản lý gói dịch vụ
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">Quản lý các gói đẩy tin cho công ty</p>
                </div>
                <div className="flex gap-2">
                    <Button icon={<RefreshCw size={16} />} onClick={fetchPackages}>
                        Làm mới
                    </Button>
                    <Button type="primary" icon={<Plus size={16} />} onClick={handleCreate}>
                        Thêm gói mới
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <Row gutter={16}>
                <Col xs={24} sm={8}>
                    <Card className="shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                                <Package className="text-blue-600" size={24} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-blue-600">{packages.length}</p>
                                <p className="text-gray-500 text-sm">Tổng số gói</p>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card className="shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                                <DollarSign className="text-green-600" size={24} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-green-600">
                                    {formatMoney(Math.min(...packages.map((p) => p.price)))}
                                </p>
                                <p className="text-gray-500 text-sm">Giá thấp nhất</p>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card className="shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                                <Zap className="text-purple-600" size={24} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-purple-600">
                                    {formatMoney(Math.max(...packages.map((p) => p.price)))}
                                </p>
                                <p className="text-gray-500 text-sm">Giá cao nhất</p>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Table */}
            <Card className="shadow-sm border border-gray-100">
                {packages.length > 0 ? (
                    <Table columns={columns} dataSource={packages} pagination={false} rowKey="_id" />
                ) : (
                    <Empty description="Chưa có gói dịch vụ nào" />
                )}
            </Card>

            {/* Create/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <Package className="text-blue-500" />
                        <span>{editingPackage ? 'Chỉnh sửa gói' : 'Tạo gói mới'}</span>
                    </div>
                }
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                footer={null}
                width={500}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit} className="mt-4">
                    <Form.Item
                        name="name"
                        label="Tên gói"
                        rules={[{ required: true, message: 'Vui lòng nhập tên gói' }]}
                    >
                        <Input placeholder="VD: Gói đẩy tin 3 ngày" size="large" />
                    </Form.Item>

                    <Form.Item
                        name="price"
                        label="Giá (VNĐ)"
                        rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
                    >
                        <InputNumber
                            className="w-full"
                            style={{ width: '100%' }}
                            size="large"
                            min={0}
                            step={10000}
                            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={(value) => value.replace(/\$\s?|(,*)/g, '')}
                            placeholder="VD: 100,000"
                        />
                    </Form.Item>

                    <Form.Item
                        name="durationDays"
                        label="Số ngày hiệu lực"
                        rules={[{ required: true, message: 'Vui lòng nhập số ngày' }]}
                    >
                        <InputNumber
                            className="w-full"
                            style={{ width: '100%' }}
                            size="large"
                            min={1}
                            placeholder="VD: 7"
                            addonAfter="ngày"
                        />
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="Mô tả"
                        rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
                    >
                        <TextArea rows={3} placeholder="Mô tả chi tiết về gói dịch vụ" />
                    </Form.Item>

                    <div className="flex justify-end gap-2 pt-4 border-t">
                        <Button onClick={() => setModalVisible(false)}>Hủy</Button>
                        <Button type="primary" htmlType="submit" loading={submitting}>
                            {editingPackage ? 'Cập nhật' : 'Tạo gói'}
                        </Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}

export default ServicePackages;
