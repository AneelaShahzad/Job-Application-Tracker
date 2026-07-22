function StatsTable(props)
{
    return <div className=" h-[17%] flex flex-row gap-10">
       <p className="w-1/5 text-slate-100 text-xl p-2">{props.stats_name}</p>
       <div className="w-full">
            <div style={{ width:`${props.stats_width_val}%` }} className={`bg-slate-50 h-full text-right p-0 text-sky-900 font-bold`}>{props.stats_width_val}%</div>
       </div>
    </div>
}
export default StatsTable