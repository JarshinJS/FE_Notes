let cart = [
    {
        id:1,
        name:"Iphone",
        price:32000,
        qty:4
    },
    {
        id:2,
        name:"mac Book",
        price:52300,
        qty:4
    },
    {
        id:3,
        name:"mac studio",
        price:856880,
        qty:4
    },
    {
        id:4,
        name:"iwatch",
        price:25468,
        qty:4
    },
]


// cart.forEach((c)=>{
//     console.log("Name",c.name)
//     console.log("Name",c.price)
//     console.log("Qty",c.qty)

// })


let total=cart.map((c)=>{
    return {
        name:c.name,
        total:c.price*c.qty
    }
})
console.log(total)

let filterpdt = cart.filter((c)=>{
    return c.price>2000;
})
console.log(filterpdt)


//find() is used to find single product
let product = cart.find((e)=>e.id==1)
console.log(product)

/* Method           purpose                                                 Returns
   foreach()        Execute for each elements                               undefined
   map()            Transform elemenrs                                      New array
   filter()         Select match elements                                   New array
   find()           Find first matching elements                            elements or undefined
   reduce()         calculate one result                                    single accumullated value
