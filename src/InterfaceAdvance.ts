interface chai{
    flavour:string
    price:number
    milk?:boolean
}

const masala:chai = {
    flavour:"Msala",
    price:20
}


interface Shop{
    readonly id :number
    name:string
}


const s: Shop= {id:1,name:"Chaicode caffe"}


interface DiscountCalculator{
    (price:number):number
}

const apply50 : DiscountCalculator = (p)=> p*0.2

//We can Define methods only in interface not in type

interface TeaMachine{
    start():void  // this is called signature
    stop():void
}

const machine : TeaMachine = {
    start()
    {
        console.log("start");
        
    },
    stop()
    {
        console.log("stop");
        
    }
}

//index signature


interface ChaiRating{
    [flavour:string]:number
}

const ratings : ChaiRating = {
   masala:2,
   ginger:2
}


//interface extends

interface User{
    age:number
}


interface User{
    name:string
}

const u : User={
    name:"Aman",
    age:20
}


interface A {a:string}
interface B {b:string}


interface C extends A, B {}



//Gee







































































