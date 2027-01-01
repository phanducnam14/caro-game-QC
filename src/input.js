import readline from 'readline';
import { createBoard, printBoard } from './board.js';
import { playTurn } from './game.js';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const player1 = 'X';
const player2 = 'O';
let name1 = '';
let name2 = '';

let currentplayer = player1;

function askNumber() {
    rl.question('Nhập kích thước của bàn số nguyên từ 3-20:', (input) => {
        const n = Number(input);
        if (!Number.isInteger(n) || n < 3 || n > 20)
            return askNumber();

        const board = createBoard(n, n);
        printBoard(board);
        const total = n * n;
        let count = 0;
        playTurn(rl, board, total, count, currentplayer, player1, player2, name1, name2);
    });

};

function askName1() {
    rl.question('Nhập tên Player 1 (X): ', (input) => {
        const name = input.trim();
        if (name === '')
            return askName1();

        name1 = name;
        askName2();
    });
}

function askName2() {
    rl.question('Nhập tên Player 2 (O): ', (input) => {
        const name = input.trim();
        if (name === '')
            return askName2();

        name2 = name;
        askNumber();
    });
}

askName1();

