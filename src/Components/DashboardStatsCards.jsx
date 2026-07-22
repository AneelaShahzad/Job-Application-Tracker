function DashboardStatsCards(props)
{
    return <div className=' bg-slate-300 text-sky-900 h-full rounded-2xl w-[25%] p-6 flex flex-col justify-center gap-3'>
        <p className="text-lg font-medium">{props.dash_stats_name}</p>
        <p className="text-4xl">{props.dash_stats_val}</p>
    </div>
}
export default DashboardStatsCards