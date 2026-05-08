async function sleep(millis: number): Promise<void> {
  await new Promise<void>((resolve) => setTimeout(resolve, millis));
}

let t = Date.now();
sleep(100).then(() => console.log(Date.now() - t)); // 100

// With Error Handling
// async function sleep(millis: number): Promise<void> {
//   return new Promise<void>((delayresolve, reject) => {
//     if (typeof millis !== 'number' || isNaN(millis)) {
//       reject(new Error('Invalid argument. Expected a number.'));
//     } else {
//       setTimeout(delayresolve, millis);
//     }
//   });
// }
