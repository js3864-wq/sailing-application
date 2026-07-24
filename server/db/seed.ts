/**
 * SailMPLS seed data — admin-maintained, no user-submitted spots in v1.
 *
 * ⚠ VERIFY convention: every real-world claim below that has not been
 * human-verified is marked with a "⚠ VERIFY" comment on its line. This
 * covers ALL costs, fees, rules, hours, AND the existence and exact names
 * of schools. Coordinates are close approximations — spot-check before
 * relying on them for weather accuracy.
 *
 * Idempotent: re-running truncates spots/schools/reviews and reinserts.
 */
import { sql } from "drizzle-orm";
import { closeDb, db } from "./index.js";
import { schools, spots } from "./schema.js";

type SpotSeed = typeof spots.$inferInsert;
type SchoolSeed = Omit<typeof schools.$inferInsert, "spotId">;

const seedData: { spot: SpotSeed; schools: SchoolSeed[] }[] = [
  {
    spot: {
      name: "Lake Harriet",
      bodyOfWater: "Lake Harriet",
      lat: 44.9223, // ⚠ VERIFY approximate
      lon: -93.3072, // ⚠ VERIFY approximate
      description:
        "353-acre lake in southwest Minneapolis with a long-standing one-design sailing scene and the landmark bandshell. Quiet water ringed by parkland.",
      accessNotes:
        "Managed by the Minneapolis Park & Recreation Board. Public shoreline access on all sides; trailer launch access limited. ⚠ VERIFY launch location and hours.",
      rulesText:
        "MPRB watercraft regulations apply. Gas motors prohibited (electric trolling motors only). Sailboat buoy mooring requires an MPRB permit. ⚠ VERIFY current MPRB rules.",
      mooringFeeInfo:
        "MPRB seasonal sailboat buoy permit, approx. $400/season. ⚠ VERIFY current MPRB fee",
      rentalInfo:
        "No regular sailboat rental operation known at this lake. ⚠ VERIFY",
    },
    schools: [
      {
        // ⚠ VERIFY existence & name: club exists as a racing club; confirm
        // whether it currently offers public lessons before presenting it
        // as a school.
        name: "Lake Harriet Yacht Club",
        lessonPricingInfo:
          "Youth and adult sailing instruction, approx. $300–450/session. ⚠ VERIFY offerings and pricing",
        url: "https://www.lhyc.org", // ⚠ VERIFY
        phone: null,
      },
    ],
  },
  {
    spot: {
      name: "Bde Maka Ska",
      bodyOfWater: "Bde Maka Ska",
      lat: 44.9412, // ⚠ VERIFY approximate
      lon: -93.3114, // ⚠ VERIFY approximate
      description:
        "At roughly 400 acres, the largest lake in Minneapolis proper (formerly Lake Calhoun) and the busiest watersports hub in the city's Chain of Lakes.",
      accessNotes:
        "MPRB parkland with parking lots and paths on all sides; accessible paved trail circles the lake. ⚠ VERIFY launch and accessible-access details.",
      rulesText:
        "MPRB watercraft regulations apply. Gas motors prohibited (electric trolling motors only). Buoy mooring by MPRB permit. ⚠ VERIFY current MPRB rules.",
      mooringFeeInfo:
        "MPRB seasonal sailboat buoy permit, approx. $400/season. ⚠ VERIFY current MPRB fee",
      rentalInfo:
        "Paddlecraft rentals operate seasonally; sailboat rental availability unknown. ⚠ VERIFY",
    },
    schools: [
      {
        // ⚠ VERIFY existence & name: confirm the club still operates under
        // this name and offers instruction on Bde Maka Ska.
        name: "Lake Calhoun Yacht Club",
        lessonPricingInfo:
          "Racing-oriented instruction and crew opportunities. Pricing unknown. ⚠ VERIFY",
        url: null, // ⚠ VERIFY
        phone: null,
      },
      {
        // ⚠ VERIFY existence & name & location: confirm the Minneapolis
        // Sailing Center exists under this name and operates from
        // Bde Maka Ska.
        name: "Minneapolis Sailing Center",
        lessonPricingInfo:
          "Adult learn-to-sail courses, approx. $350/course; youth camps approx. $250/week. ⚠ VERIFY existence, offerings, and pricing",
        url: null, // ⚠ VERIFY
        phone: null,
      },
    ],
  },
  {
    spot: {
      name: "Lake Nokomis",
      bodyOfWater: "Lake Nokomis",
      lat: 44.9107, // ⚠ VERIFY approximate
      lon: -93.2422, // ⚠ VERIFY approximate
      description:
        "Roughly 200-acre lake in south Minneapolis with a relaxed sailing scene and MPRB sailboat buoy field; popular with dinghy and small-keelboat sailors.",
      accessNotes:
        "MPRB parkland; beaches on north and east sides. Trailer launch access limited. ⚠ VERIFY launch details.",
      rulesText:
        "MPRB watercraft regulations apply. Gas motors prohibited (electric trolling motors only). Buoy mooring by MPRB permit. ⚠ VERIFY current MPRB rules.",
      mooringFeeInfo:
        "MPRB seasonal sailboat buoy permit, approx. $400/season. ⚠ VERIFY current MPRB fee",
      rentalInfo: "No known rental operation. ⚠ VERIFY",
    },
    // ⚠ VERIFY: MPRB or community youth sailing programming may exist at
    // Nokomis; none seeded until confirmed.
    schools: [],
  },
  {
    spot: {
      name: "Lake Minnetonka — Wayzata Bay",
      bodyOfWater: "Lake Minnetonka",
      lat: 44.9694, // ⚠ VERIFY approximate
      lon: -93.5064, // ⚠ VERIFY approximate
      description:
        "The metro's big water: 14,000+ acres across many bays, 25 minutes west of downtown Minneapolis. Wayzata Bay is the closest major access point, with an active racing and cruising scene.",
      accessNotes:
        "Multiple public launches around the lake operated by cities and Three Rivers Park District; Wayzata has a municipal ramp. Busy summer weekends. ⚠ VERIFY ramp locations, fees, and hours.",
      rulesText:
        "Lake Minnetonka Conservation District (LMCD) regulations apply. Motorboats allowed; watercraft licensing per Minnesota DNR. ⚠ VERIFY current LMCD rules.",
      mooringFeeInfo:
        "Marina slips approx. $2,500–5,000/season depending on length; mooring buoys where available approx. $800–1,500/season. ⚠ VERIFY — wide-range placeholders",
      rentalInfo:
        "Several commercial operations rent powerboats and pontoons; sailboat rentals limited. ⚠ VERIFY",
    },
    schools: [
      {
        // ⚠ VERIFY existence & name: confirm the community sailing
        // nonprofit's current official name.
        name: "Wayzata Community Sailing Center",
        lessonPricingInfo:
          "Youth summer programs approx. $300–500/session; adult learn-to-sail approx. $400. ⚠ VERIFY existence, offerings, and pricing",
        url: null, // ⚠ VERIFY
        phone: null,
      },
      {
        // ⚠ VERIFY existence & name & location: club is historically based
        // near Deephaven, not Wayzata proper — confirm before presenting.
        name: "Minnetonka Yacht Club Sailing School",
        lessonPricingInfo:
          "Youth and adult instruction, approx. $400–700/session. ⚠ VERIFY existence, offerings, and pricing",
        url: null, // ⚠ VERIFY
        phone: null,
      },
    ],
  },
  {
    spot: {
      name: "White Bear Lake",
      bodyOfWater: "White Bear Lake",
      lat: 45.0729, // ⚠ VERIFY approximate
      lon: -92.9852, // ⚠ VERIFY approximate
      description:
        "Approximately 2,400-acre lake northeast of St. Paul with a deep sailing tradition, including one of the oldest yacht clubs in the region.",
      accessNotes:
        "Public launches operated by Ramsey County and the City of White Bear Lake. ⚠ VERIFY launch locations and fees.",
      rulesText:
        "Motorboats allowed; Ramsey County and Minnesota DNR regulations apply. ⚠ VERIFY current rules.",
      mooringFeeInfo:
        "Private marina slips approx. $1,500–3,000/season; mooring options vary. ⚠ VERIFY — placeholders",
      rentalInfo: "Rental availability unknown. ⚠ VERIFY",
    },
    schools: [
      {
        // ⚠ VERIFY existence & name: confirm the school operates under this
        // name and is open to the public (vs. club members only).
        name: "White Bear Sailing School",
        lessonPricingInfo:
          "Youth and adult programs, approx. $250–500/session. ⚠ VERIFY existence, offerings, and pricing",
        url: null, // ⚠ VERIFY
        phone: null,
      },
    ],
  },
];

async function seed() {
  await db.execute(
    sql`TRUNCATE TABLE reviews, schools, spots RESTART IDENTITY`,
  );

  for (const { spot, schools: schoolRows } of seedData) {
    const [inserted] = await db
      .insert(spots)
      .values(spot)
      .returning({ id: spots.id });
    if (schoolRows.length > 0) {
      await db
        .insert(schools)
        .values(schoolRows.map((s) => ({ ...s, spotId: inserted.id })));
    }
  }

  const spotCount = seedData.length;
  const schoolCount = seedData.reduce((n, s) => n + s.schools.length, 0);
  console.log(`Seeded ${spotCount} spots and ${schoolCount} schools.`);
  await closeDb();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
