window.addEventListener("DOMContentLoaded" , function () {
    let btn = this.document.getElementById("btn");
    let text = this.document.getElementById("text");
    let box = this.document.querySelector(".box");
    const tasklist = ()=> {

        let divhtml = this.document.createElement("div");
        box.appendChild(divhtml);
        divhtml.style.display = "flex";
        divhtml.style.justifyContent = "center";
        divhtml.style.alignItems = "center";
        divhtml.style.gap = "1rem";
        divhtml.style.marginBottom = "1rem";

        let checkbox = this.document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = "checkbox";
        divhtml.appendChild(checkbox);

        let list = this.document.createElement("h4");
        let textlist = this.document.createTextNode(text.value);
        divhtml.appendChild(list);
        list.appendChild(textlist);
        list.style.fontSize = "25px";
        checkbox.addEventListener("change" , function () {
            if (this.checked) {
                list.style.textDecoration = "line-through";
                list.style.color = "lightgrey";
                checkbox.style.backgroundColor = "lightgrey";
            } else {
                list.style.textDecoration = "none";
                list.style.color = "aliceblue";
            }
        })
        let buttonlist = this.document.createElement("button");
        let textbtn = this.document.createTextNode("Delete");
        divhtml.appendChild(buttonlist);
        buttonlist.appendChild(textbtn);
        buttonlist.style.padding = "10px";
        buttonlist.style.width = "5rem";
        buttonlist.style.fontSize = "16px";
        buttonlist.style.fontWeight = "bold";
        buttonlist.style.borderRadius = "0.5rem";
        buttonlist.style.border = "none";
        buttonlist.style.color = "#212621e3";
        buttonlist.style.background = "#adffbe";
        buttonlist.style.cursor = "pointer";

        buttonlist.onclick = ()=> {
            divhtml.style.display = "none";
        }
    }
    btn.onclick = ()=> {
        tasklist();
    }
});