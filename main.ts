import config from "./env.ts";
import { Hono } from "hono";
import { logger } from "hono/logger";
import { createPool } from "mariadb";

declare global {
  interface BigInt {
    toJSON(): number;
  }
}

BigInt.prototype.toJSON = function () {
  return Number(this);
};
const db = createPool(config.db);
const app = new Hono();

app.use(logger());

app.get("/api/ingatlan/:id?", async (c) => {
  const id = c.req.param("id");

  if (id) {
    const result: unknown[] = await db.execute(
      "select * from realestates where id = ?",
      [
        id,
      ],
    );
    if (result.length !== 0) {
      return c.json(result, 200);
    } else {
      return c.text("nem található ingatlan!", 404);
    }
  } else {
    const result = await db.execute("select * from realestates");

    return c.json(result, 200);
  }
});

app.post("/api/ingatlan", async (c) => {
  const data = await c.req.json();

  try {
    const result = db.execute(
      "insert into realestates (categoryId, sellerId, description, createAt, freeOfCharge, imageUrl, area, rooms, floors, latLong) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      data,
    );

    return c.json(result, 201);
  } catch (e) {
    return c.text("hiba történt: " + e, 500);
  }
});

app.delete("/api/ingatlan/:id", async (c) => {
  const id = c.req.param("id");

  try {
    const result = await db.execute("delete * from realestates where id = ?", [
      id,
    ]);

    return c.json(result, 200);
  } catch (e) {
    return c.text("hiba történt " + e, 500);
  }
});

Deno.serve(config.server, app.fetch);
