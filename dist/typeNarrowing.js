"use strict";
//Type Narrowing --> specify kar dena kisi ka type
Object.defineProperty(exports, "__esModule", { value: true });
// typeof Type gurad
function getChai(kind) {
    if (typeof kind === "string") {
        return `Making ${kind} chai...`;
    }
    return `Chai order: ${kind}`;
}
function serveChai(msg) {
    if (msg) {
        return `Serving ${msg}`;
    }
    return `Serving default masala`;
}
function orderChai(size) {
    if (size === "small") {
        return `small cutting chai`;
    }
    if (size === "medium" || size === "large") {
        return "Extra chai";
    }
    return `Chai numbers ${size}`;
}
//Type Guards
class KulhadChai {
    serve() {
        return `Serving kulhad chai`;
    }
}
class CuttingChai {
    serve() {
        return "Serving cutting chai";
    }
}
//instanceof type Guard
function Serve(chai) {
    if (chai instanceof KulhadChai) {
        return chai.serve();
    }
    if (chai instanceof CuttingChai) {
        return chai.serve();
    }
}
function isChaiOrder(obj) {
    return (typeof obj === "object" && obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number");
}
function ServeOrder(item) {
    if (isChaiOrder(item)) {
        return `Serving ${item.type} chai with ${item.sugar}`;
    }
    return `Serving custom chai: ${item}`;
}
//# sourceMappingURL=typeNarrowing.js.map