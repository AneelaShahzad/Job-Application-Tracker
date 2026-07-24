import {Plus} from 'lucide-react'
import { NavLink  } from 'react-router-dom'
function Navbar(props)
{

    return <div className="w-full min-h-[80px] p-4 md:p-6 bg-sky-900 flex flex-col md:flex-row text-slate-300 font-medium text-bas md:text-lg border-b border-gray-400">
        <div className="w-full md:w-[80%] h-full">
            <ul className="flex flex-wrap justify-center md:justify-start items-center gap-7 md:gap-5">
                <li><NavLink  to='/' className={({ isActive }) => isActive ? 'text-sky-400 ' : 'text-slate-300'}>Dashboard</NavLink ></li>
                <li><NavLink  to='/applications' className={({ isActive }) => isActive ? 'text-sky-400 ' : 'text-slate-300'}>Applications</NavLink ></li>
                <li><NavLink  to='statistics' className={({ isActive }) => isActive ? 'text-sky-400 ' : 'text-slate-300'}>Statistics</NavLink ></li>
            </ul>
        </div>
        <div className="w-full md:w-[20%] h-full flex justify-center md:justify-end items-center mt-3 md:mt-0">
            <button 
            onClick={()=>{props.SetIsModalOpen(true)}}
            className="bg-slate-300 text-blue-950 rounded-md flex gap-2 items-center px-4 py-2 text-sm md:text-base"><Plus className="text-blue-950"/>
             Add Application</button>
        </div>
    </div>
}
export default Navbar