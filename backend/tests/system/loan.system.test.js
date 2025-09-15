import { describe, it, beforeAll, afterAll, afterEach, expect } from "vitest";
import request from "supertest";
import app from "../../src/app.js";
import { resetSchema, truncateAll, closeDb } from "../integration/setup-db.js";
import { registerAndLogin } from "../integration/helpers.js";

describe.sequential("E2E - Loan simples", () => {
  beforeAll(async () => { await resetSchema(); });
  afterEach(async () => { await truncateAll(); });
  afterAll(async () => { await closeDb(); });

  it("adiciona livro, empresta e devolve", async () => {
    const userToken = await registerAndLogin(`usr+${Date.now()}@x.com`, "123456", "USR");

    const create = await request(app)
      .post("/api/books")
      .set("authorization", `Bearer ${userToken}`)
      .send({ title: "1984", authorName: "Orwell", publishedAt: "1949-06-08" });
    expect(create.status).toBe(201);
    const bookId = create.body.id;

    const loan = await request(app)
      .post(`/api/loans/books/${bookId}/loan`)
      .set("authorization", `Bearer ${userToken}`)
      .send({ borrowerName: "Fulano", borrowerContact: "9999-0000", days: 7 });
    expect(loan.status).toBe(201);

    const ret = await request(app)
      .post(`/api/loans/books/${bookId}/return`)
      .set("authorization", `Bearer ${userToken}`);
    expect(ret.status).toBe(200);
  });
});
