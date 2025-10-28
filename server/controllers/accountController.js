const db = require('../config/db');

const getAccountsByProfile = async (req, res) => {
    try {
        const profileId = req.params.profileId;

        const [profiles] = await db.query('SELECT user_id FROM Profiles WHERE profile_id = ?', [profileId]);
        if (profiles.length === 0 || profiles[0].user_id !== req.user.user_id) {
            return res.status(401).json({ message: 'Not authorized to view these accounts' });
        }
        
        const [accounts] = await db.query('SELECT * FROM Accounts WHERE profile_id = ?', [profileId]);
        res.status(200).json(accounts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const createAccount = async (req, res) => {
    try {
        const { profile_id, name, balance } = req.body;

        if (!profile_id || !name) {
            return res.status(400).json({ message: 'Profile ID and account name are required' });
        }

        const [profiles] = await db.query('SELECT user_id FROM Profiles WHERE profile_id = ?', [profile_id]);
        if (profiles.length === 0 || profiles[0].user_id !== req.user.user_id) {
            return res.status(401).json({ message: 'Not authorized to add an account to this profile' });
        }

        const [newAccount] = await db.query(
            'INSERT INTO Accounts (profile_id, name, balance) VALUES (?, ?, ?)',
            [profile_id, name, balance || 0.00]
        );
        
        const [createdAccount] = await db.query('SELECT * FROM Accounts WHERE account_id = ?', [newAccount.insertId]);

        res.status(201).json(createdAccount[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const updateAccount = async (req, res) => {
    try {
        const accountId = req.params.id;
        const { name, balance } = req.body;

        const [accounts] = await db.query('SELECT * FROM Accounts WHERE account_id = ?', [accountId]);
        const account = accounts[0];

        if (!account) {
            return res.status(404).json({ message: 'Account not found' });
        }
        
        const [profiles] = await db.query('SELECT user_id FROM Profiles WHERE profile_id = ?', [account.profile_id]);
        if (profiles.length === 0 || profiles[0].user_id !== req.user.user_id) {
            return res.status(401).json({ message: 'Not authorized to update this account' });
        }
        
        await db.query(
            'UPDATE Accounts SET name = ?, balance = ? WHERE account_id = ?',
            [name || account.name, balance || account.balance, accountId]
        );

        const [updatedAccount] = await db.query('SELECT * FROM Accounts WHERE account_id = ?', [accountId]);
        
        res.status(200).json(updatedAccount[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const deleteAccount = async (req, res) => {
    try {
        const accountId = req.params.id;

        const [accounts] = await db.query('SELECT * FROM Accounts WHERE account_id = ?', [accountId]);
        const account = accounts[0];

        if (!account) {
            return res.status(404).json({ message: 'Account not found' });
        }

        const [profiles] = await db.query('SELECT user_id FROM Profiles WHERE profile_id = ?', [account.profile_id]);
        if (profiles.length === 0 || profiles[0].user_id !== req.user.user_id) {
            return res.status(401).json({ message: 'Not authorized to delete this account' });
        }

        await db.query('DELETE FROM Accounts WHERE account_id = ?', [accountId]);
        
        res.status(200).json({ message: `Account with id ${accountId} deleted successfully.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getAccountsByProfile,
    createAccount,
    updateAccount,
    deleteAccount,
};

