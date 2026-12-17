const { test , expect} = require('@playwright/test');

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
    await page.locator("[routerlink*='cart']").click(); // add to cart click
    // await page.pause();
    // Asserting the product is present in the cart
    // Asserting adidas product is present in the cart
    await page.locator('div li').nth(0).waitFor();
    const isAdidasPresent = await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible();
    console.log(isAdidasPresent);
    expect(isAdidasPresent).toBeTruthy();
// check out button
    await page.locator("[type = 'button']").nth(1).click();
    await page.pause();
    // filling checkout form
    const CreditCard = await page.locator('div:has-text("Credit Card Number ") input').nth(0); //Find a <div> that has "Credit Card Number", 
    //then go down to an <input> inside it
    await CreditCard.fill('1234 5678 9012 3456');
    await page.pause();
    // select Month from static dropdown
    const Month = await page.locator('select.input').first();
    await Month.selectOption('08');
    await page.pause();
    // select Date from static dropdown
    const Date = await page.locator('select.input').nth(1);
    await Date.selectOption('13');
    await page.pause();
    // Enter CVV number
    const CVV = await page.locator('div:has-text("CVV Code ") input').nth(1); // everything not unique, 
    // so using pseudo selector to find the CVV input field
    await page.pause();
    await CVV.fill('514');
    await page.pause();
    // Enter Name on Card
    const NameOnCard = await page.locator('div:has-text("Name on Card ") input').nth(2);
    await NameOnCard.fill('Anantha Sridhar');
    await page.pause();
    // enter coupon code    
    const CouponCode = await page.locator('[name="coupon"]');
    await CouponCode.fill('rahulshettyacademy');
    await page.pause();
    // click on Apply button
    const Apply = await page.locator('[type="submit"]');
    await Apply.click();
    // Asserting the coupon success message is displayed
    const CouponMsg =  await page.locator('[style*="green"]');
    await expect(CouponMsg).toHaveText('* Coupon Applied!');
    const CouponMsgText = await CouponMsg.textContent();
    console.log(CouponMsgText);

    // await page.pause();


    


}); 
