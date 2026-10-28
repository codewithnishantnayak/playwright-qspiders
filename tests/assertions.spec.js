import{locator,test} from '@playwright/test'
test("withoutassertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let actualurl=page.url()
    if(actualurl=="https://demowebshop.tricentis.co/")
    {
        console.log("pass")
    
    }
    else{
        console.log("fail")
    }
})