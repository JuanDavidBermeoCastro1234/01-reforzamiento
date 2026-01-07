interface person {
    firstname: string;
    lastName:string;
    age:number;
    adress?:adress
}

interface adress {
    postalCode:string;
    city:string;
};

const ironman: person ={
    firstname: 'tony ',
    lastName:'andres',
    age: 45,
    adress:{
        postalCode:'123abc',  
        city:'bucaramanga'
    }
};

console.log({ironman})

// const spiderman = {...ironman} operador rest que expande o agrupa ;
// const spiderman = structuredClone(ironman);

// spiderman.firstname='peter';
// spiderman.lastName='parker';
// spiderman.age= 52
// spiderman.adress.city= 'san jose '

// console.log(ironman,spiderman);