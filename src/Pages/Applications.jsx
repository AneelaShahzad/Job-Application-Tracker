import {Search} from "lucide-react"
import AppDropDownPortion from "../Components/AppDropDownPortion"
import DashboardApplicationCard from "../Components/DashboardApplicationCard"
import { useContext } from "react"
import { App_context } from "../Contexts/applicationContext"


function Applications()
{
    const [AppData,setAppData] = useContext(App_context)
    console.log(AppData[0].role)


    return <div className="bg-sky-900 h-[87%] w-full p-8">
        <AppDropDownPortion/>

        <div className="w-full flex flex-col gap-4  mt-8 p-1">

            {AppData.map((p,id)=>{
                return <DashboardApplicationCard key={id} company_name={p.company_name} appliedDate={p.appliedDate} role={p.role} status={p.status} notes={p.notes}/>
            })}

        {/* <ApplicationCard />
        <ApplicationCard />
        <ApplicationCard />
        <ApplicationCard /> */}

        </div>
    </div>

}
export default Applications