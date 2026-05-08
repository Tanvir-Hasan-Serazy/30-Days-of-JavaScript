type ToBeOrNotToBe = {
  toBe: (val: any) => boolean;
  notToBe: (val: any) => boolean;
};

function expect(val: any): ToBeOrNotToBe {
  function toBe(val2: any): boolean {
    if (val === val2) {
      return true;
    } else {
      throw new Error("Not Equal");
    }
  }
  function notToBe(val2: any): boolean {
    if (val !== val2) {
      return true;
    } else {
      throw new Error("Equal");
    }
  }

  return { toBe, notToBe };
}

console.log(expect(5).toBe(5));
console.log(expect(5).notToBe(null));

// type ToBeOrNotToBe = {
//   toBe: (val: any) => boolean;
//   notToBe: (val: any) => boolean;
// };

// function expect(val: any): ToBeOrNotToBe {
//   return {
//     toBe: (val2: any) => {
//       if (val === val2) {
//         return true;
//       } else throw new Error("Not Equal");
//     },
//     notToBe: (val2: any) => {
//       if (val !== val2) {
//         return true;
//       } else throw new Error("Equal");
//     },
//   };
// }

// console.log(expect(5).toBe(5));
// console.log(expect(5).notToBe(null));
