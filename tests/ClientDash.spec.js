const{test} = require('@playwright/test');

test('TC-01, Login Dashboard', async function({page}){
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const userName = await page.locator('#userEmail').fill('ananthasridhar130892@gmail.com');
    const Password = await page.locator('[type = "password"]').fill('Anantha@92');
    const SignInBtn = await page.locator('.btn').click();

    // console.log(await page.locator('.card-body b').nth(0).textContent());
    // Use await page.waitForLoadState() when you need Playwright to pause until a page finishes loading its resources
    //  or background API calls—most commonly right before calling methods that do not auto-wait, such as .allTextContents() or .count().
    // await page.waitForLoadState('networkidle');   // Flaky
    //You do NOT need it before standard actions: Playwright already auto-waits for elements to
    //  appear before running .click(), .fill(), .textContent(), or await expect(locator)....
    //  Adding waitForLoadState() before those only slows down your tests.
    //Alternative if 'networkidle' gets stuck: Some live websites continuously
    //send background analytics or chat pings, which prevents 'networkidle' from ever finishing. SO, We can use first() so that it waits
    // for the first element to appear, then we can use .allTextContents() to get all the text contents of the elements.
    await page.locator('.card-body b').first().waitFor();


    console.log(await page.locator('.card-body b').allTextContents());
});






