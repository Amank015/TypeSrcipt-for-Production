let subs: number | string = 20    // this is called union

let apireQuestStatus : "pending" | "success" | "error" = "pending"

apireQuestStatus = "success"

let airLineSeat : "aisle" | "window" | "middle" = "aisle"

airLineSeat = "window"


//Any 

const orders = ["12","25","60"]

let currentOrder: string | undefined


for(let order of orders)
{
    if(order === "28")
    {
     
        currentOrder = order
        break
    }
    currentOrder = "12"
}
console.log(currentOrder);
