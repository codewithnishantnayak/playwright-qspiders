import {expect,test} from '@playwright/test'
test("dialog-pageon",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com")
    page.on('dialog',(dialog)=>{
        console.log(dialog.type())
        console.log(dialog.message())
        if(dialog.type()==="alert"){
            expect(dialog.message()).toContain("I am an alert box")
            dialog.accept()
        }
        else if(dialog.type()==="confirm"){
            expect(dialog.message()).toContain("Press a button!")
            dialog.accept()
        }
        else if(dialog.type()==="prompt"){
            expect(dialog.message()).toContain("Please enter your name")
            expect(dialog.message()).toContain("Harry Potter")
            dialog.accept("amruta")

        }

    })
    //alert
    await page.locator("alertBtn").click()
    //confirm
     await page.locator("#confirmBtn").click()
     await expect(page.locator("#demo")).toContainText("You pressed Ok!")
     //prompt
     await page.locator("#promptBtn").click()
     await expect.soft(page.locator("#demo")).toContainText("User received the prompt")
})

////page.once

test.only("dialog-pageonce",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com")
    page.once('dialog',(dialog)=>{
        console.log(dialog.type())
        console.log(dialog.message())
        if(dialog.type()==="alert"){
            expect(dialog.message()).toContain("I am an alert box")
            dialog.accept()
        }
        else if(dialog.type()==="confirm"){
            expect(dialog.message()).toContain("Press a button!")
            dialog.accept()
        }
        else if(dialog.type()==="prompt"){
            expect(dialog.message()).toContain("Please enter your name")
            expect(dialog.message()).toContain("Harry Potter")
            dialog.accept("amruta")

        }

    })
    //alert
    await page.locator("alertBtn").click()
    //confirm
     await page.locator("#confirmBtn").click()
     await expect(page.locator("#demo")).toContainText("You pressed Cancel!")
     //prompt
     await page.locator("#promptBtn").click()
     await expect.soft(page.locator("#demo")).toContainText("User cancelled the prompt")
})