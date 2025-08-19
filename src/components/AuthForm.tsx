import React, { useState, FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { setToken } from '../features/order/orderSlice';
import { AppDispatch } from '../app/store';
import { TextField, Button, Box, Typography } from '@mui/material';

const AuthForm: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const [inputToken, setInputToken] = useState<string>('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (inputToken.trim()) {
            dispatch(setToken(inputToken.trim()));
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>
                Авторизация
            </Typography>
            <TextField
                fullWidth
                label="Токен кассы"
                value={inputToken}
                onChange={(e) => setInputToken(e.target.value)}
                margin="normal"
                required
            />
            <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
            >
                Сохранить
            </Button>
        </Box>
    );
};

export default AuthForm;