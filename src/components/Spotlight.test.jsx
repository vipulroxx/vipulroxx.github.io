import React from "react";
import { render, screen } from "@testing-library/react";
import Spotlight from "./Spotlight";

test("Ameer Kisaan widget links to the live app", () => {
  render(<Spotlight youtubeUrl="" />);
  expect(screen.getByRole("link", { name: /Ameer Kisaan/ })).toHaveAttribute("href", "https://ameer-kisaan.onrender.com");
});

test("Samadhaan widget comes after Ameer Kisaan and links to the live app", () => {
  render(<Spotlight youtubeUrl="" />);
  const links = screen.getAllByRole("link");
  expect(links).toHaveLength(2);
  expect(links[0]).toHaveAccessibleName(/Ameer Kisaan/);
  expect(links[1]).toHaveAccessibleName(/Samadhaan/);
  expect(links[1]).toHaveAttribute("href", "https://samadhaansindri.42web.io");
});

test("YouTube widget is hidden until a channel URL is set", () => {
  render(<Spotlight youtubeUrl="" />);
  expect(screen.queryByText("Watch on YouTube")).not.toBeInTheDocument();
});

test("YouTube widget links to the channel and shows its name and handle", () => {
  render(<Spotlight youtubeUrl="https://www.youtube.com/@example" />);
  expect(screen.getByRole("heading", { name: "Learn with Vipul" })).toBeInTheDocument();
  expect(screen.getByText("@example")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Watch on YouTube/ })).toHaveAttribute("href", "https://www.youtube.com/@example");
});
