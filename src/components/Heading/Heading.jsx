

const Heading = (props) => {
  return (
    <div className="w-fit mx-auto">
      <h2 className="md:text-5xl text-3xl font-bold ">
        <span className="text-orange-500">{props.highlight}</span> {props.heading}
      </h2>
      <div className="w-22 mt-3 md:w-35 md:mt-6 h-1 bg-orange-300 ml-auto"></div>
    </div>
  );
};

export default Heading;

