const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const container = document.getElementById('charactersContainer');
const loading = document.getElementById('loading');

function toggleLoading(show){
    loading.style.display = show ? 'block' : 'none';
}

function createCharacterCard(character){
    const card = document.createElement('div');
    card.className = 'character-card';

    const img = document.createElement('img');
    img.src = character.image;

    const name = document.createElement('div');
    name.className = 'character-name';
    name.textContent = character.name;
    name.style.color = character.status === "Dead" ? "red" : character.status === "Alive" ? "green" : "black";

    const status = document.createElement('div');
    status.className = 'character-status';
    status.textContent = `Status: ${character.status}`;

    const species = document.createElement('div');
    species.className = 'character-species';
    species.textContent = `Species: ${character.species}`;

    card.append(img, name, status, species);

    return card;
}

async function fetchCharacters(name=""){
    toggleLoading(true);
    container.innerHTML = "";

    let url = "https://rickandmortyapi.com/api/character";
    if(name) url += `/?name=${name}`;

    try{
        const response = await fetch(url);
        if(!response.ok) throw new Error();

        const data = await response.json();
        data.results.forEach(character => {
            container.appendChild(createCharacterCard(character));
        });

    }catch{
        container.textContent = "No characters found!";
    }finally{
        toggleLoading(false);
    }
}


fetchCharacters();


searchBtn.addEventListener('click', () => {
    const name = searchInput.value.trim();
    fetchCharacters(name);
});