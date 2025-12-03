import { post } from "./main";

const users_path = `/users`;

export const verifyOtp = async (data) => {
  return await post(`${users_path}/verify-otp`, data);
};

export const signinUser = async (data) => {
  return await post(`${users_path}/signin`, data);
};

export const signupUser = async (data) => {
  return await post(`${users_path}/signup`, data);
};
