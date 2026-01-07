function greet (name:string):string{
     return `hola ${name}`;
}

const greet2 = (name:string)=> `hola ${name}`;


const message = greet('goku');
const message2= greet2('vegeta')

console.log(message,message2) 

interface user{
    uid:string,
    username:string;
}


const greet3= () :user =>{
    return{
        uid:'abc-123',
        username:'el_papi_juancho'
    };
}

// declaracion de la misma funcion pero de manera implicita al ponerle el parentesis antes de las llaves osea ({})

const greet4= ()=> ({
        uid:'abc-123',
        username:'el_papi_juancho6'
    });

console.log(greet4)

const getuser3=greet3();

console.log(greet3)

console.log(getuser3)

///
const myNumber:number[]= [1,2,3,4,5];

// callback una funcion que se le pasa a un metodo eso es un callback
myNumber.forEach(function (value){
    console.log(value);
});

myNumber.forEach ((value)=> {
    console.log(`el dos ${value}`)
})

// segunda forma esto da todo el valot el index y el array todo abreviado en una sola linea con su respectivo metodo(foreach)
myNumber.forEach(console.log)


// practice of same class
const get56 =()=> {
    return{
        uid:'abcas',
        username:'goku'
    }
}