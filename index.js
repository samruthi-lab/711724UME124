function sumOfArray(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}


let arr1 = [2, 5, 8, 10];
console.log("Sum:", sumOfArray(arr1)); 
