
import { products as ProductList, products } from "../ProductsList/ProductList";
import Banner from '../Banner/Banner'
import Cards from '../Cards/Cards'
const CategoryPage = () => {

    const renderProduct= ProductList.map(product=>{
      return(
        <Cards image={product.image} name={product.name} price={product.price}/>
      )
    })
  return (
    <div>
      <Banner/>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-5">
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage