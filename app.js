"use strict";

import { Slither } from './game/js/slither';


const game = Object.create(Slither);
game.initGame();


// ----------------------------------
// Canvas resizing
// ----------------------------------


// ----------------------------------
// Input handling
// ----------------------------------


// ----------------------------------
// PWA service worker registration
// ----------------------------------

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./sw.js")
            .then(() => console.log("Service worker registered"))
            .catch((error) => console.error(error));
    });
}


