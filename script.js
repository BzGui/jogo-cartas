fetch('./cards.json').then(
function(u){ return u.json();}
).then(
function(json){
data_function(json); //calling and passing json to another function data_function
}
)

var url_string = window.location.href
var m = new URL(url_string).searchParams.get("m")

//another functions
function data_function(data){
    if(m){
        createCards(data.cardTexts.m[Math.floor(Math.random() * 8)].text, "card1")
        createCards(data.cardTexts.m[Math.floor(Math.random() * 8)].text, "card2")
        createCards(data.cardTexts.m[Math.floor(Math.random() * 8)].text, "card3")
        createCards(data.cardTexts.m[Math.floor(Math.random() * 8)].text, "card4")
        document.querySelector('.loader').classList.toggle('hidden')
        document.querySelector('#m').checked = true
    }else{
        createCards(data.cardTexts.f[Math.floor(Math.random() * 8)].text, "card1")
        createCards(data.cardTexts.f[Math.floor(Math.random() * 8)].text, "card2")
        createCards(data.cardTexts.f[Math.floor(Math.random() * 8)].text, "card3")
        createCards(data.cardTexts.f[Math.floor(Math.random() * 8)].text, "card4")
        document.querySelector('.loader').classList.toggle('hidden')
    }
    addCardListener()

}

function createCards(text, id){
    const cardsContainer = document.querySelector('.cards-container')
    let card = document.createElement('div')
    card.classList.add('card')
    card.id = id

    let cardInner = document.createElement('div')
    cardInner.classList.add('card-inner')

    let cardBack = document.createElement('div')
    cardBack.classList.add('card-back')

    let image = document.createElement('img')
    image.src = 'card-back.png'

    let cardFront = document.createElement('div')
    cardFront.classList.add('card-front')
    cardFront.innerHTML = `<p>${text}</p>`

    cardBack.appendChild(image)
    cardInner.appendChild(cardFront)
    cardInner.appendChild(cardBack)
    card.appendChild(cardInner)
    cardsContainer.appendChild(card)
}

function addCardListener() {
    const cards = document.getElementsByClassName('card')

    for (var element of cards){
        element.addEventListener("click", click)
    }
}

function click(){
    this.classList.toggle('selected')
    this.id = ""

    const cards = document.getElementsByClassName('card')
    for (var element of cards){
        element.removeEventListener("click", click)
    }
}