import readline from 'readline';
import { createBoard, printBoard } from './board.js';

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
        const total = parseInt(rows) * parseInt(cols);
        let count = 0;
        printBoard(board);
        
        function playTurn() {
        rl.question('Nhập vị trí (hàng,cột): ', (position) => {
            const parts = position.split(',');
            const row = Number(parts[0]) - 1;
            const col = Number(parts[1]) - 1;

            if (board[row]?.[col] === '   ') {
                board[row][col] = ` ${currentplayer} `;
                count++;
                printBoard(board);
                currentplayer = currentplayer === player1 ? player2 : player1;
            } else {
                console.log('Vị trí không hợp lệ.');
            }
            if(count === total){
                console.log('Bàn cờ đã đầy');
                rl.close();
            }
            else
            {
                return playTurn();
            }
            
        });    
    }     
    return playTurn(); 
    });              
});  
              