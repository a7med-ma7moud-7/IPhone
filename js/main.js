let icon = document.querySelector('.iconss');
let img = document.querySelector('.img');
let container = document.querySelector('.container');


function phones(phone){
    img.src = phone;
}
function colors(color){
    container.style.background = color;
}

// icon.onclick = function(){
//     for (let i = 0; i < 5; i++){
//     let a = icon.getAttribute('src');
//     img.src = a;}
// }
