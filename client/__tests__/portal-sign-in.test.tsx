import { describe, it, expect } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Layout from "@/components/Layout";

const PORTAL_SIGN_IN_URL = "https://daycareportal.org/s/js-joy-family-3428";

const renderLayout = () =>
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Layout>
        <p>Page content</p>
      </Layout>
    </MemoryRouter>,
  );

describe("Daycare Portal sign-in links", () => {
  it("header has a Sign In button pointing to the portal, opened in the same tab", () => {
    renderLayout();
    const header = screen.getByRole("banner");
    const link = within(header).getByRole("link", {
      name: "Sign in to the Daycare Portal",
    });
    expect(link).toHaveAttribute("href", PORTAL_SIGN_IN_URL);
    expect(link).not.toHaveAttribute("target");
    expect(link).toHaveTextContent("Sign In");
  });

  it("mobile menu shows a Sign In button after opening the menu, and it closes the menu", () => {
    renderLayout();
    const header = screen.getByRole("banner");
    // Before opening, only the desktop header link exists.
    expect(
      within(header).getAllByRole("link", { name: /sign in/i }),
    ).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    const mobileLink = within(header).getByRole("link", { name: "Sign In" });
    expect(mobileLink).toHaveAttribute("href", PORTAL_SIGN_IN_URL);
    expect(mobileLink).not.toHaveAttribute("target");

    // jsdom can't navigate to another origin; stop the default so only the menu-close handler runs.
    mobileLink.addEventListener("click", (e) => e.preventDefault());
    fireEvent.click(mobileLink);
    expect(
      screen.getByRole("button", { name: "Open menu" }),
    ).toBeInTheDocument();
    expect(within(header).queryByRole("link", { name: "Sign In" })).toBeNull();
  });

  it("footer has a Parent & Staff Sign In link pointing to the portal", () => {
    renderLayout();
    const footer = screen.getByRole("contentinfo");
    const link = within(footer).getByRole("link", {
      name: "Parent & Staff Sign In",
    });
    expect(link).toHaveAttribute("href", PORTAL_SIGN_IN_URL);
    expect(link).not.toHaveAttribute("target");
  });

  it("leaves the Contact Us form link unchanged", () => {
    renderLayout();
    const header = screen.getByRole("banner");
    const contact = within(header).getByRole("link", { name: /contact us/i });
    expect(contact).toHaveAttribute(
      "href",
      "https://forms.gle/krsWqr5g7Ch8YWpAA",
    );
    expect(contact).toHaveAttribute("target", "_blank");
  });
});
