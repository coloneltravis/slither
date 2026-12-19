
import * as globals from './globals'
import {Point} from './point.js';


export function Fruit(x, y, t) {

    this.spot = new Point(x, y);
    this.fruitimg = null;
    this.type = t;


    this.init = function() {
        this.fruitimg = new Image();
        //this.fruitimg.src = 'game/img/apple.png';
        this.fruitimg.src = "data:image/png;base64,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";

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