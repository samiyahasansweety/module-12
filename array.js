const odds = [15,23,25,27];
let sumOdds = 0;
for(const num of odds) {
    sumOdds = sumOdds + num;
}

function sumOfArray(array) {
    console.log('inside the function', array)
let sum = 0;
for(const num of array){
console.log(num);
sum = sum+num;
return sum;
}
}

const result = sumOfArray(sumOdds);
console.log(result);
