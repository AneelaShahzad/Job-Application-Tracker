import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Applications from "./Pages/Applications"
import ApplicationDetails from "./Pages/ApplicationDetails";
import Statistics from "./Pages/Statistics";
import Modal from "./Components/Modal";
import AddApp from "./Components/AddApp";
import DeleteApp from "./Components/DeleteApp";

import {Route,Routes, useLocation} from 'react-router-dom'
import Error from "./Pages/Error";
import { useState } from "react";

function App()
{
  const[IsModalOpen,SetIsModalOpen]=useState(false)

  const location = useLocation();
  const showNavbar = !location.pathname.startsWith("/applicationdetails/");



  console.log('hello')
  return <div className="w-screen h-screen">

  {/* <Navbar SetIsModalOpen={SetIsModalOpen}/> */}
  {showNavbar && (
        <Navbar SetIsModalOpen={SetIsModalOpen} />
      )}
      


  {/* <Modal/> */}
  {/* <AddApp/> */}
  {/* <DeleteApp/> */}

  <Routes>
    <Route path='/' element={<Dashboard/>} />
    <Route path='/applications' element={<Applications/>} />
    <Route path='/applicationdetails/:id' element={<ApplicationDetails/>} />
    <Route path='/Statistics' element={<Statistics/>} />
    <Route path='*' element={<Error/>}/>
    

  </Routes>


  {IsModalOpen && (<Modal>
      <AddApp SetIsModalOpen={SetIsModalOpen} />
    </Modal>)}

  </div>
}
export default App;