import { Outlet } from "react-router"
import Footer from "./footer"
import Nav from "./Nav"



function MainLayout() {
  return (
    <div className="mt-2">
        <Nav/>
        <Outlet/>
        <Footer/>
      
    </div>
  )
}

export default MainLayout