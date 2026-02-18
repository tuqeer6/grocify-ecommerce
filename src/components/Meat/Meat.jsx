
import Banner from "../Banner/Banner";
import { products as ProductList } from "../ProductsList/ProductList";
import Cards from "../Cards/Cards";
const Meat = () => {
 const meat = ProductList.filter(
    (f) => f.category === "Meat"   
  );

   return (
    <div>
      <Banner  />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 px-6 py-16">
        {meat.map((product) => (
          <Cards
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

    </div>
  );
}

export default Meat





