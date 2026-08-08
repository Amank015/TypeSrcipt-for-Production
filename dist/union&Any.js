"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let subs = 20; // this is called union
let apireQuestStatus = "pending";
apireQuestStatus = "success";
let airLineSeat = "aisle";
airLineSeat = "window";
//Any 
const orders = ["12", "25", "60"];
let currentOrder;
for (let order of orders) {
    if (order === "28") {
        currentOrder = order;
        break;
    }
    currentOrder = "12";
}
console.log(currentOrder);
//# sourceMappingURL=union&Any.js.map