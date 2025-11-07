const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const productsRoute = require('./routes/products');
const cartRoute = require('./routes/cart');
const checkoutRoute = require('./routes/checkout');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/products', productsRoute);
app.use('/api/cart', cartRoute);
app.use('/api/checkout', checkoutRoute);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
