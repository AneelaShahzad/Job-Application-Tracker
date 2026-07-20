import {Plus} from 'lucide-react'
function Navbar()
{
    return <div className="w-full h-17 flex flex-row text-slate-300 font-medium text-lg border-b border-gray-400">
        <div className="w-[80%] h-full">
            <ul className="h-full flex flex-row gap-5 items-center">
                <li>Dashboard</li>
                <li>Applications</li>
                <li>Statistics</li>
            </ul>
        </div>
        <div className="w-[20%] h-full flex flex-row items-center">
            <button className="bg-slate-300 text-blue-950 h-1/2 rounded-md flex flex-row items-center px-3"><Plus className="text-blue-950"/>Add Application</button>
        </div>
    </div>
}
export default Navbar