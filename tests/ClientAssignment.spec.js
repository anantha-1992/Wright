const {test} = require('@playwright/test');

test.only('Full e-commerce flow', async function({page}){
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    //Login details
    const Email = await page.locator('[type="email"]');
    const Pwd = await page.locator('[type="password"]');
    await Email.fill('ananthasridhar130892@gmail.com');
    await Pwd.fill('Anantha@92');
    //Login Click
    const LoginBtn = await page.locator('.btn');
    await LoginBtn.click();
    await page.pause();
    // getting all products, since everything is dynamic, we need to get all the products and 
    // then filter out the product we want to add to cart
    const Product_Titles = await page.locator('.card-body b');
    await Product_Titles.first().waitFor();
    console.log(await Product_Titles.allTextContents());
    
});
