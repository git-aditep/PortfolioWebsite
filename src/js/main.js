/* page slide*/
function slidePage(direction) {
  "use strict";

  activeNavbar(direction);

  const pages = document.querySelectorAll(".page");
  const imgRightImage = document.getElementById('imgRightImage');
  const imgTopEntriesImage = document.getElementById('imgTopEntriesImage');
  const imgBottomEntriesImage = document.getElementById('imgBottomEntriesImage');
  let translate = 0;

  if (direction === "page1") {
    translate = 0;
  } else if (direction === "page2") {
    translate = -100;
	fadeInWithClass(imgRightImage);
	imgRightImage.classList.add('is-visible');
  } else if (direction === "page3") {
    translate = -200;
	fadeInWithClass(imgTopEntriesImage);
	imgTopEntriesImage.classList.add('is-visible');
	fadeInWithClass(imgBottomEntriesImage);
	imgBottomEntriesImage.classList.add('is-visible');
  } else if (direction === "page4") {
    translate = -300;
  } else if (direction === "page5") {
    translate = -400;
  }
  
  pages.forEach((page) => {
	page.style.transform = 'translateX('+translate+'%)';
  });
}

function fadeInWithClass(element) {
  element.classList.add('fade-in');
  setTimeout(() => {
    element.classList.add('visible');
  }, 10); // Small delay to ensure transition is applied
}

// Example usage:
// let myElement = document.getElementById('myDiv');
// fadeInWithClass(myElement);

/* active Navbar */
function activeNavbar(direction) {
  let currentLinkNav = direction;
  let allLinkNav = 5;
  
  document.querySelector(".linkNav1").style.backgroundColor = "transparent";
  document.querySelector(".linkNav1 a").style.color = "white";
  document.querySelector(".linkNav1 i").style.color = "white";
  document.querySelector(".linkNav2").style.backgroundColor = "transparent";
  document.querySelector(".linkNav2 a").style.color = "white";
  document.querySelector(".linkNav2 i").style.color = "white";
  document.querySelector(".linkNav3").style.backgroundColor = "transparent";
  document.querySelector(".linkNav3 a").style.color = "white";
  document.querySelector(".linkNav3 i").style.color = "white";
  document.querySelector(".linkNav4").style.backgroundColor = "transparent";
  document.querySelector(".linkNav4 a").style.color = "white";
  document.querySelector(".linkNav4 i").style.color = "white";
  document.querySelector(".linkNav5").style.backgroundColor = "transparent";
  document.querySelector(".linkNav5 a").style.color = "white";
  document.querySelector(".linkNav5 i").style.color = "white";

  switch (direction) {
    case "page1":
      currentLinkNav = 1;
      break;
    case "page2":
      currentLinkNav = 2;
      break;
    case "page3":
      currentLinkNav = 3;
      break;
    case "page4":
      currentLinkNav = 4;
      break;
    case "page5":
      currentLinkNav = 5;
      break;
  }

  document.querySelector('.linkNav'+currentLinkNav).style.backgroundColor =
    "white";
  document.querySelector('.linkNav'+currentLinkNav+' a').style.color = "black";
  document.querySelector('.linkNav'+currentLinkNav+' i').style.color = "black";
}

function openModal(){
	var btnTopContinueReading = document.getElementById('btnTopContinueReading');
	var btnBottomContinueReading = document.getElementById('btnBottomContinueReading');
	var btnClose_EntriesModal = document.getElementById('btnClose_EntriesModal');
	var entires_modal = document.getElementById('entires_modal');
	var txtEntriesModal = document.getElementById('txtEntriesModal');
	
	
	btnTopContinueReading.onclick = function() {
	   console.log('btnTopContinueReading');
	   entires_modal.style = 'position:absolute';
	   entires_modal.style = 'right:525px';
	   entires_modal.style = 'width:150px';
	   entires_modal.style = 'display:block';
	   txtEntriesModal.innerHTML = `<h1>Quisque commodo quam</h1><br>
			Vestibulum augue ex, finibus sit amet nisi id, maximus
			ultrices<br />
			ipsum. Maecenas rhoncus nibh in mauris lobortis, a maximus
			diam <br />
			faucibus. In et eros urna. Suspendisse potenti. Pellentesque
			<br />
			commodo, neque nec molestie tempus, purus ante feugiat
			augue.<br />`;
	};
	btnBottomContinueReading.onclick = function() {
	   console.log('btnBottomContinueReading');
	   entires_modal.style = 'position: absolute';
	   entires_modal.style = 'right: 525px';
	   entires_modal.style = 'width: 150px';
	   entires_modal.style = 'display:block';
	   txtEntriesModal.innerHTML = `<h1>Maecenas eu purus eu sapien</h1><br>
		Sed vitae felis in lorem mollis mollis eget in leo. Donec
		commodo,<br />
		ex nec rutrum venenatis, nisi nisl malesuada magna, sed
		semper<br />
		ipsum enim a ipsum. Aenean in ante vel mi molestie
		bibendum.<br />
		Quisque sit amet lacus in diam pretium faucibus. Cras vel
		justo lorem.<br />`;
	};
	
	btnClose_EntriesModal.onclick = function() {
		entires_modal.style = 'display:none';
	}
}
