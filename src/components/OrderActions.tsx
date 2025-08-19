import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { orderAPI } from '../features/order/orderAPI';
import { resetOrder } from '../features/order/orderSlice';
import { RootState } from '../app/store';
import { AppDispatch } from '../app/store';
import {
    Button,
    Box,
    Stack,
    CircularProgress,
    Typography,
    TextField
} from '@mui/material';

const OrderActions: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const { token, client, account, organization, warehouse, priceType, products, discount } =
        useSelector((state: RootState) => state.order);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [comment, setComment] = useState<string>('');

    const handleCreateOrder = async (process: boolean) => {
        if (!client || products.length === 0 || !account || !organization || !warehouse || !priceType) {
            alert('Заполните все обязательные поля и добавьте товары');
            return;
        }

        setIsSubmitting(true);
        try {
            const payload = {
                client_id: client.id,
                account_id: account,
                organization_id: organization,
                warehouse_id: warehouse,
                price_type_id: priceType,
                products: products.map(p => ({
                    product_id: p.id,
                    quantity: p.quantity || 1,
                    price: p.price,
                    discount: p.discount || 0
                })),
                discount: discount,
                comment: comment,
                process
            };

            const response = await orderAPI.createOrder(token, payload);
            if (response.success) {
                alert(`Заказ успешно ${process ? 'создан и проведен' : 'создан'}`);
                dispatch(resetOrder());
                setComment('');
            } else {
                alert(`Ошибка: ${response.message}`);
            }
        } catch (error) {
            console.error('Error creating order:', error);
            alert('Произошла ошибка при создании заказа');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Box sx={{ mt: 3 }}>
            <TextField
                fullWidth
                label="Комментарий к заказу"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                multiline
                rows={2}
                sx={{ mb: 2 }}
            />

            <Box sx={{ bgcolor: 'info.main', color: 'info.contrastText', p: 2, borderRadius: 1, mb: 2 }}>
                <Typography variant="body2">
                    <strong>Итого к оплате:</strong> {products.reduce((sum, product) => {
                    const productDiscount = product.discount || 0;
                    const discountedPrice = product.price * (1 - productDiscount / 100);
                    return sum + (discountedPrice * (product.quantity || 1));
                }, 0) * (1 - discount / 100)} ₽
                </Typography>
            </Box>

            <Stack direction="row" spacing={2}>
                <Button
                    variant="contained"
                    onClick={() => handleCreateOrder(false)}
                    disabled={isSubmitting || products.length === 0}
                    fullWidth
                >
                    {isSubmitting ? <CircularProgress size={24} /> : 'Только создать'}
                </Button>
                <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleCreateOrder(true)}
                    disabled={isSubmitting || products.length === 0}
                    fullWidth
                >
                    {isSubmitting ? <CircularProgress size={24} /> : 'Создать и провести'}
                </Button>
            </Stack>
        </Box>
    );
};

export default OrderActions;