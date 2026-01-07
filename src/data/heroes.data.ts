export interface Hero  {
    id:number;
    name:string;
    owner:Owmer;
}

// type Owmer = 'DC'| 'Marvel'

export enum Owmer { 
    DC= 'DC',
    Marvel='Marvel',
};


export const heroes: Hero[] = [
  {
    id: 1,
    name: 'Batman',
    owner: Owmer.DC,
  },
  {
    id: 2,
    name: 'Spiderman',
    owner: Owmer.Marvel,
  },
  {
    id: 3,
    name: 'Superman',
    owner: Owmer.DC,
  },
  {
    id: 4,
    name: 'Flash',
    owner: Owmer.DC,
  },
  {
    id: 5,
    name: 'Wolverine',
    owner: Owmer.Marvel,
  },
];