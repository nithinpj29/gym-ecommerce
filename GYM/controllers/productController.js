import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

export const bestSelling = async (req, res) => {
  const data = await Product.find().sort({ sold: -1 }).limit(5);
  res.json(data);
};

export const newArrivals = async (req, res) => {
  const data = await Product.find().sort({ createdAt: -1 }).limit(5);
  res.json(data);
};

export const createProduct = async (req, res) => {
  console.log("nithin")
  /*const product = await Product.create(req.body);
  res.json(product);*/
  try {
    // 1. Get the file path from req.file (if uploaded)
    const imagePath = req.files ? req.files.map(file => file.path) : [];

    // 2. Combine text data with the image path
    const productData = {
      ...req.body,
      image: imagePath // Saving the file path string to MongoDB
    };

    const product = await Product.create(productData);
    
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addOffer = async (req, res) => {
  console.log("A")
  const product = await Product.findById(req.params.id);
   console.log("b")
  const {discount}=req.body;
  const p=Number(product?.price) || 0;
  console.log("b",discount,p)
  const newPrice= Number((p*discount)/100)
  console.log("updated offer",newPrice)


  product.offer =
  {
    "discount": discount,
    "startDate": "2026-04-22T10:30:00.000Z",
    "endDate": "2026-04-25T10:30:00.000Z"
  } 
  product.price =newPrice;
  
  await product.save();

  res.json(product);
};

export const deleteOffer= async (req,res)=>{
  console.log("fff")
  const product = await Product.findById(req.params.id);
  const currentOffer=product.offer.discount;
  const currentPrice= product.price
  const result= ((100-currentOffer)/100);

const originalPrice = (currentPrice /result)
console.log("original price", originalPrice);
product.price =originalPrice;
  
  await product.save();
  res.json("successfully removed the offer and the actual price is ",originalPrice);

}
export const getProductsDetails= async (req,res)=>{

  const product = await Product.findById(req.params.id);
  res.json(product);
}

export const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category,
    });

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
