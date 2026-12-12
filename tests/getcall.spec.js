import{test,expect} from "@playwright/test"
test("Test get API", async function name({request}) {
    const resp= await request.get("https://jsonplaceholder.typicode.com/posts/1")
    //console.log(resp)
    const responbody = await resp.body()
    console.log(responbody)
})