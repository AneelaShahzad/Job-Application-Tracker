function StatsTable(props)
{
    return <div className="flex flex-col md:flex-row gap-2 md:gap-6 items-start md:items-center">
       <p className="w-full md:w-1/5 text-slate-100 text-lg md:text-xl">{props.stats_name}</p>
       <div className="w-full bg-slate-600 rounded-md overflow-hidden h-10">
            <div style={{ width:`${props.stats_width_val}%` }} 
            // className={`bg-slate-50 h-full text-right p-0 text-sky-900 font-bold`}>
            className="bg-slate-50 h-full flex items-center justify-end px-3 text-sky-900 font-bold rounded-md">
                {props.stats_width_val}
            %</div>
       </div>
    </div>
}
export default StatsTable