const URL = "https://v1.appbackend.io/v1/rows/yPLZPmLwiLWt"

async function getData(URL) {
    const res = await fetch(URL);
    const data = await res.json()
    return data
}

async function main() {
    const todos = await getData(URL) // data: { data: [] } || undefined.data

    if (todos.data.length === 0) {
        const info = document.createElement("h1")
        info.textContent = "No todos found"
        document.body.append(info)
        return
    }

    todos.data.forEach((todo)=>{
        const todoContainer = document.createElement("div")
        const titleContainer = document.createElement("h3")
        const contentContainer = document.createElement("p")

        titleContainer.textContent = todo.title
        contentContainer.textContent = todo.content
        todoContainer.append(titleContainer, contentContainer)

        document.body.append(todoContainer)
    })

}

main()

const titleInput = document.getElementById("title")
const contentInput = document.getElementById("content")
const submitButton = document.getElementById("submit")

submitButton.addEventListener("click", async () => {
    const titleValue = titleInput.value
    const contentValue = contentInput.value

    await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify([{ title: titleValue, content: contentValue }])
    })

    window.location.reload()
})