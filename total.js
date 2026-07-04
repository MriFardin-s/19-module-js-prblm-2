const products = [
    {name:'shampoo', price:300},
    {name:'shampoo', price:3300},
    {name:'shampoo', price:2300},
    {name:'shampoo', price:1300},
]


function getShopTotal(products){
    let total = 0;
    for(const product of products){
        total= total + product.price;
    } return total
}

const total = getShopTotal(products);
console.log('khosbe', total);
