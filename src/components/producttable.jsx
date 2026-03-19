import { SearchOutlined } from '@mui/icons-material';
import '../components/styles/dashboard.css';
import { useState } from "react";


function ProductTable() {

  const products = [
    {name:"Men Airism Jersey Sort-Sleeve Polo...", brand:"Uniqlo", ID:10000, stock:50, VAR:10, price:"$14.90", image: "/images/shirt1.png"},
    {name:"Novoneyra Text Patch T-Shirt", brand:"Zara", ID:10001, stock:120, VAR:2, price:"$35.90", image: "/images/shirt2.jpg"},
    {name:"T-Shirt with Motif", brand:"H&M", ID:10002, stock:26, VAR:4, price:"$7.99", image: "/images/shirt3.png"},
    {name: "Men Dry Pique Short-Sleeve Polo Shirt", brand:"Uniqlo", ID:10003, stock:87, VAR:6, price:"$50.00", image: "images/shirt7.png"},
    {name: "Apollinaire Text T-Shirt", brand:"Zara", ID:10004, stock:96, VAR:11, price:"$35.90", image: "images/shirt6.png"},
    {name:"Organic Cotton T-Shirt", brand:"Mango", ID:10005, stock:32, VAR:1, price:"$15.99", image: "images/shirt4.png"},
    {name:"T-Shirt with Printed Design", brand:"H&M", ID:10006, stock:14, VAR:5, price:"$12.99", image: "/images/shirt5.png"},
  ]

  const [activeIndex, setActiveIndex] = useState(1); // second product


  return (
     <div className="wholecontainer">
     <div className="container">
    <div className="table-container">

  <div className="table-controls">

     {/* Search bar inside the table container */}
      <div className="search-filter">
      <SearchOutlined className="search-icon"/>

  <input
    type="text"
    placeholder="Search by Name, Brand, Variant etc..."
    className="search-input"
  />
  </div>

  <div className="action-bar">
      <select className='dropdown'>
        <option>Action</option>
      </select>
    </div>

      </div>
    
      <table className="product-table">
      <tbody>
  {products.map((product, index) => (
    <tr
      key={product.id}
      className={index === activeIndex ? "active-row" : ""}
      onClick={() => setActiveIndex(index)}
    >

      {/* Checkbox */}
      <td>
        <input type="checkbox" defaultChecked={index === 1} />
      </td>


      {/* Product Image + Name */}
      <td className="product-cell">
        <img src={product.image} alt={product.name} />
        <span>{product.name}</span>
      </td>
       <td>{product.paymentnumber}</td>
      <td>{product.brand}</td>
      <td>{product.ID}</td>
      <td>{product.stock}</td>
      <td>{product.VAR}</td>
      <td>{product.price}</td>

      {/* Action */}
      <td className="action-menu">...</td>

    </tr>
  ))}
</tbody>
        <thead>
          <tr>
             {/* Checkbox */}
      <td>
        <input type="checkbox" />
      </td>
            <th>Payment Number</th>
            <th>Brand</th>
            <th>#ID</th>
            <th>Stock</th>
            <th>VAR</th>
            <th>Price</th>
            <th>...</th>
          </tr>
        </thead>

        <tbody>

      
        </tbody>

      </table>

    </div>
    </div>
    </div>
  )
}

export default ProductTable