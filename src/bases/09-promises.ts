

const myPromise = new Promise <number>( (resolve,reject)=>{
    setTimeout (() => {
    //   resolve (100);    /// quiero mi dinero de regreso ejemplo
    reject('mi amigo se perdio')
    },2000);// 2 segundos 

} );

myPromise.then(
    (myMoneyIsBack)=>{
        console.log(`'tengo mi dinero' ${myMoneyIsBack}`);
    }
).catch(reason => {
    console.warn(reason)
}).finally(()=>{
    console.log('pues a seguir con mi life')
})