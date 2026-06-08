import API from "./api";

export const register = async (userData) => {
  const response = await API.post("/users", userData);
  return response.data;
};

export const login = async (email, password) => {
  // post : ngirim data sensi supaya ga keliatan di url
  const response = await API.post("/users/login", { email, password });
  return response.data;
};
//mengambil data user yang sedang login
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
