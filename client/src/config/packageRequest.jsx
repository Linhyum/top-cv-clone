import { request } from './request';
import { apiClient } from './axiosClient';

const apiPackage = '/api/packages';

export const createPackage = async (data) => {
    const res = await apiClient.post(`${apiPackage}/create`, data);
    return res.data;
};

export const getAllPackage = async () => {
    const res = await apiClient.get(`${apiPackage}/list`);
    return res.data;
};

export const createPaymentPackage = async (data) => {
    const res = await apiClient.post(`${apiPackage}/payment`, data);
    return res.data;
};

export const getTransaction = async () => {
    const res = await apiClient.get(`${apiPackage}/transaction`);
    return res.data;
};

export const upToJob = async (data) => {
    const res = await apiClient.post(`${apiPackage}/up-to-job`, data);
    return res.data;
};
