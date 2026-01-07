
const  characterName = [ 'goku','vegeta','truks'];

const [,,p3]= characterName

console.log({p3});

const returnArrayFn =() => { 
    return ['abc', 123] as const;
};

const [letters, numbers]=returnArrayFn();

console.log(numbers+1);