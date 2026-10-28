import {test} from '@playwright/test'
test('test1', async({page})=>{
    console.log("test1 is running")
})
test.only('test2', async({page})=>{
    console.log("test2 is running")
})
