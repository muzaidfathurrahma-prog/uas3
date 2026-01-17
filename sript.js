const form = document.getElementById("quizForm")
const result = document.getElementById("result")
const resetBtn = document.getElementById("resetBtn")

form.addEventListener("submit", e => {
    e.preventDefault()
    let score = 0
    const data = new FormData(form)

    for (let value of data.values()) {
        score += Number(value)
    }

    let status = score >= 70 ? "LULUS" : "TIDAK LULUS"
    result.textContent = "Skor: " + score + " - " + status
    resetBtn.classList.remove("hidden")
})

resetBtn.addEventListener("click", () => {
    form.reset()
    result.textContent = ""
    resetBtn.classList.add("hidden")
})
