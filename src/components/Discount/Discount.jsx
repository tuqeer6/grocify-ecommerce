
import Button from "../Button/Button";
import img from "../../assets/fresh-fruits.png";

const Discount = () => {
  return (
    <section 
      className="relative bg-zinc-100 overflow-hidden"
    >
      {/* Background Image Layer with Responsive Opacity */}
      <div 
        className="absolute inset-0 bg-no-repeat bg-right bg-contain opacity-30 md:opacity-100 transition-opacity duration-500"
        style={{ backgroundImage: `url(${img})` }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 flex max-w-350 mx-auto px-6 md:px-10 py-10 md:py-20 items-center justify-center md:justify-start">
        
        {/* Rotated 20% - Scaling size for mobile */}
        <span className="text-6xl sm:text-7xl md:text-9xl font-bold text-orange-500 transform -rotate-90 h-fit self-center shrink-0"> 
          20%
        </span>

        {/* Text Div - Width adapts to screen size */}
        <div className="max-w-full md:max-w-125 lg:max-w-175 ml-5 md:ml-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            First Order <br /> 
            <span className="text-orange-500">Discount!</span>
          </h2>

          <p className="text-gray-500 my-4 text-sm md:text-base">
            Enjoy an exclusive first order discount on our grocery website!
            Shop fresh essentials and save big on your first purchase.
            Fast delivery and quality guaranteed.
          </p>

          <Button content="Get a Discount" />
        </div>
      </div>
    </section>
  );
};

export default Discount;