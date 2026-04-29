import { useState } from "react";
import Card from "./Card";

function App() {
  const [product, setproducts] = useState([
    {
      name: "Essence Mascara Lash Princess",
      price: "7860",
      rating: "7",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
    
      },

    {
      name: "Eyeshadow Palette with Mirror",
      price: "78600",
      rating: "78",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp",
    },

    {
      name: "Inaayat",
      price: "0786",
      rating: "786",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp",
    },
    
    {
      name: "Shibbu",
      price: "7",
      rating: "6",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
    },

    
    {
      name: "Shibbu",
      price: "7",
      rating: "6",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
    },
    
    
    {
      name: "Shibbu",
      price: "7",
      rating: "6",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
    },
    
    
  ]);
  return (
    <div className="container">
      <div className="row justify-content-center">
        {
        product.map((data, index) => {
          return (
            <Card key={index} tittle={data.name} thumbnail={data.thumbnail} rating={data.rating} price={data.price}/>
          );
        },)
        };
      </div>
    </div>
  );
}

export default App;
