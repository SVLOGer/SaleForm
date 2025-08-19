export interface Client {
    id: number;
    name: string;
    phone: string;
    email?: string;
}

export interface Product {
    id: number;
    name: string;
    article: string;
    price: number;
    quantity?: number;
    unit?: string;
    discount?: number;
}

export interface Account {
    id: number;
    name: string;
    number: string;
}

export interface Organization {
    id: number;
    name: string;
}

export interface Warehouse {
    id: number;
    name: string;
}

export interface PriceType {
    id: number;
    name: string;
}

export interface DocSale {
    id: number;
    number: string;
    dated: number;
    operation: string;
    contragent_name: string;
    contragent: number;
    organization: number;
    warehouse: number | null;
    sum: number;
    paid_doc: number;
    paid_rubles: number;
    paid_loyality: number;
    status: boolean;
    nomenclature_count: number;
    color_status: string;
    comment?: string;
    tags?: string;
}

export interface OrderState {
    token: string;
    client: Client | null;
    account: number | null;
    organization: number | null;
    warehouse: number | null;
    priceType: number | null;
    products: Product[];
    total: number;
    discount: number;
    accounts: Account[];
    organizations: Organization[];
    warehouses: Warehouse[];
    priceTypes: PriceType[];
    docSales: DocSale[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

export interface CreateOrderPayload {
    client_id: number;
    account_id: number;
    organization_id: number;
    warehouse_id: number;
    price_type_id: number;
    products: Array<{
        product_id: number;
        quantity: number;
        price: number;
        discount?: number;
    }>;
    discount?: number;
    comment?: string;
    process: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    result?: T[];
    count?: number;
}