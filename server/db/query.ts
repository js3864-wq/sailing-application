import { asc, eq } from "drizzle-orm";
import { closeDb, db } from "./index.js";
import { schools, spots } from "./schema.js";

const rows = await db
  .select({
    spot: spots.name,
    water: spots.bodyOfWater,
    lat: spots.lat,
    lon: spots.lon,
    school: schools.name,
  })
  .from(spots)
  .leftJoin(schools, eq(schools.spotId, spots.id))
  .orderBy(asc(spots.id), asc(schools.id));

for (const row of rows) {
  console.log(
    `${row.spot} (${row.water}) [${row.lat}, ${row.lon}] — school: ${row.school ?? "none"}`,
  );
}
await closeDb();
