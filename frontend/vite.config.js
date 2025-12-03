import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/

export default ({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };
  return defineConfig({
    plugins: [react()],
    server: {
      host: process.env.VITE_HOST ? process.env.VITE_HOST : "0.0.0.0",
      port: process.env.VITE_PORT ? process.env.VITE_PORT : 3000,
    },
    resolve: {
      alias: {
        "@features/": "/src/features/",
        "@api/": "/src/api/",
        "@store/": "/src/store/",
        "@utils/": "/src/utils/",
      },
    },
  });
};
