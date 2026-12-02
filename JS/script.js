let name = "sadvika";
const age = 16;
document.getElementById("studentName").textContent =
"Name : "+name;
document.getElementById("sage").textContent =
"Age : "+age;

document.getElementById("result").innerHTML =
"Name : "+name +"<br>Age : "+age

document.write("Name : "+name+"<br>")
document.write("Age : "+age+"<br>")

function hi(){
    alert("Hello guys")
}
//hi();

let sname = "sai";
let m1 = 89;
let m2 = 99;
let m3 = 87;

function total(a,b,c){
    return a+b+c ;
}
   
function average(sum){
    
  return sum/3;
    
}

let sum =  total(m1,m2,m3);
    document.write("Total : "+ sum);

let avg = average(sum);
    document.write("average value :"+ avg);

