function api(id){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Weather data!",id);
            resolve();
        },3000)
    })
}

// async function getWeatherData(){
//     console.log("Getting data 1");
//     await api(1);
//     console.log("Getting data 2");
//     await api(2);
//     console.log("Getting data 3");
//     await api(3);
//     console.log("Getting data 4");
//     await api(4);
//     console.log("Getting data 5");
//     await api(5);
// }

// getWeatherData();



///IIFE (immediately invoked function Expresssion)
// runs immedialtely but only once
// no need to call the function getWeatherData()

(async function (){
    console.log("Getting data 1");
    await api(1);
    console.log("Getting data 2");
    await api(2);
    console.log("Getting data 3");
    await api(3);
    console.log("Getting data 4");
    await api(4);
    console.log("Getting data 5");
    await api(5);
})();
