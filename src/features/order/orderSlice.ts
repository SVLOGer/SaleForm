import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
    OrderState,
    Client,
    Product,
    Account,
    Organization,
    Warehouse,
    PriceType,
    DocSale
} from './types';

const initialState: OrderState = {
    token: localStorage.getItem('tablecrm_token') || '',
    client: null,
    account: null,
    organization: null,
    warehouse: null,
    priceType: null,
    products: [],
    total: 0,
    discount: 0,
    accounts: [],
    organizations: [],
    warehouses: [],
    priceTypes: [],
    docSales: [],
    status: 'idle',
    error: null
};

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        setToken: (state, action: PayloadAction<string>) => {
            state.token = action.payload;
            localStorage.setItem('tablecrm_token', action.payload);
        },
        setClient: (state, action: PayloadAction<Client | null>) => {
            state.client = action.payload;
        },
        setAccount: (state, action: PayloadAction<number | null>) => {
            state.account = action.payload;
        },
        setOrganization: (state, action: PayloadAction<number | null>) => {
            state.organization = action.payload;
        },
        setWarehouse: (state, action: PayloadAction<number | null>) => {
            state.warehouse = action.payload;
        },
        setPriceType: (state, action: PayloadAction<number | null>) => {
            state.priceType = action.payload;
        },
        setDiscount: (state, action: PayloadAction<number>) => {
            state.discount = action.payload;
            state.total = calculateTotal(state.products, state.discount);
        },
        addProduct: (state, action: PayloadAction<Product>) => {
            const existingProduct = state.products.find(p => p.id === action.payload.id);
            if (existingProduct) {
                existingProduct.quantity = (existingProduct.quantity || 0) + 1;
            } else {
                state.products.push({ ...action.payload, quantity: 1 });
            }
            state.total = calculateTotal(state.products, state.discount);
        },
        removeProduct: (state, action: PayloadAction<number>) => {
            state.products = state.products.filter(p => p.id !== action.payload);
            state.total = calculateTotal(state.products, state.discount);
        },
        updateProductQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
            const { productId, quantity } = action.payload;
            const product = state.products.find(p => p.id === productId);
            if (product) {
                product.quantity = Math.max(0, quantity);
                if (product.quantity === 0) {
                    state.products = state.products.filter(p => p.id !== productId);
                }
                state.total = calculateTotal(state.products, state.discount);
            }
        },
        updateProductDiscount: (state, action: PayloadAction<{ productId: number; discount: number }>) => {
            const { productId, discount } = action.payload;
            const product = state.products.find(p => p.id === productId);
            if (product) {
                product.discount = Math.max(0, Math.min(100, discount));
                state.total = calculateTotal(state.products, state.discount);
            }
        },
        setAccounts: (state, action: PayloadAction<Account[]>) => {
            state.accounts = action.payload;
        },
        setOrganizations: (state, action: PayloadAction<Organization[]>) => {
            state.organizations = action.payload;
        },
        setWarehouses: (state, action: PayloadAction<Warehouse[]>) => {
            state.warehouses = action.payload;
        },
        setPriceTypes: (state, action: PayloadAction<PriceType[]>) => {
            state.priceTypes = action.payload;
        },
        setDocSales: (state, action: PayloadAction<DocSale[]>) => {
            state.docSales = action.payload;
        },
        setStatus: (state, action: PayloadAction<OrderState['status']>) => {
            state.status = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        resetOrder: () => initialState
    }
});

function calculateTotal(products: Product[], discount: number = 0): number {
    const productsTotal = products.reduce((sum, product) => {
        const productDiscount = product.discount || 0;
        const productPrice = product.price * (1 - productDiscount / 100);
        return sum + (productPrice * (product.quantity || 1));
    }, 0);

    return productsTotal * (1 - discount / 100);
}

export const {
    setToken,
    setClient,
    setAccount,
    setOrganization,
    setWarehouse,
    setPriceType,
    setDiscount,
    addProduct,
    removeProduct,
    updateProductQuantity,
    updateProductDiscount,
    setAccounts,
    setOrganizations,
    setWarehouses,
    setPriceTypes,
    setDocSales,
    setStatus,
    setError,
    resetOrder
} = orderSlice.actions;

export default orderSlice.reducer;