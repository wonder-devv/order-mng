import {Address} from './address';

export interface User {
    id?: number;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    language?: string;
    payable?: boolean;
    provider?: string;
    zip_code: string;
    profile_image: any;
    passport_image: any;
    iban: string;
    type: string;
    addresses: Address[];
    isNewsletter?: boolean;
}
