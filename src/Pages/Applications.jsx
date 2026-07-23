import {Search} from "lucide-react"
// import AppDropDownPortion from "../Components/AppDropDownPortion"
import DashboardApplicationCard from "../Components/DashboardApplicationCard"
import { useContext, useState } from "react"
import { App_context } from "../Contexts/applicationContext"


function Applications()
{
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortType, setSortType] = useState("Newest");

    const [AppData,setAppData] = useContext(App_context)
 

    const filteredData = AppData.filter((p)=>{

        const matchesSearch =
        search === "" ||
        p.company_name.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
        statusFilter === "All" ||
        p.status === statusFilter;

        return matchesSearch && matchesStatus;

    })

   const sortedData = [...filteredData];

    if (sortType === "Newest") {
        sortedData.sort((a, b) => {
        return new Date(b.appliedDate) - new Date(a.appliedDate);
    });
    } else {
        sortedData.sort((a, b) => {
        return new Date(a.appliedDate) - new Date(b.appliedDate);
    });


}



    return <div className="bg-sky-900 min-h-[87%] w-full p-8">
        {/* <AppDropDownPortion/> */}

        <div className=" flex flex-col gap-5">
        <input onChange={(e)=>{
            setSearch(e.target.value)
        }}
        className="w-full text-slate-200 placeholder:text-slate-200 border border-gray-300 outline-none rounded-md p-2" placeholder='Search Company...'/>
            <div className="w-full flex flex-row gap-5">
                <select value={statusFilter}
                    onChange={(e) => {
                    setStatusFilter(e.target.value);
                }}
                className="w-1/2 bg-sky-900 text-slate-300 border border-gray-300 p-2 text-md font-medium outline-none">
                    <option value="All">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offered">Offered</option>
                    <option value="Rejected">Rejected</option>
                </select>
                <select value={sortType}
                onChange={(e)=>{
                setSortType(e.target.value);
                }}
                className="w-1/2 bg-sky-900 border text-slate-300 border-gray-300 p-2 text-md font-medium outline-none">
                    <option value="Newest">Newest First</option>
                    <option value="Oldest">Oldest First</option>
                    {/* <option value="A-Z">Company (A-Z)</option>
                    <option value="Z-A">Company (Z-A)</option> */}
                </select>
            </div>
    </div>

        <div className="w-full flex flex-col gap-4  mt-8 p-1">

            {/* {sortedData.map((p)=>{
                return <DashboardApplicationCard key={p.id} appID={p.id} company_name={p.company_name} appliedDate={p.appliedDate} role={p.role} status={p.status} notes={p.notes}/>
            })} */}
            {
            sortedData.length === 0 ? (
            <p className="text-2xl text-slate-300 p-1">No applications found.</p>
            ) : (
            sortedData.map((p)=>{
                return <DashboardApplicationCard key={p.id} appID={p.id} company_name={p.company_name} appliedDate={p.appliedDate} role={p.role} status={p.status} notes={p.notes}/>
            }))
}

        </div>
    </div>

}
export default Applications