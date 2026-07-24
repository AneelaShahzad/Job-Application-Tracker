import { useState, useContext } from "react"
import DashboardApplicationCard from "../Components/DashboardApplicationCard"
import DashboardStatsCards from "../Components/DashboardStatsCards"
import Navbar from "../Components/Navbar"
import { App_context } from "../Contexts/applicationContext"

function Dashboard()
{
    const [AppData,setAppData] = useContext(App_context)
    // const[IsModalOpen,setModalOpen]=useState(false)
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

    // console.log(AppData.length)

    return <div className="bg-sky-900 h-[87%] w-full p-5">
        <div className="w-full h-[25%] flex flex-row gap-5 justify-center mt-7 mb-6">
            {dash_stats.map((p,idx)=>{
                return <DashboardStatsCards key={idx} dash_stats_name={p.dash_stats_name} dash_stats_val={p.dash_stats_val} />
            })}

        </div>
        


        <p className="text-slate-300 text-lg font-medium">Recent Appliactions</p>

        <div className="w-full flex flex-col gap-4 px-4 mt-5">
            {/* <DashboardApplicationCard company_name={AppData[AppData.length-1].company_name} role={AppData[AppData.length-1].role} status={AppData[AppData.length-1].status} appliedDate={AppData[AppData.length-1].appliedDate} notes={AppData[AppData.length-1].notes} />
            <DashboardApplicationCard company_name={AppData[AppData.length-2].company_name} role={AppData[AppData.length-2].role} status={AppData[AppData.length-2].status} appliedDate={AppData[AppData.length-2].appliedDate} notes={AppData[AppData.length-2].notes} />
            <DashboardApplicationCard company_name={AppData[AppData.length-3].company_name} role={AppData[AppData.length-3].role} status={AppData[AppData.length-3].status} appliedDate={AppData[AppData.length-3].appliedDate} notes={AppData[AppData.length-3].notes} /> */}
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