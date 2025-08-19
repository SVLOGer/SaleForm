import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDiscount, updateProductDiscount } from '../features/order/orderSlice';
import { RootState } from '../app/store';
import { AppDispatch } from '../app/store';
import { TextField, Box, Typography } from '@mui/material';

interface DiscountFieldProps {
    productId?: number;
    label?: string;
}

const DiscountField: React.FC<DiscountFieldProps> = ({ productId, label = "Скидка (%)" }) => {
    const dispatch: AppDispatch = useDispatch();
    const { discount, products } = useSelector((state: RootState) => state.order);

    const currentProduct = productId ? products.find(p => p.id === productId) : null;
    const currentValue = productId ? currentProduct?.discount || 0 : discount;

    const handleDiscountChange = (value: string) => {
        const discountValue = Math.max(0, Math.min(100, parseInt(value) || 0));

        if (productId) {
            dispatch(updateProductDiscount({ productId, discount: discountValue }));
        } else {
            dispatch(setDiscount(discountValue));
        }
    };

    return (
        <Box sx={{ mb: 2 }}>
            <TextField
                fullWidth
                label={label}
                type="number"
                value={currentValue}
                onChange={(e) => handleDiscountChange(e.target.value)}
                inputProps={{
                    min: 0,
                    max: 100,
                    step: 1
                }}
                sx={{ mb: 1 }}
            />
            <Typography variant="caption" color="text.secondary">
                Введите значение от 0 до 100
            </Typography>
        </Box>
    );
};

export default DiscountField;