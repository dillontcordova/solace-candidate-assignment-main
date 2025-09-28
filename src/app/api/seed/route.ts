import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function POST() {
  if ('insert' in db && typeof db.insert === 'function') {
    const records = await db.insert(advocates).values(advocateData).returning();
    return Response.json({ advocates: records });
  } else {
    return Response.json({ error: "Database does not support insert operation." }, { status: 500 });
  }

}
