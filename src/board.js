export function createBoard(rows, cols) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        matrix[i] = [];
        for (let j = 0; j < cols; j++) {
            matrix[i][j] = '   ';
            
        }
    }
    return matrix;
}
export function printBoard(board) {
    const a = board[0].length;//
    const rowsLine = '┼' + '───┼'.repeat(a);
    console.log(rowsLine);
    for (let i = 0; i < board.length; i++) {
        console.log ('│' + board[i].join('│') + '│');//
        console.log(rowsLine);
    }
}
