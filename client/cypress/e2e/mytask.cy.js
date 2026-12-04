describe("MyTask - End-to-End Testing", () => {
    const email = `mytask.cypress.${Date.now()}@example.com`;
    const password = "CypressTest123!";
    const taskTitle = "Cypress E2E Test Task";
    const updatedTitle = "Updated Cypress Test Task";
  
    function signIn() {
      cy.visit("/signin");
  
      cy.get('input[type="email"]').type(email);
      cy.get('input[type="password"]').type(password, {
        log: false
      });
  
      cy.contains("form button", "Sign In").click();
  
      cy.location("pathname").should("eq", "/tasks");
      cy.contains("h1", "My Tasks").should("be.visible");
      cy.contains("nav button", "Sign Out").should("be.visible");
    }
  
    it("displays the landing page and public navigation", () => {
      cy.visit("/");
  
      cy.contains("Organize Your Tasks. Achieve Your Goals.")
        .should("be.visible");
  
      cy.contains("nav a", "Home").should("be.visible");
      cy.contains("nav a", "Sign Up").should("be.visible");
      cy.contains("nav a", "Sign In").should("be.visible");
    });
  
    it("registers and authenticates a new user", () => {
      cy.visit("/signup");
  
      cy.get(".auth-form input").eq(0)
        .type("MyTask Cypress User");
  
      cy.get('input[type="email"]').type(email);
  
      cy.get('input[type="password"]').type(password, {
        log: false
      });
  
      cy.contains("form button", "Sign Up").click();
  
      cy.location("pathname").should("eq", "/signin");
  
      signIn();
  
      cy.contains("nav a", "Users").should("be.visible");
      cy.contains("nav a", "My Profile").should("be.visible");
    });
  
    it("creates a new task", () => {
      signIn();
  
      cy.contains("button", "New Task").click();
  
      cy.get("#task-title").type(taskTitle);
  
      cy.get("#task-description")
        .type("Automated end-to-end testing for COMP229.");
  
      cy.get("#task-status").select("pending");
  
      cy.contains("form button", "Create Task").click();
  
      cy.contains("Task created successfully.")
        .should("be.visible");
  
      cy.contains(".task-card", taskTitle)
        .should("be.visible");
    });
  
    it("updates an existing task", () => {
      signIn();
  
      cy.contains(".task-card", taskTitle).within(() => {
        cy.contains("button", "Edit").click();
      });
  
      cy.get("#task-title").clear().type(updatedTitle);
      cy.get("#task-status").select("in-progress");
  
      cy.contains("form button", "Save Changes").click();
  
      cy.contains("Task updated successfully.")
        .should("be.visible");
  
      cy.contains(".task-card", updatedTitle)
        .should("contain.text", "In Progress");
    });
  
    it("deletes an existing task", () => {
      signIn();
  
      cy.on("window:confirm", () => true);
  
      cy.contains(".task-card", updatedTitle).within(() => {
        cy.contains("button", "Delete").click();
      });
  
      cy.contains("Task deleted successfully.")
        .should("be.visible");
  
      cy.contains(".task-card", updatedTitle)
        .should("not.exist");
  
      cy.contains("No tasks yet").should("be.visible");
    });
  
    it("signs out and protects authenticated pages", () => {
      signIn();
  
      cy.contains("nav button", "Sign Out").click();
  
      cy.location("pathname").should("eq", "/signin");
  
      cy.contains("nav a", "Sign In").should("be.visible");
  
      cy.visit("/tasks");
  
      cy.location("pathname").should("eq", "/signin");
    });
  });

