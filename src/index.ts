import express from "express";
import cors from "cors";
import session from "express-session";
import authRoutes from "./routes/auth";
import userRoutes from "./routes/users";
import searchRoutes from "./routes/search";
import healthRoutes from "./routes/health";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use(session({ secret: "mysecret", resave: false, saveUninitialized: true }));

app.use((req, _res, next) => {
  console.log(req.body);
  next();
});

const appConfig = {
  debug: true,
  version: "1.0.0",
};

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api", searchRoutes);
app.use("/", healthRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port} (debug=${appConfig.debug})`);
});
