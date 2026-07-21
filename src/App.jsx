import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Applications from "./Pages/Applications"

function App()
{
  console.log('hello')
  return <div className="width-screen h-screen">
  <Navbar />
  {/* <Dashboard /> */}
  <Applications />
  </div>
}
export default App;