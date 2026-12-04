import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import Tasks from "../pages/Tasks";

describe("MyTask - Tasks Component", () => {
  beforeEach(() => {
    sessionStorage.setItem("mytask_token", "test-token");

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        tasks: []
      })
    }));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  it("renders the task dashboard", async () => {
    render(<Tasks />);

    expect(
      screen.getByRole("heading", { name: "My Tasks" })
    ).toBeInTheDocument();

    expect(screen.getByText("Total Tasks")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();

    await screen.findByText("No tasks yet");
  });

  it("displays the empty task list", async () => {
    render(<Tasks />);

    expect(
      await screen.findByText("No tasks yet")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Create your first task to get started.")
    ).toBeInTheDocument();
  });

  it("opens the task creation form", async () => {
    render(<Tasks />);

    await screen.findByText("No tasks yet");

    fireEvent.click(
      screen.getByRole("button", { name: "New Task" })
    );

    expect(
      screen.getByRole("heading", { name: "Create New Task" })
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Task Title")).toBeInTheDocument();
    expect(screen.getByLabelText("Description")).toBeInTheDocument();
    expect(screen.getByLabelText("Status")).toBeInTheDocument();
    expect(screen.getByLabelText("Due Date")).toBeInTheDocument();
  });
});