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