import { useState, useEffect } from 'react';
import { Card, Form, Input, Button, Upload, message, Row, Col, Divider, Select, Skeleton } from 'antd';
import {
    Building2,
    Mail,
    Phone,
    MapPin,
    Globe,
    Users,
    Calendar,
    Upload as UploadIcon,
    Save,
    Facebook,
    Linkedin,
} from 'lucide-react';
import { getMyCompany, updateCompany, uploadCompanyLogo, uploadCompanyCover } from '../../config/companyRequest';

import { useStore } from '../../hooks/useStore';

const { TextArea } = Input;

function CompanyInfo() {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [logoUrl, setLogoUrl] = useState(null);
    const [coverUrl, setCoverUrl] = useState(null);

    const { dataCategory } = useStore();

    const initialData = {};
    // Fetch company data on mount
    useEffect(() => {
        fetchCompanyData();
    }, []);

    const fetchCompanyData = async () => {
        setPageLoading(true);
        try {
            const response = await getMyCompany();
            if (response.success && response.data) {
                const company = response.data;
                form.setFieldsValue({
                    name: company.companyName,
                    email: company.companyEmail,
                    phone: company.companyPhone,
                    address: company.companyAddress,
                    website: company.companyWebsite,
                    industry: company.industry,
                    size: company.companySize,
                    founded: company.foundedYear?.toString(),
                    description: company.companyDescription,
                    facebook: company.socialLinks?.facebook,
                    linkedin: company.socialLinks?.linkedin,
                });
                setLogoUrl(company.companyLogo);
                setCoverUrl(company.companyCover);
            }
        } catch (error) {
            console.error('Error fetching company:', error);
        } finally {
            setPageLoading(false);
        }
    };

    const industryOptions = [
        { value: 'technology', label: 'Công nghệ thông tin' },
        { value: 'finance', label: 'Tài chính - Ngân hàng' },
        { value: 'education', label: 'Giáo dục' },
        { value: 'healthcare', label: 'Y tế - Sức khỏe' },
        { value: 'ecommerce', label: 'Thương mại điện tử' },
        { value: 'manufacturing', label: 'Sản xuất' },
        { value: 'other', label: 'Khác' },
    ];

    const sizeOptions = [
        { value: '1-10', label: '1-10 nhân viên' },
        { value: '11-50', label: '11-50 nhân viên' },
        { value: '51-100', label: '51-100 nhân viên' },
        { value: '100-500', label: '100-500 nhân viên' },
        { value: '500+', label: 'Trên 500 nhân viên' },
    ];

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            const response = await updateCompany({
                companyName: values.name,
                companyEmail: values.email,
                companyPhone: values.phone,
                companyAddress: values.address,
                companyWebsite: values.website,
                companyDescription: values.description,
                industry: values.industry,
                companySize: values.size,
                foundedYear: values.founded ? parseInt(values.founded) : null,
                socialLinks: {
                    facebook: values.facebook,
                    linkedin: values.linkedin,
                },
            });
            if (response.success) {
                message.success('Cập nhật thông tin thành công!');
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Có lỗi xảy ra!');
        } finally {
            setLoading(false);
        }
    };

    const handleLogoUpload = async (info) => {
        const file = info.file.originFileObj || info.file;
        if (!file) return;

        // Convert to base64
        const reader = new FileReader();
        reader.onload = async () => {
            try {
                const response = await uploadCompanyLogo(reader.result);
                if (response.success) {
                    setLogoUrl(response.data.companyLogo);
                    message.success('Tải logo thành công!');
                }
            } catch (error) {
                message.error('Không thể tải logo');
            }
        };
        reader.readAsDataURL(file);
    };

    const handleCoverUpload = async (info) => {
        const file = info.file.originFileObj || info.file;
        if (!file) return;

        // Convert to base64
        const reader = new FileReader();
        reader.onload = async () => {
            try {
                const response = await uploadCompanyCover(reader.result);
                if (response.success) {
                    setCoverUrl(response.data.companyCover);
                    message.success('Tải ảnh bìa thành công!');
                }
            } catch (error) {
                message.error('Không thể tải ảnh bìa');
            }
        };
        reader.readAsDataURL(file);
    };

    // Loading state
    if (pageLoading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <Skeleton active paragraph={{ rows: 10 }} />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Thông tin công ty</h1>
                <p className="text-gray-500 text-sm mt-1">Cập nhật thông tin và hình ảnh công ty</p>
            </div>

            {/* Cover Image */}
            <Card className="shadow-md border-0 overflow-hidden">
                <div
                    className="h-48 -m-6 mb-4 bg-gradient-to-r from-blue-500 to-blue-700 relative"
                    style={coverUrl ? { backgroundImage: `url(${coverUrl})`, backgroundSize: 'cover' } : {}}
                >
                    <div className="absolute -bottom-12 left-6">
                        <Upload
                            showUploadList={false}
                            beforeUpload={() => false}
                            onChange={handleLogoUpload}
                            accept="image/*"
                        >
                            <div className="w-24 h-24 rounded-xl bg-white shadow-lg flex items-center justify-center cursor-pointer hover:shadow-xl transition-shadow border-4 border-white overflow-hidden">
                                {logoUrl ? (
                                    <img
                                        src={`${import.meta.env.VITE_API_URL}/uploads/logo/${logoUrl}`}
                                        alt="Logo"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="text-center">
                                        <Building2 className="w-8 h-8 text-gray-400 mx-auto" />
                                        <span className="text-xs text-gray-400">Upload</span>
                                    </div>
                                )}
                            </div>
                        </Upload>
                    </div>
                </div>
                <div className="pt-8 pl-32">
                    <h2 className="text-xl font-bold text-gray-800">{initialData.name}</h2>
                    <p className="text-gray-500">{initialData.industry}</p>
                </div>
            </Card>

            {/* Form */}
            <Card className="shadow-md border-0">
                <Form form={form} layout="vertical" initialValues={initialData} onFinish={handleSubmit}>
                    <Divider orientation="left">Thông tin cơ bản</Divider>

                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item
                                name="name"
                                label="Tên công ty"
                                rules={[{ required: true, message: 'Vui lòng nhập tên công ty' }]}
                            >
                                <Input
                                    prefix={<Building2 size={16} className="text-gray-400" />}
                                    placeholder="Tên công ty"
                                />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item
                                name="email"
                                label="Email"
                                rules={[
                                    { required: true, message: 'Vui lòng nhập email' },
                                    { type: 'email', message: 'Email không hợp lệ' },
                                ]}
                            >
                                <Input
                                    prefix={<Mail size={16} className="text-gray-400" />}
                                    placeholder="email@company.com"
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item name="phone" label="Số điện thoại">
                                <Input
                                    prefix={<Phone size={16} className="text-gray-400" />}
                                    placeholder="Số điện thoại"
                                />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item name="website" label="Website">
                                <Input
                                    prefix={<Globe size={16} className="text-gray-400" />}
                                    placeholder="https://company.com"
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item name="address" label="Địa chỉ">
                        <Input prefix={<MapPin size={16} className="text-gray-400" />} placeholder="Địa chỉ công ty" />
                    </Form.Item>

                    <Divider orientation="left">Chi tiết công ty</Divider>

                    <Row gutter={16}>
                        <Col xs={24} md={8}>
                            <Form.Item name="industry" label="Ngành nghề">
                                <Select placeholder="Chọn ngành nghề">
                                    {dataCategory.map((item) => (
                                        <Select.Option key={item._id} value={item._id}>
                                            {item.name}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                            <Form.Item name="size" label="Quy mô">
                                <Select
                                    options={sizeOptions}
                                    placeholder="Chọn quy mô"
                                    suffixIcon={<Users size={16} className="text-gray-400" />}
                                />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                            <Form.Item name="founded" label="Năm thành lập">
                                <Input prefix={<Calendar size={16} className="text-gray-400" />} placeholder="2020" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item name="description" label="Giới thiệu công ty">
                        <TextArea
                            rows={5}
                            placeholder="Mô tả về công ty, văn hóa, sứ mệnh..."
                            showCount
                            maxLength={1000}
                        />
                    </Form.Item>

                    <Divider orientation="left">Mạng xã hội</Divider>

                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item name="facebook" label="Facebook">
                                <Input
                                    prefix={<Facebook size={16} className="text-gray-400" />}
                                    placeholder="https://facebook.com/company"
                                />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item name="linkedin" label="LinkedIn">
                                <Input
                                    prefix={<Linkedin size={16} className="text-gray-400" />}
                                    placeholder="https://linkedin.com/company/..."
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <div className="flex justify-end pt-4">
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                            icon={<Save size={16} />}
                            className="flex items-center gap-2"
                        >
                            Lưu thay đổi
                        </Button>
                    </div>
                </Form>
            </Card>
        </div>
    );
}

export default CompanyInfo;
