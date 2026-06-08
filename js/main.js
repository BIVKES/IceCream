/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/_components.js"
/*!*******************************!*\
  !*** ./src/js/_components.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("commentSlider");
  const dots = document.querySelectorAll(".comment__dot");
  const slides = document.querySelectorAll(".comment__slider-slide");
  const observerOptions = {
    root: slider,
    threshold: 0.6
  };
  const observerCallback = entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = entry.target.getAttribute("data-index");
        dots.forEach(dot => dot.classList.remove("comment__dot--active"));
        if (dots[index]) dots[index].classList.add("comment__dot--active");
      }
    });
  };
  const observer = new IntersectionObserver(observerCallback, observerOptions);
  slides.forEach(slide => observer.observe(slide));
  let isDown = false;
  let startX;
  let scrollLeft;
  slider.addEventListener('mousedown', e => {
    isDown = true;
    slider.style.scrollSnapType = 'none';
    slider.style.scrollBehavior = 'auto';
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  slider.addEventListener('mouseleave', () => {
    if (!isDown) return;
    isDown = false;
    snapToNearestSlide();
  });
  slider.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    snapToNearestSlide();
  });
  slider.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.2; // 
    slider.scrollLeft = scrollLeft - walk;
  });
  function snapToNearestSlide() {
    slider.style.scrollBehavior = 'smooth';
    const slideWidth = slider.offsetWidth;
    const currentScroll = slider.scrollLeft;
    const nearestSlideIndex = Math.round(currentScroll / slideWidth);
    slider.scrollLeft = nearestSlideIndex * slideWidth;
    setTimeout(() => {
      slider.style.scrollSnapType = 'x mandatory';
    }, 500);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // obshina
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (modalHeader && modalHeader.classList.contains("active")) {
        modalHeader.classList.remove("active");
        body.classList.remove("modal-open");
      }
      if (modalTradition && modalTradition.classList.contains("active")) {
        modalTradition.classList.remove("active");
        body.classList.remove("modal-open");
      }
    }
  });

  // Header modal 
  const openModalHeaderBtn = document.getElementById("openModalHeader");
  const closeModalHeaderBtn = document.getElementById("closeModalHeader");
  const modalHeader = document.getElementById("modalHeader");
  const body = document.body;
  if (openModalHeaderBtn && modalHeader) {
    openModalHeaderBtn.addEventListener("click", () => {
      modalHeader.classList.add("active");
      body.classList.add("modal-open");
    });
    closeModalHeaderBtn.addEventListener("click", () => {
      modalHeader.classList.remove("active");
      body.classList.remove("modal-open");
    });
    modalHeader.addEventListener("click", e => {
      if (e.target === modalHeader) {
        modalHeader.classList.remove("active");
        body.classList.remove("modal-open");
      }
    });
  }

  // Tradition Modal
  const openModalTraditionBtn = document.getElementById("openModalTradition");
  const closeModalTraditionBtn = document.getElementById("closeModalTradition");
  const modalTradition = document.getElementById("modalTradition");
  if (openModalTraditionBtn && modalTradition) {
    openModalTraditionBtn.addEventListener("click", e => {
      e.preventDefault();
      modalTradition.classList.add("active");
      body.classList.add("modal-open");
    });
    closeModalTraditionBtn.addEventListener("click", () => {
      modalTradition.classList.remove("active");
      body.classList.remove("modal-open");
    });
    modalTradition.addEventListener("click", e => {
      if (e.target === modalTradition) {
        modalTradition.classList.remove("active");
        body.classList.remove("modal-open");
      }
    });
  }

  // Products Modal Cream
  const openModalProductsCreamBtn = document.getElementById("openModalProductsCream");
  const closeModalProductsCreamBtn = document.getElementById("closeModalProductsCream");
  const modalProductsCream = document.getElementById("modalProductsCream");
  openModalProductsCreamBtn.addEventListener("click", e => {
    e.preventDefault();
    modalProductsCream.classList.add("active");
    document.body.classList.add("modal-open");
  });
  closeModalProductsCreamBtn.addEventListener("click", () => {
    modalProductsCream.classList.remove("active");
    document.body.classList.remove("modal-open");
  });
  modalProductsCream.addEventListener("click", e => {
    if (e.target === modalProductsCream) {
      modalProductsCream.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  });

  // Products Modal Coffee
  const openModalProductsCoffeeBtn = document.getElementById("openModalProductsCoffee");
  const closeModalProductsCoffeeBtn = document.getElementById("closeModalProductsCoffee");
  const modalProductsCoffee = document.getElementById("modalProductsCoffee");
  openModalProductsCoffeeBtn.addEventListener("click", e => {
    e.preventDefault();
    modalProductsCoffee.classList.add("active");
    document.body.classList.add("modal-open");
  });
  closeModalProductsCoffeeBtn.addEventListener("click", () => {
    modalProductsCoffee.classList.remove("active");
    document.body.classList.remove("modal-open");
  });
  modalProductsCoffee.addEventListener("click", e => {
    if (e.target === modalProductsCoffee) {
      modalProductsCoffee.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  });

  // Products Modal Milkshakes
  const openModalProductsMilkshakesBtn = document.getElementById("openModalProductsMilkshakes");
  const closeModalProductsMilkshakesBtn = document.getElementById("closeModalProductsMilkshakes");
  const modalProductsMilkshakes = document.getElementById("modalProductsMilkshakes");
  openModalProductsMilkshakesBtn.addEventListener("click", e => {
    e.preventDefault();
    modalProductsMilkshakes.classList.add("active");
    document.body.classList.add("modal-open");
  });
  closeModalProductsMilkshakesBtn.addEventListener("click", () => {
    modalProductsMilkshakes.classList.remove("active");
    document.body.classList.remove("modal-open");
  });
  modalProductsMilkshakes.addEventListener("click", e => {
    if (e.target === modalProductsMilkshakes) {
      modalProductsMilkshakes.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  });

  // Modal Locations
  const openModalLocationsBtn = document.getElementById("openModalLocations");
  const closeModalLocationsBtn = document.getElementById("closeModalLocations");
  const modalLocations = document.getElementById("modalLocations");
  openModalLocationsBtn.addEventListener("click", e => {
    e.preventDefault();
    modalLocations.classList.add("active");
    document.body.classList.add("modal-open");
  });
  closeModalLocationsBtn.addEventListener("click", () => {
    modalLocations.classList.remove("active");
    document.body.classList.remove("modal-open");
  });
  modalLocations.addEventListener("click", e => {
    if (e.target === modalLocations) {
      modalLocations.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  });

  // Modal Franchise
  const openModalFranchiseBtn = document.getElementById("openModalFranchise");
  const closeModalFranchiseBtn = document.getElementById("closeModalFranchise");
  const modalFranchise = document.getElementById("modalFranchise");
  openModalFranchiseBtn.addEventListener("click", e => {
    e.preventDefault();
    modalFranchise.classList.add("active");
    document.body.classList.add("modal-open");
  });
  closeModalFranchiseBtn.addEventListener("click", () => {
    modalFranchise.classList.remove("active");
    document.body.classList.remove("modal-open");
  });
  modalFranchise.addEventListener("click", e => {
    if (e.target === modalFranchise) {
      modalFranchise.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  });
});

/***/ },

/***/ "./src/js/_vars.js"
/*!*************************!*\
  !*** ./src/js/_vars.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  windowEl: window,
  documentEl: document,
  htmlEl: document.documentElement,
  bodyEl: document.body
});

/***/ },

/***/ "./src/js/functions/burger.js"
/*!************************************!*\
  !*** ./src/js/functions/burger.js ***!
  \************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _functions_disable_scroll_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../functions/disable-scroll.js */ "./src/js/functions/disable-scroll.js");
/* harmony import */ var _functions_enable_scroll_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../functions/enable-scroll.js */ "./src/js/functions/enable-scroll.js");


(function () {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  const overlay = document.querySelector('[data-menu-overlay]');
  burger?.addEventListener('click', () => {
    burger.classList.toggle('burger--active');
    menu.classList.toggle('menu--active');
    if (menu.classList.contains('menu--active')) {
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Закрыть меню');
      (0,_functions_disable_scroll_js__WEBPACK_IMPORTED_MODULE_0__.disableScroll)();
    } else {
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Открыть меню');
      (0,_functions_enable_scroll_js__WEBPACK_IMPORTED_MODULE_1__.enableScroll)();
    }
  });
  overlay?.addEventListener('click', () => {
    closeMenu();
  });
  document.querySelectorAll('.header__nav-link').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      closeMenu();
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  function closeMenu() {
    burger?.classList.remove('burger--active');
    menu?.classList.remove('menu--active');
    burger?.setAttribute('aria-expanded', 'false');
    burger?.setAttribute('aria-label', 'Открыть меню');
    (0,_functions_enable_scroll_js__WEBPACK_IMPORTED_MODULE_1__.enableScroll)();
  }
})();

/***/ },

/***/ "./src/js/functions/disable-scroll.js"
/*!********************************************!*\
  !*** ./src/js/functions/disable-scroll.js ***!
  \********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   disableScroll: () => (/* binding */ disableScroll)
/* harmony export */ });
/* harmony import */ var _vars_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_vars.js */ "./src/js/_vars.js");

const disableScroll = () => {
  const fixBlocks = document?.querySelectorAll('.fixed-block');
  const pagePosition = window.scrollY;
  const paddingOffset = `${window.innerWidth - _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.offsetWidth}px`;
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].htmlEl.style.scrollBehavior = 'none';
  fixBlocks.forEach(el => {
    el.style.paddingRight = paddingOffset;
  });
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.style.paddingRight = paddingOffset;
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.classList.add('dis-scroll');
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.dataset.position = pagePosition;
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.style.top = `-${pagePosition}px`;
};

/***/ },

/***/ "./src/js/functions/enable-scroll.js"
/*!*******************************************!*\
  !*** ./src/js/functions/enable-scroll.js ***!
  \*******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   enableScroll: () => (/* binding */ enableScroll)
/* harmony export */ });
/* harmony import */ var _vars_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_vars.js */ "./src/js/_vars.js");

const enableScroll = () => {
  const fixBlocks = document?.querySelectorAll('.fixed-block');
  const body = document.body;
  const pagePosition = parseInt(_vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.dataset.position, 10);
  fixBlocks.forEach(el => {
    el.style.paddingRight = '0px';
  });
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.style.paddingRight = '0px';
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.style.top = 'auto';
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.classList.remove('dis-scroll');
  window.scroll({
    top: pagePosition,
    left: 0
  });
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].bodyEl.removeAttribute('data-position');
  _vars_js__WEBPACK_IMPORTED_MODULE_0__["default"].htmlEl.style.scrollBehavior = 'smooth';
};

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!************************!*\
  !*** ./src/js/main.js ***!
  \************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./_components.js */ "./src/js/_components.js");
/* harmony import */ var _functions_burger_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./functions/burger.js */ "./src/js/functions/burger.js");


})();

/******/ })()
;
//# sourceMappingURL=main.js.map