import express from "express";
import { payments } from "./payments";
import { profiles } from "./profiles";

export const app = express();
app.use(express.json());
app.use(payments);
app.use(profiles);

if (require.main === module) {
  app.listen(Number(process.env.PORT || 3000));
}
