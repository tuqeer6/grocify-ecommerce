import Heading from "../Heading/Heading";
import img from "../../assets/basket-full-vegetables.png";
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";

const Value = () => {
  return (
    <section>
      <div className="max-w-350 mx-auto px-6 py-20">
        <Heading highlight="Our" heading="Values" />

        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mt-16">

          {/* LEFT SIDE */}
          <div className="w-full lg:w-1/3 flex flex-col md:gap-50 gap-20 ">
            {value.slice(0, 2).map((item) => (
              <div key={item.id} className="flex flex-row-reverse gap-6 items-start">
                
                {/* Icon */}
               <div className="flex items-center justify-center mt-4 mr-4 ">
                 <span
                  className="w-15 h-15 bg-orange-500 text-3xl
                             flex items-center justify-center
                             rounded-full text-white
                             transition-transform duration-300 hover:scale-110"
                >
                  {item.icon}
                </span>
               </div>

                {/* Text */}
                <div className="text-right space-y-2">
                  <h4 className="font-bold text-xl">
                    {item.title}
                  </h4>
                  <p className="text-gray-500">
                    {item.para}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CENTER IMAGE */}
          <div className="w-full lg:w-1/3 flex justify-center">
            <img
              src={img}
              alt="Basket of vegetables"
              className="w-65 md:w-[320px] lg:w-90
                         object-contain 
                         transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-1/3 flex flex-col md:gap-50 gap-20">
            {value.slice(2, 4).map((item) => (
              <div key={item.id} className="flex gap-6 items-start">
                
                {/* Icon */}
                <div className="flex items-center justify-center mt-4 mr-4 ">
                 <span
                  className="w-15 h-15 bg-orange-500 text-3xl
                             flex items-center justify-center
                             rounded-full text-white
                             transition-transform duration-300 hover:scale-110"
                >
                  {item.icon}
                </span>
               </div>

                {/* Text */}
                <div className="text-left space-y-2">
                  <h4 className="font-bold text-xl">
                    {item.title}
                  </h4>
                  <p className="text-gray-500">
                    {item.para}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Value;

const value = [
  {
    id: 1,
    title: "Trust",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title: "Always Fresh",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Food Safety",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaShieldAlt />,
  },
  {
    id: 4,
    title: "100% Organic",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaSeedling />,
  },
];
