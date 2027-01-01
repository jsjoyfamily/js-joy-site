import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import Layout from "@/components/Layout";
import Admissions from "@/pages/Admissions";
import Index from "@/pages/Index";
import Programs from "@/pages/Programs";
import { yearsOfExperience, CARING_SINCE } from "@/lib/school";

const renderAt = (ui: React.ReactElement) =>
  render(<MemoryRouter initialEntries={["/"]}>{ui}</MemoryRouter>);

describe("Content refresh", () => {
  it("TC-CR-01 footer copyright shows the current year", () => {
    renderAt(
      <Layout>
        <p>Page content</p>
      </Layout>,
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent(
      `© ${new Date().getFullYear()} J's Joy Family Daycare`,
    );
  });

  it("TC-CR-02 logo is served from the site, not an outside image host", () => {
    renderAt(
      <Layout>
        <p>Page content</p>
      </Layout>,
    );
    for (const img of screen.getAllByAltText("J's Joy Family Daycare Logo")) {
      expect(img).toHaveAttribute("src", "/logo.webp");
    }
  });

  it("TC-CR-03 holiday calendar is titled with its year and lists dated closures", () => {
    renderAt(<Admissions />);
    expect(
      screen.getByRole("heading", { name: /2027 Holiday Calendar/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Thanksgiving Day (Thu, Nov 25)"),
    ).toBeInTheDocument();
    // No rule-style dates like "3rd Mon" left over.
    expect(screen.queryByText(/\((1st|2nd|3rd|4th|Last) \w+\)/)).toBeNull();
  });

  it("TC-CR-04 pages use the full school name and no broken characters", () => {
    const { container } = renderAt(<Admissions />);
    const text = container.textContent ?? "";
    expect(text).toContain("J's Joy Family Daycare");
    expect(text).not.toMatch(/(?<!J's )Joy Family Daycare/);
    expect(text).not.toContain("\uFFFD");
  });

  it("TC-CR-05 testimonials carry no relative dates that go stale", () => {
    renderAt(<Index />);
    expect(screen.queryByText(/years? ago|months? ago/)).toBeNull();
  });

  it("TC-CR-06 placeholder pages (/contact, /gallery) are not routed", () => {
    const app = readFileSync(resolve(__dirname, "../App.jsx"), "utf8");
    expect(app).not.toMatch(/path="\/contact"/);
    expect(app).not.toMatch(/path="\/gallery"/);
  });

  it("TC-CR-07 index.html has link-preview tags and business details", () => {
    const html = readFileSync(resolve(__dirname, "../../index.html"), "utf8");
    expect(html).toContain('property="og:title"');
    expect(html).not.toContain("cdn.builder.io");
    // One index.html serves every route, so a fixed canonical/og:url would
    // mark /programs and /admissions as copies of the home page.
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('property="og:url"');
    const ld = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(ld).not.toBeNull();
    const data = JSON.parse(ld![1]);
    expect(data["@type"]).toBe("ChildCare");
    expect(data.address.postalCode).toBe("95127");
  });

  it("TC-CR-08 footer shows the state license number linked to the state record", () => {
    renderAt(
      <Layout>
        <p>Page content</p>
      </Layout>,
    );
    const link = screen.getByRole("link", {
      name: "View California license record for facility 434416532",
    });
    expect(link).toHaveAttribute(
      "href",
      "https://www.ccld.dss.ca.gov/carefacilitysearch/FacDetail/434416532",
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      "State licensed Family Day Care Home",
    );
  });

  it("TC-CR-09 licensed-since year and capacity match the state record", () => {
    renderAt(<Index />);
    expect(
      screen.getByText("Licensed Family Daycare Since 2023"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Since 2021/)).toBeNull();
    expect(screen.getByText("Children Max")).toBeInTheDocument();
  });

  it("TC-CR-10 Programs page shows no per-group counts that exceed the license", () => {
    const { container } = renderAt(<Programs />);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/\b[468] children\b/);
    expect(text).not.toContain("Licensed Staff");
    expect(text).toContain("Children Max (State Licensed)");
  });

  it("TC-CR-11 Home shows real daycare photos, each with a description", () => {
    renderAt(<Index />);
    const photos = screen
      .getAllByRole("img")
      .filter((img) => img.getAttribute("src")?.startsWith("/photos/"));
    expect(photos.length).toBeGreaterThanOrEqual(5);
    for (const img of photos) {
      expect(img.getAttribute("alt")?.length).toBeGreaterThan(10);
      const file = resolve(
        __dirname,
        "../../public",
        img.getAttribute("src")!.slice(1),
      );
      expect(existsSync(file)).toBe(true);
    }
  });

  it("TC-CR-12 Programs shows the daycare's real daily routine, not invented schedules", () => {
    const { container } = renderAt(<Programs />);
    expect(
      screen.getByRole("heading", { name: /A Day at J's Joy/ }),
    ).toBeInTheDocument();
    expect(screen.getByText("11:30 AM – 2:00 PM")).toBeInTheDocument();
    expect(screen.getByText("Nap time")).toBeInTheDocument();
    const text = container.textContent ?? "";
    for (const invented of [
      "Evening Nap",
      "Learning Centers Rotation",
      "Neighborhood Walk",
    ]) {
      expect(text).not.toContain(invented);
    }
  });

  it("TC-CR-13 weekend holidays show their observed weekday closure", () => {
    renderAt(<Admissions />);
    expect(
      screen.getByText("Juneteenth (observed Fri, Jun 18)"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Independence Day (observed Mon, Jul 5)"),
    ).toBeInTheDocument();
  });

  it("TC-CR-14 experience counts from 2020 and unconfirmed claims are gone", () => {
    expect(CARING_SINCE).toBe(2020);
    expect(yearsOfExperience(new Date("2027-06-01"))).toBe(6);
    expect(yearsOfExperience(new Date("2028-06-01"))).toBe(7);

    const years = `${yearsOfExperience()}+`;
    const home = renderAt(
      <Layout>
        <Index />
      </Layout>,
    );
    const homeText = home.container.textContent ?? "";
    expect(homeText).toContain(years);
    expect(homeText).toContain("since 2020");
    expect(homeText).not.toMatch(
      /since 2019|5\+|9\+|Families Served|Flexible Hours|2,500/,
    );
    home.unmount();

    const info = renderAt(<Admissions />);
    const infoText = info.container.textContent ?? "";
    expect(infoText).not.toMatch(/field trip/i);
    info.unmount();
  });

  it("TC-CR-15 family communication describes Daycare Portal, with no messaging promise", () => {
    const { container } = renderAt(<Admissions />);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/messaging|parent app/i);
    expect(
      screen.getByRole("link", { name: "Daycare Portal" }),
    ).toHaveAttribute("href", "https://daycareportal.org/s/js-joy-family-3428");
    const menus = screen.getByRole("link", { name: "View in Daycare Portal" });
    expect(menus).toHaveAttribute(
      "href",
      "https://daycareportal.org/s/js-joy-family-3428",
    );
    expect(menus).not.toHaveAttribute("download");
    for (const title of [
      "Daily Activity Feed",
      "Photo Stories",
      "Documents & Forms",
      "Calendar & Menus",
    ]) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
  });

  it("TC-CR-16 site offers both full-time and part-time care", () => {
    const home = renderAt(<Index />); // Index renders its own Layout
    expect(home.container.textContent).toMatch(/full-time and part-time care/);
    expect(screen.getByText("Full & Part-Time Care")).toBeInTheDocument();
    home.unmount();

    renderAt(<Admissions />);
    expect(screen.getByText("Care options")).toBeInTheDocument();
    expect(screen.getByText("Full-time & part-time")).toBeInTheDocument();
  });

  it("TC-CR-17 activity room photo leads the facility grid, full width", () => {
    renderAt(<Index />);
    const img = screen.getByAltText(/Sunlit activity room/);
    expect(img).toHaveAttribute("src", "/photos/activity-room.jpg");
    expect(img.closest("figure")).toHaveClass("col-span-2");
  });

  it("TC-CR-18 Toddler program covers 1-3 years everywhere, leaving no age gap", () => {
    for (const Page of [Index, Programs, Admissions]) {
      const { container, unmount } = renderAt(<Page />);
      const text = container.textContent ?? "";
      expect(text).toContain("1-3 years");
      expect(text).not.toContain("1-2 years");
      unmount();
    }
  });
});
