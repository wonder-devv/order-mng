export interface Address {
    id?: number;
    name?: string;
    city: string;
    street: string;
    description: string;
    house: number;
    floor: number;
    apartment: number;
    country: any;
    is_primary: boolean;
}
