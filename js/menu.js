const body = document.querySelector('body');
const menuBtn = document.querySelector('.menu-burger__btn');
const menu = document.querySelector('.menu');
const menuItems = Array.from(document.querySelectorAll('.menu__item')); 
const overlay =  document.querySelector("body > div.overlay")

const elements = [menuBtn, overlay].concat(menuItems);

elements.forEach(function (element) {
    element.addEventListener('click', function() {
        if (menuItems.includes(element) && (!menu.classList.contains('menu-active'))) {
            return;
        }
        if ((element === overlay) && (!menu.classList.contains('menu-active'))) {
            return;
        }
        menu.classList.toggle('menu-active');
        menuBtn.classList.toggle('menu-burger__btn_active');
        body.classList.toggle('overlay-active');
    });
  });
  

   