import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setClient } from '../features/order/orderSlice';
import { orderAPI } from '../features/order/orderAPI';
import { RootState } from '../app/store';
import { Client } from '../features/order/types';
import {
    TextField,
    Button,
    Box,
    Typography,
    List,
    ListItem,
    ListItemButton, // Добавьте этот импорт
    ListItemText,
    Divider,
    CircularProgress
} from '@mui/material';

const ClientForm: React.FC = () => {
    const dispatch = useDispatch();
    const { token, client } = useSelector((state: RootState) => state.order);
    const [phone, setPhone] = useState<string>('');
    const [searchResults, setSearchResults] = useState<Client[]>([]);
    const [isSearching, setIsSearching] = useState<boolean>(false);

    const handleSearch = async () => {
        if (!phone) return;

        setIsSearching(true);
        try {
            const results = await orderAPI.findClient(token, phone);
            setSearchResults(results);
        } catch (error) {
            console.error('Error searching client:', error);
        } finally {
            setIsSearching(false);
        }
    };

    const selectClient = (selectedClient: Client) => {
        dispatch(setClient(selectedClient));
        setSearchResults([]);
    };

    if (client) {
        return (
            <Box sx={{ mt: 2 }}>
                <Typography variant="h6" gutterBottom>
                    Клиент
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={client.name}
                            secondary={`Телефон: ${client.phone}`}
                        />
                    </ListItem>
                </List>
                <Button
                    variant="outlined"
                    onClick={() => dispatch(setClient(null))}
                    fullWidth
                >
                    Изменить клиента
                </Button>
            </Box>
        );
    }

    return (
        <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>
                Поиск клиента
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                    fullWidth
                    label="Телефон клиента"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    margin="normal"
                    required
                />
                <Button
                    variant="contained"
                    onClick={handleSearch}
                    disabled={isSearching || !phone}
                    sx={{ mt: 2, minWidth: 100 }}
                >
                    {isSearching ? <CircularProgress size={24} /> : 'Найти'}
                </Button>
            </Box>

            {searchResults.length > 0 && (
                <List sx={{ mt: 2 }}>
                    <Typography variant="subtitle1">Результаты поиска:</Typography>
                    {searchResults.map((client) => (
                        <React.Fragment key={client.id}>
                            <ListItem disablePadding> {/* Добавьте disablePadding */}
                                <ListItemButton onClick={() => selectClient(client)}> {/* Замените на ListItemButton */}
                                    <ListItemText
                                        primary={client.name}
                                        secondary={`Телефон: ${client.phone}`}
                                    />
                                </ListItemButton>
                            </ListItem>
                            <Divider />
                        </React.Fragment>
                    ))}
                </List>
            )}
        </Box>
    );
};

export default ClientForm;