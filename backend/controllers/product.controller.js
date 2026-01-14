const { Product, Category, Seller } = require('../models');
const { uploadOnCloudinary } = require('../utils/cloudinary');

// Create a new product
const createProduct = async (req, res) => {
    try {

        const { name, description, price, stock, categoryId, sellerId } = req.body;


        if (!name || !price || !stock) {
            return res.status(400).json({ message: 'Name, price, and stock are required' });
        }

        let imageUrl = null;
        if (req.file) {
            const cloudinaryResponse = await uploadOnCloudinary(req.file.path);
            if (cloudinaryResponse) {
                imageUrl = cloudinaryResponse;
            }
        }

        const newProduct = await Product.create({
            name,
            description,
            price,
            stock,
            categoryId,
            sellerId,
            image: imageUrl,
        });

        return res.status(201).json({
            message: 'Product created successfully',
            product: newProduct,
        });
    } catch (error) {
        console.error('Create Product Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get all products with optional filters
const getAllProducts = async (req, res) => {
    try {
        const { categoryId, sellerId, minPrice, maxPrice } = req.query;

        let whereClause = {};

        if (categoryId) {
            whereClause.categoryId = categoryId;
        }

        if (sellerId) {
            whereClause.sellerId = sellerId;
        }

        if (minPrice || maxPrice) {
            whereClause.price = {};
            if (minPrice) whereClause.price.gte = minPrice;
            if (maxPrice) whereClause.price.lte = maxPrice;
        }

        const products = await Product.findAll({
            where: whereClause,
            include: [
                {
                    model: Category,
                    as: 'category',
                    attributes: ['id', 'name']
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
            message: 'Products fetched successfully',
            count: products.length,
            products
        });
    } catch (error) {
        console.error('Get All Products Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get single product by ID
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id, {
            include: [
                {
                    model: Category,
                    as: 'category'
                },
                {
                    model: Seller,
                    as: 'seller',
                    attributes: ['id', 'name', 'email', 'phone']
                }
            ]
        });

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        return res.status(200).json({
            message: 'Product fetched successfully',
            product
        });
    } catch (error) {
        console.error('Get Product Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get products by category
const getProductsByCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        const products = await Product.findAll({
            where: { categoryId },
            include: [{
                model: Category,
                as: 'category'
            }]
        });

        return res.status(200).json({
            message: 'Products fetched successfully',
            count: products.length,
            products
        });
    } catch (error) {
        console.error('Get Products By Category Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Update product
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock, categoryId } = req.body;

        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        let imageUrl = product.image;
        if (req.file) {
            const cloudinaryResponse = await uploadOnCloudinary(req.file.path);
            if (cloudinaryResponse) {
                imageUrl = cloudinaryResponse;
            }
        }

        await product.update({
            name: name || product.name,
            description: description || product.description,
            price: price || product.price,
            stock: stock !== undefined ? stock : product.stock,
            categoryId: categoryId || product.categoryId,
            image: imageUrl
        });

        return res.status(200).json({
            message: 'Product updated successfully',
            product
        });
    } catch (error) {
        console.error('Update Product Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Delete product
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        await product.destroy();

        return res.status(200).json({
            message: 'Product deleted successfully'
        });
    } catch (error) {
        console.error('Delete Product Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    getProductsByCategory,
    updateProduct,
    deleteProduct
};
