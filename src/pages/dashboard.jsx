import '../components/styles/dashboard.css';
import Sidebar from "../components/sidebar"
import Topbar from "../components/topbar"
import SearchBar from "../components/searchbar"
import ProductTable from "../components/producttable"

function Dashboard() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main">

        <SearchBar />

        <Topbar />

        <ProductTable />

      </div>

    </div>
  )
}

export default Dashboard
// function Dashboard() {
//   return (
//     <div className="layout">
//       <aside className="sidebar">Sidebar</aside>

//       <div className="main">
//         Main Content
//       </div>
//     </div>
//   )
// }

// export default Dashboard