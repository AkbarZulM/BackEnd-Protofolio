import prisma from "../../lib/prisma.mjs";

export const createProject = async (req, res) => {
  try {
    const {
      title,
      slug,
      description,
      toolId,
      githubUrl,
      demoUrl,
      isPublished,
    } = req.body;

    const file = req.file;

    if (!file) {
      return res.status(400).json({
        status: "error",
        message: "Image wajib di-upload",
      });
    }

    const imagePath = `/uploads/${file.filename}`;

    const tools = await prisma.tool.findMany();

    const tool = tools.find((tool) => tool.id === Number(toolId));

    if (!tool) {
      return res.status(400).json({
        status: "error",
        message: "Tool dengan ID tersebut tidak ditemukan",
      });
    }

    const newProject = await prisma.project.create({
      data: {
        title,
        slug,
        description,
        thumbnail: imagePath,
        toolId: tool.id,
        githubUrl,
        demoUrl,
        isPublished,
      },
    });

    return res.status(201).json({
      status: "success",
      data: {
        project: newProject,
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

export const getAllProjects = async (req, res) => {
  try {
    // ambil page & limit dari query, default page=1, limit=10
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (page < 1 || limit < 1) {
      return res.status(400).json({
        status: "error",
        message: "page dan limit harus lebih dari 0",
      });
    }

    const skip = (page - 1) * limit;

    // hitung total data
    const totalItems = await prisma.project.count();

    // ambil data sesuai page
    const projects = await prisma.project.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    const totalPages = Math.ceil(totalItems / limit);

    const meta = {
      page,
      limit,
      totalItems,
      totalPages,
      hasPrev: page > 1,
      hasNext: page < totalPages,
      prevPage: page > 1 ? page - 1 : null,
      nextPage: page < totalPages ? page + 1 : null,
    };

    return res.status(200).json({
      status: "success",
      data: projects,
      meta,
    });
  } catch (error) {
    console.error("ERROR getAllProjects:", error);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server",
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    const { title, description, toolId, githubUrl, demoUrl, isPublished } =
      req.body;

    const file = req.file;

    if (!file) {
      return res.status(400).json({
        status: "error",
        message: "Image wajib di-upload",
      });
    }

    const imagePath = `/uploads/${file.filename}`;

    const tools = await prisma.tool.findMany();

    const tool = tools.find((tool) => tool.id === Number(toolId));

    if (!tool) {
      return res.status(400).json({
        status: "error",
        message: "Tool dengan ID tersebut tidak ditemukan",
      });
    }

    const updatedProject = await prisma.project.update({
      where: { id: Number(id) },
      data: {
        title,
        description,
        thumbnail: imagePath,
        toolId: tool.id,
        githubUrl,
        demoUrl,
        isPublished,
      },
    });

    return res.status(200).json({
      status: "success",
      data: {
        project: updatedProject,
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

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.project.delete({
      where: { id: Number(id) },
    });

    return res.status(200).json({
      status: "success",
      message: "Project berhasil dihapus",
    });
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server",
    });
  }
};
