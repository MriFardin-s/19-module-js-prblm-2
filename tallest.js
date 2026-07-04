const heights = [65, 66, 68,72,78];

function getMax(numbers){
    let large = numbers[0];
    for( const num of numbers){
        if( num > large){
            large=num;
        }
        
        
    }
    return large
}

const max = getMax(heights);
console.log('max value is', max)