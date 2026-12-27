//2d array initaited with zeros
let grid = Array.from({ length: 8 }, () => Array(8).fill(0))

//0 --> no piece is currently on the square
//1 --> white piece currently on the square
//2 --> black piece currently on the square

for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 8; j++) 
        grid[i][j] = 2;
}

for (let i = 6; i < 8; i++) {
    for (let j = 0; j < 8; j++) 
        grid[i][j] = 1;
}

let captured = []

