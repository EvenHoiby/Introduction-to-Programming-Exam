// Oppgave 1)
/* Det sto at div-en skulle flyttes 10 piksler i oppgave teksten men 20 piksler i HTML-en som er
gitt. Jeg valgte å gå med 10 som i oppgaveteksten*/

const moveRightBtn = document.getElementById("move-right-btn");
const moveLeftBtn = document.getElementById("move-left-btn");
const timesMovedSpan= document.getElementById("times-moved-span");
const boxDiv= document.getElementById("box-div");

let currentPosition = 0;
let clickAmount = 0;

moveRightBtn.innerText = "Flytt 10 piksler til høyre";
moveLeftBtn.innerText = "Flytt 10 piksler til venstre";

boxDiv.style.backgroundColor = "black";
boxDiv.style.width = "50px";
boxDiv.style.height = "50px";
boxDiv.style.position = "relative";

moveRightBtn.addEventListener("click", ()=>{
   currentPosition += 10;
   moveDiv();
});

moveLeftBtn .addEventListener("click", ()=>{
   currentPosition -= 10;
   moveDiv();
});

function moveDiv(){
   clickAmount++;
   boxDiv.style.left = `${currentPosition}px`;
   timesMovedSpan.innerText = clickAmount;
};

// Oppgave 2)
const visAlle = document.getElementById("visAlle");
const gameDisplay = document.getElementById("gameDisplay");

const games = [
   {title: "Fortnite", category: "Battle Royale", published: true},
   {title: "GTAVI", category: "Action / Open World", published: false},
   {title: "FIFA27", category: "Sport", published: false},
   {title: "Gran Turismo 7", category: "Racing", published: true}
];

visAlle.addEventListener("click", ()=>{
   gameDisplay.innerHTML = "";
   for(let i = 0; i < games.length; i++){
      const game = games[i];
      const box = document.createElement("div");
      const titleText = document.createElement("p");
      const categoryText = document.createElement("p");
      const publishedText = document.createElement("p");

      titleText.innerHTML = `<b>${game.title}</b>`;
      categoryText.innerText = `Kategori: ${game.category}`;
      if(game.published){
         publishedText.innerText = "Spillet er publisert!";
      }
      else{
         publishedText.innerText = "Spillet er ikke publisert enda!";
      }

      box.append(titleText, categoryText, publishedText);
      gameDisplay.append(box);
   }
});

// Oppgave 3)
const nameInput = document.getElementById("nameInput");
const typeInput = document.getElementById("typeInput");
const addBtn = document.getElementById("addBtn");
const status = document.getElementById("status");
const pokemonsDisplay = document.getElementById("pokemonsDisplay");

const pokemons = [];

addBtn.addEventListener("click", ()=>{
   if(nameInput.value === "" || typeInput.value === ""){
      status.innerText = "Du må fylle inn både navn og type!";
      status.style.color = "red";
   }
   else{
      pokemons.push({name: nameInput.value, type: typeInput.value});
      status.innerText = "Pokemon lagt til!";
      status.style.color = "green";
   }

   showPokemon();

   nameInput.value = "";
   typeInput.value = "";
});

function showPokemon(){
   pokemonsDisplay.innerHTML = "";
   for(let i = 0; i < pokemons.length; i++){
      const pokemon = pokemons[i];
      const box = document.createElement("div");
      const nameText = document.createElement("p");
      const typeText = document.createElement("p");

      nameText.innerHTML = `<b>${pokemon.name}</b>`;
      typeText.innerText = `Type: ${pokemon.type}`;

      box.append(nameText, typeText);
      pokemonsDisplay.append(box);
   }
};

/*
Oppgave 4)
Denne koden er en array med dyr og en funksjon som returnerer et av dyrene i arrayet basert på
2 verdier gitt. Til slutt er det en console.log som skriver ut til loggen, svaret på funksjonen der
value1 = 0 og value2 = 5. 

Funksjonen bruker en if statement til å sjekke om value1 er større eller er lik 0 og om value2 er 
mindre enn 5, begge må være true siden &&. Hvis begge er true så returnerer funksjonen dyret i 
arrayet på plassen til value1. Hvis en eller begge av disse er false vil den gå til else der 
funksjonen prøver å returnere dyret i posisjonen i arrayet til value2. 

For eksempel vil doSomething(1, 4) returnere Mouse siden value1 er større enn 0 og value2 er mindre 
enn 5 og da vises dyret i posisjon 1 i arrayer som er Mouse. Grunnen til at det er mouse og ikke 
Cat som er 1 selv om at Cat er først er fordi array starter alltid på 0. 

Derfor ville eksempelet gitt med "console.log(doSomething(0, 5));" skrive ut undefined. Value1 er 
lik 0 så den er true men value2 er ikke mindre enn 5 så da går den over til else og prøver å vise 
dyret i posisjonen til value2 i arrayet som er 5. Arrayet har bare 5 dyr i seg så Cat er 0 og den 
siste i arrayet, Parrot er 4. Det er ingenting i posisjon 5 i arrayet og man vil da få undefined
skrevet ut til log.
*/