
import * as globals from './globals'
import {Point} from './point.js';

const fruitImages = {
    A: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#4f8d3a" d="M16 10c-1-4 1-7 5-8-1 4-2 7-5 8Z"/><path fill="#c83b3b" stroke="#8f2424" stroke-width="1.5" d="M16 11c-4-4-12-1-12 8 0 7 5 12 12 12s12-5 12-12c0-9-8-12-12-8Z"/><path fill="none" stroke="#f38a7d" stroke-linecap="round" stroke-width="2" d="M9 17c-1 3 0 6 2 8"/></svg>`,
    O: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#4f8d3a" d="M16 9c-1-4 1-7 5-8-1 4-2 7-5 8Z"/><path fill="#f28c28" stroke="#cf641b" stroke-width="1.5" d="M16 8c-7 0-12 5-12 12s5 11 12 11 12-4 12-11S23 8 16 8Z"/><path fill="none" stroke="#ffd27a" stroke-linecap="round" stroke-width="2" d="M10 14c-2 3-2 6 0 9"/></svg>`,
    P: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#6b9b3b" d="M16 10c-1-4 1-7 5-8-1 4-2 7-5 8Z"/><path fill="#9cc94b" stroke="#638c31" stroke-width="1.5" d="M15 8c-1 4-2 6-5 9-5 6-2 14 6 14s11-8 6-14c-3-3-4-5-5-9Z"/><circle cx="11" cy="21" r="1" fill="#d5e78a"/><circle cx="21" cy="24" r="1" fill="#d5e78a"/></svg>`,
    B: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#66502d" d="m7 4 3-2 3 3-2 3Z"/><path fill="#f4d447" stroke="#c6a92d" stroke-width="1.5" d="M10 7c5 1 11-1 16-4 1 10-4 21-14 25-3 1-6-1-7-4l-1-2c5 0 9-3 11-7-3 1-6 2-9 1-2-1-3-3-3-5 3 0 5-1 7-4Z"/><path fill="none" stroke="#fff19a" stroke-linecap="round" stroke-width="1.5" d="M8 19c4-1 8-4 10-8"/></svg>`
};


export function Fruit(x, y, t) {

    this.spot = new Point(x, y);
    this.fruitimg = null;
    this.type = t;


    this.init = function() {
        this.fruitimg = new Image();

        if (fruitImages[this.type]) {
            this.fruitimg.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(fruitImages[this.type]);
        }

        return this;
    },


    this.clear = function(ctx, grid) {
        ctx.clearRect(this.spot.x*globals.CELLSIZE, this.spot.y*globals.CELLSIZE, globals.CELLSIZE, globals.CELLSIZE);
        grid[this.spot.y][this.spot.x] = '';
    },


    this.draw = function(ctx, grid) {
        ctx.drawImage(this.fruitimg, this.spot.x*globals.CELLSIZE, this.spot.y*globals.CELLSIZE, globals.CELLSIZE-1, globals.CELLSIZE-1);
        grid[this.spot.y][this.spot.x] = this.type;
    }
}