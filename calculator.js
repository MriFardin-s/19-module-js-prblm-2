function add(num1, num2){
    const sum = num1 + num2
    return sum;
}

function suntract(num1,num2){
    return num1 - num2;
}
function multiply (num1,num2){
    return num1 * num2;
}
function divide (num1,num2){
    return num1 /num2
}


function calculator(a, b, operation){
    if(operation === 'add'){
        const result = add(a,b);
        return result
    }
    else if ( operation === 'subtract'){
        const result = suntract (a,b);
        return result;
    }

    else if(operation === 'multiply'){
        return multiply(a,b);
    }
    else if(operation === 'divide'){
        return divide (a,b);
    }
    else {
        return 'only add sub multiply divide  is allowed '
    }
}

const result = calculator(5,7, 'add')
console.log(result);
