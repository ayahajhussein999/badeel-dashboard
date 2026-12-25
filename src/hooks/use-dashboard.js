import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import WebsiteService from "../api/website-service";
import { useAuth } from "../context/auth-context";


export function useLogin() {
  const { setUser } = useAuth();

  return useMutation({
    mutationFn: (credentials) => WebsiteService.login(credentials),

    onSuccess: (data) => {
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
    },
  });
}


export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: WebsiteService.getUsers,
  });
}


export function useDesignerOrders(status) {
  return useQuery({
    queryKey: ["designer-orders", status],
    queryFn: () => WebsiteService.getDesignerOrders(status),
  });
}
export function useDesignerOrderDetails(id) {
  return useQuery({
    queryKey: ["designer-order", id],
    queryFn: () => WebsiteService.getDesignerOrderById(id),
    enabled: !!id,
  });
}

export function useOperatorOrders(status) {
  return useQuery({
    queryKey: ["operator-orders", status],
    queryFn: () => WebsiteService.getOperatorOrders(status),
  });
}


export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userData) => WebsiteService.createUser(userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
export function useRequestOrderInfo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, message }) =>
      WebsiteService.requestOrderInfo(id, message),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["designer-order", variables.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["designer-orders"],
      });
    },
  });
}
export function useRejectDesignerOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }) =>
      WebsiteService.rejectDesignerOrder(id, reason),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["designer-order", variables.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["designer-orders"],
      });
    },
  });
}
export function useStartOperatorPrint() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, printerName }) =>
      WebsiteService.startOperatorPrint(id, printerName),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["operator-orders"],
      });
    },
  });
}

export function useCompleteOperatorPrint() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ jobId, payload }) =>
      WebsiteService.completeOperatorPrint(jobId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["operator-orders"],
      });
    },
  });
}

export function useShipOperatorOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => WebsiteService.shipOperatorOrder(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["operator-orders"] });
      queryClient.invalidateQueries({ queryKey: ["operator-order", id] });
    },
  });
}

export function useDeliverOperatorOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => WebsiteService.deliverOperatorOrder(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["operator-orders"] });
      queryClient.invalidateQueries({ queryKey: ["operator-order", id] });
    },
  });
}

export function useOperatorOrderDetails(id) {
  return useQuery({
    queryKey: ["operator-order", id],
    queryFn: () => WebsiteService.getOperatorOrderById(id),
    enabled: !!id,
  });
}
export function useAdminLibrary() {
  return useQuery({
    queryKey: ["admin-library"],
    queryFn: () => WebsiteService.getAdminLibrary(),
  });
}

export function useUpdateAdminLibraryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) =>
      WebsiteService.updateAdminLibraryItem(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-library"],
      });
    },
  });
}
export function useCreateAdminLibraryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      WebsiteService.createAdminLibraryItem(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-library"],
      });
    },
  });
}
export function useDeleteAdminLibraryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) =>
      WebsiteService.deleteAdminLibraryItem(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-library"],
      });
    },
  });
}
export function useUploadDesignerOrderDesign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, file }) =>
      WebsiteService.uploadDesignerOrderDesign(id, file),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["designer-order", variables.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["designer-orders"],
      });

      queryClient.invalidateQueries({
        queryKey: ["operator-orders"],
      });
    },
  });
}

export function useRefundWarranty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => WebsiteService.refundWarranty(id),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["designer-order", id],
      });

      queryClient.invalidateQueries({
        queryKey: ["designer-orders"],
      });
    },
  });
}