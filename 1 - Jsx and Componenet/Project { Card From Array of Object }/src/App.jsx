import React from "react";
import Card from "./components/card";
import img from "./assets/react.svg";


  const product = [
  {
    id: 1,
    brand: "Apple",
    category: "Smartphone",
    image: "https://picsum.photos/300?random=1",
  },
  {
    id: 2,
    brand: "Samsung",
    category: "Smartphone",
    image: "https://picsum.photos/300?random=2",
  },
  {
    id: 3,
    brand: "Dell",
    category: "Laptop",
    image: "https://picsum.photos/300?random=3",
  },
  {
    id: 4,
    brand: "HP",
    category: "Laptop",
    image: "https://picsum.photos/300?random=4",
  },
  {
    id: 5,
    brand: "Sony",
    category: "Headphones",
    image: "https://picsum.photos/300?random=5",
  },
  {
    id: 6,
    brand: "Apple",
    category: "Tablet",
    image: "https://picsum.photos/300?random=6",
  },
  {
    id: 7,
    brand: "Boat",
    category: "Smartwatch",
    image: "https://picsum.photos/300?random=7",
  },
  {
    id: 8,
    brand: "Canon",
    category: "Camera",
    image: "https://picsum.photos/300?random=8",
  },
  {
    id: 9,
    brand: "JBL",
    category: "Bluetooth Speaker",
    image: "https://picsum.photos/300?random=9",
  },
  {
    id: 10,
    brand: "Asus",
    category: "Gaming Laptop",
    image: "https://picsum.photos/300?random=10",
  },
];



const App = () => {
  return (
    <div className="App">
      {product.map((product) => {
       return <Card                   // ek hi card ban jana ke karan implict return hahi 
          image={product.image}
          name={product.brand}
          cat = {product.category }
        />
})}
    </div>
  );
};

export default App;