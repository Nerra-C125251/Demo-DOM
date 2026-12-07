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