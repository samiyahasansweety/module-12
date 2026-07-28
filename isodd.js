function isOdd(number) {
    console.log(number % 2);
    if(number % 2 === 1) {
        return true;
    }
    else{
        return false;
    }
}
const result = isOdd(41);
console.log(result);