// Destructing in javaScript
// Array Destructing
const languages=["JavaScript","Python","C++"];
// to extract the specific element
const[first,second]=languages;
//printing  message
console.log(`first:${first} , second: ${second}`);
// object destructing
// object in javaScript
const student={
    name:'Rahul',
    course :'React',
    year:2026
}
console.log(student)
// destructing object
const{name,course}= student
console.log('name:${name}, course:${course}')
//another example
const colors=['red','green','blue']
const[c1,c2,c3]=colors
console.log(c1,c2,c3)
//skipping value
const marks=[90,50,45]
const[, , science]=marks
console.log(science)
//default value in destructing
const score=[100]
const [maths,hindi=0]=score
console.log(maths,hindi)
//remaining variable 
const user={
    username:'iamaayush'
}
const{username:uname}=user
console.log(uname)
//arrow function 
const addArrow=(a,b)=>a+b
console.log('addArrow():',addArrow(10,20))
//Arrow function with single parameter
const greeting= name=>'namastey'+name
console.log(greeting('aayush'))
// Arrow function with 
const greet =(name)=>{
    let greeting="good afternoon"
    return greeting+name

}
console.log(greet('Rohit'))