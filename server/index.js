const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const projects = [
  {
    title: "Student Attendance Management System",

    description:
      "An attendance system using face recognition.",

    images: [
      attendance1,
      attendance2,
      attendance3,
      attendance4
    ],

  }
    ,
  {
    title: "memory-card-game using react js",

    description:
      "A memory card game built with React.js.",

    images: [
      memory1,
      memory2,
      memory3,
      memory4
    ],

  }
];

app.get("/", (req, res) => {
  res.json(projects);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});