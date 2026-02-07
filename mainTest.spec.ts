

import {test,expect} from '@playwright/test'
import {OrderFlow } from './main'





test('Test Order Flow',async({page})=>{
   const main= new OrderFlow(page);

   await main.run()
   const confirmation=page.locator('h2[data-test="complete-header"]')
   await expect(confirmation).toHaveText('Thank you  for your order!');
})