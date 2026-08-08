
interface TeaRecipe{
    water:number
    milk:number

}

/*
class MasalaChai implements TeaRecipe
{
    water: number = 100
    milk: number = 20
}
*/


interface CupSize{
    size: "small" | "medium" | "Large"
}


class Chai implements CupSize
{
    size: "small" | "medium" | "Large" = "medium"
}


//with response

interface Resposne{
    status: {ok:true} | {ok:false}
}

class myRes implements Resposne
{
    status: { ok: true; } | { ok: false; } = {ok:true}
}


//Type Literal
type TeaType = "masala" | "ginger" | "lemon"

function orderChai(t:TeaType)
{
    console.log(t);
    
}

type BaseChai = {teaLeaves:number}
type Extra = {masala:number}

type MasalaChai= BaseChai & Extra


const cup :MasalaChai = {
    teaLeaves:2,
    masala:1
}


type User ={
    name:string
    bio?:string
}

const u1: User = {name:"Hitesh"}
const u2: User = {name:"Arun" ,bio:"arun.ai"}


//readonly --> if we assign the property with readonly then we cannot
// re-assign the property
type Config = {
    readonly appName:string
    version:number
}


const cfg : Config = {
    appName:"Masalaji",
    version:1
}

//cfg.appName = "Chai"














