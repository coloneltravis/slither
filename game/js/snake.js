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
        //this.headimg.src = 'game/img/head.png';
        this.headimg.src = "data:image/png;base64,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";

        this.tailimg = new Image();
        //this.tailimg.src = 'game/img/tail.png';
        this.tailimg.src = "data:image/png;base64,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";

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

            if (['A', 'O', 'P', 'B'].includes(item)) {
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
