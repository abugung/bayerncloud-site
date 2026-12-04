import express from 'express';
import { handler as ssrHandler } from './dist/server/entry.mjs';

const app = express();
const base = "/";

app.use(base, express.static("./dist/client/"));

app.use(ssrHandler);

const port = process.env.VITE_APP_PUBLIC_PORT || 8080;

app.listen(port, () => {
  console.log(`\nServer running at port ${port}`);
});
