# Plan: Gilded Tros

> **Disclaimer:** Dit project is bewust over engineered. Mijn doel was niet om de eenvoudigste oplossing te leveren, maar om aan te tonen dat ik basisprincipes begrijp en kan toepassen. In een echte context zou ik keuzes maken op basis van de schaal, context, budget, en noden van het project.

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

## Fase 4 - Uitbreiding naar modulaire bestanden
Extract naar aparte bestanden voor betere extensibility:
- `item-updaters.ts`: `ItemUpdater` interface en updater classes (`NormalItemUpdater`, `GoodWineUpdater`, etc.)
- `config.ts`: `GildedTrosConfig` interface en default config object
- `gilded-tros.ts`: accepteert config in constructor, `updateQuality()` gebruikt config voor updates
- Hulpmethodes verplaatst uit `GildedTros` naar updater classes
- `GildedTros` is nu configureerbaar voor verschillende regels

## Fase 5 - Updaters naar eigen map en bestanden
Elke updater krijgt zijn eigen bestand in `src/updaters/`:
- `updaters/index.ts`: barrel export voor alle updaters
- `item-updaters.ts`: bevat enkel nog de `ItemUpdater` interface
- `config.ts`: `itemRegistry` map vervangt if/else logica — nieuw item toevoegen = één regel in de map

## Fase 6 - Basic coding principle fixes
DRY: `clampQuality` stond gedupliceerd in alle 4 updaters:
- `updaters/base-updater.ts`: abstracte basisklasse met gedeelde `clampQuality`, `passDay` en `isExpired` methodes
- Alle updaters extends `BaseUpdater` i.p.v. `implements ItemUpdater`

DIP: high-level interface mag geen concrete klassen importeren:
- `gilded-tros-config.ts`: bevat de `GildedTrosConfig` interface + de Gilded Tros specifieke `itemRegistry` met alle items en hun updaters
- `default-config.ts`: is bewust zo goed als leeg — enkel een re-export van `gildedTrosConfig` als `defaultConfig`
- `gilded-tros.ts`: importeert interface en standaardwaarde apart

Deze splitsing is bewust licht over-engineered. Het doel is aan te tonen dat ik weet hoe je responsibilities opsplitst:
- `gilded-tros-config.ts` = de Gilded Tros specifieke implementatie (items, regels)
- `config.ts` = de interface die aangeeft wat de standaard is
- Dit zorgt ervoor dat je een andere "inn" kan maken bijvoorbeeld een gilded-zeppos 🫣

---

## Ontwerpbeslissingen

### Waarom tests eerst
De originele testfile bevatte enkel een kapotte placeholder. Door tests eerst te schrijven (red-green aanpak) wordt vermeden dat de refactor stiekem, bestaand gedrag breekt. De tests vormen een vangnet voor alle volgende fases.

### Waarom private hulpmethodes (Fase 2)?
De originele code was één grote geneste if/else — moeilijk leesbaar en nog moeilijker uitbreidbaar. Door eerst private methodes te maken zonder nieuwe bestanden te introduceren, werd de leesbaarheid verbeterd met minimale impact. KISS: eerst de eenvoudigste oplossing.

### Waarom later pas opsplitsen naar bestanden (Fase 4-5)?
je splitst pas op als er een echte reden is. Vroegtijdig opsplitsen zonder duidelijke reden voegt complexiteit toe zonder waarde.

### Waarom `BaseUpdater` en niet een losse functie voor `clampQuality`, `passDay` en `isExpired`?
Alle updaters delen exact dezelfde implementatie van `clampQuality`, `passDay` en `isExpired`. Een abstracte basisklasse zorgt ervoor dat deze gedeelde logica op één plek zit (DRY) en dat alle subklassen er automatisch toegang toe hebben zonder imports. `passDay(item)` en `isExpired(item)` maken ook de intentie explicieter dan  `item.sellIn -= 1` en `item.sellIn < 0` — ze maken duidelijk dat: er is een dag voorbij gegaan, het item is vervallen.

### Waarom `Config` interface apart van `gilded-tros-config.ts`?
`GildedTros` is een generieke inventory engine — hij hoeft niet te weten dat hij specifiek voor "Gilded Tros" gebouwd is. Door de `Config` interface in een apart bestand te zetten, kan een tweede inn (`gilded-zeppos-config.ts`) dezelfde interface implementeren en meegegeven worden aan de constructor zonder één lijn in `GildedTros` te veranderen. Dit is het Open/Closed principe in de praktijk.

### Waarom `itemRegistry` als Map en niet als if/else?
Een Map is declaratief: je ziet in één oogopslag welk item welke updater gebruikt. Een nieuw item toevoegen is één regel. Een if/else chain groeit lineair met elk nieuw item en is moeilijker te scannen. De Map is ook makkelijker te testen of te mocken.

### Waarom `sellIn` decrement na de kwaliteitscheck in `BackstagePassUpdater`?
De originele code decrements `sellIn` eerst, waardoor de drempelwaarden (`< 5`, `< 10`) niet overeenkwamen met de requirements ("5 dagen of minder"). Dit maakte de code misleidend — een lezer moest mentaal een dag optellen om te begrijpen wat er bedoeld werd. Door eerst te checken en dan te decrementeren kunnen de drempelwaarden letterlijk gelezen worden als de requirements: `<= 5`, `<= 10`. De early `return` vervalt ook, waardoor `clampQuality` altijd aan het einde wordt aangeroepen — consistente control flow.

### Waarom named constants in een apart bestand (`constants.ts`)?
Magic numbers zoals `5`, `10`, `2`, `3`, `4` en `50` zeggen niets zonder context. Door ze te in een `const` te steken en ze een naam te is de intent overal leesbaar


