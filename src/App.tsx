import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import AuthForm from './components/AuthForm';
import ClientForm from './components/ClientForm';
import OrderParamsForm from './components/OrderParamsForm';
import ProductSearch from './components/ProductSearch';
import ProductList from './components/ProductList';
import OrderActions from './components/OrderActions';
import DocsSalesList from './components/DocsSalesList';
import DiscountField from './components/DiscountField';
import { Container, Box, Paper, Typography, Tabs, Tab } from '@mui/material';

const App: React.FC = () => {
    const [tabValue, setTabValue] = React.useState(0);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    return (
        <Provider store={store}>
            <Container maxWidth="sm" sx={{ py: 2 }}>
                <Paper elevation={3}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs value={tabValue} onChange={handleTabChange} centered>
                            <Tab label="Новый заказ" />
                            <Tab label="История продаж" />
                        </Tabs>
                    </Box>

                    {tabValue === 0 && (
                        <Box sx={{ p: 2 }}>
                            <Typography variant="h5" gutterBottom align="center">
                                Оформление заказа
                            </Typography>

                            <AuthForm />
                            <ClientForm />
                            <OrderParamsForm />
                            <DiscountField label="Общая скидка на заказ (%)" />
                            <ProductSearch />
                            <ProductList />
                            <OrderActions />
                        </Box>
                    )}

                    {tabValue === 1 && (
                        <Box sx={{ p: 2 }}>
                            <Typography variant="h5" gutterBottom align="center">
                                История продаж
                            </Typography>
                            <DocsSalesList />
                        </Box>
                    )}
                </Paper>
            </Container>
        </Provider>
    );
};

export default App;