/*--------Exercice 4--------*/

//Crée 3 divs avec la classe donnant un carré sans fond et à rebord
//Crée la classe du carré
//Récupérer l'élément carré
let squares = document.querySelectorAll(".div")
console.log(squares)
//Poser un micro pour entendre le click
    //Mettre l'element en vert si il est transparent et si il est vert le rendre transparent

//Et pour chacun des carrés je met un micro
squares.forEach(square=>{
    square.addEventListener("click",()=>{
        //si il y en a deja une qui a la classe bg-green:
        let selection = document.querySelector(".bg-green")
        if (selection){
           //je lui enlève
        selection.classList.remove("bg-green") 
        }
        //square représente le carré sur lequel j'ai cliqué
        square.classList.toggle("bg-green")
        console.log(square)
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
    //Si la donné de scroll est au dessu de 549
if (window.scrollY > Hero.clientHeight){
    //alors rajouter la classe background color au header
    header.classList.add("bg-black")
    //sinon je retire
}else{
    header.classList.remove("bg-black")
}
})

/*--------Exercice 6--------*/
//récupérer l'élément burger
let burger=document.querySelector(".ph")
//mettre un micro pour savoir quand on click
burger.addEventListener("click",()=>{
    burger.classList.toggle("textcolor")
    let selection2=document.querySelector("textcolor")
    if(selection2){
        //alors on ouvre un menu
        //et une croix apparait
        burger.innerHTML=`<i class="ph ph-x"></i>`
    }else{
        //alors il se referme
    }
})