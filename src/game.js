import { printBoard } from './board.js';
export function switchPlayer(currentplayer, player1, player2) {
    return currentplayer = currentplayer === player1 ? player2 : player1;
}
export function playTurn(rl,board,total,count,currentplayer,player1,player2) {
        rl.question('Nhập vị trí (hàng,cột): ', (position) => {
            const parts = position.split(',');
            const row = Number(parts[0]) - 1;
            const col = Number(parts[1]) - 1;

            if (board[row]?.[col] === '   ') {
                board[row][col] = ` ${currentplayer} `;
                count++;
                printBoard(board);
                if (checkWin(board , row, col)){
                    console.log(`${currentplayer} thắng !!`);
                    rl.close();
                    return;
                }
                currentplayer = switchPlayer(currentplayer, player1, player2);
            } else {
                console.log('Vị trí không hợp lệ.');
            }
            if(count === total){
                console.log('Kết quả hòa ( bàn cờ đã đầy)');
                rl.close();
            }   
            else
            {
                return playTurn(rl, board, total, count, currentplayer, player1, player2);
            }
            
        });    
    } 
    function countChess(board,rows,cols,steprows,stepcols){
        const chess = board[rows][cols];
        let count = 0;
        let rowchess = rows + steprows;
        let colchess = cols + stepcols;
        while (board[rowchess]?.[colchess] === chess){
            count++;
        rowchess = rowchess + steprows;
        colchess = colchess + stepcols;
    }
        return count;
    }
    export function checkWin(board , row, col){
        const rowwin = 1 + countChess(board, row, col, 0, 1)      
                    + countChess(board, row, col, 0, -1); 
        const colwin = 1 + countChess(board, row, col, 1, 0)      
                    + countChess(board, row, col, -1, 0); 
        const diagonal1win = 1 +  countChess(board, row, col, 1, 1)      
                    + countChess(board, row, col, -1, -1);
        const diagonal2win = 1 +  countChess(board, row, col, 1, -1)     
                    + countChess(board, row, col, -1, 1);
                      return rowwin >= 5 || colwin >= 5 || diagonal1win >= 5 || diagonal2win >= 5;

        }