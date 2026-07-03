function openLink(url){

window.open(url,"_blank");

}

const search=document.getElementById("search");

search.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let name=card.dataset.name;

if(name.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});