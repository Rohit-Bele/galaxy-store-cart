const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const Product = require('./model/Product');
const methodOverride = require('method-override');
const User = require('./views/User'); // Updated path to User model

//connect to database
mongoose.connect('mongodb://127.0.0.1:27017/product')
.then(()=>{
    console.log('connected to database');
}).catch((err)=>{
    console.log("error", err);
})

//set template
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.static(path.join(__dirname,'public')));

//using middleware for my post request
app.use(express.urlencoded({extended:false}));
app.use(methodOverride('_method'));

//task 1 ->to display all the products
app.get("/login1",(req,res)=>{
    res.sendFile(path.join(__dirname, 'views/login1.html'));
});

app.get("/signup2",(req,res)=>{
    res.sendFile(path.join(__dirname, 'views/signup2.html'));
});

app.post('/login1', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        
        if (user && user.password === password) { // In production, use proper password hashing
            res.redirect('/products');
        } else {
            res.send('Invalid login credentials');
        }
    } catch (error) {
        console.log('Login error:', error);
        res.status(500).send('Error during login');
    }
});

app.post('/signup2', async (req, res) => {
    try {
        const newUser = new User({
            username: req.body.username,
            password: req.body.password // In production, hash the password
        });

        await newUser.save();
        console.log('User saved successfully');
        res.redirect('/login1');
    } catch (error) {
        console.log('Error saving user:', error);
        res.send('Error during signup');
    }
});

app.get('/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.render('index', { products });
    } catch (error) {
        console.log('Error fetching products:', error);
        res.status(500).send('Error loading products');
    }
});

//task 2 -> create a new page to send data
app.get('/products/new',(req,res)=>{
    res.render('new');
});

//task3-> add a product to the database
app.post('/products',async(req,res)=>{
    try {
        const { name, image, price, description } = req.body;
        const newProduct = new Product({ name, image, price, description });
        await newProduct.save();
        res.redirect('/products');
    } catch (error) {
        console.log('Error creating product:', error);
        res.status(500).send('Error creating product');
    }
});

//task 4 -> show a particular product
app.get('/products/:id',async(req,res)=>{
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).send('Product not found');
        }
        res.render('show', { product });
    } catch (err) {
        res.status(500).send('Invalid product ID');
    }
});

//task 5 -> see the form of a particular product
app.get('/products/:id/edit',async(req,res)=>{
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).send('Product not found');
        }
        res.render('edit', { product });
    } catch (err) {
        res.status(500).send('Invalid product ID');
    }
});

// task-6 -> update the product 
app.patch('/products/:id',async(req,res)=>{
    try {
        const { name, price, description } = req.body;
        const product = await Product.findByIdAndUpdate(req.params.id, 
            { name, price, description },
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).send('Product not found');
        }
        res.redirect('/products');
    } catch (err) {
        res.status(500).send('Error updating product');
    }
});

//Delete the product
app.delete('/products/:id',async(req,res)=>{
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).send('Product not found');
        }
        res.redirect('/products');
    } catch (err) {
        res.status(500).send('Error deleting product');
    }
});

const PORT = 8000;
app.listen(PORT,()=>{
    console.log(`server is connected on port ${PORT}`);
});