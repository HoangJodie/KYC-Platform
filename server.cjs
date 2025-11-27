const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();
const fs = require("fs");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "MY_SECRET_KEY";
const expiresIn = "6h";

server.use(middlewares);
server.use(jsonServer.bodyParser);

/* Create Token */
function createToken(payload) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn });
}

/* Verify Token */
function verifyToken(token) {
  return jwt.verify(token, SECRET_KEY, (err, decode) =>
    decode !== undefined ? decode : err
  );
}

/* ---------------- LOGIN ---------------- */
server.post("/auth/login", (req, res) => {
  const { username, password } = req.body;
  const db = router.db;
  const user = db.get("users").find({ username, password }).value();

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const access_token = createToken({
    id: user.id,
    username: user.username,
    role: user.role
  });

  res.status(200).json({
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    },
    access_token
  });
});

/* ---------------- AUTH MIDDLEWARE ---------------- */
server.use((req, res, next) => {
  // Bypass login + all GET requests
  if (
    req.path.startsWith("/auth/login") ||
    req.method === "GET"
  ) {
    return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
});


/* ---------------- APPROVE REVIEW ---------------- */
server.post("/reviews/:id/approve", (req, res) => {
  const reviewId = Number(req.params.id);
  const db = router.db;
  const review = db.get("reviews").find({ id: reviewId }).value();

  if (!review) return res.status(404).json({ message: "Review not found" });

  db.get("reviews").remove({ id: reviewId }).write();

  db.get("results")
    .push({
      id: Date.now(),
      userId: review.userId,
      status: "APPROVED",
      reviewedAt: new Date().toISOString()
    })
    .write();

  res.json({ message: "Approved" });
});

/* ---------------- REJECT REVIEW ---------------- */
server.post("/reviews/:id/reject", (req, res) => {
  const reviewId = Number(req.params.id);
  const db = router.db;
  const review = db.get("reviews").find({ id: reviewId }).value();

  if (!review) return res.status(404).json({ message: "Review not found" });

  db.get("reviews").remove({ id: reviewId }).write();

  db.get("results")
    .push({
      id: Date.now(),
      userId: review.userId,
      status: "REJECTED",
      reviewedAt: new Date().toISOString()
    })
    .write();

  res.json({ message: "Rejected" });
});

/* ---------------- DEFAULT JSON SERVER ---------------- */
server.use(router);

const PORT = 4000;
server.listen(PORT, () => {
  console.log("JSON Server with Auth running on port " + PORT);
});
