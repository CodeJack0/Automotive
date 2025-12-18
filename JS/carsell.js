/**Carhome.html***************************************************/
/*******Multiple Text********************************************/
const typed = new Typed ('.multiple-text', {
    strings: ['Welcome', 'U', 'Utopian'],
    typeSpeed: 100, 
    backSpeed: 100, 
    backDelay: 1000, 
    loop: true
});
/**Carhome.html***************************************************/
/*******Slider****************************************************/
document.addEventListener("DOMContentLoaded", function() {
    const wrapper = document.querySelector(".wrapper");
    const carousel = document.querySelector(".car-product");
    const firstCardWidth = carousel.querySelector(".product").offsetWidth;
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const carouselChildrens = [...carousel.children];
    let currentIndex = 0;
  
   
    const cardPerView = Math.round(carousel.offsetWidth / firstCardWidth);
  
   
    carouselChildrens.slice(-cardPerView).reverse().forEach(product => {
        carousel.insertAdjacentHTML("afterbegin", product.outerHTML);
    });
  
   
    carouselChildrens.slice(0, cardPerView).forEach(product => {
        carousel.insertAdjacentHTML("beforeend", product.outerHTML);
    });
  
    
    carousel.scrollLeft = carousel.offsetWidth;
  
    
    prevBtn.addEventListener("click", () => {
        currentIndex = Math.max(0, currentIndex - 1);
        carousel.scrollLeft = currentIndex * firstCardWidth;
    });
  
  
    nextBtn.addEventListener("click", () => {
        currentIndex = Math.min(carouselChildrens.length - 1, currentIndex + 1);
        carousel.scrollLeft = currentIndex * firstCardWidth;
    });
  });




/**Faqs.html***************************************************/
/*******dropdown****************************************************/
  var acc = document.getElementsByClassName("accordion");
  var i;

  for (i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function () {
      this.classList.toggle("active");
      this.parentElement.classList.toggle("active");

      var pannel = this.nextElementSibling;

      if (pannel.style.display === "block") {
        pannel.style.display = "none";
      } else {
        pannel.style.display = "block";
      }
    });
  }





  const textarea = document.querySelector('.chatbox-message-input')
const chatboxForm = document.querySelector('.chatbox-message-form')

textarea.addEventListener('input', function () {
	let line = textarea.value.split('\n').length

	if(textarea.rows < 6 || line < 6) {
		textarea.rows = line
	}

	if(textarea.rows > 1) {
		chatboxForm.style.alignItems = 'flex-end'
	} else {
		chatboxForm.style.alignItems = 'center'
	}
})



// TOGGLE CHATBOX
const chatboxToggle = document.querySelector('.chatbox-toggle')
const chatboxMessage = document.querySelector('.chatbox-message-wrapper')

chatboxToggle.addEventListener('click', function () {
	chatboxMessage.classList.toggle('show')
})



// DROPDOWN TOGGLE
const dropdownToggle = document.querySelector('.chatbox-message-dropdown-toggle')
const dropdownMenu = document.querySelector('.chatbox-message-dropdown-menu')

dropdownToggle.addEventListener('click', function () {
	dropdownMenu.classList.toggle('show')
})

document.addEventListener('click', function (e) {
	if(!e.target.matches('.chatbox-message-dropdown, .chatbox-message-dropdown *')) {
		dropdownMenu.classList.remove('show')
	}
})

