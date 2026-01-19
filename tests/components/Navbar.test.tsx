// tests/components/Navbar.test.tsx
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Navbar from "@/components/common/Navbar";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";

describe("Navbar", () => {
  it("renders logo and navigation links when not logged in", () => {
    render(
      <SessionProvider session={null}>
        <ThemeProvider attribute="class">
          <Navbar />
        </ThemeProvider>
      </SessionProvider>,
    );

    expect(screen.getByText("LearnHub LMS")).toBeInTheDocument();
    expect(screen.getByText("Courses")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("Sign Up")).toBeInTheDocument();
  });

 it("renders logout button when logged in", () => {
    const mockSession = {
      user: {
        id: "user-123",           // ← REQUIRED: add this
        name: "Test User",
        email: "test@example.com",
        role: "STUDENT",
        image: null,              // optional but good to include
      },
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // valid future date
    };

    render(
      <SessionProvider session={null}>
        <ThemeProvider attribute="class">
          <Navbar />
        </ThemeProvider>
      </SessionProvider>,
    );

    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });
});
