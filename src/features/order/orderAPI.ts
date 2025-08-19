import {
    Client,
    Product,
    Account,
    Organization,
    Warehouse,
    PriceType,
    ApiResponse,
    CreateOrderPayload,
    DocSale
} from './types';

const mockAccounts: Account[] = [
    { id: 1, name: "Основной счет", number: "40802810100000000001" },
    { id: 2, name: "Резервный счет", number: "40802810100000000002" }
];

const mockOrganizations: Organization[] = [
    { id: 38, name: "Тест" },
    { id: 45, name: "ООО Ромашка" }
];

const mockWarehouses: Warehouse[] = [
    { id: 39, name: "Зал типовой" },
    { id: 50, name: "Склад основной" },
    { id: 69, name: "Склад резервный" }
];

const mockPriceTypes: PriceType[] = [
    { id: 1, name: "Тестовый вид цены" },
    { id: 2, name: "Оптовая цена" },
    { id: 3, name: "Розничная цена" }
];

const mockProducts: Product[] = [
    { id: 1, name: "Букет роз", article: "BR001", price: 2500, unit: "шт" },
    { id: 2, name: "Букет тюльпанов", article: "BT002", price: 1500, unit: "шт" },
    { id: 3, name: "Композиция цветов", article: "KC003", price: 3500, unit: "шт" },
    { id: 4, name: "Подарочная упаковка", article: "PU004", price: 300, unit: "шт" }
];

const mockClients: Client[] = [
    { id: 355176, name: "Артур", phone: "+79991234567" },
    { id: 355161, name: "Розалина", phone: "+79997654321" },
    { id: 64400, name: "Контакт имя", phone: "+79991111111" }
];

export const orderAPI = {
    baseUrl: 'https://app.tablecrm.com/api/v1',

    async getAccounts(token: string): Promise<Account[]> {
        console.log('Loading accounts...');
        return mockAccounts;
    },

    async getOrganizations(token: string): Promise<Organization[]> {
        console.log('Loading organizations...');
        return mockOrganizations;
    },

    async getWarehouses(token: string): Promise<Warehouse[]> {
        console.log('Loading warehouses...');
        return mockWarehouses;
    },

    async getPriceTypes(token: string): Promise<PriceType[]> {
        console.log('Loading price types...');
        return mockPriceTypes;
    },

    async getDocSales(token: string): Promise<DocSale[]> {
        try {
            console.log('Loading doc sales from JSON file...');

            const response = await fetch('/data/docs_sales.json');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Loaded JSON data:', data);

            const sales: DocSale[] = data.result.map((sale: any) => ({
                id: sale.id,
                number: sale.number,
                dated: sale.dated,
                operation: sale.operation,
                contragent_name: sale.contragent_name || 'Не указан',
                contragent: sale.contragent || 0,
                organization: sale.organization || 0,
                warehouse: sale.warehouse, // Может быть null
                sum: sale.sum || 0,
                paid_doc: sale.paid_doc || 0,
                paid_rubles: sale.paid_rubles || 0,
                paid_loyality: sale.paid_loyality || 0,
                status: sale.status || false,
                nomenclature_count: sale.nomenclature_count || 0,
                color_status: sale.color_status || 'default',
                comment: sale.comment || '',
                tags: sale.tags || ''
            }));

            console.log('Converted sales:', sales);
            return sales;

        } catch (error) {
            console.error('Error loading doc sales from JSON:', error);
            return [];
        }
    },

    async findClient(token: string, phone: string): Promise<Client[]> {
        console.log('Searching client with phone:', phone);
        const cleanPhone = phone.replace(/\D/g, '');
        return mockClients.filter(client =>
            client.phone.replace(/\D/g, '').includes(cleanPhone)
        );
    },

    async searchProducts(token: string, query: string): Promise<Product[]> {
        console.log('Searching products with query:', query);
        return mockProducts.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.article.toLowerCase().includes(query.toLowerCase())
        );
    },

    async createOrder(token: string, payload: CreateOrderPayload): Promise<ApiResponse<any>> {
        console.log('Creating order with payload:', payload);
        return {
            success: true,
            data: {
                id: Date.now(),
                number: `ORD-${Date.now()}`,
                ...payload
            },
            message: 'Заказ успешно создан'
        };
    }
};