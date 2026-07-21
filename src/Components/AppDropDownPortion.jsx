function AppDropDownPortion(){
    return <div className=" flex flex-col gap-5">
        <input className="w-full text-slate-200 placeholder:text-slate-200 border border-gray-300 outline-none rounded-md p-2" placeholder='Search Company...'/>
            <div className="w-full flex flex-row gap-5">
                <select className="w-1/2 bg-sky-900 text-slate-300 border border-gray-300 p-2 text-md font-medium outline-none">
                    <option value="All">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offered">Offered</option>
                    <option value="Rejected">Rejected</option>
                </select>
                <select  className="w-1/2 bg-sky-900 border text-slate-300 border-gray-300 p-2 text-md font-medium outline-none">
                    <option value="Newest">Newest First</option>
                    <option value="Oldest">Oldest First</option>
                    <option value="A-Z">Company (A-Z)</option>
                    <option value="Z-A">Company (Z-A)</option>
                </select>
            </div>
    </div>
}
export default AppDropDownPortion