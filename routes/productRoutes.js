const express = require("express");
const productController = require("../Controllers/ProductController");


const productRoutes = express.Router();

productRoutes.post("/create", productController.create);


productRoutes.get("/view/:id", productController.view);


productRoutes.get("/viewall", productController.viewAll);


productRoutes.put("/update/:id", productController.updateProduct);


productRoutes.delete("/delete/:id", productController.deleteProduct);

module.exports = productRoutes;