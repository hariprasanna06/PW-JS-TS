// String Literals
let companyName = "Testleaf";
console.log(companyName);
console.log(typeof companyName); //string
// String Object
let objectString = new String("Testleaf");
console.log(objectString);
console.log(typeof objectString); //object

if(companyName===objectString){
    console.log("both types are same");
    
}else{
    console.log("different types");
}

if(companyName===objectString.toString()){
    console.log("both the value types are same");

}else{
    console.log("both the value types different");
}

if(objectString.includes(companyName)){
    console.log("both types are same");
    
}else{
    console.log("different types");
}

console.log("LENGTH: "+companyName.length);
console.log("INDEXOF: "+companyName.indexOf("a"));
console.log("CHARAT: "+companyName.charAt(2));

let officeName = "   Infosys";
console.log("Before TRIM: "+officeName);
console.log("Before TRIM: "+officeName.length);
let normalized = officeName.trim(" ").toLowerCase();
console.log("Before TRIM: "+normalized);
console.log("After TRIM: "+normalized.length);
console.log("STARTSWITH: "+companyName.startsWith("Test"));
console.log("ENDSWITH: "+normalized.endsWith("ys"));

let statement = "Testleaf has the best user rating as 4.8 in google";
let splittedStatement = statement.split(" ");
console.log("SPLIT: "+splittedStatement);
let spliceStatement = splittedStatement.splice(7,1, "5.0");
console.log("SPLICE: "+spliceStatement);
let formattedValue = splittedStatement.join(" ")
console.log("FORMAT: "+formattedValue);

