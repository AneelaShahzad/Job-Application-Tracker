import StatsTable from "../Components/StatsTable"

function Statistics()
{
    return <div  className="bg-sky-900 h-[87%] w-full p-7">
        <h2 className="h-[17%] text-2xl text-slate-50 font-bold">Application Status</h2>
        <div className="h-[70%] w-2/3 flex flex-col justify-evenly gap-8">
            <StatsTable value="Applied" width='w-[35%]' wval={35} />
            <StatsTable value="Interview" width='w-[70%]' wval={70} />
            <StatsTable value="Rejected" width='w-[25%]' wval={25}  />
            <StatsTable value="Offered"  width='w-[20%]' wval={20} />
            <StatsTable value="Pending"  width='w-full' wval={100} />
        </div>

    </div>
}
export default Statistics