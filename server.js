const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// ===== MIDDLEWARE =====
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

// ===== DATABASE CONNECT =====
mongoose.connect("mongodb://127.0.0.1:27017/doorstepDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// ===== PRODUCT MODEL =====
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    image: String,
    category: String
});

const Product = mongoose.model("Product", productSchema);

// ===== HOME ROUTE =====
app.get("/", async (req, res) => {
    const products = await Product.find();
    res.render("index", { products });
});

// ===== CATEGORY ROUTE =====
app.get("/category/:name", async (req, res) => {
    const categoryName = req.params.name;
    const products = await Product.find({ category: categoryName });
    res.render("index", { products });
});

// ===== SEED ROUTE (ADD PRODUCTS) =====
app.get("/seed", async (req, res) => {

    await Product.deleteMany();

    await Product.insertMany([

        // Electronics
        { name:"Sony Headphones", price:2999, image:"https://source.unsplash.com/400x400/?headphones", category:"Electronics"},
        { name:"Dell Laptop", price:55000, image:"https://source.unsplash.com/400x400/?laptop", category:"Electronics"},
        { name:"Smart Watch", price:3999, image:"https://source.unsplash.com/400x400/?smartwatch", category:"Electronics"},

        // Fashion
        { name:"Men T-Shirt", price:799, image:"https://source.unsplash.com/400x400/?tshirt", category:"Fashion"},
        { name:"Women Dress", price:1499, image:"https://source.unsplash.com/400x400/?dress", category:"Fashion"},
        { name:"Backpack", price:999, image:"https://source.unsplash.com/400x400/?bag", category:"Fashion"},

        // Shoes
        { name:"Nike Shoes", price:3999, image:"https://source.unsplash.com/400x400/?nike shoes", category:"Shoes"},
        { name:"Adidas Sneakers", price:3499, image:"https://source.unsplash.com/400x400/?adidas shoes", category:"Shoes"},

        // Mobiles
        { name:"iPhone 14", price:70000, image:"https://source.unsplash.com/400x400/?iphone", category:"Mobiles"},
        { name:"Samsung Galaxy", price:45000, image:"https://source.unsplash.com/400x400/?samsung phone", category:"Mobiles"},
        { name:"OnePlus 11", price:50000, image:"https://source.unsplash.com/400x400/?oneplus phone", category:"Mobiles"}

    ]);

    res.send("All Products Added Successfully 🚀");
});

// ===== SERVER START =====
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
// ===== GLOBAL USER VARIABLE =====
app.use((req, res, next) => {
    res.locals.user = null;   // abhi login system nahi hai
    next();
});