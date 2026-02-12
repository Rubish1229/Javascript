// Promise is a solution to callback hell or pyramid of doom
// Promise is used for event completion
// it contains two handlers as (resolve, reject)
// threee states :  initial - pending, resolve - fulfilledm reject - error
//.then() and .cach()




// let promise=new Promise((resolve,reject)=>{
// resolve("success");
// reject("error has occured")
// })

//---------------------------------------------------------------------------------
// function getData(data,nextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",data);
//             resolve("success");
//             if(nextData){
//                 nextData();
//             }
//         },3000);
//     });
// }


//------------------------------------------------------------------------------------
// function getPromise(){
//     return new Promise((resolve,reject)=>{
//         console.log("I am promise!");
//         resolve("promise fulfilled successfully");
//         // reject("error");
//     })
// }

// let promise=getPromise();
// promise.then((res)=>{
//     console.log(".then promise fulfilled!",res);
// })

// promise.catch((err)=>{
//     console.log("catch promise rejected",err);
// })


//--------------------------------------------------------------------------

// function asyncFun1(){
//     return new Promise((resolve,reject)=>{
        
//         setTimeout(()=>{
//             console.log("Data 1");
//             resolve("success");
//         },3000)
//     })
// }

// function asyncFun2(){
//     return new Promise((resolve,reject)=>{
       
//         setTimeout(()=>{
//             console.log("Data 2");
//             resolve("success");
//         },3000)
//     })
// }


// console.log("Fetching data 1....");
// let promise1=asyncFun1(); 
// promise1.then((res)=>{
//     console.log("Fetching data 2....");
    
// let promise2=asyncFun2(); 
//     promise2.then((res)=>{
//         console.log(res);
//     })
// })



//------------------------------------------------------------------------

//Promise chaining

getData(1).then((res)=>{
    return getData(2);
}).then((res)=>{
    return getData(3);
}).then((res)=>{
    return getData(4);
}).then((res)=>{
    console.log(res);
})