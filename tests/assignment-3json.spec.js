
import { test, expect } from '@playwright/test'
import studentData from '../test-data/studentData.json'

test("Read multiple student details from JSON", async () => {

    let totalRecords = studentData.length

    console.log("Total Records:", totalRecords)

    for (let i = 0; i < totalRecords; i++) {

        let firstName = studentData[i].firstName
        let lastName = studentData[i].lastName
        let email = studentData[i].email
        let gender = studentData[i].gender
        let mobile = studentData[i].mobile
        let dateOfBirth = studentData[i].dateOfBirth
        let subjects = studentData[i].subjects
        let hobbies = studentData[i].hobbies
        let currentAddress = studentData[i].currentAddress
        let state = studentData[i].state
        let city = studentData[i].city

        console.log("Record Number:", i + 1)
        console.log("First Name:", firstName)
        console.log("Last Name:", lastName)
        console.log("Email:", email)
        console.log("Gender:", gender)
        console.log("Mobile:", mobile)
        console.log("Date of Birth:", dateOfBirth)
        console.log("Subjects:", subjects)
        console.log("Hobbies:", hobbies)
        console.log("Current Address:", currentAddress)
        console.log("State:", state);
        console.log("City:", city);
        console.log("--------------------------")
    }
})

