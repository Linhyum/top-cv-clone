import { useState, useEffect } from 'react';
import { Table, Button, Input, Modal, Form, Skeleton, message, Popconfirm, Upload, Image } from 'antd';
import { Plus, Edit, Trash2, Search, Layers, RefreshCw, Upload as UploadIcon, ImageIcon } from 'lucide-react';
import { requestCreateCategory, requestGetAllCategory } from '../../config/categoryRequest';
import { request } from '../../config/request';

const API_URL = import.meta.env.VITE_API_URL;

function IndustryManagement() {
    const [loading, setLoading] = useState(true);
    const [industries, setIndustries] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [editingIndustry, setEditingIndustry] = useState(null);
    const [fileList, setFileList] = useState([]);
    const [submitting, setSubmitting] = useState(false);

    const [form] = Form.useForm();

    useEffect(() => {
        fetchIndustries();
    }, []);

    const fetchIndustries = async () => {
        setLoading(true);
        try {
            const res = await requestGetAllCategory();
            setIndustries(res.metadata || []);
        } catch (error) {
            message.error('Không thể tải danh sách ngành nghề');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingIndustry(null);
        form.resetFields();
        setFileList([]);
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingIndustry(record);
        form.setFieldsValue({ name: record.name });
        if (record.image) {
            setFileList([
                {
                    uid: '-1',
                    name: record.image,
                    status: 'done',
                    url: `${API_URL}/uploads/industries/${record.image}`,
                    thumbUrl: `${API_URL}/uploads/industries/${record.image}`,
                },
            ]);
        } else {
            setFileList([]);
        }
        setModalVisible(true);
    };

    const handleDelete = async (record) => {
        try {
            await request.delete(`/api/industries/${record._id}`);
            message.success(`Đã xóa ngành "${record.name}"`);
            fetchIndustries();
        } catch (error) {
            message.error('Không thể xóa ngành nghề');
        }
    };

    const handleSubmit = async (values) => {
        if (fileList.length === 0) {
            message.error('Vui lòng chọn hình ảnh');
            return;
        }

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('name', values.name);

            // Get the actual file from originFileObj (new upload) or skip if editing with existing image
            const file = fileList[0]?.originFileObj || fileList[0];
            if (file && file instanceof File) {
                formData.append('image', file);
            }

            if (editingIndustry) {
                await request.put(`/api/industries/${editingIndustry._id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                message.success('Đã cập nhật ngành nghề');
            } else {
                await requestCreateCategory(formData);
                message.success('Đã thêm ngành nghề mới');
            }

            setModalVisible(false);
            form.resetFields();
            setFileList([]);
            fetchIndustries();
        } catch (error) {
            message.error('Có lỗi xảy ra, vui lòng thử lại');
        } finally {
            setSubmitting(false);
        }
    };

    const handleUploadChange = ({ fileList: newFileList }) => {
        setFileList(newFileList);
    };

    const uploadProps = {
        onRemove: () => {
            setFileList([]);
        },
        beforeUpload: (file) => {
            const isImage = file.type.startsWith('image/');
            if (!isImage) {
                message.error('Chỉ được upload file ảnh!');
                return Upload.LIST_IGNORE;
            }
            const isLt2M = file.size / 1024 / 1024 < 2;
            if (!isLt2M) {
                message.error('Ảnh phải nhỏ hơn 2MB!');
                return Upload.LIST_IGNORE;
            }
            return false;
        },
        onChange: handleUploadChange,
        fileList,
        listType: 'picture-card',
        maxCount: 1,
    };

    const columns = [
        {
            title: 'STT',
            key: 'index',
            width: 60,
            render: (_, __, index) => <span className="text-gray-500 font-medium">{index + 1}</span>,
        },
        {
            title: 'Ngành nghề',
            key: 'industry',
            render: (_, record) => (
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center border border-gray-200">
                        {record.image ? (
                            <Image
                                src={`${API_URL}/uploads/industries/${record.image}`}
                                alt={record.name}
                                className="w-full h-full object-cover"
                                preview={{
                                    mask: <span className="text-xs">Xem</span>,
                                }}
                            />
                        ) : (
                            <ImageIcon size={24} className="text-gray-400" />
                        )}
                    </div>
                    <div>
                        <p className="font-semibold text-gray-900 text-base">{record.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">ID: {record._id}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'createdAt',
            key: 'createdAt',
            width: 150,
            render: (date) => (
                <span className="text-gray-600 text-sm">{date ? new Date(date).toLocaleDateString('vi-VN') : '-'}</span>
            ),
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
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    />
                    <Popconfirm
                        title="Xóa ngành nghề này?"
                        description="Hành động này không thể hoàn tác"
                        onConfirm={() => handleDelete(record)}
                        okText="Xóa"
                        cancelText="Hủy"
                        okButtonProps={{ danger: true }}
                    >
                        <Button type="text" danger icon={<Trash2 size={16} />} className="hover:bg-red-50" />
                    </Popconfirm>
                </div>
            ),
        },
    ];

    const filteredData = industries.filter((item) => item.name?.toLowerCase().includes(searchText.toLowerCase()));

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <div className="grid grid-cols-2 gap-4">
                    {[1, 2].map((i) => (
                        <Skeleton.Button key={i} active block style={{ height: 80 }} />
                    ))}
                </div>
                <Skeleton active paragraph={{ rows: 8 }} />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Quản lý ngành nghề</h1>
                    <p className="text-gray-500 mt-1">Quản lý danh mục ngành nghề trên hệ thống</p>
                </div>
                <div className="flex gap-2">
                    <Button icon={<RefreshCw size={16} />} onClick={fetchIndustries} loading={loading}>
                        Làm mới
                    </Button>
                    <Button
                        type="primary"
                        icon={<Plus size={16} />}
                        onClick={handleCreate}
                        className="bg-indigo-600 hover:bg-indigo-700"
                    >
                        Thêm ngành
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                            <Layers size={24} className="text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900">{industries.length}</p>
                            <p className="text-sm text-gray-500">Tổng ngành nghề</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                            <ImageIcon size={24} className="text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900">
                                {industries.filter((i) => i.image).length}
                            </p>
                            <p className="text-sm text-gray-500">Có hình ảnh</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search & Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="p-4 border-b border-gray-100">
                    <Input
                        placeholder="Tìm kiếm ngành nghề..."
                        prefix={<Search size={16} className="text-gray-400" />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        className="max-w-sm"
                        allowClear
                    />
                </div>
                <Table
                    columns={columns}
                    dataSource={filteredData}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} ngành nghề`,
                    }}
                    rowKey="_id"
                    locale={{ emptyText: 'Chưa có ngành nghề nào' }}
                />
            </div>

            {/* Create/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                            <Layers size={20} className="text-indigo-600" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">
                                {editingIndustry ? 'Chỉnh sửa ngành nghề' : 'Thêm ngành nghề mới'}
                            </p>
                            <p className="text-xs text-gray-500 font-normal">
                                {editingIndustry ? 'Cập nhật thông tin ngành' : 'Tạo danh mục ngành nghề mới'}
                            </p>
                        </div>
                    </div>
                }
                open={modalVisible}
                onCancel={() => {
                    setModalVisible(false);
                    setFileList([]);
                    form.resetFields();
                }}
                footer={null}
                width={480}
                destroyOnClose
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit} className="mt-6">
                    <Form.Item
                        name="name"
                        label={<span className="font-medium">Tên ngành nghề</span>}
                        rules={[{ required: true, message: 'Vui lòng nhập tên ngành' }]}
                    >
                        <Input placeholder="VD: Công nghệ thông tin" size="large" className="rounded-lg" />
                    </Form.Item>

                    <Form.Item label={<span className="font-medium">Hình ảnh</span>} required>
                        <Upload {...uploadProps}>
                            {fileList.length === 0 && (
                                <div className="flex flex-col items-center gap-2 py-2">
                                    <UploadIcon size={24} className="text-gray-400" />
                                    <span className="text-sm text-gray-500">Tải ảnh lên</span>
                                </div>
                            )}
                        </Upload>
                        <p className="text-xs text-gray-400 mt-2">Hỗ trợ: JPG, PNG. Dung lượng tối đa: 2MB</p>
                    </Form.Item>

                    <div className="flex justify-end gap-3 pt-4 border-t mt-6">
                        <Button
                            onClick={() => {
                                setModalVisible(false);
                                setFileList([]);
                                form.resetFields();
                            }}
                            size="large"
                        >
                            Hủy
                        </Button>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={submitting}
                            size="large"
                            className="bg-indigo-600 hover:bg-indigo-700"
                        >
                            {editingIndustry ? 'Cập nhật' : 'Thêm mới'}
                        </Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}

export default IndustryManagement;
