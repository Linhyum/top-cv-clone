import { useEffect, useState } from 'react';
import CardCategory from './CardCategory';
import { requestGetAllCategory } from '../config/categoryRequest';

function TopCategory() {
    const [dataCategory, setDataCategory] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const res = await requestGetAllCategory();
            setDataCategory(res.metadata);
        };
        fetchData();
    }, []);

    return (
        <section className="mt-10 mb-8">
            <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-green-500">Top ngành nghề nổi bật</h2>
                <p className="mt-2 text-sm md:text-base text-gray-500">
                    Khám phá các lĩnh vực đang tuyển dụng nhiều nhất hiện nay.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {dataCategory.map((item) => (
                    <CardCategory key={item._id} data={item} />
                ))}
            </div>
        </section>
    );
}

export default TopCategory;
