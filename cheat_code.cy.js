/// <reference types="cypress" />

describe("Cypress 50 Essential Commands Cheat Code", () => {

  before(() => {
    cy.log("Runs once before all tests");
  });

  beforeEach(() => {
    cy.visit("https://example.cypress.io");
  });

  afterEach(() => {
    cy.log("Runs after each test");
  });

  after(() => {
    cy.log("All tests done!");
  });

  // ---------- 1. Navigation & URL ----------
  it("1. cy.visit()", () => {
    cy.visit("https://example.cypress.io");
  });

  it("2. cy.url()", () => {
    cy.url().should("include", "example.cypress.io");
  });

  it("3. cy.location()", () => {
    cy.location("protocol").should("eq", "https:");
  });

  it("4. cy.go()", () => {
    cy.go("back");
    cy.go("forward");
  });

  it("5. cy.reload()", () => {
    cy.reload();
  });

  // ---------- 2. Querying Elements ----------
  it("6. cy.get()", () => {
    cy.get("h1").should("contain", "Example");
  });

  it("7. cy.contains()", () => {
    cy.contains("type").click();
  });

  it("8. cy.find()", () => {
    cy.get(".container").find("a").should("exist");
  });

  it("9. cy.within()", () => {
    cy.get(".container").within(() => {
      cy.get("a").should("have.length.greaterThan", 0);
    });
  });

  it("10. cy.root()", () => {
    cy.root().should("match", "html");
  });

  // ---------- 3. Actions ----------
  it("11. cy.click()", () => {
    cy.contains("type").click();
  });

  it("12. cy.type()", () => {
    cy.get(".action-email").type("test@example.com");
  });

  it("13. cy.clear()", () => {
    cy.get(".action-email").clear();
  });

  it("14. cy.select()", () => {
    cy.get("select").select("apples");
  });

  it("15. cy.check()", () => {
    cy.get('[type="checkbox"]').first().check();
  });

  it("16. cy.uncheck()", () => {
    cy.get('[type="checkbox"]').first().uncheck();
  });

  it("17. cy.focus()", () => {
    cy.get(".action-email").focus().should("have.focus");
  });

  it("18. cy.blur()", () => {
    cy.get(".action-email").focus().blur();
  });

  it("19. cy.scrollTo()", () => {
    cy.scrollTo("bottom");
  });

  it("20. cy.submit()", () => {
    cy.get("form").submit();
  });

  // ---------- 4. Assertions ----------
  it("21. cy.should()", () => {
    cy.get("h1").should("contain", "Example");
  });

  it("22. cy.and()", () => {
    cy.get("h1").should("exist").and("be.visible");
  });

  it("23. cy.expect()", () => {
    expect(2 + 2).to.eq(4);
  });

  it("24. cy.assert()", () => {
    assert.isTrue(true, "True is true");
  });

  // ---------- 5. Aliases & Variables ----------
  it("25. cy.as()", () => {
    cy.get("h1").as("header");
    cy.get("@header").should("be.visible");
  });

  it("26. cy.wrap()", () => {
    cy.wrap({ name: "Cypress" }).its("name").should("eq", "Cypress");
  });

  it("27. cy.its()", () => {
    cy.wrap({ a: { b: 2 } }).its("a.b").should("eq", 2);
  });

  it("28. cy.invoke()", () => {
    cy.wrap("hello").invoke("toUpperCase").should("eq", "HELLO");
  });

  // ---------- 6. Waits & Timing ----------
  it("29. cy.wait()", () => {
    cy.wait(1000);
  });

  it("30. cy.clock()", () => {
    cy.clock();
  });

  it("31. cy.tick()", () => {
    cy.clock();
    cy.tick(5000);
  });

  // ---------- 7. Requests & Network ----------
  it("32. cy.request()", () => {
    cy.request("https://jsonplaceholder.typicode.com/posts/1")
      .its("status").should("eq", 200);
  });

  it("33. cy.intercept()", () => {
    cy.intercept("GET", "/users", { fixture: "users.json" }).as("getUsers");
    cy.visit("/users");
    cy.wait("@getUsers");
  });

  // ---------- 8. Files & Fixtures ----------
  it("34. cy.fixture()", () => {
    cy.fixture("example.json").then((data) => {
      expect(data).to.have.property("name");
    });
  });

  it("35. cy.readFile()", () => {
    cy.readFile("cypress/fixtures/example.json").should("exist");
  });

  it("36. cy.writeFile()", () => {
    cy.writeFile("cypress/fixtures/temp.txt", "Hello, world!");
  });

  // ---------- 9. Window, Document, and DOM ----------
  it("37. cy.window()", () => {
    cy.window().should("have.property", "document");
  });

  it("38. cy.document()", () => {
    cy.document().should("have.property", "charset");
  });

  it("39. cy.title()", () => {
    cy.title().should("include", "Example");
  });

  it("40. cy.viewport()", () => {
    cy.viewport(1280, 720);
  });

  it("41. cy.screenshot()", () => {
    cy.screenshot("example-page");
  });

  // ---------- 10. Misc Commands ----------
  it("42. cy.log()", () => {
    cy.log("Logging something!");
  });

  it("43. cy.debug()", () => {
    cy.get("h1").debug();
  });

  it("44. cy.pause()", () => {
    cy.log("cy.pause() stops test to debug manually");
    // cy.pause();
  });

  it("45. cy.once()", () => {
    cy.once("uncaught:exception", () => false);
  });

  it("46. cy.on()", () => {
    cy.on("window:alert", (text) => {
      expect(text).to.contains("Hello");
    });
  });

  it("47. cy.stub()", () => {
    const stub = cy.stub();
    stub("call");
    expect(stub).to.have.been.calledWith("call");
  });

  it("48. cy.spy()", () => {
    const obj = { greet: () => "hi" };
    const spy = cy.spy(obj, "greet");
    obj.greet();
    expect(spy).to.have.been.calledOnce;
  });

  it("49. cy.exec()", () => {
    cy.exec("echo CypressTest").its("stdout").should("contain", "CypressTest");
  });

  it("50. cy.task()", () => {
    // Custom task defined in plugins if needed
    cy.task("log", "Running a task example");
  });
});
