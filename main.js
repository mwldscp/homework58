fetch("https://rickandmortyapi.com/api/character/387")
.then(result => result.json())
.then(character => {
    document.getElementById("character-name").textContent = character.name;
    document.getElementById('character-img').src = character.image;
})
.catch(error => console.log(error))