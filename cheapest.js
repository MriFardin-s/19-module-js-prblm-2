const phones =[
    {name: 'samsung', prices:20000, camera:'12mp', color:'black'},
    {name: 'xaomi', prices:40000, camera:'12mp', color:'black'},
    {name: 'Oppo', prices:90000, camera:'12mp', color:'black'},
    {name: 'Iphone', prices:60000, camera:'12mp', color:'black'},
    {name: 'walton', prices:120000, camera:'12mp', color:'black'},
    {name: 'vivo', prices:6200, camera:'12mp', color:'black'},
    {name: 'HTC', prices:60000, camera:'12mp', color:'black'},
]


function getCheapestPhone(phones){
    let min = phones[0];
    for(const phone of phones){
        if(phone.prices < min.prices){
            min = phone;
        }

    }
    return min ;
    
}

const cheap = getCheapestPhone(phones)
console.log(cheap);

