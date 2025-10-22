

let hoverImg = document.querySelector('#icon-hover')
let imgHoverOver = document.querySelector('.preview-img')
                .addEventListener("mouseover", () =>(hoverImg).style.display = 'block')
let imgHoverOut = document.querySelector('.preview-img')
                .addEventListener("mouseout", () =>(hoverImg).style.display = 'none')
console.log(imgHoverOut)
