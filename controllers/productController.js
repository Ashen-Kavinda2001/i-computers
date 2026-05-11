import Product from "../models/products.js";

export function createProduct(req, res) {


    console.log(req.user)

    res.json({ message: 'Product created successfully' });
}
  

