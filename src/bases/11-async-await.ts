import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = 'keVM4DkLYRa1smPzku9OVqn1TOw38GP2'


const createImageInsideDOM = (url: string )=>{
  const imgElement= document.createElement('img');
        imgElement.src= url
         
        document.body.append(imgElement)

}


const getRandonGifUrl = async (): Promise<string>=>{

    const myRequest = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${ API_KEY}`
);

const {data}: GiphyRandomResponse = await response.json();

return data.images.original.url;

};


getRandonGifUrl().then( createImageInsideDOM); // tambien en vez de mandarle el url a la funcion puedo mandar la funcion como referencia 








