
import * as globals from './globals'
import {Point} from './point.js';


export function Fruit(x, y, t) {

    this.spot = new Point(x, y);
    this.fruitimg = null;
    this.type = t;


    this.init = function() {
        this.fruitimg = new Image();
        this.fruitimg.src = 'game/img/apple.png';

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