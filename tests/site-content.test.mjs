// Test suite for the results redesign, faculty photo, batch notice and social links.
// Checks the site data only; no network calls.
// Run with: npm test

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import {
  FACULTY_PROFILES,
  FIRST_DIVISION_COUNT,
  MAPS_LINK,
  MATRIC_TOPPERS_2024,
  MATRIC_TOTAL_MARKS,
  NEW_BATCH_NOTICE,
  RESULTS_HIGHLIGHTS,
  SITE_CONFIG,
  SOCIAL_LINKS,
  batchStatus,
  marksPercent,
} from "../js/siteData.js";
import * as siteData from "../js/siteData.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicFile = (src) => path.join(ROOT, "public", src);

describe("matric 2024 toppers", () => {
  test("lists the seven toppers from the result poster with their marks", () => {
    assert.deepEqual(
      MATRIC_TOPPERS_2024.map((t) => [t.name, t.marks]),
      [
        ["Shahin Kaushar", 417],
        ["Abhinaw Ashish", 406],
        ["Aakriti Kumari", 387],
        ["Rakesh Kumar Yadav", 385],
        ["Ujjawal Kumar", 370],
        ["Gudiya Kumari", 312],
        ["Vishal Kumar", 272],
      ]
    );
  });

  test("is sorted from highest to lowest marks", () => {
    const marks = MATRIC_TOPPERS_2024.map((t) => t.marks);
    assert.deepEqual(marks, [...marks].sort((a, b) => b - a));
  });

  test("marks are within the total", () => {
    for (const t of MATRIC_TOPPERS_2024) {
      assert.ok(t.marks > 0 && t.marks <= MATRIC_TOTAL_MARKS, t.name);
    }
  });

  test("every topper photo exists in public/", () => {
    for (const t of MATRIC_TOPPERS_2024) {
      assert.ok(existsSync(publicFile(t.photo)), `missing ${t.photo}`);
    }
  });

  test("does not publish roll numbers", () => {
    for (const t of MATRIC_TOPPERS_2024) {
      assert.deepEqual(Object.keys(t).sort(), ["marks", "name", "photo"]);
    }
  });

  test("marksPercent rounds to one decimal", () => {
    assert.equal(marksPercent(417), 83.4);
    assert.equal(marksPercent(385), 77);
    assert.equal(marksPercent(272), 54.4);
  });
});

describe("results highlights", () => {
  test("match the real topper data", () => {
    const top = RESULTS_HIGHLIGHTS.find((h) => h.title === "Highest Matric Score");
    assert.equal(Number(top.metric), MATRIC_TOPPERS_2024[0].marks);

    const over380 = RESULTS_HIGHLIGHTS.find((h) => h.title === "Students Scored 380+");
    assert.equal(Number(over380.metric), MATRIC_TOPPERS_2024.filter((t) => t.marks >= 380).length);

    const firstDiv = RESULTS_HIGHLIGHTS.find((h) => h.title === "First Division Results");
    assert.equal(firstDiv.metric, `${FIRST_DIVISION_COUNT}+`);
  });

  test("placeholder testimonials and invented figures are gone", () => {
    assert.equal("TOPPER_STORIES" in siteData, false);
    const source = readFileSync(path.join(ROOT, "js", "siteData.js"), "utf8");
    for (const fake of ["Aarav Sharma", "Priya Verma", "95%+", "10+ Years Teaching"]) {
      assert.equal(source.includes(fake), false, `still contains ${fake}`);
    }
  });
});

describe("founder profile", () => {
  test("Anuj Sir has his real qualification and a photo on disk", () => {
    const anuj = FACULTY_PROFILES.find((f) => f.name === "Anuj Sir");
    assert.equal(anuj.experience, "MA Geography, B.Ed");
    assert.ok(existsSync(publicFile(anuj.photo)));
    assert.ok(existsSync(publicFile(SITE_CONFIG.founderImage)));
  });
});

describe("new batch notice", () => {
  test("has the poster details", () => {
    assert.equal(NEW_BATCH_NOTICE.classes, "Class 9th & 10th");
    assert.equal(NEW_BATCH_NOTICE.startDate, "2026-12-21");
    assert.equal(new Date(`${NEW_BATCH_NOTICE.startDate}T00:00:00Z`).getUTCDay(), 1, "should be a Monday");
    assert.equal(NEW_BATCH_NOTICE.features.length, 5);
  });

  test("says 'Starts' before the date and 'Started' after it", () => {
    assert.equal(batchStatus(NEW_BATCH_NOTICE, "2026-12-01").started, false);
    assert.match(batchStatus(NEW_BATCH_NOTICE, "2026-12-01").label, /^Starts /);
    assert.equal(batchStatus(NEW_BATCH_NOTICE, "2026-12-21").started, true);
    assert.match(batchStatus(NEW_BATCH_NOTICE, "2027-01-01").label, /Admissions still open/);
  });
});

describe("contact details", () => {
  test("social links point to the academy's accounts over https", () => {
    const byId = Object.fromEntries(SOCIAL_LINKS.map((l) => [l.id, l.href]));
    assert.deepEqual(byId, {
      youtube: "https://www.youtube.com/@ANUJACADEMY",
      facebook: "https://www.facebook.com/anujacademy1",
      instagram: "https://www.instagram.com/anujacademy",
      telegram: "https://t.me/anujacademy",
      x: "https://x.com/anujacademy",
      whatsapp: "https://wa.me/919576024034",
    });
  });

  test("address and directions link are set", () => {
    assert.equal(SITE_CONFIG.address, "Lakhanipur (Hanuman Mandir)");
    const url = new URL(MAPS_LINK);
    assert.equal(url.hostname, "www.google.com");
    assert.match(url.searchParams.get("query"), /Lakhanipur/);
  });
});
