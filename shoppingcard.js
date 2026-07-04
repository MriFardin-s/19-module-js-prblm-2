const products = [
    {name:'shampoo', price:300, quantity: 5},
    {name:'spant', price:3300, quantity: 7},
    {name:'juta', price:2300, quantity: 2},
    {name:'shirt', price:1300, quantity: 1},
]


function cardTotal(products){
    let total = 0;
    for(const product of products){
        const thisProductCost= product.price* product.quantity;
        total = total + thisProductCost ;
        
    } return total
}

const cost = cardTotal(products);
console.log(cost);
