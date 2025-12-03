import axios from "axios";
import { config } from "@utils/config";
import { $notifications, setNotifications } from "@store/notifications";

const api_schema = "http";
const ws_schema = "ws";
const socket = `${config.api_host}:${config.api_port}`;
export const base_url = `${api_schema}://${socket}`;
export const api_url = `${base_url}${config.api_path}`;
export const ws_path = `${ws_schema}://${socket}${config.api_path}/ws`;

export const api_inst = axios.create({
  baseURL: api_url,
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

api_inst.interceptors.response.use(
  (response) => {
    if (response?.data?.message)
      setNotifications([
        ...$notifications.get(),
        { message: response.data.message, severity: "success" },
      ]);
    return response;
  },
  (error) => {
    if (
      error.response?.status === 401 &&
      !window.location.pathname.includes("signin") &&
      !window.location.pathname.includes("signup")
    ) {
      window.location.assign("signin");
    }
    if (error.response?.data?.detail?.message)
      setNotifications([
        ...$notifications.get(),
        { message: error.response.data.detail.message, severity: "error" },
      ]);
    return error;
  }
);

export const get = async (url) => {
  return await api_inst.get(url);
};

export const post = async (url, data) => {
  return await api_inst.post(url, data);
};

export const put = async (url, data) => {
  return await api_inst.put(url, data);
};

export const post_form = async (url, data) => {
  return await api_inst.postForm(url, data);
};

export const deletem = async (url) => {
  return await api_inst.delete(url);
};

export const deleteWBody = async (url, data) => {
  return await api_inst.delete(url, { data: data });
};

export const downloadFile = async (url) => {
  const response = await api_inst({
    url: url,
    method: "GET",
    responseType: "blob",
  });
  let filename = null;
  if (response.headers["content-disposition"].includes("*=utf-8"))
    filename = response.headers["content-disposition"]
      .split("filename*=utf-8")[1]
      .slice(2);
  else
    filename = response.headers["content-disposition"]
      .split("filename=")[1]
      .slice(1, -1);
  const href = URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};
