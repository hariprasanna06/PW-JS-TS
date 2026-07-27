import { test } from "@playwright/test";

test(`Learn Locating strategy using CSS selector`, async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.locator("#username").fill("demosalesmanager");
    await page.locator("#password").fill("CRMSFA");
    await page.locator(".decorativeSubmit").click();
    // await page.waitForTimeout(5000);

})