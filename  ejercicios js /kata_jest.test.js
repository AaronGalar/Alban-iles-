// tests related with mapWithCb function

const kata_jest = require('./kata_jest');

describe('2. mapWithCb', () => {
    // const mockFunction = jest.fn((x) => x * 2);
    // beforeEach(() => {
    //     initializeDatabase();
    // });

    // afterEach(() => {
    //     clearCityDatabase();
    // });

    it('throws an error if first argument is not an array', () => {
        expect(() => kata_jest.mapWithCb('buenas tardes, hijos del rock and roll', () => {})).toThrow(Error);
        expect(() => kata_jest.mapWithCb(undefined, () => {})).toThrow(Error);
    });

    it('throws an error if second argument is not a function', () => {
        expect(() => kata_jest.mapWithCb([], 'hola')).toThrow(Error);
    });

    it('calls the given function at least once', () => {
        // const mockFunction = jest.fn((x) => x * 2);
        expect(kata_jest.mapWithCb([1], mockFunction)).toEqual([2]);
        expect(mockFunction).toHaveBeenCalled();
    });

    it('calls the given function a number of times equal to the length of the given array', () => {
        // const mockFunction = jest.fn((x) => x * 3);
        const timesArray = [1, 2, 3];
        expect(kata_jest.mapWithCb(timesArray, mockFunction));
        expect(mockFunction).toHaveBeenCalledTimes(timesArray.length);
    });

    it('calls the given function with any one item from the given array', () => {
        // const mockFunction = jest.fn((x) => x * 4);
        const itemsArray = [1, 2, 3];
        expect(kata_jest.mapWithCb(itemsArray, mockFunction));
        for (let i = 0; i < itemsArray.length; i++) {
            expect(mockFunction).toHaveBeenCalledWith(itemsArray[i]);
        }
    });

    it('calls the given function a second time with the second item in the given array', () => {
        // const mockFunction = jest.fn((x) => x * 5);
        const secondTimeArray = [10, 20, 30];
        expect(kata_jest.mapWithCb(secondTimeArray, mockFunction));
        expect(mockFunction).toHaveBeenNthCalledWith(2, secondTimeArray[1]);
    });

    it('calls the given function a final time with the final item in the given array', () => {
        // const mockFunction = jest.fn((x) => x * 6);
        const secondTimeArray = [10, 20, 30, 40, 50];
        expect(kata_jest.mapWithCb(secondTimeArray, mockFunction));
        expect(mockFunction).toHaveBeenNthCalledWith(secondTimeArray.length, secondTimeArray[secondTimeArray.length - 1]);
        expect(mockFunction).toHaveBeenLastCalledWith(secondTimeArray[secondTimeArray.length - 1]);
    });
});
