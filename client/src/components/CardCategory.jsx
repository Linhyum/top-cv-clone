import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function CardCategory({ data }) {
    return (
        <Link to={`/search?category=${data._id}`}>
            <div className="w-full h-full flex items-center justify-center">
                <motion.div
                    className="w-full  min-h-[180px] bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-4 shadow-sm cursor-pointer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35 }}
                    whileHover={{ y: -4, scale: 1.03, boxShadow: '0 14px 35px rgba(0,0,0,0.08)' }}
                >
                    {/* Icon */}
                    <div className="w-19 h-19 rounded-2xl bg-[#00b14f] flex items-center justify-center relative overflow-hidden">
                        <img src={`${import.meta.env.VITE_API_URL}/uploads/industries/${data.image}`} />
                    </div>

                    {/* Text */}
                    <div className="text-center px-3">
                        <p className="text-sm font-semibold text-gray-900 mb-1">{data.name}</p>
                        <p className="text-xs font-medium text-[#00b14f]">{data.jobCount} việc làm</p>
                    </div>
                </motion.div>
            </div>
        </Link>
    );
}

export default CardCategory;
