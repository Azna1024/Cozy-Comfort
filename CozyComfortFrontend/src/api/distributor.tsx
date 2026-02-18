import axios, { AxiosResponse } from "axios";

const API_URL = "http://localhost:5300/api/distributors";

export interface Distributor {
    id: number;
    name: string;
    email: string;
    phone?: string;
}

export const getDistributors = async (): Promise<
    AxiosResponse<Distributor[]>
> => axios.get < Distributor[] > (API_URL);
