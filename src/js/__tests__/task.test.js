import { healthIndicator, sortCharacters } from '../task';

test.each([
    [{ name: 'char1', health: 90 }, 'healthy'],
    [{ name: 'char2', health: 45 }, 'wounded'],
    [{ name: 'char3', health: 5 }, 'critical'],
])('Статус - %p', (object, expectedResult) => {
    const result = healthIndicator(object);
    expect(result).toBe(expectedResult);
});

test('Сортер', () => {
    const objectList = [
        { name: 'мечник', health: 10 },
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
      ];
    const expectedResult = [
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
        { name: 'мечник', health: 10 },
      ];
    const result = sortCharacters(objectList);
    expect(result).toEqual(expectedResult);
});