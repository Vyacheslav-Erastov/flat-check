export const config = {
  host: import.meta.env.VITE_HOST ? import.meta.env.VITE_HOST : "0.0.0.0",
  port: import.meta.env.VITE_PORT ? import.meta.env.VITE_PORT : 3000,
  api_host: import.meta.env.VITE_API_HOST
    ? import.meta.env.VITE_API_HOST
    : "localhost",
  api_port: import.meta.env.VITE_API_PORT
    ? import.meta.env.VITE_API_PORT
    : 8000,
  api_path: import.meta.env.VITE_API_PATH
    ? import.meta.env.VITE_API_PATH
    : "",
};
