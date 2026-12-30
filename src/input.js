import readline from 'readline';
import { createBoard, printBoard } from './board.js';
import { playTurn } from './game.js';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const player1 = 'X';
const player2 = 'O';
let currentplayer = player1;


rl.question('Nhập số hàng: ', (rows) => {
    rl.question('Nhập số cột: ', (cols) => {
        const board = createBoard(parseInt(rows), parseInt(cols));
        printBoard(board);
        const total = parseInt(rows) * parseInt(cols);
        let count = 0;
        playTurn(rl,board,total,count,currentplayer,player1,player2);

        });
    });      
        
 
              