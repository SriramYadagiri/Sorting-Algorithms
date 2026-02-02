let highlight;

function bubbleSort() {
    let swapped = true;
    let end = array.length;
    int = setInterval(() => {
        if (swapped) {
            swapped = false;
            for (let i = 0; i<end; i++) {
                if (array[i] > array[i+1]) {
                    swap(i, i+1);
                    highlight = i;
                    swapped = true;
                }
            }
            end--;
            drawArray(array);
        } else {
            clearInterval(int);
             
            rangeInt = setInterval(updateRange, 1);
        }
    }, 1);
}

function selectionSort() {
    let ind = 0;
    let newArr = [];
    int = setInterval(() => {
        var smallestIndex = 0;
        for(var i = 0; i<array.length; i++) {
            if(array[i]<array[smallestIndex]) {
                smallestIndex = i;
                highlight = smallestIndex;
            }
        }

        if(ind < array.length) {
            newArr.push(array[smallestIndex]);
            array.splice(smallestIndex, 1);
            drawArray(newArr.concat(array));
            ind--;
            ind++;
        } else {
            highlight++;
            clearInterval(int);
             
            rangeInt = setInterval(updateRange, 1);
            array = newArr;
            drawArray(array);
            console.log(array);
        }
    }, 1);
}

function insertionSort() {
    let ind = 1;
    int = setInterval(() => {
        if (ind < array.length) {
            highlight = ind;
            drawArray(array);
            if(array[ind] < array[ind-1]) {
                swap(ind, ind-1);
                for (let i = ind-1; i>0; i--) {
                    if(array[i] < array[i-1]) {
                        swap(i, i-1);
                        highlight = i;
                    } else break;
                }
            } else ind++;
        } else {
            clearInterval(int);
             
            rangeInt = setInterval(updateRange, 1);
            drawArray(array);
            console.log(array);
        }
    }, 1);
}

function cocktailSort() {
    let swapped = true;
    let start = 0;
    let end = array.length-1;

    int = setInterval(() => {
        if (swapped) {
            swapped = false;

            for (let i = start; i < end; i++) {
                if (array[i] > array[i+1]) {
                    highlight = i;
                    swap(i, i+1);
                    swapped = true;
                }
            }
            drawArray(array);

            if (!swapped) {
                clearInterval(int);
                 
                rangeInt = setInterval(updateRange, 1);
                drawArray(array);
                console.log(array);
            }
            
            swapped = false;

            end--;
            for (let i = end-1; i >= start; i--) {
                if (array[i] > array[i+1]) {
                    highlight = i;
                    swap(i, i+1);
                    swapped = true;
                }
            }
            drawArray(array);

            start++;
        } else {
            clearInterval(int);
             
            rangeInt = setInterval(updateRange, 1);
            drawArray(array);
            console.log(array);
        }
    }, 1);

    console.log(array);
}

function gnomeSort() {
    let ind = 0;
    int = setInterval(() => {
        highlight = ind;
        if (ind < array.length) {
            if (ind == 0) ind++;
            if (array[ind] >= array[ind-1]) ind++;
            else {
                swap(ind, ind-1);
                drawArray(array);
                ind--;
            }
        } else {
            clearInterval(int);
            rangeInt = setInterval(updateRange, 1);
            console.log(array);
        }
    }, 1);
}

function bogoSort() {
    int = setInterval(() => {
        drawArray(array);
        if(!arrayIsSorted(array)) {
            array.sort(() => 0.5 - Math.random());
        } else {
            clearInterval(int);
            rangeInt = setInterval(updateRange, 1);
            console.log(array);
        }
    }, 1);
}