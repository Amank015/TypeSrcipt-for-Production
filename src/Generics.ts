//Generics 

function wrapInArray<T>(item:T):T[]
{
    return [item]
}

wrapInArray("masala")
wrapInArray(42)
wrapInArray({flavour:"ginger"})


function pair<A,B>(a:A,b:B):[A,B]{
    return[a,b]
}

pair("masala",20)
pair({},{})


//Generics interface

interface Box<T>
{
    content:T
}
const numberBOx  : Box<number> = {content:20}
const numberBoxCup : Box<string> = {content:"10"}


//Real world use case


interface ApiPromise<T>
{
    status:number,
    data:T
}

const rest : ApiPromise<{flavour:string}> = {
    status:200,
    data:{flavour:"masala"}
}








































