//In typescript,type is a wat to create your custom data types,it lets you give a name to a comb of
//types,objects,or unions,it becomes easier to read and reuse//
//syntax-type TypeName=Defination;

type BankEmpName=string;
type HdfcEmpName=string;
var empName1:HdfcEmpName="Madan";
console.log(empName1);


var customername:string="John";
type name=string;
var customername_1:name="john";
var JohnAge1:number=20;
type age=number;
var JohnAge1:age=20;
console.log(JohnAge1);
console.log(customername);



type salary = number;
type status = boolean;

var employee_one_age    : age    = 20;
var employee_one_salary : salary = 12000;
var employee_one_status : status = true;


//  var cusotmerdeails_6 : { name : string , price : number , loc:string , isadmin:boolean} = {
//     name : "John",
//     price : 20000,
//     loc : "London",
//     isadmin: true
//  }

 
 var cusotmerdeails_6 : { name :TCSEmpName , price : salary , loc:string , isadmin:status} = {
    name : "John",
    price : 20000,
    loc : "London",
    isadmin: true
 }

 type PersonInfo = {
     name :TCSEmpName , 
     price : salary ,
     loc:string , 
     isadmin:status
}


 var cusotmerdeails_6 : PersonInfo = {
    name : "John",
    price : 20000,
    loc : "London",
    isadmin: true
 }

 console.log(cusotmerdeails_6.name); //John


//  class Person : PersonInfo{

//  }