const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const contactRoutes = require("./routes/contacts");
app.use("/api/contacts", contactRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
