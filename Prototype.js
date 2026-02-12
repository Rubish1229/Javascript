// prototype used for object inheritance 
// refers tot he reference to the object

const employee={
    calcTax(){
        console.log("tax rate is 10%");
    }
}


const Ram={
    calcTax(){
        console.log("tax rate is 20%");
    }
}

Ram.__proto__=employee;
Ram.calcTax();