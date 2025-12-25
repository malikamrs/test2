import sortHeroes from '../index';

test('should sort heroes by health descending', () => {
    const input = [
        { name: 'мечник', health: 10 },
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
    ];
    const expected = [
        { name: 'маг', health: 100 },
        { name: 'лучник', health: 80 },
        { name: 'мечник', health: 10 },
    ];

    const result = sortHeroes(input);

    expect(result).toEqual(expected);
    expect(result).not.toBe(expected); // Verifying reference inequality with the expected array
});
