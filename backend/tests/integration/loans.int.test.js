import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import request from "supertest";
import app from "../../src/app.js";
import { resetSchema, truncateAll, closeDb } from "./setup-db.js";
import { registerAndLogin } from "./helpers.js";

async function createBookOrThrow(token) {
  const r = await request(app)
    .post("/api/books")
    .set("authorization", `Bearer ${token}`)
    .send({ title: "1984", authorName: "Orwell", publishedAt: "1949-06-08" });

  if (r.status !== 201) {
    console.log("DEBUG createBook fail:", r.status, r.body);
    throw new Error("Falha criando livro no teste");
  }
  expect(r.body.id).toBeDefined();
  expect(r.body.id.length).toBeGreaterThan(10);
  return r.body.id;
}

describe.sequential("Loans (integração)", () => {
  beforeAll(async () => { await resetSchema(); });
  afterEach(async () => { await truncateAll(); });
  afterAll(async () => { await closeDb(); });

  it("empresta, verifica aberto e devolve", async () => {
    const userToken = await registerAndLogin("u@x.com", "123456");
    const bookId    = await createBookOrThrow(userToken);

    const loan = await request(app)
      .post(`/api/loans/books/${bookId}/loan`)
      .set("authorization", `Bearer ${userToken}`)
      .send({ borrowerName: "Fulano", borrowerContact: "9999-0000", days: 7 });
    expect(loan.status).toBe(201);

    const open1 = await request(app)
      .get(`/api/loans/books/${bookId}/open`)
      .set("authorization", `Bearer ${userToken}`);
    expect(open1.status).toBe(200);
    expect(open1.body.book_id ?? open1.body.bookId).toBe(bookId);
    expect(open1.body.borrower_name ?? open1.body.borrowerName).toBe("Fulano");

    const ret = await request(app)
      .post(`/api/loans/books/${bookId}/return`)
      .set("authorization", `Bearer ${userToken}`);
    expect(ret.status).toBe(200);

    const open2 = await request(app)
      .get(`/api/loans/books/${bookId}/open`)
      .set("authorization", `Bearer ${userToken}`);
    expect(open2.status).toBe(204);
  });

  it("erro empréstimo duplicado", async () => {
    const userToken = await registerAndLogin("u1@x.com", "123456");
    const bookId    = await createBookOrThrow(userToken);

    await request(app)
      .post(`/api/loans/books/${bookId}/loan`)
      .set("authorization", `Bearer ${userToken}`)
      .send({ borrowerName: "Ciclano", borrowerContact: "8888-0000", days: 5 });

    const again = await request(app)
      .post(`/api/loans/books/${bookId}/loan`)
      .set("authorization", `Bearer ${userToken}`)
      .send({ borrowerName: "Ciclano", borrowerContact: "8888-0000", days: 5 });
    expect(again.status).toBe(400);
  });
});
