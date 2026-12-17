import { test, expect, type Page } from "@playwright/test";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const DEPOSIT_KEY = "waypoint-runtime-deposit";
const PROJECT_KEY = "waypoint-runtime-project-creation";

async function clearJourneyStorage(page: Page) {
  await page.evaluate(
    ([dk, pk]) => {
      localStorage.removeItem(dk);
      localStorage.removeItem(pk);
    },
    [DEPOSIT_KEY, PROJECT_KEY]
  );
}

async function goto(page: Page, url: string) {
  await page.goto(url);
}

// Fill deposit step 1 — Bank account
async function fillDepositStep1(page: Page) {
  await page.getByLabel("Account holder").fill("Jane Smith");
  await page.getByLabel("IBAN").fill("FR7630006000011234567890189");
}

// Fill deposit step 2 — Deposit details
async function fillDepositStep2(page: Page) {
  await page.getByLabel("Amount (€)").fill("250");
  await page.getByLabel("Frequency").selectOption("monthly");
}

// Fill deposit step 3 — Confirmation
async function fillDepositStep3(page: Page) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  await page.getByLabel("Execution date").fill(tomorrow.toISOString().split("T")[0]);
}

// Fill project step 1 — General information
async function fillProjectStep1(page: Page, type: "personal" | "pro") {
  await page.getByLabel("Project name").fill("Test project");
  await page.getByLabel("Project type").selectOption(type === "pro" ? "pro" : "personal");
}

async function clickContinue(page: Page) {
  await page.getByRole("button", { name: /Continue/i }).click();
}

async function clickFinish(page: Page) {
  await page.getByRole("button", { name: /Finish/i }).click();
}

/** Complete deposit step 1 and wait for step 2, so that the saved state points to it */
async function advanceToDepositStep2(page: Page) {
  await goto(page, "/journeys/deposit/compte");
  await fillDepositStep1(page);
  await clickContinue(page);
  await expect(page.getByRole("heading", { name: "Deposit details" })).toBeVisible();
}

async function completeDeposit(page: Page) {
  await advanceToDepositStep2(page);
  await fillDepositStep2(page);
  await clickContinue(page);
  await fillDepositStep3(page);
  await clickFinish(page);
  await expect(page).toHaveURL(/\/journeys\?completed=deposit/);
}

/** Dashboard card of a journey: the innermost block holding both its heading and an action */
function journeyCard(page: Page, name: string) {
  return page
    .locator("div")
    .filter({ has: page.getByRole("heading", { name, exact: true }) })
    .filter({ has: page.getByRole("link").or(page.getByRole("button")) })
    .last();
}

// ---------------------------------------------------------------------------
// 1. Dashboard
// ---------------------------------------------------------------------------

test.describe("Dashboard — /journeys", () => {
  test.beforeEach(async ({ page }) => {
    await goto(page, "/journeys");
    await clearJourneyStorage(page);
    await page.reload();
  });

  test("shows both journey cards", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Project Creation" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Bank Deposit" })).toBeVisible();
  });

  test("shows 'Start' when no state", async ({ page }) => {
    for (const name of ["Project Creation", "Bank Deposit"]) {
      const card = journeyCard(page, name);
      await expect(card.getByRole("link", { name: /Start/ })).toBeVisible();
      await expect(card.getByRole("link", { name: /Resume/ })).toHaveCount(0);
    }
  });

  test("shows step indicators for each journey", async ({ page }) => {
    const stepsByJourney = {
      "Project Creation": ["Information", "Team", "Budget", "Launch"],
      "Bank Deposit": ["Account", "Deposit", "Confirmation"],
    };
    for (const [name, steps] of Object.entries(stepsByJourney)) {
      const card = journeyCard(page, name);
      for (const step of steps) {
        await expect(card.getByText(step, { exact: true })).toBeVisible();
      }
    }
  });
});

// ---------------------------------------------------------------------------
// 2. Linear navigation — Deposit (3 steps, no conditions)
// ---------------------------------------------------------------------------

test.describe("Linear navigation — Deposit", () => {
  test.beforeEach(async ({ page }) => {
    await goto(page, "/journeys");
    await clearJourneyStorage(page);
  });

  test("starts on step 1 — Bank account", async ({ page }) => {
    await journeyCard(page, "Bank Deposit").getByRole("link", { name: /Start/ }).click();
    await expect(page).toHaveURL(/\/journeys\/deposit\/compte/);
    await expect(page.getByRole("heading", { name: "Bank account" })).toBeVisible();
  });

  test("shows 25% progress on step 1", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await expect(page.getByText("25% complete")).toBeVisible();
  });

  test("shows breadcrumb with journey name", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await expect(page.getByRole("main").getByRole("link", { name: "Journeys" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Bank Deposit" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Bank account" })).toBeVisible();
  });

  test("shows 'Exit' link on first step", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await expect(page.getByRole("link", { name: /Exit/i })).toBeVisible();
  });

  test("validates required fields on submit", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await clickContinue(page);
    await expect(page.getByText("Required").first()).toBeVisible();
  });

  test("validates IBAN min length", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await page.getByLabel("Account holder").fill("Jane Smith");
    await page.getByLabel("IBAN").fill("FR76");
    await clickContinue(page);
    await expect(page.getByText("Invalid IBAN")).toBeVisible();
  });

  test("navigates step 1 → 2 after valid submit", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await expect(page).toHaveURL(/\/journeys\/deposit\/versement/);
    await expect(page.getByRole("heading", { name: "Deposit details" })).toBeVisible();
  });

  test("progress updates on step 2", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await expect(page.getByText("50% complete")).toBeVisible();
  });

  test("shows 'Back' button on step 2", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await expect(page.getByRole("button", { name: /Back/i })).toBeVisible();
  });

  test("back navigation step 2 → 1", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await page.getByRole("button", { name: /Back/i }).click();
    await expect(page).toHaveURL(/\/journeys\/deposit\/compte/);
  });

  test("navigates step 2 → 3", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await fillDepositStep2(page);
    await clickContinue(page);
    await expect(page).toHaveURL(/\/journeys\/deposit\/confirmation/);
    await expect(page.getByRole("heading", { name: "Confirmation" })).toBeVisible();
  });

  test("progress at 75% on step 3", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await fillDepositStep2(page);
    await clickContinue(page);
    await expect(page.getByText("75% complete")).toBeVisible();
  });

  test("shows 'Finish' button on last step", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await fillDepositStep2(page);
    await clickContinue(page);
    await expect(page.getByRole("button", { name: /Finish/i })).toBeVisible();
  });

  test("completes journey → redirects to dashboard with 'Completed'", async ({ page }) => {
    await goto(page, "/journeys/deposit/compte");
    await fillDepositStep1(page);
    await clickContinue(page);
    await fillDepositStep2(page);
    await clickContinue(page);
    await fillDepositStep3(page);
    await clickFinish(page);
    await expect(page).toHaveURL(/\/journeys\?completed=deposit/);
    await expect(journeyCard(page, "Bank Deposit").getByText("Completed", { exact: true })).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// 3. Conditional navigation — Project (conditional "equipe" step)
// ---------------------------------------------------------------------------

test.describe("Conditional navigation — Project", () => {
  test.beforeEach(async ({ page }) => {
    await goto(page, "/journeys");
    await clearJourneyStorage(page);
  });

  test("type=personal skips 'Team' step → goes to Budget", async ({ page }) => {
    await goto(page, "/journeys/project/informations");
    await fillProjectStep1(page, "personal");
    await clickContinue(page);
    await expect(page).toHaveURL(/\/journeys\/project\/budget/);
    await expect(page.getByRole("heading", { name: "Budget" })).toBeVisible();
  });

  test("type=pro shows 'Team' step", async ({ page }) => {
    await goto(page, "/journeys/project/informations");
    await fillProjectStep1(page, "pro");
    await clickContinue(page);
    await expect(page).toHaveURL(/\/journeys\/project\/equipe/);
    await expect(page.getByRole("heading", { name: "Team" })).toBeVisible();
  });

  test("type=pro — full flow includes Team step", async ({ page }) => {
    await goto(page, "/journeys/project/informations");
    await fillProjectStep1(page, "pro");
    await clickContinue(page);

    // Step 2 — Team
    await page.getByLabel("Team size").selectOption("small");
    await page.getByLabel("Your role in the team").fill("Product Manager");
    await clickContinue(page);

    await expect(page).toHaveURL(/\/journeys\/project\/budget/);
  });

  test("type=personal — progress calculated on 3 visible steps (not 4)", async ({ page }) => {
    await goto(page, "/journeys/project/informations");
    await fillProjectStep1(page, "personal");
    await clickContinue(page);
    // On step 2/3 visible (Budget), progress = Math.round(2/4*100) = 50%
    await expect(page.getByText("50% complete")).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// 4. Pause & Resume
// ---------------------------------------------------------------------------

test.describe("Pause & Resume", () => {
  test.beforeEach(async ({ page }) => {
    await goto(page, "/journeys");
    await clearJourneyStorage(page);
  });

  test("dashboard shows 'In progress' after starting deposit", async ({ page }) => {
    await advanceToDepositStep2(page);
    await goto(page, "/journeys");
    await expect(journeyCard(page, "Bank Deposit").getByText("In progress", { exact: true })).toBeVisible();
  });

  test("'Resume' link points to current step", async ({ page }) => {
    await advanceToDepositStep2(page);
    await goto(page, "/journeys");
    const resumeLink = journeyCard(page, "Bank Deposit").getByRole("link", { name: /Resume/ });
    await expect(resumeLink).toBeVisible();
    const href = await resumeLink.getAttribute("href");
    expect(href).toContain("/journeys/deposit/versement");
  });

  test("clicking 'Resume' lands on correct step", async ({ page }) => {
    await advanceToDepositStep2(page);
    await goto(page, "/journeys");
    await journeyCard(page, "Bank Deposit").getByRole("link", { name: /Resume/ }).click();
    await expect(page).toHaveURL(/\/journeys\/deposit\/versement/);
    await expect(page.getByRole("heading", { name: "Deposit details" })).toBeVisible();
  });

  test("shows progress bar on 'In progress' card", async ({ page }) => {
    await advanceToDepositStep2(page);
    await goto(page, "/journeys");
    await expect(journeyCard(page, "Bank Deposit").getByText("1/3 steps")).toBeVisible();
  });

  test("reset clears state → shows 'Start'", async ({ page }) => {
    await advanceToDepositStep2(page);
    await goto(page, "/journeys");
    await journeyCard(page, "Bank Deposit").getByRole("button", { name: "Reset" }).click();
    await expect(journeyCard(page, "Bank Deposit").getByRole("link", { name: /Start/ })).toBeVisible();
  });

  test("completed journey shows 'Completed' on reload", async ({ page }) => {
    await completeDeposit(page);
    // Reload dashboard
    await goto(page, "/journeys");
    await expect(journeyCard(page, "Bank Deposit").getByText("Completed", { exact: true })).toBeVisible();
  });

  test("'Restart' after completion clears state", async ({ page }) => {
    await completeDeposit(page);
    await journeyCard(page, "Bank Deposit").getByRole("button", { name: "Restart" }).click();
    await expect(journeyCard(page, "Bank Deposit").getByRole("link", { name: /Start/ })).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// 5. Deep-link redirect
// ---------------------------------------------------------------------------

test.describe("Deep-link redirect", () => {
  test.beforeEach(async ({ page }) => {
    await goto(page, "/journeys");
    await clearJourneyStorage(page);
  });

  test("navigating to step 3 without state redirects to step 1", async ({ page }) => {
    await goto(page, "/journeys/deposit/confirmation");
    await expect(page).toHaveURL(/\/journeys\/deposit\/compte/, { timeout: 5000 });
  });

  test("navigating to step 2 of project without state redirects to step 1", async ({ page }) => {
    await goto(page, "/journeys/project/budget");
    await expect(page).toHaveURL(/\/journeys\/project\/informations/, { timeout: 5000 });
  });

  test("navigating to current step with valid state stays on that step", async ({ page }) => {
    await advanceToDepositStep2(page);
    // We're on step 2, reload it directly
    await goto(page, "/journeys/deposit/versement");
    await expect(page).toHaveURL(/\/journeys\/deposit\/versement/);
    await expect(page.getByRole("heading", { name: "Deposit details" })).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// 6. Accessibility of the step form
// ---------------------------------------------------------------------------

test.describe("Step form accessibility", () => {
  test("labels name their control, groups included", async ({ page }) => {
    await goto(page, "/journeys/run/saas-onboarding/workspace");
    await page.getByRole("textbox", { name: "Workspace name", exact: true }).fill("Acme");
    await page.getByRole("combobox", { name: "Account type", exact: true }).selectOption("team");
    await clickContinue(page);

    await page.getByRole("textbox", { name: "Invite emails", exact: true }).fill("alice@example.com");
    const roles = page.getByRole("radiogroup", { name: "Default role for invites", exact: true });
    await expect(roles.getByRole("radio")).toHaveCount(3);
    await roles.getByRole("radio", { name: "Editor", exact: true }).check();
    await clickContinue(page);

    const integrations = page.getByRole("group", { name: "Connect integrations", exact: true });
    await expect(integrations.getByRole("checkbox")).toHaveCount(4);
    await expect(page.getByRole("checkbox", { name: "Send me product updates", exact: true })).toBeVisible();
  });

  test("validation errors describe their field", async ({ page }) => {
    await goto(page, "/journeys/run/saas-onboarding/workspace");
    const name = page.getByRole("textbox", { name: "Workspace name" });
    const type = page.getByRole("combobox", { name: "Account type" });
    await expect(name).toHaveAccessibleDescription("");
    await name.fill("Ac");
    await clickContinue(page);
    await expect(name).toHaveAccessibleDescription("At least 3 characters");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(type).toHaveAccessibleDescription("Required");

    await name.fill("Acme");
    await type.selectOption("team");
    await clickContinue(page);
    const emails = page.getByRole("textbox", { name: "Invite emails" });
    await expect(emails).toBeVisible();
    await clickContinue(page);
    await expect(emails).toHaveAccessibleDescription("Add at least one email");
    // The group is described by the message it displays
    const roles = page.getByRole("radiogroup", { name: "Default role for invites" });
    const message = await roles.getByRole("paragraph").innerText();
    expect(message).not.toBe("");
    await expect(roles).toHaveAccessibleDescription(message);
  });
});
