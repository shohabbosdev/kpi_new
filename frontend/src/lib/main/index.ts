import axios from "../../api";
import { authToken } from "../../utils/getToken";

const mainPost = async <R, D, T>(data: D, endpoint: string, params?: T) => {
  const response = await axios.post<R>(endpoint, data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

const mainDelete = async <D, T>(id: string, endpoint: string, params?: T) => {
  const response = await axios.delete<D>(`${endpoint}/` + id, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

const mainGet = async <D, T>(endpoint: string, params = {} as T) => {
  const { data } = await axios.get<D>(endpoint, {
    headers: authToken(),
    params,
  });
  return data;
};

const mainGetOne = async <R, P>(
  id: string,
  endpoint: string,
  params = {} as P
) => {
  const { data } = await axios.get<R>(`${endpoint}/${id}`, {
    headers: authToken(),
    params,
  });
  return data;
};

const mainUpdate = async <R, D, T>(endpoint: string, data: D, params?: T) => {
  const response = await axios.patch<R>(endpoint, data, {
    headers: authToken(),
    params: params || {},
  });

  return response.data;
};

export { mainPost, mainDelete, mainGet, mainGetOne, mainUpdate };
