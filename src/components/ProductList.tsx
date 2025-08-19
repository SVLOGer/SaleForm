import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeProduct, updateProductQuantity } from '../features/order/orderSlice';
import { RootState } from '../app/store';
import { AppDispatch } from '../app/store';
import {
    List,
    ListItem,
    ListItemText,
    IconButton,
    TextField,
    Box,
    Typography,
    Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DiscountField from './DiscountField';

const ProductList: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const { products, total, discount } = useSelector((state: RootState) => state.order);

    const handleQuantityChange = (productId: number, value: string) => {
        const quantity = Math.max(0, parseInt(value) || 0);
        dispatch(updateProductQuantity({ productId, quantity }));
    };

    const incrementQuantity = (productId: number, currentQuantity: number) => {
        dispatch(updateProductQuantity({ productId, quantity: currentQuantity + 1 }));
    };

    const decrementQuantity = (productId: number, currentQuantity: number) => {
        if (currentQuantity > 0) {
            dispatch(updateProductQuantity({ productId, quantity: currentQuantity - 1 }));
        }
    };

    const calculateProductTotal = (product: any) => {
        const productDiscount = product.discount || 0;
        const discountedPrice = product.price * (1 - productDiscount / 100);
        return discountedPrice * (product.quantity || 1);
    };

    return (
        <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>
                Товары в заказе
            </Typography>

            {products.length === 0 ? (
                <Typography variant="body1" sx={{ mt: 2, textAlign: 'center' }}>
                    Нет товаров в заказе
                </Typography>
            ) : (
                <List>
                    {products.map((product) => {
                        const productTotal = calculateProductTotal(product);
                        const productDiscount = product.discount || 0;
                        const discountedPrice = product.price * (1 - productDiscount / 100);

                        return (
                            <React.Fragment key={product.id}>
                                <ListItem>
                                    <ListItemText
                                        primary={product.name}
                                        secondary={
                                            <Box>
                                                <Typography variant="body2">
                                                    Артикул: {product.article}
                                                </Typography>
                                                <Typography variant="body2">
                                                    Цена: {product.price} ₽
                                                    {productDiscount > 0 && ` → ${discountedPrice.toFixed(2)} ₽ (скидка ${productDiscount}%)`}
                                                </Typography>
                                                <Typography variant="body2">
                                                    Итого: {productTotal.toFixed(2)} ₽
                                                </Typography>
                                            </Box>
                                        }
                                    />
                                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                            <IconButton
                                                onClick={() => decrementQuantity(product.id, product.quantity || 0)}
                                                size="small"
                                            >
                                                <RemoveIcon />
                                            </IconButton>
                                            <TextField
                                                value={product.quantity}
                                                onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                                                type="number"
                                                inputProps={{ min: 0 }}
                                                sx={{ width: 60, mx: 1 }}
                                                size="small"
                                            />
                                            <IconButton
                                                onClick={() => incrementQuantity(product.id, product.quantity || 0)}
                                                size="small"
                                            >
                                                <AddIcon />
                                            </IconButton>
                                            <IconButton
                                                onClick={() => dispatch(removeProduct(product.id))}
                                                color="error"
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </Box>
                                        <DiscountField productId={product.id} label="Скидка на товар (%)" />
                                    </Box>
                                </ListItem>
                                <Divider />
                            </React.Fragment>
                        );
                    })}
                </List>
            )}

            <Box sx={{ mt: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                <Typography variant="h6" sx={{ textAlign: 'right' }}>
                    Итого: {total.toFixed(2)} ₽
                </Typography>
                {discount > 0 && (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'right' }}>
                        (Общая скидка: {discount}%)
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default ProductList;