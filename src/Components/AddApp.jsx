import { useState } from "react";
import { useContext } from "react";
import { App_context } from "../Contexts/applicationContext"

const new_app_obj={
    id:null,
    company_name: "",
    role: "",
    appliedDate: "",
    status: "Applied",
    notes: ""
  };

function AddApp(props) {

  const [new_app_state,set_new_app_state]=useState(new_app_obj)
  const [AppData,setAppData] = useContext(App_context)
  const [IsInvalid,SetIsInvalid]=useState(false)



  const handleSaveBtn =(e) =>{
    
    e.preventDefault();
    console.log('save clicked')


    new_app_state.role.trim()
    new_app_state.company_name.trim()
    new_app_state.appliedDate.trim()
    if(new_app_state.company_name==='' || new_app_state.role==='' || new_app_state.appliedDate==='')
    {
      console.log('sharam kr bhai')
      SetIsInvalid(true)
      return;
    }
    SetIsInvalid(false)

    const newApplication = {
    ...new_app_state,
    // id: AppData.length + 1
    id: Date.now()
    };
  




    //creating new object to add in context array 
    setAppData((prev)=>{return [
        ...prev,
        newApplication
    ];}
      )


      set_new_app_state(new_app_obj)

    props.SetIsModalOpen(false)

  }



  return (<>
    {IsInvalid && (
      <h2 className="text-red-400 text-3xl font-bold text-center text-shadow-2xs text-shadow-black">Please fill all required fields.</h2>)}

      <form onSubmit={handleSaveBtn}
      className="flex flex-col gap-4 p-4 md:p-7 text-blue-900 text-md">
      <h2 className="text-xl md:text-2xl font-bold text-sky-900">
        Add New Application
      </h2>

      <input
        type="text"
        value={new_app_state.company_name}
        placeholder="Company Name"
        className="border rounded-lg p-2.5 md:p-3 outline-none"
        onChange={
          (e)=>{
            // console.log(e.target.value)
            set_new_app_state((prev)=>{return {
        ...prev,
        company_name: e.target.value};}
      )}}
      />

      <input
        type="text"
        value={new_app_state.role}
        placeholder="Job Role"
        className="border rounded-lg p-3 outline-none"
        onChange={
          (e)=>{
            // console.log(e.target.value)
            set_new_app_state((prev)=>{return {
        ...prev,
        role: e.target.value};}
      )}}
      />

      <select 
      value={new_app_state.status}
      onChange={
          (e)=>{
            // console.log(e.target.value)
            set_new_app_state((prev)=>{return {
        ...prev,
        status: e.target.value};}
      )}}
      
      className="border rounded-lg p-3 outline-none">
        <option>Applied</option>
        <option>Interview</option>
        <option>Offered</option>
        <option>Rejected</option>
      </select>

      <input
        type="date"
        value={new_app_state.appliedDate}
        className="border rounded-lg p-3 outline-none"
        onChange={
          (e)=>{
            // console.log(e.target.value)
            set_new_app_state((prev)=>{return {
        ...prev,
        appliedDate: e.target.value};}
      )}}
      />

      <textarea
        rows="4"
        value={new_app_state.notes}
        placeholder="Notes..."
        className="border rounded-lg p-3 outline-none resize-none"
        onChange={
          (e)=>{
            // console.log(e.target.value)
            set_new_app_state((prev)=>{return {
        ...prev,
        notes: e.target.value};}
      )}}
      ></textarea>

      <div className="flex flex-col md:flex-row justify-end gap-3 mt-2">
        <button type="button" onClick={()=>{props.SetIsModalOpen(false)}}
        className="w-full md:w-auto px-5 py-2 rounded-lg bg-gray-300">
          Cancel
        </button>

        <button type="submit"
          className="w-full md:w-auto px-5 py-2 rounded-lg bg-sky-900 text-white">
          Save
        </button>
      </div>
      </form>
      </>
  );
}

export default AddApp;