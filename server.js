const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const hotelRoutes = require("./routes/hotelRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/hotels", hotelRoutes);
app.get('/', (req, res) => {
  res.send('Blissful Abodes Backend is Running!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});