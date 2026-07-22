import {Search} from "lucide-react"
import AppDropDownPortion from "../Components/AppDropDownPortion"
import ApplicationCard from "../Components/DashboardApplicationCard"
function Applications()
{
    return <div className="bg-sky-900 h-[87%] w-full p-8">
        <AppDropDownPortion/>

        <div className="w-full flex flex-col gap-4  mt-8 p-1">
        <ApplicationCard />
        <ApplicationCard />
        <ApplicationCard />
        <ApplicationCard />
        </div>
    </div>

}
export default Applications