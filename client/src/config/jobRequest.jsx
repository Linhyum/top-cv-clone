import { apiClient } from './axiosClient';

const jobApi = '/api/jobs';

export const requestGetAllJobs = async () => {
    const res = await apiClient.get(`${jobApi}/list`);
    return res.data;
};

export const requestGetJobById = async (id) => {
    const res = await apiClient.get(`${jobApi}/detail/${id}`);
    return res.data;
};

export const requestGetJobsByAdmin = async () => {
    const res = await apiClient.get(`${jobApi}/admin`);
    return res.data;
};

export const requestUpdateStatusJob = async (id, status) => {
    const res = await apiClient.put(`${jobApi}/update/${id}`, { status });
    return res.data;
};

export const requestGetLocations = async () => {
    const res = await apiClient.get(`${jobApi}/locations`);
    return res.data;
};

export const requestGetDashboardStats = async () => {
    const res = await apiClient.get(`${jobApi}/dashboard-stats`);
    return res.data;
};
