import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = 'keVM4DkLYRa1smPzku9OVqn1TOw38GP2'

const myRequest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${ API_KEY}`
);

const createImageInsideDOM = (url: string )=>{
  const imgElement= document.createElement('img');
        imgElement.src= url
         
        document.body.append(imgElement)

}

    myRequest.then ((response)=>{response.json()

    .then(({ data }: GiphyRandomResponse)=> {
        
        const imagesUrl= data.images.original.url;

       createImageInsideDOM(imagesUrl);
    

      

    })
     }).catch(err => {
        console.warn(err)
    });

        // console.log(response);

        // response.json().then((data)=>{
        //     console.log(data)
        // })





