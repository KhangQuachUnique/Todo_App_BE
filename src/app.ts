import express, { Response, Request } from "express";

const app = express();
const PORT = 8081;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello world");
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
