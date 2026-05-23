import { useState } from 'react';
import { Input } from 'antd';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import banner1 from '../assets/images/banner1.png';
import banner2 from '../assets/images/banner2.png';

function Banner() {
    const navigate = useNavigate();
    const [keyword, setKeyword] = useState('');
    const [location, setLocation] = useState('');

    const onSearch = () => {
        const params = new URLSearchParams();
        if (keyword.trim()) params.set('keyword', keyword.trim());
        if (location.trim()) params.set('location', location.trim());
        navigate(`/search?${params.toString()}`);
    };

    const handleSuggestionClick = (suggestion) => {
        setKeyword(suggestion);
        const params = new URLSearchParams();
        params.set('keyword', suggestion);
        navigate(`/search?${params.toString()}`);
    };

    return (
        <div
            className="
                relative 
                h-[500px]
                bg-[linear-gradient(180deg,#002b33_0%,#006f46_100%)]
                overflow-hidden
                text-white
            "
        >
            {/* hiệu ứng mờ bên trái */}
            <div
                className="
                    absolute left-0 top-0 
                    w-[320px] h-full
                    bg-[linear-gradient(135deg,rgba(0,128,96,0.25)_0%,rgba(0,128,96,0)_70%)]
                "
            >
                <img className="w-full h-full object-cover opacity-70" src={banner2} alt="" />
            </div>

            {/* hiệu ứng mờ bên phải */}
            <div
                className="
                    absolute right-0 top-0 
                    w-[320px] h-full
                    bg-[linear-gradient(225deg,rgba(0,128,96,0.25)_0%,rgba(0,128,96,0)_70%)]
                "
            >
                <img className="w-full h-full object-cover opacity-70" src={banner1} alt="" />
            </div>

            {/* nội dung chính */}
            <div className="relative z-10 h-full flex items-center justify-center">
                <motion.div
                    className="max-w-5xl w-full px-6 text-center"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: { staggerChildren: 0.15 },
                        },
                    }}
                >
                    <motion.h1
                        className="text-3xl md:text-4xl font-bold mb-3 leading-snug"
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    >
                        Khám phá hàng ngàn việc làm phù hợp với bạn
                    </motion.h1>
                    <motion.p
                        className="text-sm md:text-base text-white/90 mb-8"
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    >
                        Nhập từ khóa vị trí, kỹ năng hoặc công ty để bắt đầu hành trình sự nghiệp mơ ước.
                    </motion.p>

                    {/* thanh tìm kiếm */}
                    <motion.div
                        className="max-w-3xl mx-auto bg-white rounded-full shadow-xl p-1 pl-4 pr-1 flex items-center gap-2"
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    >
                        <div className="flex-1 flex flex-col md:flex-row md:items-center md:gap-3">
                            <Input
                                placeholder="Nhập từ khóa"
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                onPressEnter={onSearch}
                                bordered={false}
                                className="text-sm md:text-base py-1 md:py-2 focus:shadow-none"
                            />
                            <div className="hidden md:block h-6 w-px bg-gray-300" />
                        </div>
                        <button
                            className="bg-[#00b14f] hover:bg-[#009944] border-none px-6 md:px-8 h-10 md:h-11 rounded-full text-sm md:text-base font-medium whitespace-nowrap"
                            onClick={onSearch}
                        >
                            Tìm kiếm
                        </button>
                    </motion.div>

                    {/* gợi ý từ khóa */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-3 mt-6 text-xs md:text-sm text-white/90"
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    >
                        <span
                            className="px-3 py-1 rounded-full bg-black/20 border border-white/10 cursor-pointer hover:bg-black/30 transition-colors"
                            onClick={() => handleSuggestionClick('Frontend Developer')}
                        >
                            Gợi ý: Frontend Developer
                        </span>
                        <span
                            className="px-3 py-1 rounded-full bg-black/20 border border-white/10 cursor-pointer hover:bg-black/30 transition-colors"
                            onClick={() => handleSuggestionClick('Nhân viên kinh doanh')}
                        >
                            Gợi ý: Nhân viên kinh doanh
                        </span>
                        <span
                            className="px-3 py-1 rounded-full bg-black/20 border border-white/10 cursor-pointer hover:bg-black/30 transition-colors"
                            onClick={() => handleSuggestionClick('Thực tập sinh')}
                        >
                            Gợi ý: Thực tập sinh
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

export default Banner;
