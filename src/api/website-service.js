import axiosInstance from "./axios-instance";

const WebsiteService = {
 
  login: async (credentials) => {
    const { data } = await axiosInstance.post("/auth/login", credentials);
    return data;
  },

  getMe: async () => {
    const { data } = await axiosInstance.get("/auth/me");
    return data;
  },

  refreshToken: async (refreshToken) => {
    const { data } = await axiosInstance.post("/auth/refresh", {
      refreshToken,
    });
    return data;
  },

  logout: async () => {
    const { data } = await axiosInstance.post("/auth/logout");
    return data;
  },

 
  getUsers: async () => {
    const { data } = await axiosInstance.get("/admin/users");
    return data;
  },

  createUser: async (userData) => {
    const { data } = await axiosInstance.post("/admin/users", userData);
    return data;
  },

 
  getDesignerOrders: async () => {
  const { data } = await axiosInstance.get("/designer/orders");
  console.log("Designer Orders API:", data);
  return data;
},

 
  getOperatorOrders: async () => {
    const { data } = await axiosInstance.get("/operator/orders");
    return data;
  },
};

export default WebsiteService;