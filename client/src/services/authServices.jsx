import { axiosPrivate, axiosPublic } from '../lib/client';

const authServices = {
  login: async (credentials) => {
    return await axiosPublic.post('/auth/login', credentials);
  },

  logout: async () => {
    return await axiosPrivate.post('/auth/logout');
  },

  refreshToken: async () => {
    return await axiosPrivate.post('/auth/refresh');
  },

  checkAuth: async () => {
    return await axiosPrivate.get('/auth/check-auth');
  },
  getUsers: async (data) => {
    return await axiosPublic.post('/auth/users', data);
  }
};
export default authServices;