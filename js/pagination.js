const PETS_LIST_CONTAINER = document.querySelector('.pets-list');
const PETS_LIST = [];
const BTN_NEXT = document.querySelector('.paginator__right');
const BTN_PREV = document.querySelector('.paginator__left');
const BTN_FIRST = document.querySelector('.paginator__left-last');
const BTN_LAST = document.querySelector('.paginator__right-last');
const CURRENT_PAGE_CONTAINER = document.querySelector('.paginator__current-num');

const ITEMS_COUNT = 48;

var cardCount = 8;
var pageCount = 6;
var currentPage = 1;

var GENERATED_PETS_LIST = [];
var sixList = [];
var eightList = [];
var generatedList = [];


//functions
const getPetsFromFile = () => {
    fetch('../../public/pets.json')
    .then(response => response.json())
    .then((jsonData) => {
        let petsList = Array.from(jsonData);
        setIdToPetsArray(petsList);
        getList();
        cardCount = getCardCount();
        pageCount = ITEMS_COUNT / cardCount;
        setNavigation();
        drawCards(currentPage);
    });
}

const setIdToPetsArray = (petsList) => {
    for (let i = 0; i < petsList.length; i++) {
        petsList[i]['id'] = i;
        PETS_LIST.push(petsList[i]);
    }
}

const getCardCount = () => {
    let cardCount = 8;
    const bodyWidth = document.body.clientWidth;
    if (bodyWidth > 1250) {
        cardCount = 8;
    } else if (bodyWidth > 650) {
        cardCount = 6;
    }  else {
        cardCount = 3;
    }
    
    console.log('card count = ' + cardCount);
    return cardCount;
}

const getPageCount = () => {
    let pageCount = ITEMS_COUNT / cardCount;
    return pageCount;
}

const generateCard = (pet) => {
    let card = document.createElement('li');
    card.className = 'pets-list__item';
    card.dataset.id = pet.id;
    card.onclick = () => {
        openPopup(pet);
    }

    let img = document.createElement('img');
    img.className = 'pets-list__img';
    img.src = pet.img;
    img.alt = pet.name;
    card.appendChild(img);

    let name = document.createElement('p');
    name.innerText = pet.name;
    card.appendChild(name);

    let btn = document.createElement('button');
    let cl = btn.classList;
    cl.add.apply(cl, ['button', 'button-transperented', 'pets-list__btn']);
    btn.innerText = 'Learn more';
    card.appendChild(btn);

    return card;
}

const getRandomIndex = (length) => {
    return Math.floor(Math.random() * length); 
}

const getRandomItem = () => {
    let randomIndex = getRandomIndex(PETS_LIST.length);
    let pet =  PETS_LIST[randomIndex];

    if (!includePet(pet, sixList) && !includePet(pet, eightList)) {
        sixList.push(pet);
        eightList.push(pet);

        if (sixList.length == 6) {
            sixList = [];
        }

        if (eightList.length == 8) {
            eightList = [];
        }

        GENERATED_PETS_LIST.push(pet);
        return;

    } else {
        getRandomItem();
    }
}

const getList = () => {
    let pet;
    
    for (let i = 0; i < ITEMS_COUNT; i++) {
        pet = getRandomItem();
    }
}


const includePet = (pet, petsList ) => {
    let isIncluded = false;
    petsList.forEach((item) => {
        if (item['id'] == pet['id']) {
            isIncluded = true;
        }
    });

    return isIncluded;
}

const drawCards = (page) => {
    PETS_LIST_CONTAINER.replaceChildren();
    let startIndex = (page - 1) * cardCount;

    for (let i = startIndex; i < (startIndex + cardCount); i++) {
        let card =  generateCard(GENERATED_PETS_LIST[i]);
        PETS_LIST_CONTAINER.appendChild(card);
    }

    CURRENT_PAGE_CONTAINER.innerText = page;
}

const setNavigation = () => {
    if (currentPage == pageCount) {
        BTN_NEXT.classList.add('paginator__item-inactive');
        BTN_LAST.classList.add('paginator__item-inactive');
    } else {
        BTN_NEXT.classList.remove('paginator__item-inactive');
        BTN_LAST.classList.remove('paginator__item-inactive');
    }

    if (currentPage == 1) {
        BTN_FIRST.classList.add('paginator__item-inactive');
        BTN_PREV.classList.add('paginator__item-inactive');
    } else {
        BTN_FIRST.classList.remove('paginator__item-inactive');
        BTN_PREV.classList.remove('paginator__item-inactive');
    }
}

//main part
getPetsFromFile();

BTN_NEXT.addEventListener('click', () => {
    currentPage++;
    drawCards(currentPage);
    
    BTN_FIRST.classList.remove('paginator__item-inactive');
    BTN_PREV.classList.remove('paginator__item-inactive');

    if (currentPage == pageCount) {
        BTN_NEXT.classList.add('paginator__item-inactive');
        BTN_LAST.classList.add('paginator__item-inactive');
    }
})

BTN_PREV.addEventListener('click', () => {
    currentPage--;
    drawCards(currentPage);

    BTN_NEXT.classList.remove('paginator__item-inactive');
    BTN_LAST.classList.remove('paginator__item-inactive');

    if (currentPage == 1) {
        BTN_PREV.classList.add('paginator__item-inactive');
        BTN_FIRST.classList.add('paginator__item-inactive');
    }
})

BTN_FIRST.addEventListener('click', () => {
    currentPage = 1;
    drawCards(currentPage);

    BTN_NEXT.classList.remove('paginator__item-inactive');
    BTN_LAST.classList.remove('paginator__item-inactive');

    BTN_FIRST.classList.add('paginator__item-inactive');
    BTN_PREV.classList.add('paginator__item-inactive');
})

BTN_LAST.addEventListener('click', () => {
    currentPage = pageCount;
    drawCards(currentPage);

    BTN_FIRST.classList.remove('paginator__item-inactive');
    BTN_PREV.classList.remove('paginator__item-inactive');

    BTN_LAST.classList.add('paginator__item-inactive');
    BTN_NEXT.classList.add('paginator__item-inactive');    
})

window.addEventListener("resize", function(event) {
    let prevCardCount = cardCount;
    cardCount = getCardCount();
    //setSliderWidth();

    if (prevCardCount != cardCount) {
        //drawSlider();
        pageCount = ITEMS_COUNT / cardCount;
        if (currentPage > pageCount) {
            currentPage = pageCount;
        }
        setNavigation();
        drawCards(currentPage);
    }
});