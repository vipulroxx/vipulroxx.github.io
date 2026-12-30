import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Projects from "./Projects";

test("lists projects", () => {
  render(<Projects />);
  expect(screen.getByText("Ameer Kisaan")).toBeInTheDocument();
  expect(screen.getByText("CPU Schedulers")).toBeInTheDocument();
});

test("search filters the project list", async () => {
  const user = userEvent.setup();
  render(<Projects />);
  await user.type(screen.getByPlaceholderText("Search projects..."), "scheduler");
  expect(screen.getByText("CPU Schedulers")).toBeInTheDocument();
  expect(screen.queryByText("Ameer Kisaan")).not.toBeInTheDocument();
});

test("search with no match shows no projects", async () => {
  const user = userEvent.setup();
  render(<Projects />);
  await user.type(screen.getByPlaceholderText("Search projects..."), "zzzz-no-match");
  expect(screen.queryByText("CPU Schedulers")).not.toBeInTheDocument();
  expect(screen.queryByText("Ameer Kisaan")).not.toBeInTheDocument();
});

test("Ameer Kisaan shows Apple and web icons, other live projects only web", () => {
  render(<Projects />);
  const card = (name) => within(screen.getByRole("button", { name: `${name} details` }));
  expect(card("Ameer Kisaan").getByLabelText("Open on iPhone or iPad")).toBeInTheDocument();
  expect(card("Ameer Kisaan").getByLabelText("Open on the web")).toBeInTheDocument();
  expect(card("Samadhaan").getByLabelText("Open on the web")).toBeInTheDocument();
  expect(card("Samadhaan").queryByLabelText("Open on iPhone or iPad")).not.toBeInTheDocument();
  expect(card("CPU Schedulers").queryByLabelText("Open on the web")).not.toBeInTheDocument();
});

test("live projects show their homepage as a thumbnail", () => {
  render(<Projects />);
  expect(screen.getByAltText("Ameer Kisaan homepage")).toBeInTheDocument();
  expect(screen.getByAltText("Samadhaan homepage")).toBeInTheDocument();
});
