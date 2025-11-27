import prisma from "../../lib/prisma.mjs";
import { hashPassword, comparePassword } from "../../utils/hash.mjs";
import { signToken } from "../../utils/jwt.mjs";

export const register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    const existingAdmin = await prisma.admin.findUnique({
      where: {
        email,
      },
    });

    if (existingAdmin) {
      return res.status(400).json({
        status: "error",
        message: "Admin dengan email tersebut sudah terdaftar",
      });
    }

    const newAdmin = await prisma.admin.create({
      data: {
        email,
        password: await hashPassword(password),
        name,
      },
    });

    return res.status(201).json({
      status: "success",
      data: {
        admin: newAdmin,
      },
    });
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await prisma.admin.findUnique({
      where: {
        email,
      },
    });

    if (!admin) {
      return res.status(400).json({
        status: "error",
        message: "Email atau password salah",
      });
    }

    const isPasswordValid = await comparePassword(password, admin.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        status: "error",
        message: "Email atau password salah",
      });
    }

    const token = signToken({ id: admin.id, email: admin.email });

    return res.status(200).json({
      status: "success",
      data: {
        token,
      },
    });
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server",
    });
  }
};
