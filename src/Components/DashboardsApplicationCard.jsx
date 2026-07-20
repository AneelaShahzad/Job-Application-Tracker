function DashboardApplicationCard()
{
    return <div className="h-1/3 bg-slate-300 flex flex-row p-3 rounded-md">
        
        <div className="w-[90%]">
            <h2 className="text-2xl text-blue-950 font-bold">Google</h2>
            <p className="text-md text-blue-950">Software Engineer Intern . 15 July</p>
        </div>
        <div className="width-[10%] text-gray-300 rounded-2xl bg-red-800 px-4.5 text-center h-8.5 py-1"> Interview</div>
    </div>
}
export default DashboardApplicationCard