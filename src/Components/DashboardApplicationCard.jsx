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


    // console.log(props.appID)
    

    // console.log(props.role)
    return <Link to={`/applicationdetails/${props.appID}`}>
        <div className="h-1/3 bg-slate-300 flex flex-row p-3 rounded-md">
        
        <div className="w-[90%]">
            <h2 className="text-2xl text-blue-950 font-bold">{props.company_name}</h2>
            <p className="text-md text-blue-950">{props.role} . {props.appliedDate}</p>
        </div>
        <div className={`w-[17%] text-gray-300 rounded-2xl ${bg_clr_status} px-4.5 text-center h-8.5 py-1`}> {props.status}</div>
        
        
    </div>
    </Link>
}
export default DashboardApplicationCard