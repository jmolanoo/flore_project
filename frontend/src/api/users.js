import axios from "./axios"; // tu axios configurado con baseURL

export const getUsersRequest = () => axios.get("/users");
export const deleteUserRequest = (id) => axios.delete(`/users/${id}`);
export const updateUserRequest = (id, data) => axios.put(`/users/${id}`, data);
export const getUsersByRoleRequest = (role) => axios.get(`/users/role/${role}`);
