let n=[1,7,9]
n1=n.join("-")
//console.log(n)
n2=n.pop()
//console.log(n2)
n.push(4)
//console.log(n)
n3=n.shift()
//console.log(n3)
n.unshift(2)
//console.log(n)

n.sort()
//console.log(n)
n.reverse()
//console.log(n)
n.splice(2,1,23,24)
//console.log(n)
n4=n.slice(1,3)
//console.log(n4)

let name="Maddy"
let arr1=Array.from(name)
//console.log(arr1)
/*
let n5=[3,5,1,2,4]
for(let i of n5)
{
    console.log(i)
}
for(i in n5)
{
    console.log(i)
}
for(i in n5)
{
    console.log(n5[i])
}
    */

let arr2=[45,23,21]
let a1=arr2.map((value,index,array)=>
{
    console.log(value,index,array)
    return value*value
})
console.log(a1)

let a2=arr2.filter((a)=>
{
    return a<25
})
console.log(a2)

let a3=arr2.reduce((h1,h2)=>
{
    return h1+h2
})
console.log(a3)