import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { fetchProductsByCategory  } from "../components/redux/categoryProductSlice";
import "../styles/categoryProduct.css"
import BASE_URL from "../config"

function CategoryProducts(){

const navigate = useNavigate();
const {category}=useParams();

const dispatch=useDispatch();

const {categoryProducts}=useSelector(
state=>state.categoryProducts
);

useEffect(()=>{

dispatch(fetchProductsByCategory (category));


},[category]);
console.log(categoryProducts,"categorry")




return(

<div>

<h1>{category}</h1>

<div className="category-product-grid">

{categoryProducts.map(item=>(

<div
  key={item._id}
  className="category-product-card"
  onClick={() => navigate(`/product/${item._id}`)}
>
  <span className="badge">NEW</span>

  <button className="wishlist-btn">
      ❤️
  </button>

  <div className="product-image">
      <img
      src={`${BASE_URL}/${item.image[0].replace(/\\/g,"/")}`}
      alt={item.name}
      />
  </div>

  <div className="product-details">

      <h3>{item.name}</h3>

      <p className="category-text">
          {item.category}
      </p>

      <div className="price-box">

          <span className="price">
              ₹{item.price}
          </span>

          <del>
              ₹1499
          </del>

          <span className="offer">
              70% OFF
          </span>

      </div>

      <div className="rating">
          ⭐⭐⭐⭐⭐
          <span>(125)</span>
      </div>

      <div className="button-group">

          <button className="cart-btn">
              🛒 Add Cart
          </button>

          <button className="buy-btn">
              Buy Now
          </button>

      </div>

  </div>

</div>


))}

</div>

</div>

);

}

export default CategoryProducts;