import { useState, useContext } from "react"
import DashboardApplicationCard from "../Components/DashboardApplicationCard"
import DashboardStatsCards from "../Components/DashboardStatsCards"
import Navbar from "../Components/Navbar"
import { App_context } from "../Contexts/applicationContext"

function Dashboard()
{
    const [AppData,setAppData] = useContext(App_context)
    const interviews_no = AppData.filter((app)=>{ return app.status==='Interview'})
    const offers_no = AppData.filter((app)=>{ return app.status==='Offered'})
    const applied_no = AppData.filter((app)=>{ return app.status==='Applied'})

    const dash_stats=[
        {
            dash_stats_name:'Total Applications',
            dash_stats_val:AppData.length
        },
        {
            dash_stats_name:'Interviews',
            dash_stats_val: interviews_no.length
        },
        {
            dash_stats_name:'Offers',
            dash_stats_val: offers_no.length
        },
        {
            dash_stats_name:'Applied',
            dash_stats_val: applied_no.length
        }
    ];

    return <div className="bg-sky-900 min-h-screen w-full p-4 md:p-6">
        <div className="w-full flex flex-col md:flex-row gap-4 justify-center mt-5 mb-6">
            {dash_stats.map((p,idx)=>{
                return <DashboardStatsCards key={idx} dash_stats_name={p.dash_stats_name} dash_stats_val={p.dash_stats_val} />
            })}

        </div>
        


        <p className="text-slate-300 text-base : md:text-lg font-medium">Recent Appliactions</p>

        <div className="w-full flex flex-col gap-4 px-0 md:px-4 mt-5">
        {AppData
        .slice(-3)
        .reverse()
        .map((app) => (
        <DashboardApplicationCard key={app.id} appID={app.id} company_name={app.company_name} role={app.role}
        status={app.status} appliedDate={app.appliedDate} notes={app.notes}/>
        ))}
        </div>
        
    </div>
}
export default Dashboard