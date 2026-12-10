import axios from 'axios';

const companyApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchCompanyItems = (endpoint = '/services/') =>
    companyApi.get(endpoint).then((res) => res.data);

export const createCompanyItem = (endpoint = '/services/', payload) =>
    companyApi.post(endpoint, payload).then((res) => res.data);

export default companyApi;
