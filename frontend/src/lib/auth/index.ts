import auth from "../../api/auth";
import { authToken } from "../../utils/getToken";

const authPost = async <R, D, P>(data: D, endpoint: string, params?: P) => {
  const response = await auth.post<R>(endpoint, data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

const authDelete = async <T>(id: string, endpoint: string, params?: T) => {
  const response = await auth.delete(`${endpoint}/` + id, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

const authGet = async <R, T>(endpoint: string, params?: T) => {
  const response = await auth.get<R>(endpoint, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

const authGetOne = async <R, P>(
  id: string,
  endpoint: string,
  params = {} as P
) => {
  const { data } = await auth.get<R>(`${endpoint}/${id}`, {
    headers: authToken(),
    params,
  });
  return data;
};

const authUpdate = async <R, D, T>(endpoint: string, data: D, params?: T) => {
  const response = await auth.patch<R>(`${endpoint}`, data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export { authPost, authDelete, authGetOne, authGet, authUpdate };
