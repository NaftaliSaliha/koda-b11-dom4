const form = document.createElement("form")
const div = document.createElement("div")

form.appendChild(div)

function labelDiv(text, id) {
    const label = document.createElement("label")
    label.textContent = text

    if (id) {
        label.setAttribute("for", id)
    }
    div.appendChild(label)
    const div2 = document.createElement("div")
    div.appendChild(div2)

    return div2
}

function input(cb, type, id, name) {
    const parent = cb()
    const input = document.createElement("input")

    input.setAttribute("type", type)
    input.setAttribute("id", id)
    input.setAttribute("name", name)

    parent.appendChild(input)
}

function radio(cb, options, name) {
    const parent = cb()

    options.forEach(option => {
        const input = document.createElement("input")
        input.setAttribute("type", "radio")
        input.setAttribute("id", option.id)
        input.setAttribute("name", name)
        input.setAttribute("value", option.value)

        parent.appendChild(input)

        const label = document.createElement("label")
        label.textContent = option.text
        label.setAttribute("for", option.id)

        parent.appendChild(label)
    })
}

function checkbox(cb, options, name) {
    const parent = cb()

    options.forEach(option => {
        const div2 = document.createElement("div")
        parent.appendChild(div2)

        const input = document.createElement("input")
        input.setAttribute("type", "checkbox")
        input.setAttribute("id", option.id)
        input.setAttribute("name", name)
        input.setAttribute("value", option.value)

        div2.appendChild(input)

        const label = document.createElement("label")
        label.textContent = option.text
        label.setAttribute("for", option.id)

        div2.appendChild(label)
    })
}

function button(type, text) {
    const div2 = document.createElement("div")
    div.appendChild(div2)

    type.forEach((type, i) => {
        const button = document.createElement("button")
        button.setAttribute("type", type[i])
        button.textContent = text[i]
        div.appendChild(button)
    })
}

input(function () {
    return labelDiv("Siapa nama anda?", "name")
}, "text", "name", "name")

input(function () {
    return labelDiv("Berapa umur anda?", "age")
}, "number", "age", "age")

radio(function () {
    return labelDiv("Apa jenis kelamin anda?")
}, [
    { id: "gender1", value: "Laki-Laki", text: "Laki-Laki" },
    { id: "gender2", value: "Perempuan", text: "Perempuan" }
], "gender")

checkbox(function () {
    return labelDiv("Jika anda perokok, rokok apa yang anda pernah coba?")
}, [
    { id: "gudang-garam", value: "Gudang Garam Filter", text: "Gudang Garam Filter" },
    { id: "lucky-strike", value: "Lucky Strike", text: "Lucky Strike" },
    { id: "marlboro", value: "Marlboro", text: "Marlboro" },
    { id: "esse", value: "Esse", text: "Esse" }
], "smoker")

button(["submit", "reset"], ["Submit", "Reset"])

document.body.prepend(form)