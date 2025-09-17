const express=require('express')
const ProductEjsController=require('../controllers/ProductEjsController')
const AdminAuthCheck = require('../middleware/AdminAuthCheck');
const router = express.Router()


// category
router.get('/catagory',ProductEjsController.category)
// product
router.get('/Product/form',AdminAuthCheck,ProductEjsController.productForm)
// router.get('/manage/product',AdminAuthCheck,ProductEjsController.manageProduct);
router.get('/edit/product/:id',AdminAuthCheck,ProductEjsController.editProduct)

module.exports = router