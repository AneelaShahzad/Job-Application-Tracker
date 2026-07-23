import { createContext, useState, useEffect } from "react"

export let App_context= createContext();
function ApplicationContext(props)
{
    const app_data_array=[
        {
            id:1,
            company_name:'Devsinc',
            role:'Full-Stack Engineer',
            appliedDate:'March 26,2026',
            status:'Interview',
            notes:'Applied on a reference of a friend'
        },
        {
            id:2,
            company_name:'Netsol',
            role:'Web Developer',
            appliedDate:'May 7,2026',
            status:'Offered',
            notes:'hope that i will make it',
        },
        {
            id:3,
            company_name:'Uber',
            role:'AI Engineer',
            appliedDate:'July 15,2026',
            status:'Rejected',
            notes:'could not clear the interview'
        },
        {
            id:4,
            company_name:'Google',
            role:'Prompt Engineer',
            appliedDate:'July 18,2026',
            status:'Rejected',
            notes:'will apply again'
        }
    ]

    const [AppData,setAppData] = useState(() => {
    const savedData = localStorage.getItem("applications");

    if (savedData) {
        return JSON.parse(savedData);
    }

    return app_data_array;
    });

    useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(AppData));
    }, [AppData]);



    return <App_context.Provider value={[AppData,setAppData]}>
        {props.children}
    </App_context.Provider>
}
export default ApplicationContext