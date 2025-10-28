const db = require('../config/db');

const getTransactionsByAccount = async (req, res) => {
    try {
        const accountId = req.params.accountId;

        const [accounts] = await db.query('SELECT profile_id FROM Accounts WHERE account_id = ?', [accountId]);
        if (accounts.length === 0) {
            return res.status(404).json({ message: 'Account not found' });
        }

        const [profiles] = await db.query('SELECT user_id FROM Profiles WHERE profile_id = ?', [accounts[0].profile_id]);
        if (profiles.length === 0 || profiles[0].user_id !== req.user.user_id) {
            return res.status(401).json({ message: 'Not authorized to view these transactions' });
        }

        const [transactions] = await db.query('SELECT * FROM Transactions WHERE account_id = ? ORDER BY time_stamp DESC', [accountId]);
        res.status(200).json(transactions);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const createTransaction = async (req, res) => {
    try {
        const { account_id, type, amount, description, category_id, payment_method_id } = req.body;

        if (!account_id || !type || !amount) {
            return res.status(400).json({ message: 'Account ID, type, and amount are required' });
        }

        const [accounts] = await db.query('SELECT profile_id, balance FROM Accounts WHERE account_id = ?', [account_id]);
        if (accounts.length === 0) {
            return res.status(404).json({ message: 'Account not found' });
        }
        const account = accounts[0];

        const [profiles] = await db.query('SELECT user_id FROM Profiles WHERE profile_id = ?', [account.profile_id]);
        if (profiles.length === 0 || profiles[0].user_id !== req.user.user_id) {
            return res.status(401).json({ message: 'Not authorized to add a transaction to this account' });
        }

        let newBalance;
        if (type === 'income') {
            newBalance = parseFloat(account.balance) + parseFloat(amount);
        } else if (type === 'expense') {
            newBalance = parseFloat(account.balance) - parseFloat(amount);
        } else {
            return res.status(400).json({ message: 'Invalid transaction type' });
        }

        await db.query('UPDATE Accounts SET balance = ? WHERE account_id = ?', [newBalance, account_id]);

        const [newTransaction] = await db.query(
            'INSERT INTO Transactions (account_id, type, amount, description, category_id, payment_method_id) VALUES (?, ?, ?, ?, ?, ?)',
            [account_id, type, amount, description, category_id, payment_method_id]
        );
        
        const [createdTransaction] = await db.query('SELECT * FROM Transactions WHERE transaction_id = ?', [newTransaction.insertId]);

        res.status(201).json(createdTransaction[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const deleteTransaction = async (req, res) => {
     try {
        const transactionId = req.params.id;

        const [transactions] = await db.query('SELECT * FROM Transactions WHERE transaction_id = ?', [transactionId]);
        if (transactions.length === 0) {
            return res.status(404).json({ message: 'Transaction not found' });
        }
        const transaction = transactions[0];

        const [accounts] = await db.query('SELECT profile_id, balance FROM Accounts WHERE account_id = ?', [transaction.account_id]);
        if (accounts.length === 0) { return res.status(404).json({ message: 'Associated account not found' }); }
        const account = accounts[0];

        const [profiles] = await db.query('SELECT user_id FROM Profiles WHERE profile_id = ?', [account.profile_id]);
        if (profiles.length === 0 || profiles[0].user_id !== req.user.user_id) {
            return res.status(401).json({ message: 'Not authorized to delete this transaction' });
        }

        let reversedBalance;
        if (transaction.type === 'income') {
            reversedBalance = parseFloat(account.balance) - parseFloat(transaction.amount);
        } else { 
            reversedBalance = parseFloat(account.balance) + parseFloat(transaction.amount);
        }

        await db.query('UPDATE Accounts SET balance = ? WHERE account_id = ?', [reversedBalance, transaction.account_id]);

        await db.query('DELETE FROM Transactions WHERE transaction_id = ?', [transactionId]);
        
        res.status(200).json({ message: `Transaction with id ${transactionId} deleted and account balance updated.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getTransactionsByAccount,
    createTransaction,
    deleteTransaction,
};

