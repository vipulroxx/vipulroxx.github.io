import React from "react";
import { act, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
}

test("footer shows the current year", () => {
  renderHome();
  const year = new Date().getFullYear();
  expect(screen.getByText(`© ${year} Vipul Sharma. All rights reserved.`)).toBeInTheDocument();
});

test("AWS technology icon uses devicon's current file name", () => {
  renderHome();
  const icon = screen.getByAltText("AWS");
  expect(icon).toHaveAttribute(
    "src",
    "https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original.svg"
  );
});

test("shows all six certification badges", () => {
  renderHome();
  [
    "AWS Solutions Architect",
    "AWS Business Accredited",
    "AWS Cloud Practitioner",
    "AWS Cloud Economics Essential",
  ].forEach((alt) => expect(screen.getByAltText(alt)).toBeInTheDocument());
  expect(screen.getAllByRole("img").length).toBeGreaterThanOrEqual(6);
});

test("shows Tata Asset Management as the latest role", () => {
  renderHome();
  expect(screen.getByText("Full Stack GenAI @ Tata Asset Management")).toBeInTheDocument();
  expect(screen.queryByText(/ITC Infotech/)).not.toBeInTheDocument();
});

test("YouTube widget and social icon link to the channel", () => {
  renderHome();
  const url = "https://www.youtube.com/@vipulsharma4053";
  expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute("href", url);
  expect(screen.getByRole("link", { name: /Watch on YouTube/ })).toHaveAttribute("href", url);
});

test("avatar cycles from the engineer photo through every athlete photo and back", () => {
  vi.useFakeTimers();
  try {
    const { container } = renderHome();
    const shown = () => [...container.querySelectorAll(".avatar-img img:not(.hidden)")].map((img) => img.alt);
    const seen = [shown()];
    for (let i = 0; i < 4; i++) {
      act(() => vi.advanceTimersByTime(3500));
      seen.push(shown());
    }
    expect(seen).toEqual([
      ["Vipul Sharma"],
      ["Vipul Sharma competing"],
      ["Vipul Sharma on the running track"],
      ["Vipul Sharma crouching on the stadium steps"],
      ["Vipul Sharma"],
    ]);
  } finally {
    vi.useRealTimers();
  }
});
