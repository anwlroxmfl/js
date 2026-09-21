const title = document.querySelector("#title");

title.onclick = () => {
    title.classList.toggle("clicked");
}

const title = document.querySelector("#title");

title.onclick = () => {
    if (!title.classList.contains("clicked"))
        title.classList.add("clicked");

    else {
        title.classList.remove("clicked");
    }
}

const title = document.querySelector("#title");

title.onclick = () => {
    title.classList.add("clicked");

}

const title = document.querySelector("#title");

title.onclick = () => {
    title.classList.remove("clicked");

}

document.querySelector("#order-name").value

document.order.product.value
document.forms[0].elements

document.querySelector("#major").options.selectedIndex
document.querySelector("#major").selectedIndex

const selectMenu = document.querySelector("#major");

selectMenu.onchange = () => {
    let selectedText = selectMenu.options[selectMenu.selectedIndex].innerText
    alert(`[${selectedText}]를 선택했습니다`);
}

document.querySelectorAll("input[name = 'subject']:checked")

document.querySelector("input[name = 'food']:checked")

const selectMenu = document.querySelector("#major");