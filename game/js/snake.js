import {Point} from './point.js';
import * as globals from './globals'


export function Snake(x, y, l) {

    this.head = new Point(x, y);
    this.tail = [];
    this.dir = new Point(0, 1);
    this.startlen = l;
    this.headimg = null;
    this.tailimg = null;


    this.init = function() {
        let first = new Point(this.head.x, this.head.y);
        this.tail.push(first);


        for (let i = 0; i < this.startlen; i++) {
            let l = this.tail.length-1;
            let next = new Point(this.tail[l].x, this.tail[l].y);
            next.x += this.dir.x;
            next.y += this.dir.y;
            this.tail.push(next);
        }

        this.dir.y = -1;

        this.headimg = new Image();
        this.headimg.src = 'game/img/head.png';

        this.tailimg = new Image();
        this.tailimg.src = 'game/img/tail.png';
    
        return this;
    },


    this.growTail = function(parts) {

        if (this.tail.length > 0) {
            let next = new Point(this.tail[0].x, this.tail[0].y);
            next.x += this.dir.x;
            next.y += this.dir.y;
            this.tail.unshift(next);
        }
    },


    this.shrinkTail = function(parts) {

    },


    this.move = function(speed) {

        for (let i=this.tail.length-1; i>0; i--) {
            this.tail[i].x = this.tail[i-1].x;
            this.tail[i].y = this.tail[i-1].y;
        }

        this.tail[0].x += this.dir.x;
        this.tail[0].y += this.dir.y;

        if (this.tail[0].x >= globals.MAXCOLS) this.tail[0].x = 0;
        if (this.tail[0].x < 0) this.tail[0].x = globals.MAXCOLS-1;
        if (this.tail[0].y >= globals.MAXROWS) this.tail[0].y = 0;
        if (this.tail[0].y < 0) this.tail[0].y = globals.MAXROWS-1;

        return this;
    },


    this.turn = function(dir) {

        switch (dir) {
            case globals.LEFT :
                this.dir.x = -1;
                this.dir.y = 0;
                break;

            case globals.RIGHT :
                this.dir.x = 1;
                this.dir.y = 0;
                break;

            case globals.UP :
                this.dir.x = 0;
                this.dir.y = -1;
                break;

            case globals.DOWN :
                this.dir.x = 0;
                this.dir.y = 1;
                break;
        }

        return this;
    },


    this.check = function(grid, item) {

        if (grid[this.tail[0].y][this.tail[0].x] == item) {

            if (item === 'A') {
                this.growTail(1);
            }

            return true;
        }        

        return false;
    },


    this.clear = function(ctx, grid) {
        for (let i=0; i<this.tail.length; i++) {
            ctx.clearRect(this.tail[i].x * globals.CELLSIZE, this.tail[i].y * globals.CELLSIZE, globals.CELLSIZE, globals.CELLSIZE);
            grid[this.tail[i].y][this.tail[i].x] = '0';
        }
    },


    this.draw = function(ctx, grid) {
        ctx.drawImage(this.headimg, this.tail[0].x*globals.CELLSIZE, this.tail[0].y*globals.CELLSIZE, globals.CELLSIZE, globals.CELLSIZE);
        grid[this.tail[0].y][this.tail[0].x] = 'H';

        for (let i=1; i<this.tail.length; i++) {
            grid[this.tail[i].y][this.tail[i].x] = 'S';
            let x = this.tail[i].x * globals.CELLSIZE;
            let y = this.tail[i].y * globals.CELLSIZE;
            ctx.drawImage(this.tailimg, x, y, globals.CELLSIZE, globals.CELLSIZE);
        }
    }
}
