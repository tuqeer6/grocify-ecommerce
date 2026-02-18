import React, { useState } from "react";
import Heading from "../Heading/Heading";
import { products as ProductList, products } from "../ProductsList/ProductList";
import Cards from "../Cards/Cards";
import Button from "../Button/Button";
import { Link } from "react-router-dom";
const Products = () => {
  const [activeTab, setActiveTab] = useState("All");
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];

  let filterItems=activeTab === "All"?
ProductList
  :
  ProductList.filter(item=>item.category === activeTab)

  const renderCards = filterItems.slice(0,8).map((product) => {
    return <Cards image={product.image} name={product.name } price={product.price} />;
  });
  return (
    <section>
      <div className="max-w-350 mx-auto px-6 py-20">
        <Heading highlight="Our" heading="Products" />
        {/* Tabs */}

        <div className="flex gap-3 justify-center mt-10 flex-wrap">
          {categories.map((category) => {
            return (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-5 py-2 text-lg rounded-lg font-semibold transition-all duration-300
    ${
      activeTab === category
        ? "bg-orange-500 text-white shadow-lg"
        : "bg-orange-400/15 backdrop-blur-lg border border-white/20 text-black shadow"
    }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Listing */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-20 gap-9">
            {renderCards}
        </div>

        <div className="flex items-center justify-center mt-15">
            
           <Link to="/allproducts">
            <Button content='View All'/>
           </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
