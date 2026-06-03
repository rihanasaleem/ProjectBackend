const express = require('express');
const productRoutes = require('./productRoutes');
const userRoutes = require('./userRoutes');




const router = express.Router();


router.use('/product',productRoutes)
router.use('/Auth',userRoutes)


module.exports = router;