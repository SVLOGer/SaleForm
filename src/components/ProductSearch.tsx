import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct } from '../features/order/orderSlice';
import { orderAPI } from '../features/order/orderAPI';
import { RootState } from '../app/store';
import { AppDispatch } from '../app/store';
import { Product } from '../features/order/types';
import {
    TextField,
    Button,
    Box,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    Divider,
    Typography,
    CircularProgress
} from '@mui/material';

const ProductSearch: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const token = useSelector((state: RootState) => state.order.token);
    const [query, setQuery] = useState<string>('');
    const [results, setResults] = useState<Product[]>([]);
    const [isSearching, setIsSearching] = useState<boolean>(false);

    const handleSearch = async () => {
        if (!query) return;

        setIsSearching(true);
        try {
            const searchResults = await orderAPI.searchProducts(token, query);
            setResults(searchResults);
        } catch (error) {
            console.error('Error searching products:', error);
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>
                Поиск товаров
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                    fullWidth
                    label="Название или артикул"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    margin="normal"
                />
                <Button
                    variant="contained"
                    onClick={handleSearch}
                    disabled={isSearching || !query}
                    sx={{ mt: 2, minWidth: 100 }}
                >
                    {isSearching ? <CircularProgress size={24} /> : 'Найти'}
                </Button>
            </Box>

            {results.length > 0 && (
                <List sx={{ mt: 2 }}>
                    <Typography variant="subtitle1">Найдено товаров: {results.length}</Typography>
                    {results.map((product) => (
                        <React.Fragment key={product.id}>
                            <ListItem>
                                <ListItemText
                                    primary={product.name}
                                    secondary={`Артикул: ${product.article}, Цена: ${product.price} ₽`}
                                />
                                <ListItemSecondaryAction>
                                    <Button
                                        variant="outlined"
                                        onClick={() => dispatch(addProduct(product))}
                                    >
                                        Добавить
                                    </Button>
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                        </React.Fragment>
                    ))}
                </List>
            )}
        </Box>
    );
};

export default ProductSearch;