"use strict";

let chart;

export function renderTemperatureChart(forecast){

    const ctx=document.getElementById("weatherChart");

    if(!ctx) return;

    const labels=forecast.list.slice(0,8).map(item=>

        item.dt_txt.split(" ")[1]

    );

    const temps=forecast.list.slice(0,8).map(item=>

        item.main.temp

    );

    if(chart) chart.destroy();

    chart=new Chart(ctx,{

        type:"line",

        data:{

            labels,

            datasets:[{

                label:"Temperature °C",

                data:temps,

                tension:.4

            }]

        }

    });

}