import axios, { AxiosResponse } from "axios";

const API_URL = "http://localhost:5300/api/orders";

export interface Order {
    id?: number;
    blanketId: number;
    quantity: number;
    distributorId?: number;
    orderDate?: string;
}

export const getOrders = async (): Promise<AxiosResponse<Order[]>> =>
    axios.get < Order[] > (API_URL);

export const placeOrder = async (
    data: Order
): Promise<AxiosResponse<Order>> =>
    axios.post < Order > (API_URL, data);
