import '../components/styles/dashboard.css';
import FilterListIcon from '@mui/icons-material/FilterList';


function Topbar() {
  return (
     <div className="wholecontainer">
    <div className="topbar">

      {/* Left Section */}
      <div className="topbar-left">
        <select className="dropdown">
          <option>Show All Products</option>
          <option>Active Products</option>
          <option>Out of Stock</option>
        </select>

      </div>
     
      {/* Right Section */}
      <div className="topbar-right">

        <button className="btn-new">
          + New Product
        </button>

         <button className="filter-btn">
         <FilterListIcon />
       </button>

        <select className="dropdown">
          <option>Sort by: Default</option>
          <option>Price</option>
          <option>Stock</option>
        </select>

      </div>
    </div>
</div>
  );
}

export default Topbar