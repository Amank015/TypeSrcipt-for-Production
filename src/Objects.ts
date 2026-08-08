let tea: {
  name: string;
  price: number;
  isHot: boolean;
};

tea = {
  name: "Ginger Tea",
  price: 25,
  isHot: true,
};

//other objects

type Tea = {
  name: string;
  price: number;
  ingrdients: string[];
};

const adrakChai: Tea = {
  name: "Adrak chai",
  price: 25,
  ingrdients: ["gineger", "tea", "leaves"],
};

// other objects

type Cup = {
  size: string;
};

let smallCup: Cup = {
  size: "200ml",
};

let bigCup = {
  size: "500ml",
  material: "Steel",
};

smallCup = bigCup;

//adding extra properties in types
type Brew = { brewTime: number };
const coffee = { brewTime: 5, beans: "Arabica" };
const chaiBrew: Brew = coffee;

//
type User = {
  name: string;
  password: string;
};

const u: User = {
  name: "HEllo",
  password: "123",
};

type Item = { name: string; quantity: number };
type Address = { street: string; pin: number };

type Order = {
  id: string;
  items: Item[];
  address: Address;
};

//Partial properties in ts for making optional
type chai = {
  name: string;
  price: number;
  isHot: boolean;
};

const updateChai = (updates: Partial<chai>) => {
  console.log("updating chai with", updates);
};

updateChai({ price: 25 });
updateChai({ isHot: false });
updateChai({});

//Required properties in ts

type ChaiOrder = {
  name?: string;
  quantity?: number;
};

const placeOrder = (order: Required<ChaiOrder>) => {
  console.log(order);
};

placeOrder({
  name: "Masala Chai",
  quantity: 2,
});

//Pick properties in ts
type CHai = {
  name: string;
  price: number;
  isHot: boolean;
  ingredients: string[];
};

type BasicChaiInfo = Pick<CHai, "name" | "price">;

const chaiInfo: BasicChaiInfo = {
  name: "Lemon tea",
  price: 30,
};

//Omit in ts

type CHaiNew = {
  name: string;
  price: number;
  isHot: boolean;
  ingredients: string[];
};


type PublicChai = Omit<CHaiNew, "secrectIngredients">


