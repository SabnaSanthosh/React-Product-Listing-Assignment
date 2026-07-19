import iphone from "../assets/iphone.png";
import samsung from "../assets/samsung.png";
import dell from "../assets/dell.png";
import sony from "../assets/sony.png";
import hp from "../assets/hp.png";

const products = [
  {
    id: 1,
    name: "Apple iPhone 16",
    price: 79999,
    category: "Mobile",
    rating: 4.8,
    image: iphone
  },
  {
    id: 2,
    name: "Samsung Galaxy",
    price: 69999,
    category: "Mobile",
    rating: 4.6,
    image: samsung
  },
  {
    id: 3,
    name: "Dell Laptop",
    price: 99900,
    category: "Laptop",
    rating: 4.7,
    image: dell
  },
  {
    id: 4,
    name: "Sony Headphones",
    price: 99120,
    category: "Accessories",
    rating: 4.4,
    image: sony
  },
  {
    id: 5,
    name: "HP Laptop",
    price: 99850,
    category: "Laptop",
    rating: 4.3,
    image: hp
  }
];

export default products;