const { Seller, Customer } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerSeller = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // if (phone.length > 0) {
        let phone = 8889497766;
        // }
        // if (address.length > 0) {
        let address = "Gokuldham society,Indore,M.P"
        // }
        if (!name || !email || !password || !phone || !address) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingSeller = await Seller.findOne({ where: { email } });
        if (existingSeller) {
            return res.status(409).json({ message: 'Seller already exists with this email' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newSeller = await Seller.create({
            name,
            email,
            password: hashedPassword,
            phone,
            address,
        });

        const token = jwt.sign(
            { id: newSeller.id, email: newSeller.email, role: 'seller' },
            process.env.JWT_SECRET, // Replace with process.env.JWT_SECRET in production
            { expiresIn: '24h' }
        );

        return res.status(201).json({
            message: 'Seller registered successfully',
            seller: {
                id: newSeller.id,
                name: newSeller.name,
                email: newSeller.email,
                role: 'seller'
            },
            token
        });

    } catch (error) {
        console.error("Seller Registration Error:", error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

const registerCustomer = async (req, res) => {
    try {
        const { name, email, password, address, gender } = req.body;

        if (!name || !email || !password) { // Address and gender might be optional depending on your flow
            return res.status(400).json({ message: 'Name, email and password are required' });
        }

        const existingCustomer = await Customer.findOne({ where: { email } });
        if (existingCustomer) {
            return res.status(409).json({ message: 'Customer already exists with this email' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newCustomer = await Customer.create({
            name,
            email,
            password: hashedPassword,
            address,
            gender
        });

        const token = jwt.sign(
            { id: newCustomer.id, email: newCustomer.email, role: 'customer' },
            "your_secret_key_here", // Replace with process.env.JWT_SECRET in production
            { expiresIn: '24h' }
        );

        return res.status(201).json({
            message: 'Customer registered successfully',
            customer: {
                id: newCustomer.id,
                name: newCustomer.name,
                email: newCustomer.email,
                role: 'customer'
            },
            token
        });

    } catch (error) {
        console.error("Customer Registration Error:", error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}

const loginSeller = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const seller = await Seller.findOne({ where: { email } });
        if (!seller) {
            return res.status(404).json({ message: 'Seller not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, seller.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: seller.id, email: seller.email, role: 'seller' },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        return res.status(200).json({
            message: 'Login successful',
            seller: {
                id: seller.id,
                name: seller.name,
                email: seller.email,
                role: 'seller'
            },
            token
        });
    } catch (error) {
        console.error("Seller Login Error:", error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

const loginCustomer = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const customer = await Customer.findOne({ where: { email } });
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, customer.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: customer.id, email: customer.email, role: 'customer' },
            "your_secret_key_here", // Can extract to process.env.JWT_SECRET later
            { expiresIn: '24h' }
        );

        return res.status(200).json({
            message: 'Login successful',
            customer: {
                id: customer.id,
                name: customer.name,
                email: customer.email,
                role: 'customer'
            },
            token
        });
    } catch (error) {
        console.error("Customer Login Error:", error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

module.exports = {
    registerSeller,
    registerCustomer,
    loginSeller,
    loginCustomer
};
