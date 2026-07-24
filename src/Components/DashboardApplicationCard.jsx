import { Link } from "react-router-dom";
function DashboardApplicationCard(props)
{
    let bg_clr_status='';
    if(props.status==='Interview')
        bg_clr_status='bg-sky-900'
    else if(props.status==='Offered')
        bg_clr_status='bg-green-700'
    else if(props.status==='Rejected')
        bg_clr_status='bg-orange-700'
    else if(props.status==='Applied')
        bg_clr_status='bg-slate-600'
    

    return <Link to={`/applicationdetails/${props.appID}`}>
        <div className="bg-slate-300 flex flex-col md:flex-row gap-3 md:gap-0 p-3 rounded-md">
        
        <div className="w-full md:w-[90%]">
            <h2 className="text-2xl text-blue-950 font-bold">{props.company_name}</h2>
            <p className="text-md text-blue-950">{props.role} . {props.appliedDate}</p>
        </div>
        <div className={`w-fit md:w-auto self-start md:self-center text-gray-300 rounded-2xl ${bg_clr_status} px-4 py-1 text-center text-sm md:text-base`}> {props.status}</div>      
    </div>
    </Link>
}
export default DashboardApplicationCard