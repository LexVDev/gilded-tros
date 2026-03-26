import {Item} from '../item';
import {BaseUpdater} from './base-updater';
import {SMELLY_CHANGE, SMELLY_EXPIRED_CHANGE} from './constants';

export class SmellyItemUpdater extends BaseUpdater {
  update(item: Item): void {
    this.passDay(item);
    item.quality -= this.isExpired(item) ? SMELLY_EXPIRED_CHANGE : SMELLY_CHANGE;
    this.clampQuality(item);
  }
}
