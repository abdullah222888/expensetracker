// import { Request, Response } from "express";

// import { prsima } from "../generated/prisma";
// const prisma = require("../generated/prisma");
// const { PrismaClient } = require("../generated/prisma");
// const { prisma } = require("../lib/prisma");
import { prisma } from "../generated/prisma";

// const prisma = new PrismaClient();

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    // const existingUser = await prisma.user.findOne({
    //   email,
    //   password,
    // });
    // if (!existingUser) {
    //   // const newUser = await prisma.user.create({
    //   //   email,
    //   //   password,
    //   // });
    //   res.status(201).json({ message: "User Created Successfully", newUser });
    // }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};
