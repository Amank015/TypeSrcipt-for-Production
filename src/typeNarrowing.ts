//Type Narrowing --> specify kar dena kisi ka type

// typeof Type gurad
function getChai(kind:string | number)
{
    if(typeof kind === "string")
    {
        return `Making ${kind} chai...`
    }
    return `Chai order: ${kind}`
}

function serveChai(msg? :string)
{
    if(msg)
    {
        return `Serving ${msg}`
    }
    return `Serving default masala`
}

function orderChai(size:"small" | "medium" | "large" | number)
{
    if(size === "small")
    {
        return `small cutting chai`
    }
    if(size === "medium" || size === "large")
    {
        return "Extra chai"
    }
    return `Chai numbers ${size}`
}



//Type Guards

class KulhadChai
{
    serve()
    {
        return `Serving kulhad chai`
    }

}

class CuttingChai
{
    serve()
    {
        return "Serving cutting chai"
    }
}

//instanceof type Guard
function Serve(chai:KulhadChai | CuttingChai) 
{
    if(chai instanceof KulhadChai)
    {
        return chai.serve()
    }

    if(chai instanceof CuttingChai)
    {
        return chai.serve()
    }

}



//Custom Type Guard

type ChaiOrder =
{
    type:string
    sugar:number
}

function isChaiOrder(obj:any):obj is ChaiOrder
{
   return(
      typeof obj === "object" && obj !== null &&
      typeof obj.type === "string" && 
      typeof obj.sugar === "number"
   )
}


function ServeOrder(item:ChaiOrder | string)
{
  if(isChaiOrder(item))
  {
    return `Serving ${item.type} chai with ${item.sugar}`
  }

  return `Serving custom chai: ${item}`
}




