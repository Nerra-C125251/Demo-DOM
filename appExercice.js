/*--------Exercice 4--------*/

//Crée 3 divs avec la classe donnant un carré sans fond et à rebord
//Crée la classe du carré
//Récupérer l'élément carré
let squares = document.querySelectorAll(".div")
console.log(squares)
//Poser un micro pour entendre le click
    //Mettre l'element en vert si il est transparent et si il est vert le rendre transparent

//Et pour chacun des carrés
squares.forEach(square=>{
    //Je met un micro pour entendre le click
    square.addEventListener("click",()=>{
        //je récupère le fait que l'item est selectionnée
        let selection = document.querySelector(".bg-green")
        //si c'est selectionné
        if (selection){
           //alors je lui enlève le bg-green
        selection.classList.remove("bg-green") 
        }
        // a cette etape div représente la div sur laquelle j'ai cliqué
        square.classList.toggle("bg-green")
    })
})
/*----------------------------*/


/*--------Exercice 5--------*/

//récupérer l'élément header
let header= document.querySelector("header")
console.log(header)
//récupérer l'élément Hero
let Hero =document.querySelector(".bg-hero")

//j'écoute le scroll
window.addEventListener("scroll",()=>{
    //console.log("J'ai scrollé")
    //Si la donné de scroll est supérieur à la donné de la longueur du hero
if (window.scrollY > Hero.clientHeight){
    //alors rajouter la classe background color au header
    header.classList.add("bg-black")
    //retirer la classe bg-gris au menu
    laterale.classList.remove("bg-gris")
    //le remplace par la classe bg-black au menu
    laterale.classList.add("bg-black")
    //sinon
}else{
    //retire la classe bg-black au header
    header.classList.remove("bg-black")
    //retire la classe bg-black au menu
     laterale.classList.remove("bg-black")
     //rajoute la classe bg-gris au menu
     laterale.classList.add("bg-gris")
}
})
/*----------------------------*/

/*--------Exercice 6--------*/
//récupérer l'élément burger
let burger=document.getElementById("burger")
//récupérer l'élément latéral
let laterale=document.querySelector(".laterale")

//mettre un micro pour savoir quand on click
//quand je click
burger.addEventListener("click",()=>{
    //je rajotue la classe laterale-opened
    laterale.classList.toggle("laterale-opened")
    //et si la variable laterale contient la classe laterale-opened
    if (laterale.classList.contains("laterale-opened")) {
        //alors l'icone burger change pour une croix
    burger.innerHTML = '<i class="ph ph-x"></i>';
    //Sinon:
  } else {
        //L'icone reprend la forme de la liste burger
    burger.innerHTML = '<i class="ph ph-list"></i>';
  }
})
/*----------------------------*/

/*--------Exercice 7--------*/
//Une fonction qui permet d'ouvrir une zone d'acordéon en refermant ceux qui sont ouvert

//je regroupe mes trois cards en 3 boites:
let bloc1 = document.getElementById("box1")
let bloc2 = document.getElementById("box2")
let bloc3 = document.getElementById("box3")

//puis je récupère les donnés 3 check-box
let carre1 = bloc1.querySelector(".petitcarre")
let carre2 = bloc2.querySelector(".petitcarre")
let carre3 = bloc3.querySelector(".petitcarre")
//ensuite je récupère les donnés des 3 cards
let card1 = bloc1.querySelector(".card")
let card2 = bloc2.querySelector(".card")
let card3 = bloc3.querySelector(".card")

/*---------ETAPE 1---------------------
//pour tous les pairs
pair.forEach((pairs) => {
// on définie la position de carre et card
  let carre = paire[0];
  let card = paire[1];
//on met un micro pour entendre le click sur le carre
  carre.addEventListener("click", () => {
    //au click je permet de mettre et retire à carre bg-green
    carre.classList.toggle("bg-green");
    //et je permet de mettre et retire à card card-opened.
    card.classList.toggle("card-opened");
  });
});
--------------------------------------*/

//Je fais un tableau de pairs.
let pairs=[[carre1,card1],[carre2,card2],[carre3,card3]]

//Pour toute les pairs
pairs.forEach((pair) => {
//je définie la position de chaque élément carre/card > pair[0]/pair[1]
  let carre = pair[0]
  let card = pair[1]
//je met un micro pour entendre le click sur le carre
  carre.addEventListener("click", () => {
    //je récupère la donné si la card contient la class card-opened
    let etaitOuvert = card.classList.contains("card-opened")

    // 1. On referme toutes les paires et on enlève le vert
    //pour chaque autre pair
    pairs.forEach((autrePair) => {
        //on retire bg-green à l'autre pair en position 0=au carré
      autrePair[0].classList.remove("bg-green")
        // on retire "card-opened" à l'autre pair en position 0=à la card
      autrePair[1].classList.remove("card-opened")
    })

    // 2. Si la paire cliquée n'était pas déjà ouverte, on l'ouvre
    //si pas ouvert
    if (!etaitOuvert) {
    //alors on ajoute bg-green au carré
      carre.classList.add("bg-green")
    //et on ajoute card-opened à card
      card.classList.add("card-opened")
    }
  })
})

/*-------Tout plein de bidouillage-------
//je récupére les donnés .card
let cards=document.querySelectorAll(".card")
//je récupère les données .petitcarre
let carres=document.querySelectorAll(".petitcarre")

//pour tout les petits carrés
carres.forEach(carre => {
    //j'écoute le click
  carre.addEventListener("click", () => {
    //je récupère la donné de selection
    let selection2 = document.querySelector(".bg-green")
    //et j'ajoute la classe bg-green
    carre.classList.toggle("bg-green");
//pour tout les cards
    cards.forEach((card) => {
        //j'ajoute la classe card-opened à chaque card si la coche est verte
     if(selection2){
        card.classList.add("card-opened")
     }else{
        card.classList.toggle("card-opened")
     }
    })
  })
})

carre1.forEach(carre=>{
carre.addEventListener("click", () => {
    let selection2 = document.querySelector(".bg-green")
    if (selection2){
  selection2.classList.remove("bg-green")
  card1.classList.toggle("card-opened")
    }
})
})

carre2.addEventListener("click", () => {
  carre2.classList.toggle("bg-green")
  card2.classList.toggle("card-opened")
})

carre3.addEventListener("click", () => {
  carre3.classList.toggle("bg-green")
  card3.classList.toggle("card-opened")
})
----------------------------------------*/