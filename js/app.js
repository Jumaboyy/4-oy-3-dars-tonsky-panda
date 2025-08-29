const elImg = document.getElementById('imgid')

const elKursor = document.getElementById('kursorid')

document.addEventListener("mousemove", (evt)=>{
    elKursor.style.cssText =`
        left: ${evt.clientX}px;
        top: ${evt.clientY}px;

    `
})


document.querySelectorAll(".btn").forEach((el)=>{
    el.addEventListener("click", (e)=>{
        elImg.src =`/img/${e.target.innerText}.png`
    })
})