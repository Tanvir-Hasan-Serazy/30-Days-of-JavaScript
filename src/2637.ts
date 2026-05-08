type Fn = (...params: any[]) => Promise<any>;

// function timeLimit(fn: Fn, t: number): Fn {
//   return async function (...args) {
//     return new Promise((delayResolve, reject) => {
//       const timeoutId = setTimeout(() => {
//         reject("Time Limit Exceeded");
//       }, t);

//       fn(...args)
//         .then((result) => {
//           clearTimeout(timeoutId);
//           delayResolve(result);
//         })
//         .catch((error) => {
//           clearTimeout(timeoutId);
//           reject(error);
//         });
//     });
//   };
// }

function timeLimit(fn: Fn, t: number): Fn {
  return async function (...args) {
    return new Promise(async (resolve, reject) => {
      const timeoutId = setTimeout(() => reject("Time Limit Exceeded"), t);

      try {
        const res = await fn(...args);
        resolve(res);
      } catch (error) {
        reject(error);
      }
    });
  };
}

const asyncTask = (t: number) =>
  new Promise((res) => setTimeout(() => res("done"), t));
const limited = timeLimit(asyncTask, 100);

limited(50).then(console.log).catch(console.error); // 'done' (after ~50ms)
limited(200).then(console.log).catch(console.error); // 'Time Limit Exceeded' (after ~100ms)
