import { expect, test } from "@playwright/test";

test.describe ('group1' ,async() => {

test('@sanity grouping test', async () => {
    console.log("test 1")

});
test('grouping test2',{tag:['@regrssion','@sanity']}, async () => {
    console.log("test 2")

    })

});

test.describe ('group2' ,async() => {

test('grouping test3',{tag:'@regrssion'}, async () => {
    console.log("test 3")

});
test('@sanity @regression grouping test4', async () => {
    console.log("test 4")
    })

});