const { test , expect} = require('@playwright/test');

test.only('Full e-commerce flow', async function ({ page }) {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    // Login details

    const Email = page.locator('[type="email"]');
    const Pwd = page.locator('[type="password"]');
    const email = "ananthasridhar130892@gmail.com";

    await Email.fill(email);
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
    console.log(Count1);

    for (let i = 0; i < Count1; i++) {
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
    await expect(CouponMsg).toHaveText('* Coupon Applied');
    const CouponMsgText = await CouponMsg.textContent();
    console.log(CouponMsgText);
    // await page.pause();
    //secting country from auto-suggest dropdown (dynamic dropdown)
    //PressSequentially , when there is auto-suggest dropdown
    const Country = await page.locator('[placeholder="Select Country"]');
    await Country.pressSequentially("ind");
    await page.pause();
    // After typing we get a list of countries, we need to select the required country from the list
    const dropdown = await page.locator('.ta-results');
    await dropdown.waitFor();
    // since we have to select dynamically. Using for loop 
    // Whenever the loop, get the count
    // From the dropdown, we are looking for the buttons
    const Options =await dropdown.locator('[type="button"]').count();
    console.log(Options);
    await page.pause();
    for (let i = 0;i< Options; i++){
        const optionText = await dropdown.locator('[type="button"]').nth(i).textContent();
        console.log(optionText);
        console.log(typeof(optionText));
        if (optionText === " India") {
            await dropdown.locator('[type="button"]').nth(i).click();
            break;
        }
    }
    await page.pause();    
    await expect(page.locator('.user__name [type="text"]').first()).toHaveText("ananthasridhar130892@gmail.com");
    await page.pause();
    //place order button click
    await page.locator('.actions .btnn').click();
    await page.pause();
    // Asserting the order confirmation message is displayed
    await expect( page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    // Asserting the order ID is displayed
    const OrderID = await page.locator('.em-spacer-1 label').allTextContents();
    console.log(OrderID);

//orderID-1
    const Parts1 = OrderID[1].split('|');
    console.log(Parts1);
    const OrderID_1 = Parts1[1].trim();
    console.log(OrderID_1);
//orderID-2
    
    const Part2 = OrderID[2].split('|');
    console.log(Part2);
    const OrderID_2 = Part2[1].trim();
    console.log(OrderID_2);
  
    const Id =[OrderID_1,OrderID_2];
    console.log(Id);

    // Order history Page
    await page.locator('[routerlink*=myorders]').first().click();
    await page.pause();
    //checking order id in the order history list
    const rows =  page.locator('tbody tr');
    await rows.first().waitFor();
    const row_count = await rows.count();
    console.log(row_count);

    for(let i=0 ;i<row_count; i++){
        const orderText = await rows.nth(i).locator('th').textContent()
        console.log(orderText)
        if(orderText===OrderID_1){
            await page.locator('td .btn-primary').first().click();
            break;
        }

    }
    await page.pause();
    // asserting 2nd order
    await page.locator('[routerlink*="myorders"]').nth(1).click();
    const rows1 =  page.locator('tbody tr');
    await rows1.first().waitFor();
    const row_count1 = await rows1.count();
    console.log(row_count1);
    for(let i=0 ; i<row_count1 ; i++){
        const OrderText2= await rows1.nth(i).locator('th').textContent();
        console.log(OrderText2);
        if(OrderText2===OrderID_2){
            await page.locator('td .btn-primary').first().click();
            break;
        }
    }
    await page.pause();
 

}); 

