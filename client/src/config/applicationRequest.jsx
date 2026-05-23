import { apiClient } from './axiosClient';

const apiApplication = '/api/applications';

export const requestApplyJob = async (data) => {
    const res = await apiClient.post(`${apiApplication}/apply`, data);
    return res.data;
};

export const requestGetAllJobApplications = async () => {
    const res = await apiClient.get(`${apiApplication}/list`);
    return res.data;
};

export const requestAcceptJobApplication = async (data) => {
    const res = await apiClient.post(`${apiApplication}/accept`, data);
    return res.data;
};

export const requestRejectJobApplication = async (data) => {
    const res = await apiClient.post(`${apiApplication}/reject`, data);
    return res.data;
};

export const requestGetJobApplicationsByUser = async () => {
    const res = await apiClient.get(`${apiApplication}/user`);
    return res.data;
};
