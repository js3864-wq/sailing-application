import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? 3001);

createApp().listen(port, () => {
  console.log(`SailMPLS server listening on http://localhost:${port}`);
});
