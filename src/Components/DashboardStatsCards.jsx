function DashboardStatsCards(props)
{
    return <div className=' bg-slate-300 text-sky-900 min-h-[120px] rounded-2xl w-full  md:w-[25%] p-3 md:p-6 flex flex-col justify-center gap-3'>
        <p className="text-base md:text-lg font-medium">{props.dash_stats_name}</p>
        <p className="text-3xl md:text-4xl font-bold">{props.dash_stats_val}</p>
    </div>
}
export default DashboardStatsCards