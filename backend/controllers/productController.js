import Product from "../models/productModel.js";

export const createProduct = async (req, res) => {
  const { title, price } = req.body;

  if (!title || !price) {
    return res.status(400).json({ message: "Title and price required" });
  }

 const product = await Product.create({
  ...req.body,
  createdBy: req.user.id
});
  res.status(201).json(product);
};

export const getSingleProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

export const getAllProducts=async (req, res) => {
  const { search = "", page = 1, limit = 5 } = req.query

  const query = {
    title: { $regex: search, $options: "i" }
  }

  const products = await Product.find(query)
    .skip((page - 1) * limit)
    .limit(Number(limit))

  res.json(products)
}

export const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  await product.deleteOne();

  res.json({ message: "Product deleted successfully" });
};

export const favorite=async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
  return res.status(404).json({ message: "Product not found" });
}

  const userId = req.user.id

  const index = product.favorites.findIndex(
  (id) => id.toString() === userId
);

  if (index === -1) {
    product.favorites.push(userId)
  } else {
    product.favorites.splice(index, 1)
  }

  await product.save()
  res.json(product)
}