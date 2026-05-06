import { describe, expect, test } from 'vitest';
import { add, subtract, multiply, divide } from './math.helper';

describe('add', () => {
    
    test('should add two positives numbers', () => {
       // ! 1. Arrange
       const a = 1;
       const b = 2;
    
       // ! 2. Act
       const result = add(a, b);
    
       // ! 3. Assert
       expect(result).toBe(a + b);

});

});

describe('subtract', () => {
    test('should subtract two posives numbers', () => {

    const a = 5;
    const b = 4;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
    
    


    });
});

describe('subtract', () => {
    test('should subtract two posives numbers', () => {

    const a = 0;
    const b = 9;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
    
    


    });
});

describe('multiply', () => {
    test('should multiply two negatives numbers', () => {

    const a = 0;
    const b = 0;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
    
    


    });
});

describe('multiply', () => {
    test('should multiply two negatives numbers', () => {

    const a = 2;
    const b = 2;

    const result = multiply(a, b);

    expect(result).toBe(a * b);

    });

    describe('divide', () => {
        test('should divide two positive number', () => {
            const a = 2;
            const b = 4;

            const result = divide(a, b);

            expect(result).toBe( a / b);
        })
    })


});
