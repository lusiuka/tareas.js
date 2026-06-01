let n = 1;
let m = 0;
let l = 0;
while (l <= 1000) {n = m;
                   m = l;
                   l = n + l;
    console.log(l);
}

let n = 1;
let m = 0;
let l = 0;
while (l <= 1000) {n = m;
                   m = l;
                   l = n + l;
            if (l % 2 == 0) {       
    console.log(l);
    }
}

let n = 1;
let m = 0;
let l = 0;
while (l <= 1000) {n = m;
                   m = l;
                   l = n + l;
            if (l % 2 != 0) {
        console.log(l);
    }
}


let pokemon =

[
   'Pikachu',
   'Charmander',
   'Bulbasaur',
   'Squirtle'
]
let pokemonmay = pokemon.touppercase ();
console.log(pokemonmay);


let pokemon = [

    {
        nombre: 'Pikachu',
        tipo: 'Electrico'
    },
    {
        nombre: 'Charmander',
        tipo: 'Fuego',
    },
    {
        nombre: 'Bulbasaur',
        tipo: 'Planta'
    },
    {
        nombre: 'Squirtle',
        tipo: 'Agua'
    },
    {
        nombre: 'Charmeleon',
        tipo: 'Fuego'
    },
    {
        nombre: 'Weedle',
        tipo: 'bicho'
    },
    {
        nombre: 'Charizard',
        tipo: 'Fuego'
    }
]
let pokemonFuego = pokemon.filter (pokemon == pokemon.tipo ==='Fuego')
console.log (pokemonFuego);