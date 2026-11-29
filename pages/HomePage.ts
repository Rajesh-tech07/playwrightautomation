import { expect, Locator, Page } from '@playwright/test';
import { LoginCredentials } from '../types/auth';

export class HomePage {
    readonly footerText: Locator;
    readonly emailfield: Locator;
    readonly subscribeButton: Locator;
    readonly successAlert: Locator;
    readonly cardlink: Locator;
    readonly productmenu: Locator
    readonly signupLoginLink: Locator;
    readonly categorySideBar: Locator;
    readonly categoryWomen: Locator;
    readonly categoryMen: Locator;
    readonly WomenSubcat: Locator;
    readonly categoryTitle: Locator;
    readonly MenSubcat: Locator;


    constructor(page: Page) {
        this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });


        this.footerText = page.getByText('Subscription');
        this.emailfield = page.locator('#susbscribe_email');
        this.subscribeButton = page.locator('#subscribe');
        this.successAlert = page.locator('.alert-success.alert')
        this.cardlink = page.getByRole('link', { name: ' Cart' });
        this.productmenu = page.getByRole('link', { name: 'Products' });
        this.categorySideBar = page.locator('.left-sidebar');
        this.categoryWomen = page.getByRole('link', {
            name: 'Women'
        });
        this.categoryMen = this.categorySideBar.locator('a[href="#Men"]');
        this.WomenSubcat = page.locator('#Women');

        this.categoryTitle = page.locator('h2.title.text-center');

        this.MenSubcat = page.locator('#Men');

    }

    async footerview() {
        await this.footerText.scrollIntoViewIfNeeded();
        await expect(this.footerText).toBeVisible();

    }
    async subscription(email: string) {
        await this.emailfield.fill(email);
        await this.subscribeButton.click();
    }

    async expectsubscription() {
        await expect(this.successAlert).toContainText('You have been successfully subscribed!');
    }

    async viewcart() {
        await this.cardlink.click();
    }

    async viewProdcut() {
        await this.productmenu.click();
    }

    async signUplogin() {

        await this.signupLoginLink.click();
    }

    async expectSideBar() {
        await expect(this.categorySideBar).toBeVisible();
    }

    async getWomenSubCat(category: string) {
        await this.categoryWomen.click();
        await this.WomenSubcat
            .getByRole('link', { name: category, exact: true })
            .click();
    }

    async expectCatTitle(text: string) {
        await expect(this.categoryTitle).toHaveText(text);
    }

    async getMenSubCat(category: string) {
        await this.categoryMen.click();
        await this.MenSubcat.getByRole('link', { name: category, exact: true }).click();
    }

}
