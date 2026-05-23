import { request } from './request';
import { apiClient } from './axiosClient';

const apiCategory = '/api/industries';

export const requestGetAllCategory = async () => {
    const res = await request.get(`${apiCategory}/list`);
    return res.data;
};

export const requestCreateCategory = async (data) => {
    const res = await request.post(`${apiCategory}/create`, data);
    return res.data;
};
