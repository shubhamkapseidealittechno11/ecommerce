const { Seller, Product, Order } = require('../models');

// Get seller profile
const getSellerProfile = async (req, res) => {
    try {
        const { id } = req.params;

        const seller = await Seller.findByPk(id, {
            attributes: { exclude: ['password'] }
        });

        if (!seller) {
            return res.status(404).json({ message: 'Seller not found' });
        }

        // Get seller's statistics
        const totalProducts = await Product.count({ where: { sellerId: id } });
        const totalOrders = await Order.count({ where: { sellerId: id } });
        const totalRevenue = await Order.sum('totalAmount', { where: { sellerId: id } }) || 0;

        return res.status(200).json({
            message: 'Seller profile fetched successfully',
            seller: {
                ...seller.toJSON(),
                stats: {
                    totalProducts,
                    totalOrders,
                    totalRevenue: parseFloat(totalRevenue).toFixed(2)
                }
            }
        });
    } catch (error) {
        console.error('Get Seller Profile Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Update seller profile
const updateSellerProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone, address } = req.body;

        const seller = await Seller.findByPk(id);
        if (!seller) {
            return res.status(404).json({ message: 'Seller not found' });
        }

        await seller.update({
            name: name || seller.name,
            phone: phone || seller.phone,
            address: address || seller.address
        });

        // Return seller without password
        const updatedSeller = await Seller.findByPk(id, {
            attributes: { exclude: ['password'] }
        });

        return res.status(200).json({
            message: 'Seller profile updated successfully',
            seller: updatedSeller
        });
    } catch (error) {
        console.error('Update Seller Profile Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get all sellers (admin function)
const getAllSellers = async (req, res) => {
    try {
        const sellers = await Seller.findAll({
            attributes: { exclude: ['password'] },
            include: [
                {
                    model: Product,
                    as: 'products',
                    attributes: ['id', 'name', 'price', 'stock']
                }
            ]   
        });

        return res.status(200).json({
            message: 'Sellers fetched successfully',
            count: sellers.length,
            sellers
        });
    } catch (error) {
        console.error('Get All Sellers Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

module.exports = {
    getSellerProfile,
    updateSellerProfile,
    getAllSellers
};
