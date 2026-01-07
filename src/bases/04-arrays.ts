const myArray: (number|string)[]= [1,2,3,4,5,6 ];
const hola:number[]=[]

console.log(hola)

myArray.push(10);
myArray.push(1);

// const myArray2= [...myArray]
const myArray2 = structuredClone(myArray)

myArray2.push(5);

// for (const myNumber of myArray){
//     console.log(myNumber+10);
// }
console.log({myArray,myArray2})

