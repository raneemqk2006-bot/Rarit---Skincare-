const price=document.getElementById("price")
const counterText=document.getElementById("counter")
const add=document.querySelector("#add")
const minus=document.querySelector("#minus")
const container=document.querySelector(".container")



let counter = 0;

    add.addEventListener("click", () => {
        counter ++;
        counterText.textContent =counter
        console.log(counter);

    })
    minus.addEventListener("click",() => {
        if(counter>0){
            counter--;
            counterText.textContent=counter;
        }
        console.log(counter);
    })
    