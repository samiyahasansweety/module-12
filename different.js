    function chowdurify(name ) {
        const fullName = name + ' ' + 'chowdury' ;
        return fullName;
    }
    const robinchow = chowdurify('robin');
    // console.log(robinchow);
    const shammiChow = chowdurify('Shammi');
    // console.log(shammiChow);

    function fullName(firstName , lastName) {
        const fullName = firstName + ' ' + lastName;
        return fullName;
    }

    const mohammad = fullName('Mohammad' , 'Ali');
    // console.log(mohammad);

    function doubleOrHalf(price , isDouble) {
  if (isDouble === true){
    const askingprice = price * 2;
    return askingprice;
  }
}

const myPrice = doubleOrHalf(100 , true);
console.log('price of mango', myPrice);