import prisma from "../../lib/prisma.cjs";

export const getAllTools = async (req, res) => {
  try {
    const tools = await prisma.tool.findMany();

    return res.status(200).json({
      status: "success",
      data: {
        tools,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server",
    });
  }
};
