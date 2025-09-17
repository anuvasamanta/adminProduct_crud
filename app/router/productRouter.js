const express = require('express')
const ProductController = require('../controllers/ProductController')
const AuthCheck = require('../middleware/AuthCheck');
const AdminAuthCheck = require('../middleware/AdminAuthCheck');
const router = express.Router()


// category
router.post('/create/category', AdminAuthCheck, ProductController.createCategory)
// product
router.post('/create/product', AdminAuthCheck, ProductController.createProduct);
router.post('/update/product/:id', AdminAuthCheck, ProductController.updateProduct)
router.get('/product/delete/:id', AdminAuthCheck, ProductController.deleteProduct);


router.get('/manage/product',AdminAuthCheck,ProductController.getProduct);
router.get('/',ProductController.getHome)
router.get('/filter',ProductController.filter)

module.exports = router