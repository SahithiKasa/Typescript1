var customer_ID_one:number=1;
customer_ID_one=2;
console.log(customer_ID_one);

var customer_one_status:boolean=false;
customer_one_status=true;
console.log(customer_one_status);

var customer_one:string="12345";
customer_one="sahithi";
console.log(customer_one);

var customer_two:any=false;
customer_two="JOHN";

console.log(customer_two);

//var customer_three:unknown=false;
//customer_three="JOHN";
//console.log(customer_three);

//let checking_one:string=customer_two;
//console.log(checking_one);

//let checking_two:string=customer_three;
//console.log(checking_two);


//Arrays

var customerIDs : number[]   = [ 1,2,3,4];
customerIDs.push(5);   //1,2,3,4,5
console.log(customerIDs);


var customerNames:string[]  = ["JOhn" , "Roberrt" ];
customerNames.push("robert");
console.log(customerNames);

//readonly means you cann't modify the variable
var MgrNames:readonly string[]        = ["JOhn" , "Roberrt" ];

//MgrNames.push("robert");
console.log(MgrNames);


var Companames:readonly string[]        = ["Misard" ];
//Companames.push("TCS");
console.log(Companames);

// Define an object type
let person1:{
  name: string;
  age: number;
  isStudent: boolean;
};
 
// Assign object values
person1 = {
  name: "Sahithi",
  age: 22,
  isStudent: true
};
 
console.log(`Name: ${person1.name}`);
console.log(`Age: ${person1.age}`);
console.log(`Student: ${person1.isStudent}`);
 