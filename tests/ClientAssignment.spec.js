const { test } = require('@playwright/test');

test.only('Full e-commerce flow', async function ({ page }) {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    // Login details
    const Email = page.locator('[type="email"]');
    const Pwd = page.locator('[type="password"]');
    await Email.fill('ananthasridhar130892@gmail.com');
    await Pwd.fill('Anantha@92');

    // Login Click
    const LoginBtn = page.locator('.btn');
    await LoginBtn.click();
    // await page.pause();

    const Product_Title = page.locator('.card-body b');
    await Product_Title.first().waitFor();
    console.log(await Product_Title.allTextContents());

    // Looping through all the products and adding the required product to cart
    const Name = 'iphone 13 pro';
    const AllProducts = page.locator('.card-body');

    await AllProducts.first().waitFor();
    const Count = await AllProducts.count();
    console.log(Count);

    for (let i = 0; i < Count; i++) {
        // Read ONLY the bold product title inside card i
        const expectedText = await AllProducts.nth(i).locator('b').textContent();

        if (Name === expectedText) {
            // Click on Add To Cart button inside card i (not expectedText)
            await AllProducts.nth(i).locator('text=" Add To Cart"').click();
            break; // Exit the loop after adding the product to cart
        } // <-- closes 'if'
    }     // <-- closes 'for' (this one was missing)
          // <-- closes 'test.only'
    // await page.locator("[routerlink*='cart']").click();
    await page.pause();
    // Looping through all the products and adding the required product to cart
    const Name2 = 'ADIDAS ORIGINAL';
    const AllProducts2 = page.locator('.card-body');

    await AllProducts2.first().waitFor();
    const Count1 = await AllProducts2.count();
    console.log(Count);

    for (let i = 0; i < Count; i++) {
        // Read ONLY the bold product title inside card i
        const expectedText1 = await AllProducts2.nth(i).locator('b').textContent();

        if (Name2 === expectedText1) {
            // Click on Add To Cart button inside card i (not expectedText)
            await AllProducts2.nth(i).locator('text=" Add To Cart"').click();
            break; // Exit the loop after adding the product to cart
        } // <-- closes 'if'
    }     // <-- closes 'for' (this one was missing)
          // <-- closes 'test.only'
    await page.locator("[routerlink*='cart']").click();
    await page.pause();


}); 
