/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/main.js":
/*!************************!*\
  !*** ./src/js/main.js ***!
  \************************/
/***/ (() => {

eval("/* page slide*/\nfunction slidePage(direction) {\n  \"use strict\";\n\n  activeNavbar(direction);\n\n  const pages = document.querySelectorAll(\".page\");\n  let translate = 0;\n\n  if (direction === \"page1\") {\n    translate = 0;\n  } else if (direction === \"page2\") {\n    translate = -100;\n  } else if (direction === \"page3\") {\n    translate = -200;\n  } else if (direction === \"page4\") {\n    translate = -300;\n  } else if (direction === \"page5\") {\n    translate = -400;\n  }\n  \n  pages.forEach((page) => {\n\tpage.style.transform = 'translateX('+translate+'%)';\n  });\n}\n\n/* active Navbar */\nfunction activeNavbar(direction) {\n  let currentLinkNav = direction;\n  let allLinkNav = 5;\n  \n  document.querySelector(\".linkNav1\").style.backgroundColor = \"transparent\";\n  document.querySelector(\".linkNav1 a\").style.color = \"white\";\n  document.querySelector(\".linkNav1 i\").style.color = \"white\";\n  document.querySelector(\".linkNav2\").style.backgroundColor = \"transparent\";\n  document.querySelector(\".linkNav2 a\").style.color = \"white\";\n  document.querySelector(\".linkNav2 i\").style.color = \"white\";\n  document.querySelector(\".linkNav3\").style.backgroundColor = \"transparent\";\n  document.querySelector(\".linkNav3 a\").style.color = \"white\";\n  document.querySelector(\".linkNav3 i\").style.color = \"white\";\n  document.querySelector(\".linkNav4\").style.backgroundColor = \"transparent\";\n  document.querySelector(\".linkNav4 a\").style.color = \"white\";\n  document.querySelector(\".linkNav4 i\").style.color = \"white\";\n  document.querySelector(\".linkNav5\").style.backgroundColor = \"transparent\";\n  document.querySelector(\".linkNav5 a\").style.color = \"white\";\n  document.querySelector(\".linkNav5 i\").style.color = \"white\";\n\n  switch (direction) {\n    case \"page1\":\n      currentLinkNav = 1;\n      break;\n    case \"page2\":\n      currentLinkNav = 2;\n      break;\n    case \"page3\":\n      currentLinkNav = 3;\n      break;\n    case \"page4\":\n      currentLinkNav = 4;\n      break;\n    case \"page5\":\n      currentLinkNav = 5;\n      break;\n  }\n\n  document.querySelector(`.linkNav${currentLinkNav}`).style.backgroundColor =\n    \"white\";\n  document.querySelector(`.linkNav${currentLinkNav} a`).style.color = \"black\";\n  document.querySelector(`.linkNav${currentLinkNav} i`).style.color = \"black\";\n}\n\n\n//# sourceURL=webpack://portfoliowebsite/./src/js/main.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/js/main.js"]();
/******/ 	
/******/ })()
;