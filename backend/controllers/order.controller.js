const { Order, Product, Customer, Seller } = require('../models');

// Create a new order (simplified without OrderItem)
const createOrder = async (req, res) => {
    try {
        console.log('Received order creation request:', req.body);
        const { customerId, sellerId, totalAmount, shippingAddress, status } = req.body;

        if (!customerId || !totalAmount) {
            console.error('Validation failed - customerId:', customerId, 'totalAmount:', totalAmount);
            return res.status(400).json({ message: 'Customer ID and total amount are required' });
        }

        // Create order
        const newOrder = await Order.create({
            customerId,
            sellerId,
            totalAmount,
            status: status || 'pending',
            shippingAddress
        });

        return res.status(201).json({
            message: 'Order created successfully',
            order: newOrder
        });
    } catch (error) {
        console.error('Create Order Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get all orders (with filters for seller/customer)
const getAllOrders = async (req, res) => {
    try {
        const { sellerId, customerId, status } = req.query;

        let whereClause = {};

        if (sellerId) {
            whereClause.sellerId = sellerId;
        }

        if (customerId) {
            whereClause.customerId = customerId;
        }

        if (status) {
            whereClause.status = status;
        }

        const orders = await Order.findAll({
            where: whereClause,
            include: [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'name', 'email']
                },
                {
                    model: Seller,
                    as: 'seller',
                    attributes: ['id', 'name', 'email']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        return res.status(200).json({
            message: 'Orders fetched successfully',
            count: orders.length,
            orders
        });
    } catch (error) {
        console.error('Get All Orders Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get single order by ID
const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await Order.findByPk(id, {
            include: [
                {
                    model: Customer,
                    as: 'customer'
                },
                {
                    model: Seller,
                    as: 'seller'
                }
            ]
        });

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        return res.status(200).json({
            message: 'Order fetched successfully',
            order
        });
    } catch (error) {
        console.error('Get Order Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Update order status (for sellers)
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid status',
                validStatuses
            });
        }

        const order = await Order.findByPk(id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        await order.update({ status });

        return res.status(200).json({
            message: 'Order status updated successfully',
            order
        });
    } catch (error) {
        console.error('Update Order Status Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get orders for a specific seller
const getSellerOrders = async (req, res) => {
    try {
        const { sellerId } = req.params;

        const orders = await Order.findAll({
            where: { sellerId },
            include: [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'name', 'email']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        return res.status(200).json({
            message: 'Seller orders fetched successfully',
            count: orders.length,
            orders
        });
    } catch (error) {
        console.error('Get Seller Orders Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrderStatus,
    getSellerOrders
};
