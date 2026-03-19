import '../components/styles/dashboard.css';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import Phone from '@mui/icons-material/Phone';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { AdminPanelSettingsOutlined, ArrowDropDownSharp, BarChartOutlined, ChatBubbleOutlineRounded, DashboardOutlined, ReceiptOutlined, TableChartOutlined }  from '@mui/icons-material';

function Sidebar() {

  return (
    <div className="sidebar">
      <div className="logo-section">
  <img src="/images/logo1.png" alt= "logo"/>
  <h2>DashboardX</h2>
</div>


<ul className="menu">
  <li className="menu-item">
    <DashboardOutlined className="icon" />
    Overview
  </li>

  <li className="menu-item">
    <BarChartOutlined className="icon" />
    Leaderboard
  </li>

  <li className="menu-item">
    <TableChartOutlined className="icon" />
    Spreadsheets
  </li>

  <li className="menu-item">
    <AdminPanelSettingsOutlined className="icon" />
    Administration
  </li>

  <li className="menu-item">
    <ReceiptOutlined className="icon" />
    Sales
    <ArrowDropDownSharp className="dropdown-icon" />
  </li>

  <li className="menu-group active">
     <span>Product</span>
    <span className="count">252</span>
  </li>

  <li className="menu-group">
    <span>Orders</span>
    <span className="count">4</span>
  </li>

  <li className="menu-item">
    <CalendarTodayIcon className="icon" />
    Schedule
  </li>

  <li className="teams">
    TEAMS
  </li>

  <li className="teams-item">
    <ChatBubbleOutlineRounded className="icon" />
    Message
  </li>

  <li className="teams-item">
    <Phone className="icon" />
    Support
  </li>
</ul>
 <div className="upgrade-box">
<div className="arrow-icon">
  <ArrowUpwardIcon />
</div>  
   
  <p>Upgrade to Pro for more resources</p>
  <button className="upgrade-btn">Upgrade</button>
</div>
      </div>
  );
}

export default Sidebar