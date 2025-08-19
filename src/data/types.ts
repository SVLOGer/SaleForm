export interface DocsSalesResponse {
    result: DocSaleRaw[];
    count: number;
}

export interface DocSaleRaw {
    id: number;
    number: string;
    dated: number;
    operation: string;
    tags: string;
    docs_sales: any;
    nomenclature_count: number;
    paid_doc: number;
    paid_rubles: number;
    paid_loyality: number;
    status: boolean;
    doc_discount: number;
    comment: string | null;
    client: any;
    contragent: number;
    contragent_name: string;
    contract: any;
    organization: number;
    warehouse: number | null;
    autorepeat: any;
    settings: any;
    sum: number;
    tax_included: boolean | null;
    tax_active: boolean | null;
    sales_manager: number;
    goods: any;
    delivery_info: any;
    updated_at: number;
    created_at: number;
    has_contragent: boolean;
    has_loyality_card: boolean;
    color_status: string;
}