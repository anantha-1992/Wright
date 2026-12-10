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
    const Product_Title = await page.locator('.card-body b'); // usual method to get the product title is to use 
    // locator('.card-body b') but since it's a list of elements, we have to use
    //  nth() method to select the specific element from the list. Using first() method will select the first element from the list.
    //  Using last() method will select the last element from the list.
    await Product_Title.first().waitFor();
    console.log(await Product_Title.allTextContents());
//----------------------------------------------------------------------------------------------------->
    //looping through all the products and adding the required product to cart
    const Name = 'iphone 13 pro'; // Actual product name we want to add to cart
    const AllProducts = await page.locator('.card-body');
    // to know the number of products, we can use count() method we can use it in for loop to iterate through all the products
    const Count = await AllProducts.count();
    console.log(Count);
    for(let i=0; i<Count; i++){
        const expectedText = await AllProducts.nth(i).textContent();
        if(Name==expectedText){
            
    }
    
});
