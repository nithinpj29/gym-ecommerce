import React, { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { addToGuestCart } from "../components/redux/cartSlice";
import { addToWishlist } from "../components/redux/wishlistSlice";




import { getProduct,fetchProducts } from "../components/redux/productSlice";
import "../styles/productDetails.css";
import { buyNow } from "../components/payment";

const ProductDetails = () => {
    const navigate = useNavigate();

    
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState(0);

  //const { product, loading } = useSelector((state) => state.product);
  //const { product, loading } = useSelector((state) => state.products);
  const { product, loading, products } = useSelector((state) => state.products);

  const { id } = useParams();

    console.log("productDetaoils page")
  useEffect(() => {
  dispatch(getProduct(id));
   dispatch(fetchProducts()); // for related products
}, [dispatch, id]);

const handleCart = (e, item) => {
  e.stopPropagation();
  dispatch(addToGuestCart(item));
};

const handleWishlist = (e, item) => {
  e.stopPropagation();
  dispatch(addToWishlist(item));
};


/*const relatedProducts = products.filter(
  (item,key) => item[key].category== product[0].category
);*/

const relatedProducts = products.filter(
  (item) =>
    product &&
    item.category === product.category
);

console.log("related",products)

const item={
"Card Number" : "4242 4242 4242 4242",

"Expiry Date" : "12 / 34",

"CVC" : 123,

"Name" : "Nithin",

"Country" : "India",

"Postal Code" : 68200,
"price":2
}

  if (loading) return <h2>Loading...</h2>;
  if (!product) return <h2>No product found</h2>;

  return (
    <div className="product-page">
      <div className="container">
        <div className="product-grid">
          
         <div className="product-left">
  {/* THUMBNAILS */}
  <div className="thumbnail-container">
    {product.image.map((img, index) => (
      <img
        key={index}
        src={`http://localhost:5000/${img}`}
        alt="thumb"
        className={selectedImage === index ? "active-thumb" : ""}
        onClick={() => setSelectedImage(index)}
      />
    ))}
  </div>

  {/* MAIN IMAGE */}
  <div className="product-image">
    <img
      src={`http://localhost:5000/${product.image[selectedImage]}`}
      alt={product.name}
    />
  </div>
</div>


          {/* RIGHT: DETAILS */}
          <div className="product-info">
            <h4 className="category">Premium Performance Series</h4>
            <h1>{product.name}</h1>

            <div className="rating">⭐⭐⭐⭐☆ (1200 Reviews)</div>

            <h2 className="price">${product.price}</h2>

            {/* FLAVORS */}
            <div className="option-group">
              <p>Select Flavor</p>
              <div className="options">
                <button>Chocolate</button>
                <button>Vanilla</button>
                <button>Cookies</button>
              </div>
            </div>

            {/* SIZE */}
            <div className="option-group">
              <p>Select Size</p>
              <div className="options">
                <button>2 LBS</button>
                <button className="active">5 LBS</button>
              </div>
            </div>

            {/* BUTTONS */}
            <button className="add-btn">Add to Cart</button>
            <button className="buy-btn"
            onClick={()=>buyNow({
  _id: product._id,
  name: product.name,
  price: product.price,
  image: product.image[0],
})}
             className="buy-btn"
            >Buy Now</button>
          </div>
        </div>

        {/* EXTRA INFO */}
        <div className="extra-section">
          <div>
            <h3>Benefits</h3>
            <p>Muscle recovery & fast absorption</p>
          </div>

          <div>
            <h3>How to Use</h3>
            <p>Mix with water and shake well</p>
          </div>

          <div>
            <h3>Nutrition</h3>
            <p>Protein: 25g</p>
          </div>
        </div>
        {/* RELATED PRODUCTS */}
<div className="related-section">
  <h2>Related Products</h2>

  <div className="related-grid">
    {relatedProducts.slice(0, 4).map((item) => (
      <div className="related-card">
  <div className="card-img">
    <img
      src={`http://localhost:5000/${item.image[0]}`}
      alt={item.name}
    />

    {/* overlay icons */}
    <div className="card-icons">
      <button onClick={(e) => handleWishlist(e, item)}>❤️</button>
      <button onClick={(e) => handleCart(e, item)}>🛒</button>
    </div>
  </div>

  <h4>{item.name}</h4>
  <p>${item.price}</p>
</div>
    ))}
  </div>
</div>

      </div>
    </div>
  );
};

export default ProductDetails;
