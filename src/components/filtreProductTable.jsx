import ProductTable from "./productTable";
import SearchBar from "./searchBar";


function FiltreProductTable({products}) {
    return ( <div>
    <SearchBar/>
    
    <ProductTable products={products}/>
    </div> );
}

export default FiltreProductTable;

