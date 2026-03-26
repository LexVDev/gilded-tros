import {Config} from './config';
import {ItemUpdater} from './updaters/item-updaters';
import {NormalItemUpdater, GoodWineUpdater, BackstagePassUpdater, SmellyItemUpdater} from './updaters';

export type {Config as GildedTrosConfig};

// null = legendary item (never updated)
const itemRegistry = new Map<string, ItemUpdater | null>([
  ['B-DAWG Keychain',                    null],
  ['Good Wine',                          new GoodWineUpdater()],
  ['Backstage passes for Re:Factor',     new BackstagePassUpdater()],
  ['Backstage passes for HAXX',          new BackstagePassUpdater()],
  ['Duplicate Code',                     new SmellyItemUpdater()],
  ['Long Methods',                       new SmellyItemUpdater()],
  ['Ugly Variable Names',                new SmellyItemUpdater()],
]);

const normalUpdater = new NormalItemUpdater();

export const gildedTrosConfig: Config = {
  isLegendary: (name) => itemRegistry.get(name) === null,
  getUpdater:  (name) => itemRegistry.get(name) ?? normalUpdater,
};