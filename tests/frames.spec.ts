import {expect, test,Locator,Frame} from '@playwright/test';

test('frames demo', async ({page}) => {
  await page.goto('https://ui.vision/demo/webtest/frames/') 

  const frames  = page.frames();
  console.log("number of frames :",frames.length )


  //approach 1
//   const frame = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"})

//   if (frame) {

//    // frame.locator("[name='mytext1']").fill("Hello")
//    frame.fill("[name='mytext1']" ,"Hello");

//   }
// 


// });

//approach 2 frame locator


//  // Target Frame 2 and its textbox (name="mytext2")
//   const frame2 = page.frameLocator('frame[src="frame_2.html"]');
//   const inputBox2 = frame2.locator('input[name="mytext2"]');

//   await inputBox2.fill('John');
//   await expect(inputBox2).toHaveValue('John');






//approach 3 inner frame

//   const frame3 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3"})
//  /// frame3?.locator('input [name="mytext3"]').fill("welcome").  //not a best pratice

//   if (frame3) {

//    frame3.locator( "[name='mytext3']").fill("Hello")
// //    frame.fill("[name='mytext1']" ,"Hello");

//   }
//   else {
//     console.log("frame 3 is not found")
//   } 



// test("frames demo", async ({page})=>{
//     await page.waitForTimeout(5000);
// })


// test.only("inner/child frames demo", async ({page})=>{

    // await page.goto('https://ui.vision/demo/webtest/frames/');

//     const frame3 = page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});

//     if(frame3){
//         await frame3.locator("[name='mytext3']").fill("Welcome");
//         const childFrames = frame3.childFrames();
//         console.log(childFrames.length)
//     }
//     else{
//         console.log("Frame 3 is not found.")
//     }
//     await page.waitForTimeout(5000);
// });


 //await page.goto('https://ui.vision/demo/webtest/frames/');

   // Outer Frame 3
  const frame3 = page.frameLocator('frame[src="frame_3.html"]');
  const inputBox3 = frame3.locator('input[name="mytext3"]');
  await inputBox3.fill('Welcome');
  await expect(inputBox3).toHaveValue('Welcome');

  // Inner Google Form iframe inside Frame 3
  const innerFrame = frame3.frameLocator('iframe');
  const radio = innerFrame.getByLabel('I am a human');
  await radio.check();
  await expect(radio).toBeChecked();
});
// 


//   await inputBox2.fill('John');
//   await expect(inputBox2).toHaveValue('John');








//sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder


