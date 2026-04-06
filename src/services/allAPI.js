import { resume } from "react-dom/server";
import BASEURL from "./baseUrl";
import commonAPI from "./commonAPI";

// addResumeAPI
export const addResumeAPI=(resume)=>{
    return commonAPI('POST',`${BASEURL}/resume`,resume)
}

// getsingleresume
export const getResumeAPI=(resumeId)=>{
    return commonAPI("GET",`${BASEURL}/resume/${resumeId}`,{})
}


//EDITRESUMEAPI
export const editResumeAPI=(resumeId,resume)=>{
    return commonAPI("PUT",`${BASEURL}/resume/${resumeId}`,resume)
}

//ADDHISTORYAPI
export const addHistoryAPI=(resume)=>{
    return commonAPI("POST",`${BASEURL}/history`,resume)
}

//GETHISTORYAPI
export const getHistoryAPI=()=>{
    return commonAPI("GET",`${BASEURL}/history`,{})
}

//DELETEHISTORYAPI
export const deleteHistoryApi = (resumeId) => {
    return commonAPI("DELETE", `${BASEURL}/history/${resumeId}`, {})
}
