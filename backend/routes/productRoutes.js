const express = require("express");

const Product = require("../models/Product");

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    console.log(req.body);

    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      image: req.body.image,
    });

    await product.save();

    res.json({
      message: "Product Added Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.json(products);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;