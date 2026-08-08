/*class Chai{
    flavour:string
    price:number

    constructor(flavour:string,price:number)
    {
      this.flavour = flavour
      this.price = price
      console.log(this);
      
    }

}

const masalaChai = new Chai("Ginger",21)
masalaChai.flavour = "Masala"



*/
//Access Modifiers

// For Commenting & unCommenting whole code -> Shift + Alt + A


class Chai
{
    public flavour : string = "Masala"
    private secretIngredients = "Cardamon"

    reveal()
    {
        return this.secretIngredients
    }

 }
 
 const c = new Chai()

 class Shop{
     protected ShopName = "Chai corner"
 }

 class Branch extends Shop
 {
     getName()
     {
        return this.ShopName
     }    
 }



 class Walet{
  #balance = 100 //for private 
 
    getBalance()
    {
        return this.#balance
    }
 }

 const w = new Walet()
 


 //Readonly property

 class cup{
    readonly capacity: number = 250

    constructor(capacity:number)
    {
        this.capacity = capacity
    }

 }



 class ModernChai{
    private _sugar = 2

    get sugar()
    {
        return this._sugar
    }

    set sugar(value:number)
    { 
        if(value>5)
        {
            throw new Error("Too sweet")
            this._sugar = value
        }
    }
 }


 const MChai = new ModernChai()
MChai.sugar



//static 
// Static value access with class not the objects

class EkChai{
    static ShopName = "Chaicode caffe"
   
    constructor(public flavour:string)
    {

    }
}

console.log(EkChai.ShopName);



//abstract method

abstract class drink{
    abstract make():void
}

class MyChai extends drink
{
    make(): void {
        console.log("Brewing chai");
        
    }
}


//Composition 
class Heater{
    heat()
    {

    }
}

class ChaiMaker{
    constructor(private heater:Heater)
    {

    }

    make()
    {
        this.heater.heat
    }
}
























