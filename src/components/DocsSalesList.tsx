import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDocSales } from '../features/order/orderSlice';
import { orderAPI } from '../features/order/orderAPI';
import { RootState } from '../app/store';
import { AppDispatch } from '../app/store';
import {
    Box,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    Chip,
    Divider,
    Paper,
    CircularProgress,
    Alert
} from '@mui/material';
import { DocSale } from '../features/order/types';

const DocsSalesList: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const { token, docSales } = useSelector((state: RootState) => state.order);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadDocSales = async () => {
            if (!token) return;

            try {
                setLoading(true);
                setError(null);
                console.log('Loading document sales...');

                const sales = await orderAPI.getDocSales(token);
                console.log('Sales loaded:', sales);

                dispatch(setDocSales(sales));

            } catch (error) {
                console.error('Error loading doc sales:', error);
                setError('Ошибка загрузки данных');
            } finally {
                setLoading(false);
            }
        };

        loadDocSales();
    }, [token, dispatch]);

    const getStatusColor = (color: string) => {
        switch (color) {
            case 'green': return 'success';
            case 'blue': return 'primary';
            case 'red': return 'error';
            default: return 'default';
        }
    };

    const formatDate = (timestamp: number) => {
        return new Date(timestamp * 1000).toLocaleDateString('ru-RU');
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: 'RUB'
        }).format(amount);
    };

    if (error) {
        return (
            <Paper sx={{ mt: 2, p: 3 }}>
                <Alert severity="error">{error}</Alert>
            </Paper>
        );
    }

    return (
        <Paper sx={{ mt: 2, p: 2 }}>
            <Typography variant="h6" gutterBottom>
                История продаж
            </Typography>
            <List>
                {docSales.slice(0, 5).map((sale: DocSale) => (
                    <React.Fragment key={sale.id}>
                        <ListItem alignItems="flex-start">
                            <ListItemText
                                primary={
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="subtitle1">
                                            Заказ #{sale.number}
                                        </Typography>
                                        <Chip
                                            label={sale.operation}
                                            size="small"
                                            color={getStatusColor(sale.color_status) as any}
                                        />
                                    </Box>
                                }
                                secondary={
                                    <Box sx={{ mt: 1 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Клиент: {sale.contragent_name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Дата: {formatDate(sale.dated)}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Товаров: {sale.nomenclature_count}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Сумма: {formatCurrency(sale.sum)}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Оплачено: {formatCurrency(sale.paid_doc)}
                                        </Typography>
                                    </Box>
                                }
                            />
                            <ListItemSecondaryAction>
                                <Typography variant="body2" color="text.secondary">
                                    {formatCurrency(sale.sum)}
                                </Typography>
                            </ListItemSecondaryAction>
                        </ListItem>
                        <Divider />
                    </React.Fragment>
                ))}
            </List>
            {docSales.length === 0 && (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                    Нет данных о продажах
                </Typography>
            )}
        </Paper>
    );
};

export default DocsSalesList;