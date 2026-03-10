import ProductCategorieRow from "./productCategorieRow";
import ProductRow from "./productRow";

function ProductTable({products}) {
const rows = []
let lastCategorie = null;
products.forEach(product => {
    if(product.category !== lastCategorie){
      rows.push(<ProductCategorieRow categorie={product.category} key={product.name}/>)
     }
     rows.push(<ProductRow product={product} prise={product.price} />) 
     lastCategorie = product.category

}); 


    return ( <div>
        <table>
            <thead>
                <tr>
                    <th>name</th>
                <th>prise</th>
                
                            
                </tr>
                <tbody>{rows}</tbody>
            </thead>
        </table>
    </div> );
}

export default ProductTable;