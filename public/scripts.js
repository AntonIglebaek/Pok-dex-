const searchInput = document.querySelector('#searchInput');
const pokemon = document.querySelector('#pokemon')



async function setupPage (){

    const response = await fetch("https://pokeapi.co/api/v2/pokemon-species?limit=100000&offset=0"); //gets all pokemon
    const allPokemon = await response.json(); //converts to json

    for (let i = 0; i < allPokemon.count; i++){ //for each pokemon

        const aosDiv = document.createElement('div');
        aosDiv.setAttribute('data-aos', 'fade-up');
        aosDiv.setAttribute('data-aos-delay', '0');
        aosDiv.classList.add('aosDiv')
        pokemon.append(aosDiv)

        const currentPokemonDiv = document.createElement('div'); //create the div where the pokemon goes
        currentPokemonDiv.classList.add("currentPokemonDiv");
        aosDiv.append(currentPokemonDiv);
        currentPokemonDiv.addEventListener('click', handleCardClick);

        const currentPokemonImage = document.createElement('img'); //create image element
        currentPokemonImage.loading = "lazy"
        currentPokemonImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${i + 1}.png`
        currentPokemonImage.classList.add("currentPokemonImage")
        currentPokemonDiv.append(currentPokemonImage);

        const currentPokemonText = document.createElement('p'); //create text element
        currentPokemonText.textContent = allPokemon.results[i].name;
        currentPokemonText.classList.add("currentPokemonText")
        currentPokemonDiv.append(currentPokemonText);

        const currentPokemonNumber = document.createElement('p'); //create pokedex number element
        currentPokemonNumber.textContent = "#" + String(i + 1).padStart(4, "0");
        currentPokemonNumber.classList.add("currentPokemonNumber")
        currentPokemonDiv.append(currentPokemonNumber);
    }

    AOS.init({
        duration: 500,
        offset: 0,
        once: true,
    });
}


setupPage();


searchInput.addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.currentPokemonDiv');

    cards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();
        card.parentElement.classList.toggle('hidden', !cardText.includes(query));

        card.parentElement.classList.remove('aos-animate');
    });
    AOS.refreshHard();
});


function handleCardClick(){
    
}