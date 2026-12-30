import {Snake} from './snake'
import {Fruit} from './fruit'
import * as globals from './globals'

const fruitTypes = ['A', 'O', 'P', 'B'];

export const Slither = {

	gameLoop: 1,
	gameTimer: 0,
	gameStarted: 0,
	gameOver: 0,

	foodCount: 0,

	gameArea: null,	
	gamePanel: null,

	gameGrid: Array(),
	ctx: Array(),

	timeUnit: 0,
	snake: null,
	fruit: null,
	resizeObserver: null,

	constructor: function() {
		this.initGame();
	},

    initGame: function() {

		let that = this;

		let statusEl = document.getElementById("status");
		let resetBtn = document.getElementById("resetBtn");

		resetBtn.addEventListener('click', function(e) {that.resetClicked(e); });

		this.gamePanel = document.getElementById("gameCanvas");
		this.ctx = this.gamePanel.getContext('2d');

		this.gamePanel.tabIndex = 1;
		this.gamePanel.addEventListener('keydown', function(e) {that.keyPressed(e); });

		document.querySelectorAll('.direction-button').forEach(function(button) {
			button.addEventListener('click', function() {
				that.turnSnake(Number(button.dataset.direction));
			});
		});

		let width = 0;
		let height = 0;
		let lastTime = 0;

		for (let y=0; y < globals.MAXROWS; y++) {
			this.gameGrid[y] = []; 
			for (let x=0; x < globals.MAXCOLS; x++) {
				this.gameGrid[y][x] = '0';
			}
		}

		this.setupGrid();
	},


	setupGrid: function() {

		this.resizeObserver = new ResizeObserver(() => this.resizeCanvas());
		this.resizeObserver.observe(this.gamePanel.parentElement);
		window.addEventListener("resize", () => this.resizeCanvas());
		this.resizeCanvas();
	},


    onTimer: function() {

		this.timeUnit++;

		if (this.gameOver === 1) {
			clearInterval(this.gameTimer);
			this.gameTimer = null;
			this.gameStarted = 0;
			this.timeUnit = 0;
			delete(this.snake);
			this.snake = null;
		}
		else {
	
			if (this.timeUnit % (50-(5*this.gameLoop)) === 0) {
				this.snake.clear(this.ctx, this.gameGrid);

				this.snake = this.snake.move(1);
				
				if (this.snake.check(this.gameGrid, this.fruit ? this.fruit.type : 'A')) {
					if (this.fruit) {
						this.foodCount++;
						this.fruit.clear(this.ctx, this.gameGrid);
						delete(this.fruit);
						this.fruit = null;

						// make the snake faster after every 5 fruits eaten
						if (this.foodCount % 5 === 0) {
							this.gameLoop++;
						}
					}
				}

				this.snake.draw(this.ctx, this.gameGrid);

				if (this.snake.check(this.gameGrid, 'S')) {
					this.gameOver = 1;
				}

				if (this.fruit === null) {
					let x = Math.floor(Math.random() * globals.MAXCOLS);
					let y = Math.floor(Math.random() * globals.MAXROWS);
					if (this.gameGrid[y][x] === '0') {
						let type = fruitTypes[Math.floor(Math.random() * fruitTypes.length)];
						this.fruit = new Fruit(x, y, type).init();
					}
				}
				else this.fruit.draw(this.ctx, this.gameGrid, globals.CELLSIZE, globals.CELLSIZE);
			}
		}
    },


	resizeCanvas: function() {

		if (!this.gamePanel || !this.gamePanel.parentElement) return;

		const logicalWidth = globals.MAXCOLS * globals.CELLSIZE;
		const logicalHeight = globals.MAXROWS * globals.CELLSIZE;
		const availableWidth = this.gamePanel.parentElement.clientWidth;
		const maxHeight = Math.min(window.innerHeight * 0.65, 700);

		if (availableWidth <= 0 || maxHeight <= 0) return;

		const scale = Math.min(availableWidth / logicalWidth, maxHeight / logicalHeight);
		const cssWidth = logicalWidth * scale;
		const cssHeight = logicalHeight * scale;
		const dpr = window.devicePixelRatio || 1;
		const backingWidth = Math.round(cssWidth * dpr);
		const backingHeight = Math.round(cssHeight * dpr);
		const resized = this.gamePanel.width !== backingWidth || this.gamePanel.height !== backingHeight;

		this.gamePanel.style.width = `${cssWidth}px`;
		this.gamePanel.style.height = `${cssHeight}px`;

		if (resized) {
			this.gamePanel.width = backingWidth;
			this.gamePanel.height = backingHeight;
		}

		this.ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);

		if (resized) {
			if (this.snake) this.snake.draw(this.ctx, this.gameGrid);
			if (this.fruit) this.fruit.draw(this.ctx, this.gameGrid);
		}
	},

    keyPressed: function(event) {
		const directions = {
			ArrowLeft: globals.LEFT,
			ArrowRight: globals.RIGHT,
			ArrowUp: globals.UP,
			ArrowDown: globals.DOWN
		};
		const direction = directions[event.key];

		if (direction !== undefined) {
			event.preventDefault();
			this.turnSnake(direction);
		}
    },


	turnSnake: function(direction) {
		if (this.snake) {
			this.snake = this.snake.turn(direction);
		}
	},


	resetClicked: function() {

		let self = this;
		let resetBtn = document.getElementById('resetBtn');

		if (!this.gameStarted) {
			this.gameLoop = 0;
			this.gameOver = 0;

			let x = Math.floor(globals.MAXCOLS / 2);
			let y = Math.floor(globals.MAXROWS / 2);

			if (this.snake == null)
				this.snake = new Snake(x, y, 5).init();

			this.gameTimer = setInterval(function() {self.onTimer() }, globals.GAMELOOP_TIMER);
			this.gameStarted = 1;
			resetBtn.innerHTML = 'Pause Game';
		}
		else {
			clearInterval(this.gameTimer);
			this.gameStarted = false;
			resetBtn.innerHTML = 'Start Game';
		}
	},
};





