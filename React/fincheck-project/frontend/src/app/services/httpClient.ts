import axios from "axios";
import { localStorageKeys } from "../config/localStorageKeys";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default httpClient;

httpClient.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem(localStorageKeys.ACCESS_TOKEN);
  console.log("Access Token:", accessToken);
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});
