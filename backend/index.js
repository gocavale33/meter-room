
const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Backend kontrolü
app.get("/", (req, res) => {
  res.json({
    message: "Meter Room Backend is running!"
  });
});

// Bütün binaları getir
app.get("/buildings", async (req, res) => {
  try {
    const buildings = await prisma.building.findMany({
      include: {
        meters: true
      }
    });

    res.json(buildings);
  } catch (error) {
    res.status(500).json({
      error: "Buildings could not be loaded."
    });
  }
});
// Yeni bina ekle
app.post("/buildings", async (req, res) => {
  try {
    const { name, address } = req.body;

    const building = await prisma.building.create({
      data: {
        name,
        address
      }
    });

    res.status(201).json(building);

  } catch (error) {
    res.status(500).json({
      error: "Building could not be created.",
      details: error.message
    });
  }
});

// Yeni sayaç ekle
app.post("/meters", async (req, res) => {
  try {
    const { code, name, utilityType, unit, buildingId } = req.body;

    if (!code || !name || !utilityType || !unit || !buildingId) {
      return res.status(400).json({
        error: "All meter fields are required."
      });
    }

    const meter = await prisma.meter.create({
      data: {
        code,
        name,
        utilityType,
        unit,
        buildingId: Number(buildingId)
      }
    });

    res.status(201).json(meter);

  } catch (error) {
    res.status(500).json({
      error: "Meter could not be created.",
      details: error.message
    });
  }
});


// Yeni ölçüm ekle
app.post("/readings", async (req, res) => {
  try {
    const { meterId, value, period, source, importBatch } = req.body;

    if (
      meterId === undefined ||
      value === undefined ||
      value === null ||
      !period ||
      !source
    ) {
      return res.status(400).json({
        error: "Meter, value, period and source are required."
      });
    }

    const reading = await prisma.reading.create({
      data: {
        meterId: Number(meterId),
        value: Number(value),
        period: new Date(period),
        source,
        importBatch: importBatch || null
      }
    });

    res.status(201).json(reading);

  } catch (error) {
    res.status(500).json({
      error: "Reading could not be created.",
      details: error.message
    });
  }
});
// Bütün ölçümleri getir
app.get("/readings", async (req, res) => {
  try {
    const readings = await prisma.reading.findMany({
      include: {
        meter: {
          include: {
            building: true
          }
        }
      },
      orderBy: {
        period: "desc"
      }
    });

    res.json(readings);

  } catch (error) {
    res.status(500).json({
      error: "Readings could not be loaded.",
      details: error.message
    });
  }
});



const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
