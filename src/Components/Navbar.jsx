import {Plus} from 'lucide-react'
import { NavLink  } from 'react-router-dom'
function Navbar(props)
{

    return <div className="w-full h-[13%] p-6 bg-sky-900 flex flex-row text-slate-300 font-medium text-lg border-b border-gray-400">
        <div className="w-[80%] h-full">
            <ul className="h-full flex flex-row gap-5 items-center">
                <li><NavLink  to='/' className={({ isActive }) => isActive ? 'text-sky-400 ' : 'text-slate-300'}>Dashboard</NavLink ></li>
                <li><NavLink  to='/applications' className={({ isActive }) => isActive ? 'text-sky-400 ' : 'text-slate-300'}>Applications</NavLink ></li>
                <li><NavLink  to='statistics' className={({ isActive }) => isActive ? 'text-sky-400 ' : 'text-slate-300'}>Statistics</NavLink ></li>
            </ul>
        </div>
        <div className="w-[20%] h-full flex flex-row items-center">
            <button 
            onClick={()=>{props.SetIsModalOpen(true)}}
            className="bg-slate-300 text-blue-950 h-1/2 rounded-md flex flex-row items-center p-4"><Plus className="text-blue-950"/>
             Add Application</button>
        </div>
    </div>
}
export default Navbar