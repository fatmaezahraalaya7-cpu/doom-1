// PLUS BUTTONS
var plusBtns = document.querySelectorAll(".fa-plus-circle");

plusBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
        var quantity = btn.nextElementSibling;
        quantity.innerText++;
        updateTotal();
    });
});


// MINUS BUTTONS
var minusBtns = document.querySelectorAll(".fa-minus-circle");

minusBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
        var quantity = btn.previousElementSibling;
        if (quantity.innerText > 0){
            quantity.innerText--;
            updateTotal();
        }
    });
});

//   TOTAL PRICE
function updateTotal(){
var prices = document.querySelectorAll(".unit-price");
var quantities =document.querySelectorAll(".quantity");
var total=0;
for (let i =0; i< prices.length; i++){
    var price = parseInt(prices[i].innerText);
    var quantity =parseInt( quantities[i].innerText);
    total += price * quantity;
}
document.querySelector(".total").innerText= total +" $";
}
// updateTotal();


//   TRASH BTN
var trashBtns = document.querySelectorAll(".fa-trash-alt");

trashBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
        var card = btn.closest(".card"); 
        var quantity = card.querySelector(".quantity");
        var title = card.querySelector(".card-title");
        var text = card.querySelector(".card-text");
        var img = card.querySelector("img");
        var price = card.querySelector(".unit-price");
        price.innerText = "";
        quantity.innerText ="";
        title.innerText = "";
        text.innerText = "";
        img.src = "";
        quantity.innerText ="";
        // btn.classList="";
        // card.element="";
                card.innerHTML = "";



        updateTotal();                           
    });
});

//   LIKE
var heartBtns = document.querySelectorAll(".fa-heart");

heartBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
        btn.classList.toggle("liked");
    });
});