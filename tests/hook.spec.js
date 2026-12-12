import {test} from '@playwright/test'
test("test1",async({page})=>{
console.log("employee added")
})
test("test2",async({page})=>{
console.log("employee edited")
})
test("test3",async({page})=>{
console.log("employee deleted")
})
test.beforeAll(async()=>{
    console.log("database connectivity")
})
test.afterAll(async()=>{
    console.log("closing database connectivity")
})
test.beforeEach(async()=>{
    console.log("navigating to URL and login")
})
test.beforeAll(async()=>{
    console.log("logout")
})