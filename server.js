const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://sanikapisal43_db_user:sanika1903@cluster0.cmnu0zp.mongodb.net/carshop?retryWrites=true&w=majority')
    .then(() => console.log('✅ MongoDB Connected!'))
    .catch(err => console.log('Mongo Error:', err));

const User = mongoose.model('User', new mongoose.Schema({
    name: String,
    email: String,
    password: String
}));

app.get('/', (req, res) => {
    res.send('Backend Chalu Aahe! CarShop Backend Working! 🎉');
});

app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const old = await User.findOne({ email });
        if (old) return res.status(400).json({ message: 'Ha Email aadhi ch Register aahe! Login kara.' });
        const user = new User({ name, email, password });
        await user.save();
        res.json({ message: 'Register Success' });
    } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('Login try:', email);
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Ha Email Register nahi! Adhi Register kara.' });
        if (user.password !== password) return res.status(400).json({ message: 'Password chukicha aahe!' });
        console.log('Login Success:', email);
        res.json({ message: 'Login Success', email: user.email, name: user.name });
    } catch (e) { res.status(500).json({ message: 'Server Error' }); }
});

app.get('/api/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.listen(3000, () => console.log('Backend chalu aahe - http://localhost:3000'));