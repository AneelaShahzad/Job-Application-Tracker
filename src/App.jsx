import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Applications from "./Pages/Applications"
import ApplicationDetails from "./Pages/ApplicationDetails";
import Statistics from "./Pages/Statistics";
import Modal from "./Components/Modal";
import AddApp from "./Components/AddApp";
import DeleteApp from "./Components/DeleteApp";

import {Route,Routes} from 'react-router-dom'
import Error from "./Pages/Error";

function App()
{
  console.log('hello')
  return <div className="width-screen h-screen">
  <Navbar />


  {/* <Modal/> */}
  {/* <AddApp/> */}
  {/* <DeleteApp/> */}

  <Routes>
    <Route path='/' element={<Dashboard/>} />
    <Route path='/applications' element={<Applications/>} />
    <Route path='/ApplicationDetails' element={<ApplicationDetails/>} />
    <Route path='/Statistics' element={<Statistics/>} />
    <Route path='*' element={<Error/>}/>
    

  </Routes>

  </div>
}
export default App;