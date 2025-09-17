const express = require('express');
const Products = require('../model/productModel');
const statusCode = require('../helper/statusCode');
const CategoryModel = require('../model/categoryModel');


class ProductController {

    async checkAuth(req, res, next) {
        if (req.user) {
            next()
        } else {
            return res.redirect('/')
        }
    }


    // post category
    async createCategory(req, res) {
        console.log(req.body);

        try {
            const { category_name } = req.body
            const data = new CategoryModel({
                category_name
            })
            const datas = await data.save()
            if (datas) {
                return res.redirect('/Product/form')
            }
            return res.status(statusCode.CREATED).json({
                success: true,
                message: "Category created successfully",
                category: datas
            });
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }

    }


    // post products
    async createProduct(req, res) {
        try {
            console.log(req.body);
            const { name, size,  color, price,  category_id } = req.body;
            
            const newProductCreate = new Products({
                name,
                size,
                color,
                price,
                category_id
            });

            const allProduct = await newProductCreate.save();
            if (allProduct) {
                return res.redirect('/')
            }
            console.log(allProduct);
            return res.status(statusCode.CREATED).json({
                success: true,
                message: "Product created successfully",
                product: allProduct
            });

        } catch (error) {
            console.error(error);
            return res.status(statusCode.INTERNAL_SERVER_ERROR).json({
                message: error.message
            });
        }

    }
    // update products
    async updateProduct(req, res) {
        console.log(req.body);
        try {
            const id = req.params.id;
            const { name, size,  color, price, category_id } = req.body;
            const Data = await Products.findByIdAndUpdate(id, { name, size, color, price, category_id});
            
            if (Data) {
                return res.redirect('/manage/product');
            }

            if (!Data) {
                return res.status(statusCode.NOT_FOUND).json({ success: false, message: 'Data not found' });
            }

            return res.status(statusCode.OK).json({ success: true, message: 'Data updated', data: Data });
        } catch (error) {
            return res.status(statusCode.INTERNAL_SERVER_ERROR).json({ success: false, message: error.message });
        }

    }

    // delete products

    async deleteProduct(req, res) {
        console.log(req.body);

        try {
            const id = req.params.id;

            const product = await Products.findByIdAndDelete(id)
            if (product) {
                return res.redirect('/manage/product')
            }
            if (!product) {
                return res.status(401).json({
                    success: false,
                    message: `data not find`,
                });
            }
            return res.status(200).json({
                success: true,
                message: ` deleted data`,
                data: product,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }


    getProducts = async () => {
    try {
      const products = await Products.aggregate([
        { $lookup: { from: 'categories', localField: 'category_id', foreignField: '_id', as: 'categoryDetails' } },
        { $unwind: '$categoryDetails' },
        { $project: { category_name: '$categoryDetails.category_name', name: 1, size: 1, color: 1, price: 1, } }
      ]);
      return products;
    } catch (error) {
      throw error;
    }
  }

  getProduct = async (req, res) => {
    try {
      const products = await this.getProducts();
      res.render('manageProduct', {
        title: "product_list",
        product: products
      });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // search & filter
  filter = async (req, res) => {
    console.log(req.query);
    const { category, search } = req.query;
    let filteredData = await this.getProducts();
    const categories = [...new Set(filteredData.map(item => item.category_name))];

    if (category) {
      filteredData = filteredData.filter(item => item.category_name === category);
    }

    if (search) {
      filteredData = filteredData.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (filteredData.length === 0) {
      res.render('home', {
        data: [],
        message: 'No products found'
      });
    } else {
      res.render('home', {
        data: filteredData,
        product: filteredData,
        queryCategory: category || '',
        categories
      });
    }
  }



  getHome = async (req, res) => {
    const products = await this.getProducts();
    const categories = [...new Set(products.map(item => item.category_name))];
    try {
      const products = await this.getProducts();
      res.render('home', {
        title: "Home Page",
        data: products,
        queryCategory: '',
        categories

      });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ProductController();