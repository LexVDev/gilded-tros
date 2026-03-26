import {Item} from '../src/item';
import {GildedTros} from '../src/gilded-tros';

function run(items: Item[], days = 1): Item[] {
    const app = new GildedTros(items);
    for (let i = 0; i < days; i++) app.updateQuality();
    return app.items;
}

describe('Normal items', () => {
    it('lowers quality by 1 per day', () => {
        const [item] = run([new Item('Ring of Cleansening Code', 10, 20)]);
        expect(item.quality).toBe(19);
        expect(item.sellIn).toBe(9);
    });

    it('lowers quality by 2 per day after sell-by date', () => {
        const [item] = run([new Item('Ring of Cleansening Code', 0, 10)]);
        expect(item.quality).toBe(8);
    });

    it('quality never drops below 0', () => {
        const [item] = run([new Item('Ring of Cleansening Code', 5, 0)]);
        expect(item.quality).toBe(0);
    });

    it('quality never drops below 0 after sell-by date', () => {
        const [item] = run([new Item('Ring of Cleansening Code', -1, 1)]);
        expect(item.quality).toBe(0);
    });
});

describe('Good Wine', () => {
    it('increases quality by 1 per day', () => {
        const [item] = run([new Item('Good Wine', 10, 20)]);
        expect(item.quality).toBe(21);
    });

    it('increases quality by 2 per day after sell-by date', () => {
        const [item] = run([new Item('Good Wine', -1, 20)]);
        expect(item.quality).toBe(22);
    });

    it('quality never rises above 50', () => {
        const [item] = run([new Item('Good Wine', 5, 50)]);
        expect(item.quality).toBe(50);
    });

    it('quality reaches but does not exceed 50 after sell-by date', () => {
        const [item] = run([new Item('Good Wine', -1, 49)]);
        expect(item.quality).toBe(50);
    });
});

describe('B-DAWG Keychain', () => {
    it('quality never changes', () => {
        const [item] = run([new Item('B-DAWG Keychain', 0, 80)]);
        expect(item.quality).toBe(80);
    });

    it('sellIn never changes', () => {
        const [item] = run([new Item('B-DAWG Keychain', 0, 80)]);
        expect(item.sellIn).toBe(0);
    });
});

describe('Backstage passes', () => {
    for (const name of ['Backstage passes for Re:Factor', 'Backstage passes for HAXX']) {
        describe(name, () => {
            it('increases quality by 1 when more than 10 days remain', () => {
                const [item] = run([new Item(name, 15, 20)]);
                expect(item.quality).toBe(21);
            });

            it('increases quality by 2 when exactly 10 days remain', () => {
                const [item] = run([new Item(name, 10, 20)]);
                expect(item.quality).toBe(22);
            });

            it('increases quality by 2 when 6 days remain', () => {
                const [item] = run([new Item(name, 6, 20)]);
                expect(item.quality).toBe(22);
            });

            it('increases quality by 3 when exactly 5 days remain', () => {
                const [item] = run([new Item(name, 5, 20)]);
                expect(item.quality).toBe(23);
            });

            it('increases quality by 3 when 1 day remains', () => {
                const [item] = run([new Item(name, 1, 20)]);
                expect(item.quality).toBe(23);
            });

            it('quality drops to 0 after the concert', () => {
                const [item] = run([new Item(name, 0, 40)]);
                expect(item.quality).toBe(0);
            });

            it('quality never rises above 50', () => {
                const [item] = run([new Item(name, 10, 49)]);
                expect(item.quality).toBe(50);
            });
        });
    }
});

describe('Smelly items', () => {
    for (const name of ['Duplicate Code', 'Long Methods', 'Ugly Variable Names']) {
        describe(name, () => {
            it('lowers quality by 2 per day', () => {
                const [item] = run([new Item(name, 10, 10)]);
                expect(item.quality).toBe(8);
            });

            it('lowers quality by 4 per day after sell-by date', () => {
                const [item] = run([new Item(name, 0, 10)]);
                expect(item.quality).toBe(6);
            });

            it('quality never drops below 0', () => {
                const [item] = run([new Item(name, 5, 1)]);
                expect(item.quality).toBe(0);
            });

            it('quality never drops below 0 after sell-by date', () => {
                const [item] = run([new Item(name, -1, 3)]);
                expect(item.quality).toBe(0);
            });
        });
    }
});
