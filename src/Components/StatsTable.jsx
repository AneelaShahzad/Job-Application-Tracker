function StatsTable(props)
{
    return <div className=" h-[17%] flex flex-row gap-10">
       <p className="w-1/5 text-slate-100 text-xl p-2">{props.value}</p>
       <div className="w-full">
            <div className={`bg-slate-50 h-full ${props.width} text-right p-3 text-sky-900 font-bold`}>{props.wval}%</div>
       </div>
       {/* <div className={`bg-slate-50 h-full ${props.width} text-right p-3 text-sky-900 font-bold`}>{props.wval}%</div> */}
    </div>
}
export default StatsTable