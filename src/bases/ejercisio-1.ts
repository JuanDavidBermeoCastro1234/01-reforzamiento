// const useState= [name,setname]=>{
//     return [name,setname ]
// }

// const setname=()=>({
//     return ['hola']
// })

const useState = (value:string)=>{
    return [value,
        (newValue: string)=>{
        console.log(newValue);
    },
]as const;
};

const [name ,setName]= useState('goku');
console.log(name);
setName('vegeta');