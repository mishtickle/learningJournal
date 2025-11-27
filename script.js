document.addEventListener('click', function(e) {
    if (e.target.dataset.action === "open-new-journey"){
        window.open("./newjourney.html")
    } 
    if (e.target.dataset.action === "about"){
        let newWindow = window.open("./about.html")
    }
})    



let mainPost = document.querySelector('.moreDiv')
if (mainPost){
    let link = document.createElement('a')
    link.classList.add('styleLink')
    link.href= "#"
    link.textContent = "View More"
    let styleLink = document.querySelectorAll('.main-page')
    if (!document.querySelector('.main-page').style.display){
        mainPost.appendChild(link);
    }

    link.addEventListener('click', (e) => {
        e.preventDefault()
        styleLink.forEach(element => {
            element.style.display = 'block'
        })
        link.style.display="none"
    })
}


