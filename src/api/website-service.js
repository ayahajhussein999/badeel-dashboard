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
  uploadDesignerOrderDesign: async (id, file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axiosInstance.post(
    `/designer/orders/${id}/design`,
    formData
  );

  return response.data;
},

refundWarranty: async (id) => {
  const response = await axiosInstance.patch(
    `/designer/orders/${id}/warranty/refund`
  );

  return response.data;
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

 
  getDesignerOrders: async (status) => {
  const response = await axiosInstance.get("/designer/orders", {
    params: { status },
  });

  return response.data;
},
 
  getOperatorOrders: async (status) => {
  const { data } = await axiosInstance.get("/operator/orders", {
    params: status ? { status } : {},
  });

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
rejectDesignerOrder: async (id, reason) => {
  const response = await axiosInstance.patch(
    `/designer/orders/${id}/reject`,
    { reason }
  );

  return response.data;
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