
// Global
let pokedexContainer = document.getElementById('pokedexContainer');
let pokemonOffset = 0;


// Initialisierung
async function init(){
    await loadMorePokemon();
}


// Holt die Pokémon-Liste
async function getPokedexData(){
    try {
        let response = await fetch(
            `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${pokemonOffset}`
        );

        let responseData = await response.json();

        return responseData;

    } catch (error) {
        console.log('Es liegt ein Problem vor!', error);
    }
}


// Lädt weitere Pokémon
async function loadMorePokemon(){
    let responseData = await getPokedexData();

    if (!responseData) return;

    await renderPokemon(responseData);
}


// Durchläuft die Pokémon-Liste
async function renderPokemon(responseData){

    for (let pokemon of responseData.results) {
        let response = await fetch(pokemon.url);
        let pokemonDetails = await response.json();

        pokedexContainer.innerHTML += getPokedexHtml(pokemonDetails);
    }

    pokemonOffset += responseData.results.length;
}


// HTML Template
function getPokedexHtml(pokemon){
    return `
        <article class="box pokemon-${pokemon.types[0].type.name}">
            <div>
                <h3 class="pokeName">${pokemon.name}</h3>
                <div class="pokemon-content">
                    <div class="pokemonTypes">
                        ${pokemon.types.map(type => `
                            <p class="pokeType pokemon-${type.type.name}">
                                ${type.type.name}
                            </p>
                        `).join('')}
                    </div>
                    <img src="${pokemon.sprites.front_shiny}" alt="${pokemon.name}">
                </div>
            </div>
        </article>
    `;
}

async function getAllPokemon() {
    try {
        let response = await fetch(
            'https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0'
        );

        let responseData = await response.json();

        return responseData.results;

    } catch (error) {
        console.error('Fehler beim Laden der Pokémon:', error);
        return [];
    }
}

document.getElementById('searchInput').addEventListener('input', function() {
    let searchValue = this.value.toLowerCase().trim();

    console.log(searchValue);
});

function searchPokemon(searchValue, allPokemon) {
    let filteredPokemon = allPokemon.filter(function(pokemon) {
        return pokemon.name.includes(searchValue);
    });

    return filteredPokemon;
}