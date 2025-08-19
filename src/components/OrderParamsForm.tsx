import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    setAccount,
    setOrganization,
    setWarehouse,
    setPriceType,
    setAccounts,
    setOrganizations,
    setWarehouses,
    setPriceTypes
} from '../features/order/orderSlice';
import { orderAPI } from '../features/order/orderAPI';
import { RootState } from '../app/store';
import { AppDispatch } from '../app/store';
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Typography
} from '@mui/material';

const OrderParamsForm: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const {
        token,
        account,
        organization,
        warehouse,
        priceType,
        accounts,
        organizations,
        warehouses,
        priceTypes
    } = useSelector((state: RootState) => state.order);

    useEffect(() => {
        if (!token) return;

        const loadData = async () => {
            try {
                const [accs, orgs, whs, pts] = await Promise.all([
                    orderAPI.getAccounts(token),
                    orderAPI.getOrganizations(token),
                    orderAPI.getWarehouses(token),
                    orderAPI.getPriceTypes(token)
                ]);

                dispatch(setAccounts(accs));
                dispatch(setOrganizations(orgs));
                dispatch(setWarehouses(whs));
                dispatch(setPriceTypes(pts));

                // Установка первых значений по умолчанию
                if (accs.length > 0) dispatch(setAccount(accs[0].id));
                if (orgs.length > 0) dispatch(setOrganization(orgs[0].id));
                if (whs.length > 0) dispatch(setWarehouse(whs[0].id));
                if (pts.length > 0) dispatch(setPriceType(pts[0].id));
            } catch (error) {
                console.error('Error loading order params:', error);
            }
        };

        loadData();
    }, [token, dispatch]);

    return (
        <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>
                Параметры заказа
            </Typography>

            <FormControl fullWidth margin="normal">
                <InputLabel>Счет</InputLabel>
                <Select
                    value={account || ''}
                    onChange={(e) => dispatch(setAccount(Number(e.target.value)))}
                    label="Счет"
                >
                    {accounts.map(account => (
                        <MenuItem key={account.id} value={account.id}>
                            {account.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <FormControl fullWidth margin="normal">
                <InputLabel>Организация</InputLabel>
                <Select
                    value={organization || ''}
                    onChange={(e) => dispatch(setOrganization(Number(e.target.value)))}
                    label="Организация"
                >
                    {organizations.map(org => (
                        <MenuItem key={org.id} value={org.id}>
                            {org.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <FormControl fullWidth margin="normal">
                <InputLabel>Склад</InputLabel>
                <Select
                    value={warehouse || ''}
                    onChange={(e) => dispatch(setWarehouse(Number(e.target.value)))}
                    label="Склад"
                >
                    {warehouses.map(wh => (
                        <MenuItem key={wh.id} value={wh.id}>
                            {wh.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <FormControl fullWidth margin="normal">
                <InputLabel>Тип цены</InputLabel>
                <Select
                    value={priceType || ''}
                    onChange={(e) => dispatch(setPriceType(Number(e.target.value)))}
                    label="Тип цены"
                >
                    {priceTypes.map(pt => (
                        <MenuItem key={pt.id} value={pt.id}>
                            {pt.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Box>
    );
};

export default OrderParamsForm;