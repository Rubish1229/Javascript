
function getData(data,nextData){

    setTimeout(()=>{
        console.log("Data : ",data);
        if(nextData){

            nextData();
        }
    },2000)

}

getData(1,()=>{
    getData(2);
});