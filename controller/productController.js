const fs = require("fs");
const path = require("path");
const productData = require("../data/productData.json");

const fileName = path.join(__dirname, "../data/productData.json");

const writeFile = (productData) => {
  fs.writeFileSync(fileName, JSON.stringify(productData, null, 2));
};

// Create ptoduct
const createProduct = (req, res) => {
  const products = productData;
  const { name, category, price, exp } = req.body;

  if (!name || !category || !price || !exp) {
    return res
      .status(400)
      .json({ msg: "name, category, price and expiring date are required" });
  }

  const newProduct = {
    id: Math.floor(Math.random() * 1000000),
    name,
    category,
    price,
    exp,
  };

  products.push(newProduct);

  writeFile(products);

  return res.status(201).json({
    msg: "Product created successfully",
    newProduct,
  });
};

// Edit product
const editProduct = (req, res) => {
  const products = productData;
  const productId = parseInt(req.params.id);
  const { name, category, price, exp } = req.body;

  if (!name || !category || !price || !exp) {
    return res
      .status(400)
      .json({ msg: "name, category, price and expiring date are required" });
  }

  const productIndex = products.findIndex((p) => p.id === productId);

  products[productIndex] = {
    ...products[productIndex],
    name: name,
    category: category,
    price: price,
    exp: exp,
  };

  writeFile(products);

  return res.status(200).json({
    msg: "Product updated successfully",
    data: req.body,
  });
};

// Delete product
const deleteProduct = (req, res) => {
  const products = productData;
  const productId = parseInt(req.params.id);

  if (!productId) {
    return res.status(404).json({
      ms: "Product not found",
    });
  }

  const removeProduct = products.filter((p) => p.id !== productId);

  writeFile(removeProduct);

  return res.status(200).json({ msg: "Product deleted successfully" });
};

// View all products
const viewAllProducts = (req, res) => {
  const products = productData;
  return res.status(200).json({
    msg: "Product list",
    data: products,
  });
};

// View by Id
const viewById = (req, res) => {
  const products = productData;
  const productId = parseInt(req.params.id);

  if (!productId) {
    return res
      .status(400)
      .json({ msg: "Product Id needed for this operation" });
  }

  const product = products.find((p) => p.id === productId);

  return res.status(200).json({
    msg: `Product Id (${productId}) detail`,
    product,
  });
};

module.exports = {
  createProduct,
  editProduct,
  deleteProduct,
  viewAllProducts,
  viewById,
};
