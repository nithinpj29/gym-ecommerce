// src/components/Products.jsx

import React from "react";
import "../styles/products.css";

const products = [
  {
    id: 1,
    name: "Whey Protein",
    offer: "Min. 40% Off",
    image:
      "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c",
  },

  {
    id: 2,
    name: "Pre Workout",
    offer: "Special Offer",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  },

  {
    id: 3,
    name: "Gym Gloves",
    offer: "Min. 50% Off",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a",
  },

  {
    id: 4,
    name: "Gym Bag",
    offer: "Trending",
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712",
  },

  {
    id: 5,
    name: "Creatine",
    offer: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b",
  },

  {
    id: 6,
    name: "Gym T-Shirt",
    offer: "Min. 30% Off",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
  },

  {
    id: 7,
    name: "Shaker Bottle",
    offer: "Combo Offer",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
  },

  {
    id: 8,
    name: "Gym Belt",
    offer: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd",
  },
];

function Products() {
  return (
    <section className="products-section">

      <div className="products-header">

        <h2>
          Gym Supplements & Accessories
        </h2>

        <p>
          Premium fitness essentials for your
          transformation journey.
        </p>

      </div>

      <div className="product-grid">

        {products.map((item) => (

          <div className="product-card" key={item.id}>

            <div className="product-image-box">

              <img
                src={item.image}
                alt={item.name}
              />

            </div>

            <div className="product-info">

              <h3>{item.name}</h3>

              <p>{item.offer}</p>

              <button>
                Add To Cart
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Products;