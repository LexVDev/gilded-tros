import {Item} from '../item';
import {BaseUpdater} from './base-updater';
import {STANDARD_CHANGE, EXPIRED_CHANGE} from './constants';

export class NormalItemUpdater extends BaseUpdater {
  update(item: Item): void {
    this.passDay(item);
    item.quality -= this.isExpired(item) ? EXPIRED_CHANGE : STANDARD_CHANGE;
    this.clampQuality(item);
  }
}
