const person ={
    name: 'tony',
    age:45,
    key:'ironman',
}

const { age,key,name:ironmanName } = person;

console.log({ironmanName,age,key})

// example clasico
const name1 = person.name;
console.log(name1)
///

interface hero {
    name:string,
    age:number,
    key:string,
    rank?:string ;
}


const useContext = ({key,name,age,rank='sin rango'}:hero)=>{
    return{
        keyName:key,
        user :{
            name,// esto es lo mismo que esto: name:name 
            age,// esto es lo mismo que esto: age:age 
        },
        rank:rank
    }
};

const   {keyName,
    rank: rankperson,
    user
    // user:{name}
}= useContext(person); 
//por mejores practicas en ciertos casos es mejor crear otra desestructuracion para el datos que queremos sacar de ese objeto
const {name}=user

console.log(keyName,rankperson,name)

// console.log(person)
// console.log(context);



