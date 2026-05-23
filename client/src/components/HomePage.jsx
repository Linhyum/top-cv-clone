import { useEffect, useState } from 'react';
import CardBody from './CardBody';
import { requestGetAllJobs } from '../config/jobRequest';

function HomePage() {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const res = await requestGetAllJobs();
            setJobs(res.metadata);
        };
        fetchData();
    }, []);

    return (
        <section className="mt-10 mb-8">
            <div className="text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-green-600">Việc làm tốt nhất</h1>
                <p className="mt-2 text-sm md:text-base text-gray-500">
                    Gợi ý những việc làm hấp dẫn, phù hợp với năng lực và mong muốn của bạn.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                {jobs.map((item) => (
                    <CardBody key={item._id} data={item} />
                ))}
            </div>
        </section>
    );
}

export default HomePage;
