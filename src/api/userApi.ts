import axios from "axios";
import { User } from "../models/User";

const API_URL = "http://localhost:3001/users";

export const getUsers = () => axios.get<User[]>(API_URL);

export const createUser = (data: User) => axios.post(API_URL, data);

export const updateUser = (id: number, data: User) =>
  axios.put(`${API_URL}/${id}`, data);

export const deleteUser = (id: number) =>
  axios.delete(`${API_URL}/${id}`);


