import { useRef } from "react";
import Heading from "../Heading/Heading";

import c1 from "../../assets/customer1.jpg";
import c2 from "../../assets/customer2.jpg";
import c3 from "../../assets/customer3.jpg";
import c4 from "../../assets/customer4.jpg";
import c5 from "../../assets/customer5.jpg";

import { IoStarSharp } from "react-icons/io5";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Testimo = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Heading highlight="Customers" heading="Saying" />

        <div className="mt-16 relative">
          
          {/* Custom Navigation Arrows */}
          <div className="absolute -top-14 right-0 flex gap-3 z-10">
            <button
              ref={prevRef}
              className="w-11 h-11 rounded-full border border-gray-300 
                         flex items-center justify-center 
                         hover:bg-orange-500 hover:text-white 
                         transition-all duration-300"
            >
              <FiArrowLeft />
            </button>

            <button
              ref={nextRef}
              className="w-11 h-11 rounded-full border border-gray-300 
                         flex items-center justify-center 
                         hover:bg-orange-500 hover:text-white 
                         transition-all duration-300"
            >
              <FiArrowRight />
            </button>
          </div>

          {/* Swiper Slider */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {detail.map((customer) => (
              <SwiperSlide key={customer.id}>
                <div className="bg-zinc-900/10 backdrop-blur-xl 
                                border border-white/20 
                                rounded-2xl p-6 shadow-lg 
                                h-full transition-all duration-300">
                  
                  {/* Top Section */}
                  <div className="flex items-center gap-4">
                    <img
                      src={customer.img}
                      alt={customer.name}
                      className="w-16 h-16 rounded-full object-cover 
                                 outline-2 outline-offset-5 outline-green-500"
                    />

                    <div>
                      <h3 className="font-bold text-lg">
                        {customer.name}
                      </h3>

                      <p className="text-sm text-gray-700">
                        {customer.Role}
                      </p>

                      {/* Dynamic Rating */}
                      <div className="flex mt-1">
                        {[...Array(customer.rating)].map((_, i) => (
                          <IoStarSharp
                            key={i}
                            className="text-yellow-400 text-sm"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review */}
                  <p className="text-gray-700 mt-4 text-sm leading-relaxed">
                    {customer.para}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </div>
    </section>
  );
};

export default Testimo;

const detail = [
  {
    id: 1,
    name: "Emily Johnson",
    Role: "Food blogger",
    para: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
    img: c1,
    rating: 5,
  },
  {
    id: 2,
    name: "David Smith",
    Role: "Chef",
    para: "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!",
    img: c2,
    rating: 4,
  },
  {
    id: 3,
    name: "Alya Zahra",
    Role: "Model",
    para: "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries—always fresh, affordable, and reliable.",
    img: c3,
    rating: 5,
  },
  {
    id: 4,
    name: "Carlos Mendes",
    Role: "Fitness Coach",
    para: "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    img: c4,
    rating: 3,
  },
  {
    id: 5,
    name: "Natcha Thongchai",
    Role: "Nutritionist",
    para: "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.",
    img: c5,
    rating: 4,
  },
];
