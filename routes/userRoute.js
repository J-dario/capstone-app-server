import express from "express";
import { fetch, create, update, deleteUser, fetchUser, getFavouriteSounds, updateFavouriteSounds } from "../Backend/mongo.js";

const route = express.Router();

route.get("/getAllUsers", fetch);
route.post("/create", create);
route.put("/update/:id", update);
route.delete("/delete/:id", deleteUser);
route.post("/fetchUser", fetchUser);
route.get("/favouriteSounds/:id", getFavouriteSounds);
route.put("/favouriteSounds/:id", updateFavouriteSounds);

export default route;