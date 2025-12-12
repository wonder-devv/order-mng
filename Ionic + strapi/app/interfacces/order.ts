import {User} from './user';

export interface Order {
    id?: number;
    created_at?: string;
    status: string;
    buyer: User;
    picker: User;
    delivery_time: string;
    total_price: number;
    tips?: number;
    productsList: Array<List>;
    product_address?: string;
}

interface List {
    count: number;
    productId: number;
    type: string;
}
