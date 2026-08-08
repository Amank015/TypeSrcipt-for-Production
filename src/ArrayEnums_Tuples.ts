const chaiFlavours : string[] = ["masala", "Adrak"]
const chaiPrice : number[] = [10,20]


const rating : Array<number> = [4.5,2.0]

type Chai = {
    name:string
    price:number
}

const menu : Chai[] = [
    {name:"Masala", price:20}
]


//Readonly means we can define any properties but we cannot modified


const cities : readonly string[] = ["Delhi", "Jaipur"]


const table : number[][] = [
    [1,2,5],
    [1,5,8]
]

let chaiTuple : [string,number]
chaiTuple = ["masla", 20]


let userInfo : [string,number,boolean?]
userInfo = ["arun", 20,]
userInfo = ["Aman", 20,false]

const location : readonly [number,number] = [28.66,32.32]

const chaiItems : [name:string, price:number] = ["Masala", 25]


enum Cupsize {
    Small,
    medium,
    large
}


const size = Cupsize.large

enum status {
    PENDING =100,
    SERVED, // 101
    CANCELLED // 102
}

enum ChaiType {
    MASALA = "masala",
    GINGER = "ginger"
}


function makeChai(type:ChaiType)
{
    console.log(`Making:${type}`);
    
}

makeChai(ChaiType.GINGER)
makeChai(ChaiType.MASALA)

//Hitrogenous value

enum randomvalue{
    id=1,
    Name="hello"
}


const enum statuss {
    PENDING =100,
    SERVED, // 101
    CANCELLED // 102
}

//gotchas means - hidden difficulties

let t : [string,number] = ["chai", 10]
t.push("extra")

