let boxes = document.querySelectorAll('.box');
let resetButton = document.querySelector('#reset');
let newgameButton = document.querySelector('#Newgame');
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');
let turnO = true;
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add('hide');
}
boxes.forEach((box) => {
    box.addEventListener('click', () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        chekWinner();
    })
});
const diasbleboxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}
const showwinerMessage = (winner) => {
    msg.innerText = `The winner is ${winner}`;
    msgContainer.classList.remove('hide');
    diasbleboxes();
}
const chekWinner = () => {
    for (let pattern of winningConditions) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {

                showwinerMessage(pos1val);
            }
        }
    }

};
newgameButton.addEventListener('click', resetGame);
resetButton.addEventListener('click', resetGame);


