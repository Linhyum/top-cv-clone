import { useState, useEffect } from 'react';
import { Form, Input, Button, Select, Upload, message, Checkbox, InputNumber } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import {
    Building2,
    Mail,
    Phone,
    Lock,
    MapPin,
    Users,
    FileText,
    Upload as UploadIcon,
    ArrowRight,
    Briefcase,
    CheckCircle2,
    Shield,
    Zap,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { requestGetAllCategory } from '../config/categoryRequest';
import { requestCreateCompany } from '../config/companyRequest';
import { toast } from 'react-toastify';

const { TextArea } = Input;

function RegisterCompany() {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [logoFile, setLogoFile] = useState(null);
    const [logoPreview, setLogoPreview] = useState(null);
    const [industries, setIndustries] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchIndustries = async () => {
            try {
                const res = await requestGetAllCategory();
                setIndustries(res.metadata || []);
            } catch (error) {
                console.error('Error fetching industries:', error);
            }
        };
        fetchIndustries();
    }, []);

    const companySizes = [
        { value: '1-10', label: '1-10 nhân viên' },
        { value: '11-50', label: '11-50 nhân viên' },
        { value: '51-200', label: '51-200 nhân viên' },
        { value: '201-500', label: '201-500 nhân viên' },
        { value: '501-1000', label: '501-1000 nhân viên' },
        { value: '1000+', label: 'Trên 1000 nhân viên' },
    ];

    const handleLogoChange = (info) => {
        const file = info.file;
        if (file) {
            const isImage = file.type?.startsWith('image/');
            if (!isImage) {
                message.error('Chỉ được upload file ảnh!');
                return;
            }
            setLogoFile(file);
            const reader = new FileReader();
            reader.onload = (e) => setLogoPreview(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            const formData = new FormData();
            Object.keys(values).forEach((key) => {
                if (values[key]) formData.append(key, values[key]);
            });
            if (logoFile) {
                formData.append('logo', logoFile);
            }

            // TODO: Call API to register company
            await requestCreateCompany(formData);

            toast.success('Đăng ký thành công! Vui lòng chờ admin duyệt tài khoản.');
            navigate('/login');
        } catch (error) {
            toast.error(error.response.data.message);
        } finally {
            setLoading(false);
        }
    };

    const benefits = [
        { icon: <Briefcase size={20} />, text: 'Đăng tin tuyển dụng không giới hạn' },
        { icon: <Users size={20} />, text: 'Tiếp cận hàng nghìn ứng viên chất lượng' },
        { icon: <Zap size={20} />, text: 'Công cụ quản lý tuyển dụng thông minh' },
        { icon: <Shield size={20} />, text: 'Bảo mật thông tin tuyệt đối' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="py-12">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid lg:grid-cols-5 gap-8">
                        {/* Left Side - Benefits */}
                        <div className="lg:col-span-2 hidden lg:block">
                            <div className="sticky top-8">
                                <div className="bg-gradient-to-br from-[#00b14f] to-[#009643] rounded-3xl p-8 text-white">
                                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                                        <Building2 size={32} />
                                    </div>
                                    <h2 className="text-2xl font-bold mb-2">Trở thành đối tác tuyển dụng</h2>
                                    <p className="text-white/80 mb-8">
                                        Kết nối với hàng nghìn ứng viên tiềm năng và xây dựng đội ngũ nhân sự chất
                                        lượng.
                                    </p>

                                    <div className="space-y-4">
                                        {benefits.map((benefit, index) => (
                                            <div key={index} className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                                                    {benefit.icon}
                                                </div>
                                                <span className="text-sm">{benefit.text}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-10 pt-8 border-t border-white/20">
                                        <div className="flex items-center gap-4">
                                            <div className="flex -space-x-3">
                                                {[1, 2, 3, 4].map((i) => (
                                                    <div
                                                        key={i}
                                                        className="w-10 h-10 rounded-full bg-white/30 border-2 border-white flex items-center justify-center text-xs font-bold"
                                                    >
                                                        {String.fromCharCode(64 + i)}
                                                    </div>
                                                ))}
                                            </div>
                                            <div>
                                                <p className="font-semibold">500+ doanh nghiệp</p>
                                                <p className="text-sm text-white/70">đã tin tưởng sử dụng</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
                                <div className="text-center mb-8">
                                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                        Đăng ký tài khoản Nhà tuyển dụng
                                    </h1>
                                    <p className="text-gray-500">
                                        Đã có tài khoản?{' '}
                                        <Link to="/login" className="text-[#00b14f] font-medium hover:underline">
                                            Đăng nhập ngay
                                        </Link>
                                    </p>
                                </div>

                                <Form
                                    form={form}
                                    layout="vertical"
                                    onFinish={handleSubmit}
                                    requiredMark={false}
                                    className="space-y-1"
                                >
                                    {/* Logo Upload */}
                                    <div className="flex justify-center mb-6">
                                        <Upload
                                            showUploadList={false}
                                            beforeUpload={() => false}
                                            onChange={handleLogoChange}
                                            accept="image/*"
                                        >
                                            <div className="cursor-pointer group">
                                                {logoPreview ? (
                                                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#00b14f] p-1">
                                                        <img
                                                            src={logoPreview}
                                                            alt="Logo"
                                                            className="w-full h-full object-cover rounded-xl"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 group-hover:border-[#00b14f] transition-colors">
                                                        <UploadIcon
                                                            size={24}
                                                            className="text-gray-400 group-hover:text-[#00b14f]"
                                                        />
                                                        <span className="text-xs text-gray-400">Logo công ty</span>
                                                    </div>
                                                )}
                                            </div>
                                        </Upload>
                                    </div>

                                    {/* Company Name */}
                                    <Form.Item
                                        name="companyName"
                                        label={<span className="font-medium">Tên công ty</span>}
                                        rules={[{ required: true, message: 'Vui lòng nhập tên công ty' }]}
                                    >
                                        <Input
                                            prefix={<Building2 size={18} className="text-gray-400 mr-2" />}
                                            placeholder="VD: Công ty TNHH ABC"
                                            size="large"
                                            className="rounded-xl"
                                        />
                                    </Form.Item>

                                    {/* Email & Phone */}
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <Form.Item
                                            name="email"
                                            label={<span className="font-medium">Email công ty</span>}
                                            rules={[
                                                { required: true, message: 'Vui lòng nhập email' },
                                                { type: 'email', message: 'Email không hợp lệ' },
                                            ]}
                                        >
                                            <Input
                                                prefix={<Mail size={18} className="text-gray-400 mr-2" />}
                                                placeholder="contact@company.com"
                                                size="large"
                                                className="rounded-xl"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="phone"
                                            label={<span className="font-medium">Số điện thoại</span>}
                                            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
                                        >
                                            <Input
                                                prefix={<Phone size={18} className="text-gray-400 mr-2" />}
                                                placeholder="0123 456 789"
                                                size="large"
                                                className="rounded-xl"
                                            />
                                        </Form.Item>
                                    </div>

                                    {/* Password */}

                                    {/* Industry & Size */}
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <Form.Item
                                            name="industry"
                                            label={<span className="font-medium">Lĩnh vực hoạt động</span>}
                                            rules={[{ required: true, message: 'Vui lòng chọn lĩnh vực' }]}
                                        >
                                            <Select
                                                placeholder="Chọn lĩnh vực"
                                                size="large"
                                                className="rounded-xl"
                                                options={industries.map((i) => ({ value: i._id, label: i.name }))}
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="companySize"
                                            label={<span className="font-medium">Quy mô công ty</span>}
                                            rules={[{ required: true, message: 'Vui lòng chọn quy mô' }]}
                                        >
                                            <Select
                                                placeholder="Chọn quy mô"
                                                size="large"
                                                className="rounded-xl"
                                                suffixIcon={<Users size={18} className="text-gray-400" />}
                                                options={companySizes}
                                            />
                                        </Form.Item>
                                    </div>

                                    {/* Address */}
                                    <Form.Item
                                        name="foundedYear"
                                        label={<span className="font-medium">Năm thành lập</span>}
                                        rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
                                    >
                                        <InputNumber
                                            prefix={<MapPin size={18} className="text-gray-400 mr-2" />}
                                            placeholder="Năm thành lập công ty"
                                            size="large"
                                            style={{ width: '100%' }}
                                            className="rounded-xl"
                                        />
                                    </Form.Item>

                                    <Form.Item
                                        name="address"
                                        label={<span className="font-medium">Địa chỉ công ty</span>}
                                        rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
                                    >
                                        <Input
                                            prefix={<MapPin size={18} className="text-gray-400 mr-2" />}
                                            placeholder="Số nhà, đường, quận/huyện, tỉnh/thành phố"
                                            size="large"
                                            className="rounded-xl"
                                        />
                                    </Form.Item>

                                    {/* Website */}
                                    <Form.Item
                                        name="website"
                                        label={<span className="font-medium">Website (không bắt buộc)</span>}
                                    >
                                        <Input
                                            prefix={<span className="text-gray-400 mr-2">🌐</span>}
                                            placeholder="https://company.com"
                                            size="large"
                                            className="rounded-xl"
                                        />
                                    </Form.Item>

                                    {/* Description */}
                                    <Form.Item
                                        name="description"
                                        label={<span className="font-medium">Giới thiệu công ty</span>}
                                    >
                                        <TextArea
                                            rows={4}
                                            placeholder="Mô tả ngắn gọn về công ty, văn hóa làm việc, định hướng phát triển..."
                                            className="rounded-xl"
                                        />
                                    </Form.Item>

                                    {/* Terms */}
                                    <Form.Item
                                        name="agreement"
                                        valuePropName="checked"
                                        rules={[
                                            {
                                                validator: (_, value) =>
                                                    value
                                                        ? Promise.resolve()
                                                        : Promise.reject(new Error('Vui lòng đồng ý với điều khoản')),
                                            },
                                        ]}
                                    >
                                        <Checkbox>
                                            <span className="text-gray-600">
                                                Tôi đồng ý với{' '}
                                                <a href="#" className="text-[#00b14f] hover:underline">
                                                    Điều khoản dịch vụ
                                                </a>{' '}
                                                và{' '}
                                                <a href="#" className="text-[#00b14f] hover:underline">
                                                    Chính sách bảo mật
                                                </a>
                                            </span>
                                        </Checkbox>
                                    </Form.Item>

                                    {/* Submit */}
                                    <Form.Item className="mb-0 pt-4">
                                        <Button
                                            type="primary"
                                            htmlType="submit"
                                            loading={loading}
                                            size="large"
                                            className="w-full h-12 rounded-xl bg-[#00b14f] hover:bg-[#009643] font-semibold text-base"
                                        >
                                            Đăng ký ngay
                                            <ArrowRight size={18} className="ml-2" />
                                        </Button>
                                    </Form.Item>
                                </Form>

                                {/* Info */}
                                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                                    <div className="flex gap-3">
                                        <CheckCircle2 size={20} className="text-blue-500 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-blue-700">
                                            <p className="font-medium mb-1">Quy trình đăng ký</p>
                                            <p className="text-blue-600">
                                                Sau khi đăng ký, đội ngũ của chúng tôi sẽ xác thực thông tin công ty
                                                trong vòng 24h làm việc. Bạn sẽ nhận được email thông báo khi tài khoản
                                                được kích hoạt.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default RegisterCompany;
