import { NotificationsNone, SearchOutlined } from '@mui/icons-material';
import '../components/styles/dashboard.css';

function SearchBar() {
  return (
      <div className="wholecontainer">
    <div className="searchbar">

 {/* Left */}
      <div className="searchbar-left">
         <div className="logo">
        <img src="/images/logo2.jpg" alt= "logo"/>
        </div>
        <h2>Overview</h2>
      </div>

      <div className="searchbar-center">
        <div className="main-search">
          <input type="text" placeholder="Search..." />
          <SearchOutlined className="search-icon"/>
        </div>
      </div>
      
       {/* Right */}
      <div className="searchbar-right">
        <div className="notification">
  <NotificationsNone className="icon" />
  <span className="badge">3</span>
</div>
        
        <span className="icon">⚙️</span>
        <img
          className="avatar"
          image src= "/images/avatar.png"
          alt="profile"
        />
      </div>

    </div>
    </div>
  );
}

export default SearchBar;