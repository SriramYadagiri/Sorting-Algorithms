const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let size = 20;
let w = canvas.width/size;
let swapped = 0;
let array = fillArray(size);
let int;
drawArray(array);
let sizeRange = document.getElementById("size");
let startButton = document.getElementById("run");
let algorithm = document.getElementById("algos");
let oldSize = 20;

function updateRange() {
    size = parseInt(sizeRange.value);
    if (size!=oldSize && !int) {
        array = fillArray(size);
        w = canvas.width/size;
        drawArray(array);
        oldSize = size;
    }

    document.getElementById("displaySize").innerHTML = sizeRange.value;
}

let rangeInt = setInterval(updateRange, 1);

startButton.onclick = () => {
    if(int) clearInterval(int);
    ind = 0;
    array = fillArray(size);
    w = canvas.width/size;
    drawArray(array);
    switch (algorithm.value) {
        case "bubble":
            bubbleSort();
            break;
        case "selection":
            selectionSort();
            break;
        case "insertion":
            insertionSort();
            break;
        case "cocktail":
            cocktailSort();
            break;
        case "gnome":
            gnomeSort();
            break;
        case "bogo":
            bogoSort();
            break;
    }
};

function drawArray(array) {
    rect(0, 0, canvas.width, canvas.height, "lightgray");
    for (let i = 0; i < array.length; i++) {
        let color = i == highlight ? "violet" : "teal";
        rect(i*w+2, 0, w/1.5, array[i], color);
    }
}

function swap(i1, i2) {
    let x = array[i1];
    array[i1] = array[i2];
    array[i2] = x;
}

function fillArray(size) {
    let newArr = [];
    for (let i = 0; i < size; i++) {
        newArr.push(Math.floor(Math.random()*canvas.height));
    }
    return newArr;
}

function arrayIsSorted(array) {
    for (let i = array.length; i > 0; i--) {
        if(array[i] < array[i-1]) return false;
    }
    return true;
}

function rect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}