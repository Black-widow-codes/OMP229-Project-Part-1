describe("MyTask_Navigation_Test", () => {
  it("tests MyTask_Navigation_Test", () => {
    cy.viewport(936, 945);
    cy.visit("http://localhost:5173/");
    cy.get("header a:nth-of-type(2)").click();
    cy.get("a:nth-of-type(3)").click();
    cy.get("nav > a:nth-of-type(1)").click();
    cy.get("a.home-primary-button").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHB
