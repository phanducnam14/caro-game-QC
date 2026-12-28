const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question('Nhập số hàng: ', (rows) => {
    rl.question('Nhập số cột: ', (cols) => {
            console.log(`Số hàng: ${rows}, Số cột: ${cols}`);
            rl.close();
    });
});