const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// User authentication routes
app.use('/api/users', require('./routes/users'));

// Profile and account management
app.use('/api/profiles', require('./routes/profiles'));
app.use('/api/accounts', require('./routes/accounts'));

// Transaction management
app.use('/api/transactions', require('./routes/transactions'));

// Categories and budgets
app.use('/api/categories', require('./routes/categories'));
app.use('/api/budgets', require('./routes/budgets'));

// Payment methods
app.use('/api/payment-methods', require('./routes/paymentMethods'));

// Personal finance features
app.use('/api/financial-goals', require('./routes/financialGoals'));
app.use('/api/investments', require('./routes/investments'));
app.use('/api/investment-transactions', require('./routes/investmentTransactions'));

// Recurring transactions
app.use('/api/recurring-transactions', require('./routes/recurringTransactions'));

// Business features
app.use('/api/clients', require('./routes/clients'));
app.use('/api/invoices', require('./routes/invoices'));

// Notifications
app.use('/api/notifications', require('./routes/notifications'));

// Just to test
app.get('/', (req, res) => {
    res.send('Financial Manager API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});