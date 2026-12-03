import React from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { ReduxProvider } from "@/components/ReduxProvider";
import { CatalogWorkspace } from "@/components/CatalogWorkspace";

function renderWorkspace() {
  return render(
    <ReduxProvider>
      <CatalogWorkspace />
    </ReduxProvider>
  );
}

describe("CatalogWorkspace Integration", () => {
  it("synchronizes sidebar filters with the main product grid", () => {
    renderWorkspace();

    expect(screen.getByTestId("filtered-count")).toHaveTextContent("36");

    fireEvent.click(screen.getByTestId("filter-category-Measurement"));
    expect(screen.getByTestId("filtered-count")).toHaveTextContent("7");

    fireEvent.change(screen.getByTestId("filter-search-input"), {
      target: { value: "Caliper" },
    });
    expect(screen.getByTestId("filtered-count")).toHaveTextContent("1");
    expect(screen.getByTestId("product-card-kh-msr-01")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("reset-filters-button"));
    expect(screen.getByTestId("filtered-count")).toHaveTextContent("36");
  });

  it("updates cart drawer and header counts on dispatch", () => {
    renderWorkspace();

    fireEvent.click(screen.getByTestId("add-to-cart-kh-aud-01"));
    expect(screen.getByTestId("header-cart-count")).toHaveTextContent("1");

    fireEvent.click(screen.getByTestId("cart-drawer-button"));
    const drawer = screen.getByTestId("cart-drawer");
    expect(within(drawer).getByTestId("cart-qty-kh-aud-01")).toHaveTextContent(
      "1"
    );
    expect(within(drawer).getByTestId("cart-subtotal")).toHaveTextContent(
      "₹20,825"
    );

    fireEvent.click(within(drawer).getByTestId("cart-inc-kh-aud-01"));
    expect(within(drawer).getByTestId("cart-qty-kh-aud-01")).toHaveTextContent(
      "2"
    );
    expect(within(drawer).getByTestId("cart-subtotal")).toHaveTextContent(
      "₹41,650"
    );
  });

  it("toggles global dark/light theme via Redux state", () => {
    document.documentElement.classList.remove("dark");
    renderWorkspace();

    const toggle = screen.getByTestId("theme-toggle-button");
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("contains zero em dashes in rendered copy", () => {
    const { container } = renderWorkspace();
    expect(container.textContent).not.toContain("\u2014");
  });
});
