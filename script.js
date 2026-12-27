//////////////////////////////
///////Global variables///////
//////////////////////////////

let sel = null
let sel_cur_pos = null
let color = null

let sides = ["white", "black"]
let i = 0
let turn = sides[i]

///////////////////////////
///////Initial setup///////
///////////////////////////

function initial_setup() {
    //adding circles
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            let circle = document.createElement("div")
            circle.classList.add("circle")
            circle.setAttribute("id", "c" + String(i) + String(j))
            document.getElementById(String(i) + String(j)).appendChild(circle)
            circle.hidden = true
        }
    }
    //pawns
    for (let i = 0; i < 8; i++) {
        let wpawn = document.createElement("img");
        let bpawn = document.createElement("img");

        wpawn.src = "indexed_img/wp.png"; bpawn.src = "indexed_img/bp.png"
        wpawn.classList.add("piece"); bpawn.classList.add("piece");
        wpawn.setAttribute("id", "p6" + (i)); bpawn.setAttribute("id", "p1" + (i));

        document.getElementById("6" + String(i)).appendChild(wpawn)
        document.getElementById("1" + String(i)).appendChild(bpawn)
    }

    //all pieces
    arr = ["r", "n", "b", "q", "k", "b", "n", "r"]

    let wp, bp;
    for (let i = 0; i < 8; i++) {
        let wpiece = document.createElement("img");
        let bpiece = document.createElement("img");

        wp = 70 + i; bp = "0" + (i)
        wpiece.src = `indexed_img/${String(wp)}.png`; bpiece.src = `indexed_img/${String(bp)}.png`;
        wpiece.classList.add("piece"); bpiece.classList.add("piece");
        wpiece.setAttribute("id", arr[i] + (70 + i)); bpiece.setAttribute("id", arr[i] + ("0" + (i)));

        document.getElementById(String(wp)).appendChild(wpiece)
        document.getElementById(String(bp)).appendChild(bpiece)
    }

    console.log("Pieces all set")
}
initial_setup()

///////////////////////
///////Utilities///////
///////////////////////

function hide() {
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++)
            document.getElementById("c" + String(i) + String(j)).setAttribute("hidden", "true")
    }
}

//getting the current position
function position(piece_id) {
    let ele = document.getElementById(piece_id).parentElement
    return (ele.id)
}

function move(c_id) {
    hide()
    
    if (grid[c_id[1]][c_id[2]] == 0 && the_ways_clear(c_id))
        document.getElementById(position(c_id)).append(document.getElementById(sel))
    else if (grid[c_id[1]][c_id[2]] == indentify())
        return 0
    else {
        if (the_ways_clear(c_id)) {
            captured.push(FetchPieceByCircleId(c_id)) //uses push(stack method)  // tells what piece is on the selected square
            document.getElementById(FetchPieceByCircleId(c_id)).remove();
            document.getElementById(position(c_id)).append(document.getElementById(sel))
        }
        else return 0
    }

    grid_update(c_id) //updates the position of the places
    check_status()
    // flip_board()

    sel = null
    sel_cur_pos = null
}

function the_ways_clear(c_id) {
    let piece = sel[0]

    if (piece === "k" || piece == "p" || piece === "n") {
        return true
    }
    if (piece === "r")
        return rook()
    if (piece === "b")
        return bishop()
    if (piece === "q"){
        if (rook() || bishop())
            return true
        else return false
    }

    function bishop() {

        let row = Number(sel_cur_pos[0])
        let col = Number(sel_cur_pos[1])

        if (c_id[1] > row && c_id[2] > col) {
            for (let i = 1; i < Number(c_id[1]) - row; i++) {
                if (grid[row + i][col+i] != 0)
                    return false
            }
            return true
        }
        if (c_id[1] < row && c_id[2] < col) {
            for (let i = 1; i < row - Number(c_id[1]); i++) {
                if (grid[row - i][col - i] != 0)
                    return false
            }
            return true
        }
        if (c_id[1] > row && c_id[2] < col) {
            for (let i = 1; i < Number(c_id[1]) - row; i++) {
                if (grid[row + i][col - i] != 0)
                    return false
            }
            return true
        }
        if (c_id[1] < row && c_id[2] > col) {
            for (let i = 1; i < row - Number(c_id[1]); i++) {
                if (grid[row - i][col + i] != 0)
                    return false
            }
            return true
        }
    }

    function rook() {
        if (c_id[1] > sel_cur_pos[0]) {
            for (let i = Number(sel_cur_pos[0]) + 1; i < c_id[1]; i++) {
                if (grid[i][sel_cur_pos[1]] != 0)
                    return false
            }
            return true
        }
        else if (c_id[1] < sel_cur_pos[0]) {
            for (let i = Number(c_id[1]) + 1; i < sel_cur_pos[0]; i++) {
                if (grid[i][sel_cur_pos[1]] != 0)
                    return false
            }
            return true
        }
        else {
            if (c_id[2] > sel_cur_pos[1]) {
                for (let i = Number(sel_cur_pos[1]) + 1; i < c_id[2]; i++) {
                    if (grid[sel_cur_pos[0]][i] != 0)
                        return false
                }
                return true
            }
            else {
                for (let i = Number(c_id[2]) + 1; i < sel_cur_pos[1]; i++) {
                    if (grid[sel_cur_pos[0]][i] != 0)
                        return false
                }
                return true
            }
        }
    }
}

function FetchPieceByCircleId(c_id) {
    return (document.getElementById(position(c_id)).children[1].id)
}

function grid_update(c_id) {
    grid[Number(sel_cur_pos[0])][Number(sel_cur_pos[1])] = 0; //marks the place vacant
    f_pos = position(c_id) // chosen postion
    grid[Number(f_pos[0])][Number(f_pos[1])] = indentify();
}

//identify pieces
function indentify() {
    if (sel[1] == 1 || sel[1] == 0) return 2; // 2 for rblack
    else return 1; // 1 for white
}

//Flipping the board
let rotate = 0; //global
function flip_board() {
    rotate += 180
    document.querySelector(".board").style.transform = `rotateZ(${rotate}deg)`
    document.querySelectorAll(".piece").forEach(e => e.style.transform = `rotateZ(${rotate}deg)`)
}

function check_status() {
    (i == 0) ? i = 1 : i = 0
    turn = sides[i]
}

//////////////////////////////
///////Adding listeners///////
//////////////////////////////

//kings
document.getElementById("k74").addEventListener("click", e => { if (turn == "white") king_preview(e.currentTarget.id) })
document.getElementById("k04").addEventListener("click", e => { if (turn == "black") king_preview(e.currentTarget.id) })

//Queens
document.getElementById("q73").addEventListener("click", e => { if (turn == "white") queen_preview(e.currentTarget.id) })
document.getElementById("q03").addEventListener("click", e => { if (turn == "black") queen_preview(e.currentTarget.id) })

//rooks
document.getElementById("r70").addEventListener("click", e => { if (turn == "white") rook_preview(e.currentTarget.id) })
document.getElementById("r77").addEventListener("click", e => { if (turn == "white") rook_preview(e.currentTarget.id) })
document.getElementById("r00").addEventListener("click", e => { if (turn == "black") rook_preview(e.currentTarget.id) })
document.getElementById("r07").addEventListener("click", e => { if (turn == "black") rook_preview(e.currentTarget.id) })

//bishops
document.getElementById("b72").addEventListener("click", e => { if (turn == "white") bishop_preview(e.currentTarget.id) })
document.getElementById("b75").addEventListener("click", e => { if (turn == "white") bishop_preview(e.currentTarget.id) })
document.getElementById("b02").addEventListener("click", e => { if (turn == "black") bishop_preview(e.currentTarget.id) })
document.getElementById("b05").addEventListener("click", e => { if (turn == "black") bishop_preview(e.currentTarget.id) })

//knights
document.getElementById("n71").addEventListener("click", e => { if (turn == "white") knight_preview(e.currentTarget.id) })
document.getElementById("n76").addEventListener("click", e => { if (turn == "white") knight_preview(e.currentTarget.id) })
document.getElementById("n01").addEventListener("click", e => { if (turn == "black") knight_preview(e.currentTarget.id) })
document.getElementById("n06").addEventListener("click", e => { if (turn == "black") knight_preview(e.currentTarget.id) })

//pawns
for (let i = 0; i < 8; i++) {
    document.getElementById("p6" + i).addEventListener("click", e => { if (turn == "white") pawn_preview(e.currentTarget.id) })
    document.getElementById("p1" + i).addEventListener("click", e => { if (turn == "black") pawn_preview(e.currentTarget.id) })
}

//all suggestion circles
for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++)
        document.getElementById("c" + String(i) + String(j)).addEventListener("click", e => move(e.currentTarget.id))
}

//////////////////////////////
///////Move suggestions///////
//////////////////////////////

function king_preview(id) {
    hide()
    if (sel == id) {
        sel = null
    }
    else {
        sel = id
        sel_cur_pos = position(id)
        king_display(id)
    }
}

function king_display(id) {

    let row = Number(id[1]) - 1
    let col = Number(id[2]) - 1

    //creates a 3x3 array intialised with zeros
    let pos = Array.from({ length: 3 }, () => Array(3).fill(-1));

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (i == 1 && j == 1) continue

            if (0 <= row + i && row + i < 8 && 0 <= col + j && col + j < 8) {
                pos[i][j] = String(row + i) + (col + j)
            }
        }
    }

    let cricle;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (Number(pos[i][j]) != -1) {
                cricle = document.getElementById("c" + pos[i][j])
                cricle.toggleAttribute("hidden")
            }
        }
    }


}

function knight_preview(id) {

    hide()
    if (sel == id)
        sel = null

    else {
        sel = id
        sel_cur_pos = position(id)
        L()
    }
}

function L() {
    let row = Number(sel_cur_pos[0])
    let col = Number(sel_cur_pos[1])

    let arr1 = [row + 2, row - 2, col + 2, col - 2]
    let arr2 = [col + 1, col - 1, row + 1, row - 1]
    let index = []


    index[0] = [arr1[0], arr2[0]]
    index[1] = [arr1[0], arr2[1]]
    index[2] = [arr1[1], arr2[0]]
    index[3] = [arr1[1], arr2[1]]

    index[4] = [arr2[2], arr1[2]]
    index[5] = [arr2[3], arr1[2]]
    index[6] = [arr2[2], arr1[3]]
    index[7] = [arr2[3], arr1[3]]

    for (let i = 0; i < 8; i++) {
        if (-1 < index[i][0] && index[i][0] < 8 && -1 < index[i][1] && index[i][1] < 8)
            document.getElementById("c" + index[i][0] + index[i][1]).toggleAttribute("hidden")
    }
}

function rook_preview(id) {
    hide()
    if (sel == id)
        sel = null
    else {
        sel = id
        sel_cur_pos = position(id)
        linear()
    }
}

function linear() {
    let row = Number(sel_cur_pos[0])
    let col = Number(sel_cur_pos[1])

    let arr1 = []
    let arr2 = []

    for (let i = 0; i < 8; i++) {
        arr1[i] = row + String(i)
        arr2[i] = String(i) + col

    }

    for (let i = 0; i < 8; i++) {
        // the circle on the rook will be toggle twice
        document.getElementById("c" + arr1[i]).toggleAttribute("hidden");
        document.getElementById("c" + arr2[i]).toggleAttribute("hidden");
    }

}

function bishop_preview(id) {
    hide()
    if (sel == id)
        sel = null
    else {
        sel = id
        sel_cur_pos = position(id)
        diagonals()
    }
}

function diagonals() {
    let row = Number(sel_cur_pos[0])
    let col = Number(sel_cur_pos[1])

    let arr1 = []
    let arr2 = []
    let arr3 = []
    let arr4 = []

    let i = 0;
    while (-1 < row && row < 7 && -1 < col && col < 7) {
        row++
        col++
        arr1[i] = String(row) + col
        i++
    }
    row = Number(sel_cur_pos[0]); col = Number(sel_cur_pos[1]); i = 0;

    while (-1 < row && row < 7 && 0 < col && col < 8) {
        row++
        col--
        arr2[i] = String(row) + col
        i++
    }
    row = Number(sel_cur_pos[0]); col = Number(sel_cur_pos[1]); i = 0;

    while (0 < row && row < 8 && 0 < col && col < 8) {
        row--
        col--
        arr3[i] = String(row) + col
        i++
    }
    row = Number(sel_cur_pos[0]); col = Number(sel_cur_pos[1]); i = 0;

    while (0 < row && row < 8 && -1 < col && col < 7) {
        row--
        col++
        arr4[i] = String(row) + col
        i++
    }

    arr1.forEach((e) => document.getElementById("c" + e).toggleAttribute("hidden"))
    arr2.forEach((e) => document.getElementById("c" + e).toggleAttribute("hidden"))
    arr3.forEach((e) => document.getElementById("c" + e).toggleAttribute("hidden"))
    arr4.forEach((e) => document.getElementById("c" + e).toggleAttribute("hidden"))


}

function queen_preview(id) {
    hide()
    if (sel == id)
        sel = null
    else {
        sel = id
        sel_cur_pos = position(id)
        diagonals()
        linear()
    }
}

//pawns
function pawn_preview(id) {
    hide()
    if (sel == id) {
        sel = null
    }
    else {
        sel = id
        sel_cur_pos = position(id)
        pawn_display(sel_cur_pos, id)
    }
}

function pawn_cap_preview() {
    let r = Number(sel_cur_pos[0])
    let c = Number(sel_cur_pos[1])
    let p = indentify()

    // white pieces
    if (p == 1) {
        if (grid[r - 1][c + 1] == 2) document.getElementById("c" + (r - 1) + (c + 1)).toggleAttribute("hidden")
        if (grid[r - 1][c - 1] == 2) document.getElementById("c" + (r - 1) + (c - 1)).toggleAttribute("hidden")
    }
    //black pieces
    else {
        if (grid[r + 1][c + 1] == 1) document.getElementById("c" + (r + 1) + (c + 1)).toggleAttribute("hidden")
        if (grid[r + 1][c - 1] == 1) document.getElementById("c" + (r + 1) + (c - 1)).toggleAttribute("hidden")
    }

}

function pawn_display(pos, id) {

    let condition = (sel_cur_pos > 9 && sel_cur_pos < 18) || (sel_cur_pos > 59 && sel_cur_pos < 68)
    let white = (Number(id[1] + id[2]) > 59 && Number(id[1] + id[2]) < 69)
    if (condition) {
        if (white) {
            let cricle1 = document.getElementById("c" + String(Number(pos) - 10))
            let cricle2 = document.getElementById("c" + String(Number(pos) - 20))
            cricle1.toggleAttribute("hidden")
            cricle2.toggleAttribute("hidden")
        }
        else {
            let cricle1 = document.getElementById("c" + String(Number(pos) + 10))
            let cricle2 = document.getElementById("c" + String(Number(pos) + 20))
            cricle1.toggleAttribute("hidden")
            cricle2.toggleAttribute("hidden")
        }
    }

    else {
        if (white) {
            let cricle = document.getElementById("c" + String(Number(pos) - 10))
            cricle.toggleAttribute("hidden")
        }
        else {
            let cricle = document.getElementById("c" + String(Number(pos) + 10))
            cricle.toggleAttribute("hidden")
        }
    }
    pawn_cap_preview()
}


