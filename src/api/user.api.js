import api from "./axios";

export const getUserList = async () => {
  const response = await api.get("/user/userList");
  return response;
};
