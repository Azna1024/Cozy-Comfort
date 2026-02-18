import axios, { AxiosResponse } from "axios";

const BLANKET_API = "http://localhost:5300/api/blankets";

export interface Blanket {
    id?: number;
    name: string;
    material: string;
    price: number;
    stock: number;
}

export const getAllBlankets = (): Promise<AxiosResponse<Blanket[]>> =>
    axios.get < Blanket[] > (BLANKET_API);

export const addBlanket = (
    data: Blanket
): Promise<AxiosResponse<Blanket>> =>
    axios.post < Blanket > (BLANKET_API, data);

export const updateBlanket = (
    id: number,
    data: Blanket
): Promise<AxiosResponse<Blanket>> =>
    axios.put < Blanket > (`${BLANKET_API}/${id}`, data);

export const deleteBlanket = (
    id: number
): Promise<AxiosResponse<void>> =>
    axios.delete(`${BLANKET_API}/${id}`);
