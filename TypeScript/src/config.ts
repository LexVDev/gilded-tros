import {ItemUpdater} from './updaters/item-updaters';

export interface Config {
  isLegendary: (name: string) => boolean;
  getUpdater: (name: string) => ItemUpdater;
}
