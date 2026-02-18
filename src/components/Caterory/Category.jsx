import img1 from "../../assets/fruits-and-veggies.png";
import img2 from "../../assets/dairy-and-eggs.png";
import img3 from "../../assets/meat-and-seafood.png";

import Heading from "../Heading/Heading";
import Button from "../Button/Button";
import { Link } from "react-router-dom";

const Category = () => {
 
  return (
    <section className="max-w-350 mx-auto px-auto mb-15">
      <div className="py-20 ">
        <Heading highlight="Shop" heading="by Category" />
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 px-10 mx-auto  ">
        {category.map((item) => (
          <div
            key={item.id}
            className=" bg-gray-100 rounded-xl shadow-md p-6 text-center hover:shadow-xl transition duration-300 flex flex-col justify-between"
          >
            <img
              src={item.image}
              alt={item.title}
              className=" mx-auto mb-4 w-full min-h-[30vh] object-contain"
            />

            <h1 className="flex justify-start text-xl font-bold mb-2 capitalize">
              {item.title}
            </h1>

            <p className="text-zinc-600 mb-4">{item.description}</p>
            <div className="mt-auto">
              <Link to={item.path}>
                <Button content="Shop Now" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;

const category = [
  {
    id: 1,
    title: "fruits & veggies",
    description:
      "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    image: img1,
    path:"/fruits",
  },
  {
    id: 2,
    title: "Dairy & Eggs",
    description:
      "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
    image: img2,
    path:"/dairy",
  },
  {
    id: 3,
    title: "Meat & SeaFood",
    description:
      "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
    image: img3,
    path:"/meat",
  },
];
