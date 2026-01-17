const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");

// Built-in middleware
app.use(cors());
app.use(express.json());

// Mount routes (implemented in routes/)
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const volunteerRoutes = require("./routes/volunteer");
const supervisorRoutes = require("./routes/supervisor");
const publicRoutes = require("./routes/public");
const adminRoutes = require("./routes/admin");

app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/volunteer", volunteerRoutes);
app.use("/supervisor", supervisorRoutes);
app.use("/events", publicRoutes);
app.use("/admin", adminRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("RELIFY backend is running");
});

// Start server using PORT from env or default 3001
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
