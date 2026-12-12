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
  getDesignerOrderById: async (id) => {
  const { data } = await axiosInstance.get(`/designer/orders/${id}`);
  console.log("Designer Order Details:", data);
  return data;
},
requestOrderInfo: async (id, message) => {
  const { data } = await axiosInstance.patch(
    `/designer/orders/${id}/need-info`,
    { message }
  );

  return data;
},
rejectDesignerOrder: async (id) => {
  const { data } = await axiosInstance.patch(
    `/designer/orders/${id}/reject`
  );

  return data;
},
startOperatorPrint: async (id, printerName) => {
  const { data } = await axiosInstance.post(
    `/operator/orders/${id}/print/start`,
    { printerName }
  );
  return data;
},

completeOperatorPrint: async (jobId, payload) => {
  const { data } = await axiosInstance.patch(
    `/operator/print-jobs/${jobId}/complete`,
    payload
  );
  return data;
},

shipOperatorOrder: async (id) => {
  const { data } = await axiosInstance.post(
    `/operator/orders/${id}/ship`
  );
  return data;
},

deliverOperatorOrder: async (id) => {
  const { data } = await axiosInstance.post(
    `/operator/orders/${id}/deliver`
  );
  return data;
},
getOperatorOrderById: async (id) => {
  const { data } = await axiosInstance.get(`/operator/orders/${id}`);
  return data;
},
getAdminLibrary: async () => {
  const { data } = await axiosInstance.get("/admin/library");
  return data;
},

updateAdminLibraryItem: async (id, payload) => {
  const { data } = await axiosInstance.patch(
    `/admin/library/${id}`,
    payload
  );
  return data;
},
createAdminLibraryItem: async (payload) => {
  const { data } = await axiosInstance.post(
    "/admin/library",
    payload
  );

  return data;
},

deleteAdminLibraryItem: async (id) => {
  const { data } = await axiosInstance.delete(
    `/admin/library/${id}`
  );
  return data;
},
};

export default WebsiteService;