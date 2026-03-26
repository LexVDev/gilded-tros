# Plan: Gilded Tros

## Fase 1 - Tests schrijven
Vervang de kapotte placeholder in `gilded-tros.spec.ts` met full coverage
- Normaal: -1/dag, -2/dag na sellIn, minimum 0
- Good Wine: +1/dag, +2/dag na sellIn, maximum 50
- B-DAWG Keychain: sellIn en quality veranderen nooit
- Backstage passes: +1/dag, +2 bij sellIn <= 10, +3 bij sellIn <= 5, 0 na concert
- Smelly items (Duplicate Code, Long Methods, Ugly Variable Names): -2/dag, -4/dag na sellIn, minimum 0

## Fase 2 - Refactor + implementatie
Vervang de geneste if/else in `gilded-tros.ts` door private hulpmethodes:
- Detectie: `isLegendary`, `isGoodWine`, `isBackstagePass`, `isSmelly`
- Logica: `updateNormalItem`, `updateGoodWine`, `updateBackstagePass`, `updateSmellyItem`
- `updateQuality()` delegeert naar de juiste methode per item

## Fase 3 - Verificatie
- `cd TypeScript && npm test` - alle tests groen
- `npx ts-node test/text-test-fixture.ts` - smelly items visueel controleren

## Beslissingen
- Smelly items: -2/dag voor sellIn, -4/dag na sellIn (zelfde verdubbeling als normale items)
- Hulpmethodes blijven private methodes op `GildedTros`, geen nieuwe bestanden
- `item.ts` wordt niet aangeraakt
