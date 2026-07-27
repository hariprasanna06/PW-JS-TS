let course = ["selenium", "cypress", "playwright"];
console.log(course);
// 1) Get the count of the array
console.log(`Length: ${course.length}`);
// 2) Add the value at the end of the Array
course.push("appium");
console.log("PUSH: "+course);
// 3) Add the value at the begining of the Array
course.unshift("QTP");
console.log("UNSHIFT: "+course);
// 4) Slice - Extract an value of the current Array
course.slice(1, 3);  //start: index based; end(n-1): index based
console.log("SLICE: "+course); 
// 5) Splice - It can delete the value of the current Array & 
//              Able to add another value on the deleted index postion 
console.log("ORGINAL[]: "+course);
course.splice(1, 2, "vibium"); //start: index based; end(n-1): index based
console.log("SPLICE: "+course);
// Sort() - To rearrange the array values based on ASCII values 
console.log(course);
const sortedArr = course.sort();
console.log("SORT: "+sortedArr);
// Reverse() - 
course.reverse();
console.log("REVERSE: "+course);
const joinedArr = course.join(";");
console.log("JOIN: "+joinedArr);
// 6) Using forEach()
course.forEach(i=>{console.log(i)});
// 4) Remove the value at the end of the Array
course.pop();
console.log("POP: "+course);
console.log("Length: " +course.length);
// 4) Remove the value at the begining of the Array
course.shift();
console.log("SHIFT: "+course);

let castNcrew = new Array("harry", "james", "brook", "maveric", "ethan");
console.log(castNcrew);
console.log(typeof castNcrew);


