import logo from '../assets/images/logo.png';

function Footer() {
    return (
        <footer className="mt-10 border-t border-gray-200 bg-white text-sm text-gray-600">
            <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                {/* Cột trái: logo + thông tin liên hệ + app + social */}
                <div className="space-y-4">
                    <div>
                        <img src={logo} alt="Logo" className="h-40 object-contain" />
                        <p className="mt-2 text-xs text-gray-500">Tiếp lợi thế - Nối thành công</p>
                    </div>

                    <div className="space-y-1 text-xs">
                        <p className="font-semibold text-gray-700">Liên hệ</p>
                        <p>
                            Hotline:
                            <span className="font-medium"> (024) 7107 6480</span> (Giờ hành chính)
                        </p>
                        <p>
                            Email:
                            <span className="font-medium"> hotro@timviec.vn</span>
                        </p>
                    </div>

                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-gray-700">Ứng dụng tải xuống</p>
                        <div className="flex flex-wrap gap-2">
                            <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 bg-black text-white text-[11px]">
                                <span className="block leading-tight">
                                    <span className="block text-[9px]">Tải trên</span>
                                    <span className="block text-xs font-semibold">App Store</span>
                                </span>
                            </button>
                            <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 bg-black text-white text-[11px]">
                                <span className="block leading-tight">
                                    <span className="block text-[9px]">Tải trên</span>
                                    <span className="block text-xs font-semibold">Google Play</span>
                                </span>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-gray-700">Cộng đồng Tìm việc</p>
                        <div className="flex items-center gap-2 text-lg">
                            <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                                f
                            </span>
                            <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                                in
                            </span>
                            <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                                ▶
                            </span>
                            <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                                ♪
                            </span>
                        </div>
                    </div>
                </div>

                {/* Cột phải: các nhóm link */}
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-sm">
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Về Tìm việc</h3>
                        <ul className="space-y-1 text-xs md:text-sm">
                            <li>Giới thiệu</li>
                            <li>Góc báo chí</li>
                            <li>Tuyển dụng</li>
                            <li>Liên hệ</li>
                            <li>Hỏi đáp</li>
                            <li>Chính sách bảo mật</li>
                            <li>Điều khoản dịch vụ</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Hồ sơ và CV</h3>
                        <ul className="space-y-1 text-xs md:text-sm">
                            <li>Quản lý CV của bạn</li>
                            <li>Hướng dẫn viết CV</li>
                            <li>Thư viện CV theo ngành nghề</li>
                            <li>Review CV</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Khám phá</h3>
                        <ul className="space-y-1 text-xs md:text-sm">
                            <li>Ứng dụng di động</li>
                            <li>Tìm lương Gross - Net</li>
                            <li>Lập kế hoạch tiết kiệm</li>
                            <li>Tính bảo hiểm thất nghiệp</li>
                            <li>Trắc nghiệm MBTI</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Quy tắc chung</h3>
                        <ul className="space-y-1 text-xs md:text-sm">
                            <li>Điều kiện giao dịch chung</li>
                            <li>Giải quyết khiếu nại</li>
                            <li>Thông tin vận chuyển</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-200 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
                    <p className="text-xs text-gray-500">© {new Date().getFullYear()} Tìm việc. All rights reserved.</p>
                    <p className="text-xs text-gray-500">Tiếp lợi thế - Nối thành công.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
