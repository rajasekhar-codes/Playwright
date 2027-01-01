import { expect, test } from "@playwright/test";


test.beforeEach ('before' ,async() => {

     console.log("before.....")


})

test.afterEach ('after' ,async() => {
     console.log("after......")


})
test.beforeAll ('beforeall' ,async() => {
     console.log("before all............")


})
test.afterAll ('after all' ,async() => {
     console.log("after alllllll......")


})








test.describe ('group1' ,async() => {

test('grouping test', async () => {
    console.log("test 1")

});
test('grouping test2', async () => {
    console.log("test 2")

    })

});

test.describe ('group2' ,async() => {

test('grouping test3', async () => {
    console.log("test 3")

});
test('grouping test4', async () => {
    console.log("test 4")
    })

});