const { Category, Product } = require('../models');

// Create a new category
const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Category name is required' });
        }

        const existingCategory = await Category.findOne({ where: { name } });
        if (existingCategory) {
            return res.status(409).json({ message: 'Category already exists' });
        }

        const newCategory = await Category.create({
            name,
            description
        });

        return res.status(201).json({
            message: 'Category created successfully',
            category: newCategory
        });
    } catch (error) {
        console.error('Create Category Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get all categories
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.findAll({
            attributes: ['id', 'name', 'description'] // add other fields if needed
        });

        return res.status(200).json({
            message: 'Categories fetched successfully',
            categories
        });
    } catch (error) {
        console.error('Get All Categories Error:', error);
        return res.status(500).json({
            message: 'Internal server error',
            error: error.message
        });
    }
};


// Get single category by ID
const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findByPk(id, {
            include: [{
                model: Product,
                as: 'products'
            }]
        });

        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        return res.status(200).json({
            message: 'Category fetched successfully',
            category
        });
    } catch (error) {
        console.error('Get Category Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Update category
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        await category.update({
            name: name || category.name,
            description: description || category.description
        });

        return res.status(200).json({
            message: 'Category updated successfully',
            category
        });
    } catch (error) {
        console.error('Update Category Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Delete category
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        // Check if category has products
        const productsCount = await Product.count({ where: { categoryId: id } });
        if (productsCount > 0) {
            return res.status(400).json({
                message: 'Cannot delete category with existing products',
                productsCount
            });
        }

        await category.destroy();

        return res.status(200).json({
            message: 'Category deleted successfully'
        });
    } catch (error) {
        console.error('Delete Category Error:', error);
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

module.exports = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};
