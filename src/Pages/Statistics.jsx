import StatsTable from "../Components/StatsTable"
import { useContext } from "react"
import { App_context } from "../Contexts/applicationContext"


function Statistics()
{
    const [AppData,setAppData] = useContext(App_context)
    let a=0,i=0,r=0,o=0;
    for(let x of AppData)
    {
        if(x.status==='Interview')
            i=i+1;
        else if(x.status==='Offered')
            o=o+1;
        else if(x.status==='Rejected')
            r=r+1;
        else if(x.status==='Applied')
            a=a+1;
    }

    let a_per= AppData.length === 0 ? 0 : (a/AppData.length)*100;
    let i_per= AppData.length === 0 ? 0 : (i/AppData.length)*100;
    let r_per= AppData.length === 0 ? 0 : (r/AppData.length)*100;
    let o_per= AppData.length === 0 ? 0 : (o/AppData.length)*100;

    let stats_arr=[
        {
            stats_name:'Applied',
            stats_width_val: a_per.toFixed(2)
        },
        {
            stats_name:'Interview',
            stats_width_val: i_per.toFixed(2)
        },
        {
            stats_name:'Rejected',
            stats_width_val: r_per.toFixed(2)
        },
        {
            stats_name:'Offered',
            stats_width_val: o_per.toFixed(2)
        }
    ]
    return <div  className="bg-sky-900 min-h-screen  w-full p-4 md:p-7">
        <h2 className="text-xl md:text-2xl text-slate-50 font-bold mb-6">Application Status</h2>
        <div className="w-full md:w-2/3 flex flex-col gap-6">
            {stats_arr.map((p,idx)=>{
                return <StatsTable key={idx} stats_name={p.stats_name} stats_width_val={p.stats_width_val} />
            })}
        </div>
    </div>
}
export default Statistics