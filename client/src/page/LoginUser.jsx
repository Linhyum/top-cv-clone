import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Form, Input } from 'antd';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { requestLogin, requestLoginGoogle } from '../config/UserRequest';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function LoginUser() {
    const navigate = useNavigate();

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

    const handleLogin = async (values) => {
        try {
            const res = await requestLogin(values);
            toast.success('Đăng nhập thành công');
            setTimeout(() => {
                window.location.reload();
            }, 1000);
            if (res.metadata.user.role === 'user') {
                navigate('/');
            } else if (res.metadata.user.role === 'company') {
                navigate('/company');
            } else if (res.metadata.user.role === 'admin') {
                navigate('/admin');
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#e6fff4] via-white to-[#e0f2ff]">
            <header>
                <Header />
            </header>

            <main className="flex-1 flex justify-center">
                <div className="w-full max-w-2xl mt-10 px-4">
                    <div className="bg-white rounded-2xl shadow-lg px-6 py-6 border border-gray-100">
                        <h1 className="text-xl font-semibold text-green-600 mb-1">Chào mừng bạn đã quay trở lại</h1>
                        <p className="text-xs text-gray-500 mb-6">
                            Cùng xây dựng một hồ sơ nổi bật và nhận được các cơ hội sự nghiệp lý tưởng.
                        </p>

                        <Form onFinish={handleLogin} className="space-y-4" layout="vertical">
                            {/* Email */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700 text-sm">Email</span>}
                                name="email"
                                className="mb-0"
                            >
                                <Input
                                    size="large"
                                    type="email"
                                    placeholder="Email"
                                    prefix={<Mail className="w-4 h-4 text-green-500" />}
                                    className="text-sm"
                                />
                            </Form.Item>

                            {/* Password */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700 text-sm">Password</span>}
                                name="password"
                                className="mb-0"
                            >
                                <Input.Password
                                    size="large"
                                    placeholder="Mật khẩu"
                                    prefix={<Lock className="w-4 h-4 text-green-500" />}
                                    iconRender={(visible) =>
                                        visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />
                                    }
                                    className="text-sm"
                                />
                            </Form.Item>
                            <div className="text-right mt-1 -mb-2">
                                <button type="button" className="text-xs text-green-600 hover:underline">
                                    Quên mật khẩu
                                </button>
                            </div>

                            {/* Đăng nhập */}
                            <Form.Item className="mb-0">
                                <button
                                    onClick={handleLogin}
                                    type="submit"
                                    className="w-full mt-2 bg-[#00b14f] hover:bg-[#009944] text-white text-sm font-semibold py-2.5 rounded-md"
                                >
                                    Đăng nhập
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
                            Bạn chưa có tài khoản?{' '}
                            <span className="text-green-600 font-medium hover:underline cursor-pointer">
                                Đăng ký ngay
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

export default LoginUser;
