"use strict";

export function initializeNotifications(){

    console.log("Notifications Ready");

}

export function showNotification(message){

    const toast=document.createElement("div");

    toast.className="toast";

    toast.innerText=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.remove();

    },3000);

}