// There are lots of module in playwright. We have to import one annotation (Spl.Keywords ) test using require one
const {test,expect} = require('@playwright/test');

// Invoking step for browser with injecting option
// Test nothing but, here's the starting place of Test cases with anonymous function
// since we are using JS, it is async ( means test will not run in order. It will run in not sequence.)
// so we have to use async and await keyword for proper timely execution
// Browser Context -> Kind of incognito tab, Next for new page, Next for URL

test('TC-01,browserwithInjection', async function({browser}){
    const context =await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle('Google');
});

// if no injections are required to provide and to start fresh ->

test('TC-02, DirectOpening', async function({page}){
    const userName = page.locator('input#username');
    const passWord = page.locator('[name="password"]');
    const signInBtn = page.locator('input#signInBtn');
    const url = page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await url;
    //1.  To get the title of the page
    console.log(await page.title());
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    //2. To identify the elements on the webpage, we have to use locators. 
    // Locators are used to identify the elements on the webpage. 
    // We can use different types of locators like CSS selectors, XPath, etc.
    await userName.fill('rahulshetty');
    await passWord.fill('learning');
    await signInBtn.click();
    // 3. To verify the error message, we can use the expect function and 
    // assert the text of the error message.
    console.log(await page.locator('[style*="block"]').textContent());
    // await expect(page.locator('[style*="block"]')).toContainText('Incorrect username/password.');
    await expect(page.locator('[style*="block"]')).toHaveText('Incorrect username/password.');
    
});

test('TC-03, Login Practice', async function({page}){
    const URL = await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const UserName = page.locator('input#username');
    const PassWord = page.locator('[name="password"]');
    const Button = page.locator('[type="submit"]');
    const ProductTitle = page.locator('.card-body a');
    //1. To get the title of the page and assert it
    console.log(await page.title());
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    //2. Login with valid credentials
    await UserName.fill('rahulshettyacademy');
    await PassWord.fill('Learning@830$3mK2');
    await Button.click();
    //3. To select the product from list
    // console.log(await page.locator('.card-body a').textContent()); Since it's a list of elements, we have to use nth() method to select 
    // the specific element from the list. Using first() method will select the first element from the list. 
    // Using last() method will select the last element from the list.
    console.log(await ProductTitle.nth(0).textContent());
    //4. To get all the product titles , we can use the allTextContents() method. 
    // It will return an array of all the product titles.
    const allProductTitles = await ProductTitle.allTextContents();
    console.log(allProductTitles);  
});

test('TC-04, UI Controls', async function({page}){
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const UserName = page.locator('input#username');
    const PassWord = page.locator('[name="password"]');
// Actions ------------------------------------------------------------------------------------------------------>
    //Radio button
    const RadioBtn = page.locator('.radiotextsty').nth(1); // We can use first() & last() method to select also.
    // const RadioBtn = page.locator('.customradio');
    // console.log(await (RadioBtn).allTextContents());
// Identified by select tag name, so we can use selectOption() method to select the option from the dropdown.
    const StaticDropdown = page.locator('select.form-control'); 
    const Button = page.locator('[type="submit"]');


//--------------------------------------------------------------------->
    await UserName.fill('rahulshettyacademy ');
    await PassWord.fill('Learning@830$3mK2');
    await RadioBtn.click();
//--------------------------------------------------------------------->
// Assertion for radio button to be checked or not
    console.log(await RadioBtn.isChecked());    
    await expect(RadioBtn).toBeChecked();
// Confirm pop - up
    const PopUp = page.locator('#okayBtn'); // It's a html pop-up, so we can use click() method to click on the pop-up.
    await PopUp.click();
//Checkbox ( terms and conditions)
    const CheckBox = page.locator('#terms');
// The page has blinking text, we have assert the attribute of the text to check if it's blinking or not. We can use getAttribute() method to get the attribute of the text.
    const blinkingText = page.locator("[href*='documents-request']");
    await expect(blinkingText).toHaveAttribute('class','blinkingText');
    

// pause -------------------------------------------------------------->

    await StaticDropdown.selectOption('teach');
    await Button.click();
    await CheckBox.click();
    // Assertion for checkbox to be checked or not & uncheck the checkbox
    await expect (CheckBox).toBeChecked();
    await CheckBox.uncheck();
    expect(await CheckBox.isChecked()).toBeFalsy();
    await page.pause();
});


// child window handling
test.only('TC-05 , Child Window Handling', async function({browser}){
    const context = await browser.newContext();
    const page = await context.newPage();
    const UserName = page.locator('input#username');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const blinkingText = page.locator("[href*='documents-request']");

// Each action in playwright is a promise . Which is Pending, rejected or fullfilled. So , we have use promise .all() 
// method to wait for the promise to be fullfilled. 
// The promise.all() method takes an array of promises and returns a single promise 
// that resolves when all of the promises in the array have resolved.
// The promise is used when we have to wait for multiple promises to be fullfilled. 
// In this case, we have to wait for the new page to be opened and the click action to be performed. 
// So, we have to use promise.all() method to wait for both the promises to be fullfilled. 
    const [newPage,] = await Promise.all([
    // Since the new page is opened in a new tab, we have to use the waitForEvent() method to wait for the new page to be opened..
        context.waitForEvent('page'), // it will wait for the new page to be opened and return the new page object. Pending state first,
        //  then fullfilled state when the new page is opened.
    
        blinkingText.click()
    ]);
    console.log(await newPage.locator('.red').textContent());
    const text = await newPage.locator('.red').textContent();
    //I want to extract the email address from the text. So, I will use split() method to split the text and get the email address.
    // split results in an array.
    const split_Array = text.split('@');
    console.log(split_Array);
    console.log(split_Array[1]);
    const email= split_Array[1].split(' ');
    console.log(email);
    console.log(email[0]);
    const domain = email[0];
// i want to use the email address in the login page. So, I will use the fill() method to fill the email address in the username field.
    await UserName.fill(domain);
    await page.pause();
//f you want text displayed on the page (headings, paragraphs, links, error messages) 
// use .textContent().If you want text inside a text box (what a user or .fill() typed in)  use .inputValue().
    await expect(UserName).toHaveValue(domain);
    console.log(await UserName.textContent());// does not work for input field, it will return nothing. 
    //It will return null. So, we have to use inputValue() method to get the value of the input field.
    console.log(await UserName.inputValue());
});