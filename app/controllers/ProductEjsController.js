const express = require('express')
const Products = require('../model/productModel');
const Category = require('../model/categoryModel');
class ProductEjsController {

    async checkAuth(req, res, next) {
        if (req.user) {
            next()
        } else {
            return res.redirect('/')
        }
    }
    // get product form
    async productForm(req, res) {
        const data = await Category.find();
        let uniqueCategories = [...new Map(data.map(item => [item.category_name, item])).values()];


        res.render('productForm', {
            title: "Product-Form",
            category:uniqueCategories
        });
    }


    // edit product
    async editProduct(req, res) {
        console.log(req.body);
        try {
            const id = req.params.id;
            const editData = await Category.find();
             let uniqueCategories = [...new Map(editData.map(item => [item.category_name, item])).values()];
            const product=await Products.findById(id);
            res.render('editProduct', {
                title: "edit-page",
                category: uniqueCategories,
                data:product
            })
        } catch (error) {
            console.log(error);

        }
    }

    // category
    async category(req, res) {
        // const data=await CategoryModel.find();
        res.render('category', {
            title: "category_form",
            // category:data
        });
    }
}

module.exports = new ProductEjsController();