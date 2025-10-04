
import sum from "./sum.js";

describe("test for sum dux",()=>{
    test('add 2+2 should be 4', () => { 
    expect(sum(2,2)).toBe(4);
});
test('add -10 -10 should be -20', () => { 
    expect(sum(-10,-10)).toBe(-20);
});
})