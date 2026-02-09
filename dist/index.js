"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const db_1 = require("./db");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/", (req, res) => {
    res.json({
        message: "hi there"
    });
});
app.post("/user", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    try {
        const user = await db_1.prisma.user.findMany({ where: {
                username
            } });
        if (user) {
            res.json("user exists ");
        }
        await db_1.prisma.user.create({
            data: {
                username, password
            }
        });
        console.log("data inserted");
        res.json({
            message: "data inserted"
        });
    }
    catch (err) {
        res.json({
            err
        });
    }
});
app.get("/users", async (req, res) => {
    const users = await db_1.prisma.user.findMany();
    res.json({
        users
    });
});
app.listen(3000);
//# sourceMappingURL=index.js.map