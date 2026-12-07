//Récupérer un élément par son id : bouton par son id "bouton"
let monBouton = document.getElementById("bouton")
console.log(monBouton)

//On peut modifier le style css à la volet
monBouton.style.backgroundColor="black"
monBouton.style.color="white"

//javascript peut ajouter ou enlever des classes CSS a un élément.
let titre = document.getElementById("monTitre")
console.log(titre)

//ajoute la classe css 'titre' a mon h1
titre.classList.add("titre")

//on peut enlever une classe CSS a un élément:
titre.classList.remove("titre")

//enlever une classe si l'élément l'a déjà et la donner si il ne l'a pas:
titre.classList.toggle("titre")

//Une autre façon d'aller chercher dans le document:
//On peut utiliser le querySelector pour récupérer la première partie que la variable peut trouver et querySelectorAll pour tous les récupérer.
let paragraphes = document.querySelectorAll("p")
console.log(paragraphes)

//Exemple pour chacun des p, je lui donne la classe titre

paragraphes.forEach(p=>{
    p.classList.add("titre")
})

//récupère tous les éléments du DOM qui ont la classe titre
let elements= document.querySelectorAll(".titre")
console.log(elements)

//On peut changer le contenu d'un élément:
titre.innerHTML="Ceci est le titre changé par JS"


/*--------Exercice 2--------*/

//Faire une fonction qui lorsqe on l'appelle permet de cacher un élément dont l'id est passé en paramètre

//Rôle: cacher un element (en lui donnant une classe css)
//Paramètre: Id, l'id de l'élément que je veux cacher (string)
//Retour: Rien

function hideItem(id){
    //récupérer l'Id
    let balise= document.getElementById(id)
    //ajouter la classe d-none
    balise.classList.add("d-none")
}

//Rôle: Masque un élément si il est affiché et l'affiche si il est masqué
//Paramètre: id de l'élément en question
//Retour: Rien

function toggleItem(id){
    //va chercher l'element dans le document par son id
    let balise= document.getElementById(id)
    //donne la classe d-non si il l'a pas et on l'enlève si il l'a
    balise.classList.toggle("d-none")
}

//Poser un micro sur mon bouton et écouter le moment où l'utilisateur va cliquer dessus.

//lorsque je clique sur monBouton
monBouton.addEventListener("click",()=>{
    //j'affiche ou je masque mon titre
    toggleItem("monTitre")
})

/*---Exercice Sacha---*/
//1- Créer un bouton spécial pour ouvrir une popup
//2- Au clic sur le bouton une popup s'ouvre et dit:

//Chercher le bouton special dans le DOM
let MySpecial = document.getElementById("special")
//"Attention, derrière toi"
//Pose un micro:
MySpecial.addEventListener("click",()=>{
    alert("Attention, derrière toi !")
})

burger.addEventListener("click",()=>{
    burger.classList.toggle("textcolor")
    let selection2 = document.querySelector(".textcolor")
    //si il est selectionnée
    if(selection2){
        //alors ajouter la classe laterale-opened
        laterale.classList.toggle("laterale-opened")
        //changer l'élément burger en croix pour fermer
        burger.innerHTML='<i class="ph ph-x"></i'
    //sinon
    }else{
        burger.addEventListener("click",()=>{
            burger.classList.toggle("textcolor")
        })
        laterale.classList.remove("laterale-opened")
        burger.innerHTML='<i class="ph ph-list"></i>'
    }
})



