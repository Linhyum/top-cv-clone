import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';

import { useStore } from '../hooks/useStore';
import { Dropdown, Avatar } from 'antd';
import { UserOutlined, DownOutlined } from '@ant-design/icons';

import { requestLogout } from '../config/userRequest';

function Header() {
    const { dataUser } = useStore();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await requestLogout();
            setTimeout(() => {
                window.location.reload();
            }, 1000);
            navigate('/login');
        } catch (error) {
            console.log(error);
        }
    };

    const userMenuItems = [
        { key: 'profile', label: 'Thông tin cá nhân', href: '/info-user', onClick: () => navigate('/user/profile') },
        {
            key: 'bookings',
            label: 'Việc làm ứng tuyển',
            href: '/bookings',
            onClick: () => navigate('/user/applied-jobs'),
        },
        { key: 'my-cvs', label: 'CV của tôi', href: '/my-cvs', onClick: () => navigate('/user/my-cv') },
        { key: 'messages', label: 'Tin nhắn', href: '/messager', onClick: () => navigate('/user/messager') },
        { key: 'favourite', label: 'Việc làm đã lưu', href: '/messager', onClick: () => navigate('/user/favourite') },
        { key: 'logout', label: 'Đăng xuất', onClick: handleLogout },
    ];

    return (
        <header className="w-full h-[72px] flex items-center justify-between px-8 shadow bg-white">
            {/* Logo + subtitle */}
            <div className="flex items-center gap-4 ">
                <Link to="/">
                    <img src={logo} alt="Logo" className="h-[72px] object-contain" />
                </Link>
                <nav className="flex ml-4  items-center gap-6 text-sm text-gray-700">
                    <Link to={'/my-cvs'}>
                        <button className="hover:text-green-600 font-bold flex items-center gap-1 cursor-pointer">
                            Tạo CV
                        </button>
                    </Link>
                    <Link to={'/blog'}>
                        <button className="hover:text-green-600 font-bold flex items-center gap-1 cursor-pointer">
                            Cẩm nang nghề nghiệp
                        </button>
                    </Link>
                </nav>
            </div>

            {/* Menu center */}

            {/* Actions right */}
            {dataUser._id ? (
                <Dropdown
                    menu={{ items: userMenuItems }}
                    placement="bottomRight"
                    trigger={['click']}
                    dropdownRender={(menu) => (
                        <div className="bg-white rounded-lg shadow-xl border border-gray-100 mt-1 min-w-[200px] overflow-hidden">
                            <div className="px-4 py-3 border-b border-gray-100">
                                <p className="font-medium text-gray-800">{dataUser.fullName || 'Người dùng'}</p>

                                <p className="text-xs text-gray-500 truncate">{dataUser.email}</p>
                            </div>
                            {menu}
                        </div>
                    )}
                >
                    <div className="flex items-center cursor-pointer gap-2">
                        <Avatar
                            icon={<UserOutlined />}
                            className="bg-green-500 flex items-center justify-center"
                            size="large"
                            src={`${import.meta.env.VITE_API_URL}/uploads/avatars/${dataUser.avatar}`}
                        />
                        <div className="hidden md:block">
                            <span className="text-sm font-medium">{dataUser.fullName || 'Người dùng'}</span>
                            <DownOutlined className="text-xs ml-1" />
                        </div>
                    </div>
                </Dropdown>
            ) : (
                <div className="flex items-center gap-3">
                    <Link to="/register">
                        <button className="px-4 py-1.5 rounded-full border border-green-500 text-green-500 text-sm hover:bg-green-50">
                            Đăng ký
                        </button>
                    </Link>
                    <Link to="/login">
                        <button className="px-4 py-1.5 rounded-full bg-green-500 text-white text-sm hover:bg-green-600">
                            Đăng nhập
                        </button>
                    </Link>
                </div>
            )}
        </header>
    );
}

export default Header;
