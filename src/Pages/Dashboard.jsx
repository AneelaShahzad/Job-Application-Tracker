import { useState } from "react"
import DashboardApplicationCard from "../Components/DashboardApplicationCard"
import DashboardStatsCards from "../Components/DashboardStatsCards"
import Navbar from "../Components/Navbar"

function Dashboard()
{
    // const[IsModalOpen,setModalOpen]=useState(false)


    return <div className="bg-sky-900 h-[87%] w-full p-5">
        {/* <Navbar /> */}

        <div className="w-full h-[25%] flex flex-row gap-5 justify-center mt-7 mb-6">
            <DashboardStatsCards />
            <DashboardStatsCards />
            <DashboardStatsCards />
            <DashboardStatsCards />
        </div>
        
        <p className="text-slate-300 text-lg font-medium">Recent Appliactions</p>

        <div className="w-full flex flex-col gap-4 px-4 mt-5">
            <DashboardApplicationCard />
            <DashboardApplicationCard />
            <DashboardApplicationCard />
        </div>
        
    </div>
}
export default Dashboard