const PETS_LIST_ACTIVE = document.querySelector('.pets-list.active-items');
const PETS_LIST_PREV = document.querySelector('.pets-list.prev-items');
const PETS_LIST_NEXT = document.querySelector('.pets-list.next-items');
const SLIDER_WRAPPER = document.querySelector('.slider-wrapper');
const SLIDER = document.querySelector('.slider');
const PREV_BTN = document.querySelector('.arrow-left__btn');
const NEXT_BTN = document.querySelector('.arrow-right__btn');

const PETS_LIST = [];

let prevPetsList = [];
let activePetsList = [];
let nextPetsList = [];

let cardCount = 3;
let randomIndex = 0;

//functions 
const getPetsFromFile = () => {
    fetch('../../public/pets.json')
    .then(response => response.json())
    .then((jsonData) => {
        let petsList = Array.from(jsonData);
        setIdToPetsArray(petsList);
        drawSlider();
    });
}

const setIdToPetsArray = (petsList) => {
    for (let i = 0; i < petsList.length; i++) {
        petsList[i]['id'] = i;
        PETS_LIST.push(petsList[i]);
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

const getRandomIndex = (length) => {
    return Math.floor(Math.random() * length); 
}

const getRandomItem = (newPetsList) => {
    randomIndex = getRandomIndex(PETS_LIST.length)

    if (!includePet(PETS_LIST[randomIndex], activePetsList) && 
            !includePet(PETS_LIST[randomIndex], newPetsList)) {
        console.log(PETS_LIST[randomIndex]);
        newPetsList.push(PETS_LIST[randomIndex]);
    } else {
        getRandomItem(newPetsList, PETS_LIST);
    }
}

const generatePetsList = (cardCount) => {
    let newPetsList = [];
    for (let i = 0; i < cardCount; i++) {
        getRandomItem(newPetsList);
    }   

    return newPetsList;
}

const getCardCount = () => {
    let cardCount = 3;
    const bodyWidth = document.body.clientWidth;
    if (bodyWidth > 1065) {
        cardCount = 3;
    } else if (bodyWidth > 727) {
        cardCount = 2;
    }  else {
        cardCount = 1;
    }
    
    console.log('card count = ' + cardCount);
    return cardCount;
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

const drawCards = (parent, petsList) => {
    parent.replaceChildren();

    for (let i = 0; i < cardCount; i++) {
    let card =  generateCard(petsList[i]);
    parent.appendChild(card);
    }
}

const getSliderWidth = () => {
    var positionInfo = PETS_LIST_ACTIVE.getBoundingClientRect();
    var width = positionInfo.width;
    return width;
}

const getSliderGapWidth = () => {
    let items = PETS_LIST_ACTIVE.children;
    let gap = 40;
    if (items.length > 1) {
        let firstItem = items[0];
        let secondItem = items[1];

        let firstItemPos = firstItem.offsetLeft + firstItem.getBoundingClientRect().width;
        let secondItemPos = secondItem.offsetLeft;

        gap = secondItemPos - firstItemPos;
    }

    return gap;
}

const setSliderWidth = () => {
    let width = getSliderWidth();
    let gap = getSliderGapWidth();
    let offset = width + gap;
    let negativeWidth = offset * (-1);
    let doubleNegativeWidth = negativeWidth * 2;

    document.documentElement.style
    .setProperty('--space-lists', gap + 'px');
    document.documentElement.style
    .setProperty('--slider-width', width + 'px');
    document.documentElement.style
    .setProperty('--slider-start-animation', negativeWidth + 'px');
    document.documentElement.style
    .setProperty('--slider-end-animation', doubleNegativeWidth + 'px');
    document.documentElement.style
    .setProperty('--slider-offset', offset + 'px');
}

const getPrevCards = () => {
    SLIDER.classList.add('transition-left');

    PREV_BTN.removeEventListener('click', getPrevCards);
    NEXT_BTN.removeEventListener('click', getNextCards);
}

const getNextCards = () => {
    SLIDER.classList.add('transition-right');

    PREV_BTN.removeEventListener('click', getPrevCards);
    NEXT_BTN.removeEventListener('click', getNextCards);
}

const drawSlider = () => {
    cardCount = getCardCount();
    
    activePetsList = generatePetsList(cardCount)
    prevPetsList = generatePetsList(cardCount);
    nextPetsList = generatePetsList(cardCount);

    drawCards(PETS_LIST_ACTIVE, activePetsList);

    setSliderWidth();

    drawCards(PETS_LIST_PREV, prevPetsList);
    drawCards(PETS_LIST_NEXT, nextPetsList);
}

// main part
PREV_BTN.addEventListener('click', getPrevCards);
NEXT_BTN.addEventListener('click', getNextCards);

getPetsFromFile();

SLIDER.addEventListener('animationend', (animationEvent => {
    let changedList;
    let petsList = [];

    if (animationEvent.animationName === "move-left") {
        SLIDER.classList.remove('transition-left');
        changedList = PETS_LIST_PREV;
        PETS_LIST_NEXT.innerHTML = PETS_LIST_ACTIVE.innerHTML;
        PETS_LIST_ACTIVE.innerHTML = PETS_LIST_PREV.innerHTML; 

        nextPetsList = JSON.parse(JSON.stringify(activePetsList)); 
        activePetsList = JSON.parse(JSON.stringify(prevPetsList));

        petsList = generatePetsList(getCardCount());
        prevPetsList = JSON.parse(JSON.stringify(petsList));
    } else {
        SLIDER.classList.remove("transition-right");
        changedList = PETS_LIST_NEXT;
        PETS_LIST_PREV.innerHTML = PETS_LIST_ACTIVE.innerHTML;
        PETS_LIST_ACTIVE.innerHTML = PETS_LIST_NEXT.innerHTML;

        prevPetsList = JSON.parse(JSON.stringify(activePetsList));
        activePetsList = JSON.parse(JSON.stringify(nextPetsList));

        petsList = generatePetsList(getCardCount());
        nextPetsList = JSON.parse(JSON.stringify(petsList));
    }

    changedList.innerHTML = "";
    drawCards(changedList, petsList);

    PREV_BTN.addEventListener("click", getPrevCards);
    NEXT_BTN.addEventListener("click", getNextCards);

    let items = document.querySelectorAll('.pets-list__item');

    document.querySelectorAll('.pets-list__item').forEach(item => {
        item.addEventListener('click', () => {
            let petID = item.dataset.id;
            let petItem = PETS_LIST.find((item) => item.id == petID);
            openPopup(petItem);
        })
    })
}));

window.addEventListener("resize", function(event) {
    let prevCardCount = cardCount;
    cardCount = getCardCount();
    setSliderWidth();

    if (prevCardCount != cardCount) {
        drawSlider();
    }
});


