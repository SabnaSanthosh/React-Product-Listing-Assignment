import { useState } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import Sort from "./components/Sort";
import ProductList from "./components/ProductList";
import productsData from "./data/products";

function App() {

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [sort, setSort] = useState("");

  let filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    );
  }

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <>
      <Navbar />

      <div className="container">

        <Header />

        <div className="row mb-4">

          <div className="col-md-4">
            <SearchBar
              search={search}
              setSearch={setSearch}
            />
          </div>

          <div className="col-md-4">
            <Filter
              category={category}
              setCategory={setCategory}
            />
          </div>

          <div className="col-md-4">
            <Sort
              sort={sort}
              setSort={setSort}
            />
          </div>

        </div>

        <ProductList products={filteredProducts} />

      </div>
    </>
  );
}

export default App;