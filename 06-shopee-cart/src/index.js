import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

//criando dois itens
const item1 = await createItem("Camiseta Charlin.Brown", 35.99, 2);
const item2 = await createItem("Peruca para calvos e carecas", 79.99, 2);
const item3 = await createItem("Chuveiro que toca música via bluetooth", 39.99, 3);

// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);

await cartService.removeItem(myCart, item1);
await cartService.removeItem(myCart, item3);
await cartService.removeItem(myCart, item3);

await cartService.displaycart(myCart);
// deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
