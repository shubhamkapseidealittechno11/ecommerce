const { Product, Category, Order, Customer, Seller } = require('../models');
const { Op } = require('sequelize');

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
    try {
        // Total counts
        const totalProducts = await Product.count();
        const totalCategories = await Category.count();
        const totalOrders = await Order.count();
        const totalCustomers = await Customer.count();
        const totalSellers = await Seller.count();

        // Revenue statistics
        const totalRevenue = await Order.sum('totalAmount') || 0;

        // Order status breakdown
        const ordersByStatus = await Order.findAll({
            attributes: [
                'status',
                [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
            ],
            group: ['status']
        });

        // Recent orders (last 10)
        const recentOrders = await Order.findAll({
            limit: 10,
            include: [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'name', 'email']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        // Low stock products (stock < 10)
        const lowStockProducts = await Product.findAll({
            where: {
                stock: {
                    [Op.lt]: 10
                }
            },
            attributes: ['id', 'name', 'stock'],
            order: [['stock', 'ASC']],
            limit: 10
        });

        return res.status(200).json({
            message: 'Dashboard statistics fetched successfully',
            stats: {
                totalProducts,
                totalCategories,
                totalOrders,
                totalCustomers,
                totalSellers,
                totalRevenue: parseFloat(totalRevenue).toFixed(2),
                ordersByStatus,
                recentOrders,
                lowStockProducts
            }
        });
    } catch (error) {
        console.error('Get Dashboard Stats Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get seller-specific dashboard stats
const getSellerDashboardStats = async (req, res) => {
    try {
        const { sellerId } = req.params;

        // Seller's product count
        const totalProducts = await Product.count({ where: { sellerId } });

        // Seller's orders
        const totalOrders = await Order.count({ where: { sellerId } });

        // Seller's revenue
        const totalRevenue = await Order.sum('totalAmount', { where: { sellerId } }) || 0;

        // Seller's orders by status
        const ordersByStatus = await Order.findAll({
            where: { sellerId },
            attributes: [
                'status',
                [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
            ],
            group: ['status']
        });

        // Seller's recent orders
        const recentOrders = await Order.findAll({
            where: { sellerId },
            limit: 10,
            include: [{
                model: Customer,
                as: 'customer',
                attributes: ['id', 'name', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });

        // Seller's products
        const products = await Product.findAll({
            where: { sellerId },
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'name']
            }]
        });

        return res.status(200).json({
            message: 'Seller dashboard statistics fetched successfully',
            stats: {
                totalProducts,
                totalOrders,
                totalRevenue: parseFloat(totalRevenue).toFixed(2),
                ordersByStatus,
                recentOrders,
                products
            }
        });
    } catch (error) {
        console.error('Get Seller Dashboard Stats Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

module.exports = {
    getDashboardStats,
    getSellerDashboardStats
};
