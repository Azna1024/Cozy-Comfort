import axios, { AxiosResponse } from "axios";

const API_URL = "http://localhost:5300/api/auth";

export interface AuthRequest {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
}

export interface AuthResponse {
    token: string;
    userId: number;
    email: string;
}

export const registerUser = async (
    data: AuthRequest
): Promise<AxiosResponse<AuthResponse>> => {
    return await axios.post < AuthResponse > (`${API_URL}/register`, data);
};

export const loginUser = async (
    data: AuthRequest
): Promise<AxiosResponse<AuthResponse>> => {
    return await axios.post < AuthResponse > (`${API_URL}/login`, data);
};
