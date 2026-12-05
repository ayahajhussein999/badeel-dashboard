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


export function useDesignerOrders() {
  return useQuery({
    queryKey: ["designer-orders"],
    queryFn: WebsiteService.getDesignerOrders,
  });
}


export function useOperatorOrders() {
  return useQuery({
    queryKey: ["operator-orders"],
    queryFn: WebsiteService.getOperatorOrders,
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