import { Lock, Mail, User } from 'lucide-react';
import { Checkbox, Form, Input, message } from 'antd';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { requestRegister } from '../config/UserRequest';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { ToastContainer, toast } from 'react-toastify';

function Register() {
    const [form] = Form.useForm();

    const onFinish = async (values) => {
        try {
            await requestRegister(values);
            toast.success('Đăng ký thành công!');
            setTimeout(() => {
                window.location.reload();
            }, 1000);
            navigate('/');
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    const handleSuccess = async (response) => {
        const { credential } = response; // Nhận ID Token từ Google
        try {
            const data = {
                credential,
            };
            const res = await requestLoginGoogle(data);
            toast.success(res.message);
            setTimeout(() => {
                window.location.reload();
            }, 1000);
            navigate('/');
        } catch (error) {
            console.error('Login failed', error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#e6fff4] via-white to-[#e0f2ff]">
            <ToastContainer />
            <header>
                <Header />
            </header>

            <main className="flex-1 flex justify-center">
                <div className="w-full max-w-3xl mt-10 px-4">
                    <div className="bg-white rounded-2xl shadow-lg px-6 py-6 border border-gray-100">
                        <h1 className="text-xl font-semibold text-green-600 mb-1">Chào mừng bạn đến với Tìm việc</h1>
                        <p className="text-xs text-gray-500 mb-6">
                            Cùng xây dựng một hồ sơ nổi bật và nhận được các cơ hội sự nghiệp lý tưởng.
                        </p>

                        <Form
                            form={form}
                            name="register"
                            layout="vertical"
                            onFinish={onFinish}
                            autoComplete="off"
                            size="large"
                        >
                            {/* Họ và tên */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700 text-sm">Họ và tên</span>}
                                name="fullName"
                                className="mb-0"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Vui lòng nhập họ và tên!',
                                    },
                                    {
                                        type: 'fullName',
                                        message: 'Họ và tên không hợp lệ!',
                                    },
                                ]}
                            >
                                <Input
                                    size="large"
                                    placeholder="Nhập họ tên"
                                    prefix={<User className="w-4 h-4 text-green-500" />}
                                    className="text-sm"
                                />
                            </Form.Item>

                            {/* Email */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700 text-sm">Email</span>}
                                name="email"
                                className="mb-0"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Vui lòng nhập email!',
                                    },
                                    {
                                        type: 'email',
                                        message: 'Email không hợp lệ!',
                                    },
                                ]}
                            >
                                <Input
                                    size="large"
                                    type="email"
                                    placeholder="Nhập email"
                                    prefix={<Mail className="w-4 h-4 text-green-500" />}
                                    className="text-sm"
                                />
                            </Form.Item>

                            {/* Mật khẩu */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700 text-sm">Mật khẩu</span>}
                                name="password"
                                className="mb-0"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Vui lòng nhập mật khẩu!',
                                    },
                                    {
                                        min: 6,
                                        message: 'Mật khẩu phải có ít nhất 6 ký tự!',
                                    },
                                ]}
                            >
                                <Input.Password
                                    placeholder="••••••••••"
                                    prefix={<Lock className="w-4 h-4 text-green-500" />}
                                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                    className="h-12 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                            </Form.Item>

                            {/* Xác nhận mật khẩu */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700 text-sm">Xác nhận mật khẩu</span>}
                                name="confirmPassword"
                                className="mb-0"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Vui lòng lại nhập mật khẩu!',
                                    },
                                    {
                                        min: 6,
                                        message: 'Mật khẩu phải có ít nhất 6 ký tự!',
                                    },
                                ]}
                            >
                                <Input.Password
                                    size="large"
                                    placeholder="Nhập lại mật khẩu"
                                    prefix={<Lock className="w-4 h-4 text-green-500" />}
                                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                                    className="text-sm"
                                />
                            </Form.Item>

                            {/* Điều khoản */}
                            <Form.Item className="mb-0">
                                <Checkbox className="text-xs text-gray-600" required>
                                    Tôi đã đọc và đồng ý với{' '}
                                    <span className="text-green-600 font-medium hover:underline cursor-pointer">
                                        Điều khoản dịch vụ
                                    </span>{' '}
                                    và{' '}
                                    <span className="text-green-600 font-medium hover:underline cursor-pointer">
                                        Chính sách bảo mật
                                    </span>{' '}
                                    của Tìm việc
                                </Checkbox>
                            </Form.Item>

                            {/* Đăng ký */}
                            <Form.Item className="mb-0">
                                <button
                                    type="submit"
                                    className="w-full mt-2 bg-[#00b14f] hover:bg-[#009944] text-white text-sm font-semibold py-2.5 rounded-md"
                                >
                                    Đăng ký
                                </button>
                            </Form.Item>
                        </Form>

                        {/* Hoặc đăng nhập bằng */}
                        <div className="mt-5 text-center text-xs text-gray-500">Hoặc đăng nhập bằng</div>
                        <div className="mt-4 flex justify-center">
                            <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID}>
                                <GoogleLogin onSuccess={handleSuccess} onError={() => console.log('Login Failed')} />
                            </GoogleOAuthProvider>
                        </div>

                        <div className="mt-4 text-center text-xs text-gray-600">
                            Bạn đã có tài khoản?{' '}
                            <span className="text-green-600 font-medium hover:underline cursor-pointer">
                                Đăng nhập ngay
                            </span>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-200 text-center text-[11px] text-gray-600">
                            <p className="font-semibold text-gray-700">Bạn gặp khó khăn khi tạo tài khoản?</p>
                            <p>
                                Vui lòng gọi tới số{' '}
                                <span className="text-green-600 font-semibold">(024) 7107 6480</span> (giờ hành chính).
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}

export default Register;
