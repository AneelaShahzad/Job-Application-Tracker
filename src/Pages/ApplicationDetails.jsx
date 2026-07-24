import {ArrowLeft, X} from "lucide-react"
import DashboardStatsCards from "../Components/DashboardStatsCards";
import { useParams ,Link } from "react-router-dom";
import { useContext, useState  } from "react";
import { App_context } from "../Contexts/applicationContext";
import { useNavigate , Navigate} from "react-router-dom";
function ApplicationDetails()
{
    const navigate = useNavigate();

    let {id}=useParams();
    console.log(id)
    id=Number(id)

    const [AppData,setAppData] = useContext(App_context)

    let req_app=AppData.find((e)=>{ return e.id===id})


    const [editObj, seteditObj] = useState({
    id: req_app?.id,
    company_name: req_app?.company_name,
    role: req_app?.role,
    appliedDate: req_app?.appliedDate,
    status: req_app?.status,
    notes: req_app?.notes
    });
    if (!req_app) {
    return <Navigate to="/applications" />;
    }

    const handleEditStatus=(e)=>{
        console.log('editing status',e.target.value);
        seteditObj((prev)=>({
            ...prev,
            status: e.target.value
        }))
    }
    const handleEditNotes=(e)=>{
        console.log('editing notes',e.target.value);
        seteditObj((prev)=>({
            ...prev,
            notes : e.target.value
        }))
    }

    function saveChanges(){
        console.log('save button clicked')
        let updatedArr=AppData.map((e)=>
            {
            if(e.id===editObj.id) {return editObj}
            return e;
            }
        )
        setAppData(updatedArr)
        navigate("/applications");
    }
    
    function handleDelete(){
    // console.log("Before delete:", AppData);

    const updatedArr = AppData.filter((app) => app.id !== id);

    // console.log("After delete:", updatedArr);

    setAppData(updatedArr);

    navigate("/applications");
    }


    return <div className="bg-sky-900 min-h-screen w-full p-4 md:p-6">
        <Link to="/applications">
        <div className="flex items-center gap-3 text-slate-200 text-sm md:text-base"><ArrowLeft/> Back to applications</div>
        </Link>
        <div className="w-full flex flex-col md:flex-row gap-4 md:gap-10 px-2 md:px-4 mt-5">

            <div className="bg-sky-300 w-16 h-16 md:w-20 md:h-20 text-3xl font-bold text-sky-900 rounded-2xl flex justify-center items-center">{req_app.company_name[0]}</div>

            <div className=" w-19/20 flex flex-col justify-evenly">
                <p className="text-2xl md:text-3xl text-white font-bold">{req_app.company_name}</p>
                <p className="text-1xl text-white font-md">{req_app.role}</p>
            </div>
        </div>


        <div className="w-full mt-8 flex flex-col md:flex-row gap-4 px-0 md:px-20">

            <div className="text-sky-900 bg-slate-300 h-full rounded-2xl w-full md:w-1/2 p-5 md:p-8 flex flex-col justify-center gap-3">
                <p className="text-2xl font-md">Status</p>
                <select value={editObj.status}
                onChange={(e)=>{handleEditStatus(e)}}
                className="bg-sky-900 outline-none text-slate-50 p-3 font-bold rounded-md">
                    <option value='Interview'>Interview</option>
                    <option value='Applied'>Applied</option>
                    <option value='Offered'>Offered</option>
                    <option value='Rejected'>Rejected</option>
                </select>
            </div>

            <div className="bg-slate-300 text-sky-900 h-full rounded-2xl w-full md:w-1/2 p-5 md:p-10 flex flex-col justify-center gap-3">
                <p className="text-2xl font-md">Date Applied</p>
                <p className="text-2xl font-bold">{req_app.appliedDate}</p>
            </div>
            
        </div>


        <p className="text-slate-300 pl-0 md:pl-20 mt-5 text-lg">Notes</p>
        <div className="w-full flex flex-row justify-center py-3">
            {/* <p>Notes</p> */}
            <textarea onChange={(e)=>{handleEditNotes(e)}}
            value={editObj.notes} cols={10} rows={5} className="w-full md:w-[70%] border border-gray-200 outline-none text-slate-50 p-3"></textarea>
        </div>



        <div className="w-full flex flex-col md:flex-row justify-center gap-4 mt-6">
            <button onClick={saveChanges}
            className="h-full w-full md:w-[60%] py-3 bg-blue-500 text-slate-50 font-bold rounded-md">Save Changes</button>
            <button onClick={handleDelete}
            className="h-full w-full md:w-[15%] py-3 bg-red-700 font-bold text-red-300 border border-red-300 rounded-md">Delete</button>
        </div>
    </div>
}
export default ApplicationDetails;