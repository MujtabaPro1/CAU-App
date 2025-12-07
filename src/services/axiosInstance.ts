import { store } from '@/store';
import axios from 'axios';

const service = axios.create({
    baseURL: 'https://api.carsareus.co.za',
    timeout: 300000,
});

service.interceptors.request.use(
    config => {
        let accessToken = '';


        if (store?.getState()?.auth?.user?.access_token) {
            config.headers.Authorization = `Bearer ${store.getState().auth.user?.access_token}`;
        }

        return config;
    },
    error => {
        return Promise.reject(error);
    },
);

service.interceptors.response.use(response => {
    return response;
}, error => {
    if (error?.response?.status === 401) {

    }
    return error;
});

export default service;
