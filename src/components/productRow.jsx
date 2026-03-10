function ProductRow({product,prise}) {
    const name = product.stocked ?product.name : <span style={{color :"red"}} >{product.name}</span>
    return (  
        <tr>
            <th>{name}</th>
        <th>{prise}</th>
        </tr>
    );
}

export default ProductRow;