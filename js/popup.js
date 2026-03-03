
const BODY = document.querySelector('body');
const OVERLAY = document.querySelector('.overlay');

var wrapper = document.createElement('div');
wrapper.className = 'pet-information-wrapper';

const closePopup = () => {
    if (body.classList.contains('overlay-active')) {
        body.classList.remove('overlay-active');
    }
    if (document.querySelector('.pet-information-wrapper')) {
    body.removeChild(wrapper);
    wrapper.replaceChildren();
    }
}

const openPopup = (pet) => {
    body.appendChild(createPopup(pet));
    body.classList.add('overlay-active');
}

const createPopup = (pet) => {
    let btnCloseContainer = document.createElement('div');
    btnCloseContainer.className = 'pet-information__btn-close';

    // let btnClose = document.createElement('object');
    // btnClose.type = 'image/svg+xml';
    // btnClose.data = '../../assets/icons/modal_close_button.svg';
    // btnClose.className = 'btn-close';
    // btnCloseContainer.appendChild(btnClose);

    btnCloseContainer.addEventListener('click', () => {
        closePopup()});
    
    let btnCloseClickableLayer = document.createElement('div');
    btnCloseClickableLayer.className = 'pet-information__btn-close-clickable';
    btnCloseContainer.appendChild(btnCloseClickableLayer);

    wrapper.appendChild(btnCloseContainer);

    let petInformation = document.createElement('div');
    petInformation.className = 'pet-information';
    wrapper.appendChild(petInformation);

    let img = document.createElement('img');
    img.className = 'pet-information__img';
    img.src = pet.img;
    img.alt = pet.name;
    petInformation.appendChild(img);

    // let imgWrapper = document.createElement('div');
    // imgWrapper.className = 'pet-information__img-wrapper';
    // imgWrapper.style.backgroundImage = 'url(' + pet.img + ')';
    // petInformation.appendChild(imgWrapper);

    let petInformationContent = document.createElement('div');
    petInformationContent.className = 'pet-information__content';
    petInformation.appendChild(petInformationContent);

    let name = document.createElement('h3');
    name.className = 'pet-information__name';
    name.innerText = pet.name;
    petInformationContent.appendChild(name);

    let type = document.createElement('p');
    type.className = 'pet-information__type';
    type.innerText = pet.type + ' - ' + pet.breed;
    petInformationContent.appendChild(type);

    let description = document.createElement('p');
    description.className = 'pet-information__description';
    description.innerText = pet.description;
    petInformationContent.appendChild(description);

    let petInformationList = document.createElement('ul');
    petInformationList.className = 'pet-information__list';
    
    let petInformationListItem;
    let item;
    itemsArray = [{name: 'Age', value: pet.age},  
        {name: 'Inoculations', value: pet.inoculations},
        {name: 'Diseases', value: pet.diseases},
        {name: 'Parasites', value: pet.parasites}];

    for (let i = 0; i < 4; i++) {
        petInformationListItem = document.createElement('li');
        petInformationListItem.className = 'pet-information__list-item';

        let itemInside = "<b>" + itemsArray[i].name +
         ": </b>" + itemsArray[i].value;
        item = document.createElement('p');
        item.innerHTML = itemInside;

        petInformationListItem.append(item);
        petInformationList.appendChild(petInformationListItem);
    }
    petInformationContent.appendChild(petInformationList);
    return wrapper;
}

OVERLAY.addEventListener('click', () => {
    closePopup();
})
