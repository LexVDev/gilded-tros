import {Item} from '../item';
import {ItemUpdater} from './item-updaters';
import {MIN_QUALITY, MAX_QUALITY} from './constants';

export abstract class BaseUpdater implements ItemUpdater {
  abstract update(item: Item): void;

  protected passDay(item: Item): void {
    item.sellIn -= 1;
  }

  protected isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }

  protected clampQuality(item: Item): void {
    if (item.quality < MIN_QUALITY) item.quality = MIN_QUALITY;
    if (item.quality > MAX_QUALITY) item.quality = MAX_QUALITY;
  }
}
