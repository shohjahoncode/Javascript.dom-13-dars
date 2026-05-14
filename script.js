const startbtn = document.querySelector(".start_btn")
const restartbtn = document.querySelector(".restart_btn")
const timertext = document.querySelector("h1")
let t = 5
let timer = null
startbtn.addEventListener("click", () => {
    if (timer !== null) return

    timer = setInterval(() => {
        t--
        timertext.textContent = t
    }, 1000)

    setTimeout(() => {
        timertext.textContent = "Vaqt tugadi"
        timertext.style.color = "red"
        clearInterval(timer)
    }, 5000)
})
restartbtn.addEventListener("click", () => {
    t = 5
    timertext.textContent = t
    timertext.style.color = "black"
    timer = null
})
