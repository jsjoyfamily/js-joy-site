// Facts about J's Joy Family Daycare used across the site. Update here only.

// California Community Care Licensing record.
// Source: the state's public facility search (lookupUrl).
export const LICENSE = {
  facilityNumber: "434416532",
  facilityType: "Family Day Care Home",
  capacity: 14,
  licensedSince: 2023, // state license date: Jan 19, 2023
  lookupUrl:
    "https://www.ccld.dss.ca.gov/carefacilitysearch/FacDetail/434416532",
};

// Year the family started caring for children (before the current license).
export const CARING_SINCE = 2020;

// Full years of experience, counted conservatively (6+ in 2027, 7+ in 2028).
export const yearsOfExperience = (now = new Date()) =>
  now.getFullYear() - CARING_SINCE - 1;

// Parents follow their child's day, photo stories, forms and weekly menus here.
export const PORTAL_SIGN_IN_URL =
  "https://daycareportal.org/s/js-joy-family-3428";
