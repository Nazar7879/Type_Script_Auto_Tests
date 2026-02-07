
import {Page,Locator} from '@playwright/test'



export class OrderFlow{
    readonly page:Page;
    
    readonly Login:{
    URL:string;
    LoginInput:Locator;
    PasswordInput:Locator;
    LoginInButton:Locator;
    };

    readonly Products:{
     Filter:Locator;
    };

    readonly checkout:{
    Item:Locator;
    Cart:Locator
    Checkout:Locator;
    FirstName:Locator;
    LastName:Locator;
    PostalCode:Locator;
    ContinueButton:Locator;
    FinishButton:Locator;
    };




    constructor (page:Page){
        this.page=page;

        this.Login={
            URL:'https://www.saucedemo.com/',
            LoginInput:page.locator('input[data-test="username"]'),
            PasswordInput:page.locator('input[data-test="password"]'),
            LoginInButton:page.getByRole('button',{name:'Login'})
        };


        this.Products={
            Filter:page.locator('select[data-test="product-sort-container"]'),
            
            
        };

        this.checkout={
            Item:page.locator('button[data-test="add-to-cart-sauce-labs-fleece-jacket"]'),
            Cart:page.locator('a[data-test="shopping-cart-link"]'),
            Checkout:page.locator('button[data-test="checkout"]'),
            FirstName:page.locator('input[data-test="firstName"]'),
            LastName:page.locator('input[data-test="lastName"]'),
            PostalCode:page.locator('input[data-test="postalCode"]'),
            ContinueButton:page.locator('input[data-test="continue"]'),
            FinishButton:page.locator('button[data-test="finish"]')



        };
    }

    async openPage(){
    await this.page.goto(this.Login.URL)
    };

    async LoginIn(){
        await this.Login.LoginInput.fill('standard_user');
        await this.Login.PasswordInput.fill('secret_sauce');
        await this.Login.LoginInButton.click()
    };
    async FilterOn(){
        await this.Products.Filter.selectOption({value:'hilo'});
    };

    async CompleteOrder(){
        await this.checkout.Item.click()
        await this.checkout.Cart.click();
        await this.checkout.Checkout.click()
        await this.checkout.FirstName.fill('TestName');
        await this.checkout.LastName.fill('TestLastName');
        await this.checkout.PostalCode.fill("T1E2S3");
        await this.checkout.ContinueButton.click();
        await this.checkout.FinishButton.click();
};


    async run(){
    await this.openPage();
    await this.page.waitForTimeout(2000);
    await this.LoginIn();
    await this.page.waitForTimeout(2000);
    await this.FilterOn();
    await this.page.waitForTimeout(2000);
    await this.CompleteOrder();
    await this.page.waitForTimeout(4000);
    };


}


