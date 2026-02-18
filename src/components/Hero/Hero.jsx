import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";
const Hero = () => {
  return (
    <section>
      <div className="max-w-350 mx-auto min-h-screen px-10 flex items-center pt-35 md:pt-25 md:flex-row flex-col ">
        {/* Hero Content */}
        <div className="flex-1 mb-10 md:mb-0 ">
          <span className="bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full">
            Export Best Quality ...
          </span>
          <h1 className="text-5xl/13 md:text-7xl/20 mt-4 font-bold ">
            Tasty Organic <span className="text-orange-500">fruits</span> &{" "}
            <span className="text-orange-500">veggies</span>
            <br /> In Your City
          </h1>
          <p className="text-zinc-600 md:text-lg text-md max-w-132.5 my-5">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
         <div className="flex justify-center items-center">
             <Button  content="shop Now" />
         </div>
        </div>

        {/* Hero image */}
        <div className="flex-1">
          <img src={Grocery} alt="Hero-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
