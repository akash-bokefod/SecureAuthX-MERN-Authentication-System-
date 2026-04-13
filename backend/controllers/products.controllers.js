import { sendResponce } from "../functions/responce.js";

const products = [
  { id: 1, name: "iPhone 14", price: 79999 },
  { id: 2, name: "Samsung Galaxy S22", price: 69999 },
  { id: 3, name: "Dell Laptop", price: 55000 },
  { id: 4, name: "HP Pavilion", price: 60000 },
  { id: 5, name: "Sony Headphones", price: 3000 },
  { id: 6, name: "Boat Earbuds", price: 1500 },
  { id: 7, name: "Nike Shoes", price: 4500 },
  { id: 8, name: "Adidas T-Shirt", price: 1200 },
  { id: 9, name: "Smart Watch", price: 3500 },
  { id: 10, name: "Bluetooth Speaker", price: 2500 }
];

export const allProducts=(req,res)=>{
    sendResponce(res,200,true,"Products fetched successfully",products);
}