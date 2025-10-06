import {test,expect} from '@playwright/test'

test('verify the url and logo',async ({page})=>{
    await page.goto('https://www.icc-cricket.com/tournaments/womens-cricket-worldcup-2025')
    expect(page.url()).toContain('cricket')
    await expect(page.locator("div[id='logo_hEFmc-oIT36S3w-wB8fLn'] img[alt='final-cwc-w-25-logo']")).toBeVisible()

})

test('serach and verify new url',async({page})=>{
    await page.goto('https://www.icc-cricket.com/tournaments/womens-cricket-worldcup-2025')

    await page.locator("body > div:nth-child(2) > header:nth-child(2) > nav:nth-child(3) > div:nth-child(2) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(1) > div:nth-child(1)").click();
    expect(page.url()).toContain('search')

    const serach = page.getByPlaceholder("what are you looking for?")
    
    await serach.fill("India")
    await serach.press("Enter")

    expect(page.url()).toContain('India')

})

test('verify table row',async({page})=>{
    await page.goto('https://www.icc-cricket.com/tournaments/womens-cricket-worldcup-2025/standings')

    const totalRow = page.locator("table[class='w-full'] tbody tr")
    await expect(totalRow).toHaveCount(8)


})