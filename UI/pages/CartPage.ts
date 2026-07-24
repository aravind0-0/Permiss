
import {Page,expect,Locator} from '@playwright/test'

import cartitems from '../test-data/cart-items.json'

import {locators} from '../Locators/locators'

export class CartPage{

    page : Page
    log:any
    evidence : any
    locatorclass : locators

    constructor(page : Page, log : any, evidence : any){

        this.page = page
        this.log = log
        this.evidence = evidence
        this.locatorclass = new locators()

    }
    async goto(){

        await this.page.goto('/cart',{waitUntil:'domcontentloaded'})

    }

    async proceed(){
       let button =  await this.locatorclass.cartProceed(this.page)
       await button.click()
    }

    async removeItem(productid : string){

        let cartremovebutton = await this.locatorclass.cartRemoveItemButton(this.page,productid)

        await cartremovebutton.click()

    }

    async verifyTotal(){
        let total = 0

        this.evidence.itemsids = ''

        let count = await(await this.locatorclass.cartItemPriceGeneral(this.page)).count()

        this.evidence.itemcount = count


        const cart = "cart1"

        for(const prodid of cartitems[cart].items){

            this.evidence.itemsids +='\n'+prodid

            let itemprice = await this.locatorclass.cartItemPrice(this.page,prodid[1])

            this.evidence.itemsids  += '-'+await itemprice.innerText()

           let prodprice : number =  await this.getPrice(itemprice)

           total+=prodprice    

        }
        this.log.info("Total Price calculated without taxes",{price:total})

        let taxlocator = await this.locatorclass.cartTax(this.page)

        total+=await this.getPrice(taxlocator)

        this.evidence.calculatedcarttotal = total


        this.log.info("Cart Price calculated",{price:total})

        let TotalPrice = await this.locatorclass.cartTotal(this.page)

        expect(await this.getPrice(TotalPrice)).toBe(total)


    }

    async getPrice(locator : Locator){

        return parseFloat(
            (await locator.innerText()).replaceAll('$','')
        )*100

    }


}