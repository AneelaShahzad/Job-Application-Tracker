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

    // if (!req_app) {
    // return <Navigate to="/applications" />;
    // }

    // const [editObj, seteditObj] = useState({
    // id: req_app.id,
    // company_name: req_app.company_name,
    // role: req_app.role,
    // appliedDate: req_app.appliedDate,
    // status: req_app.status,
    // notes: req_app.notes
    // });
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
        // editesAppObj.status=e.target.value
        seteditObj((prev)=>({
            ...prev,
            status: e.target.value
        }))

    }
    const handleEditNotes=(e)=>{
        console.log('editing notes',e.target.value);
        // editesAppObj.notes=e.target.value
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
        // console.log('deleteig')
        // const updatedArr = AppData.filter((app) => app.id !== id);
        // setAppData(updatedArr);
        // navigate("/applications");
        console.log("Before delete:", AppData);

    const updatedArr = AppData.filter((app) => app.id !== id);

    console.log("After delete:", updatedArr);

    setAppData(updatedArr);

    navigate("/applications");
    }


    return <div className="bg-sky-900 h-full w-full p-6">
        <Link to="/applications">
        <div className="flex flex-row gap-4 h-[7%] text-slate-200"><ArrowLeft/> Back to applications</div>
        </Link>
        <div className="w-full flex flex-row gap-10 h-[11%] px-4 mt-2">

            <div className="bg-sky-300  h-full w-1/20 text-3xl font-bold text-sky-900 rounded-2xl flex justify-center items-center">{req_app.company_name[0]}</div>

            <div className=" w-19/20 flex flex-col justify-evenly">
                <p className="text-3xl text-white font-bold">{req_app.company_name}</p>
                <p className="text-1xl text-white font-md">{req_app.role}</p>
            </div>
        </div>


        <div className="h-[27%] w-full  mt-10 flex flex-row px-30 justify-evenly gap-0">

            <div className="text-sky-900 bg-slate-300 h-full rounded-2xl w-[38%] p-10 flex flex-col justify-center gap-3">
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

            <div className="bg-slate-300 text-sky-900 h-full rounded-2xl w-[38%] p-6 flex flex-col justify-center gap-3">
                <p className="text-2xl font-md">Date Applied</p>
                <p className="text-2xl font-bold">{req_app.appliedDate}</p>
            </div>
            
        </div>


        <p className="text-slate-300 pl-50 mt-5 text-lg">Notes</p>
        <div className="w-full flex flex-row justify-center py-3">
            {/* <p>Notes</p> */}
            <textarea onChange={(e)=>{handleEditNotes(e)}}
            value={editObj.notes} cols={10} rows={5} className="w-[68%] border border-gray-200 outline-none text-slate-50 p-3"></textarea>
        </div>



        <div className="h-2/25 w-full flex flex-row justify-center gap-4 px-7 mt-5">
            <button onClick={saveChanges}
            className="h-full w-[60%] bg-blue-500 text-slate-50 font-bold rounded-md">Save Changes</button>
            <button onClick={handleDelete}
            className="h-full w-[10%] bg-red-700 font-bold text-red-300 border border-red-300 rounded-md">Delete</button>
        </div>


    </div>
}
export default ApplicationDetails;