import {Item} from '../item';
import {BaseUpdater} from './base-updater';
import {MIN_QUALITY, STANDARD_CHANGE, DAYS_UNTIL_TRIPLE_BOOST, DAYS_UNTIL_DOUBLE_BOOST, TRIPLE_BOOST, DOUBLE_BOOST} from './constants';

export class BackstagePassUpdater extends BaseUpdater {
  update(item: Item): void {
    if (item.sellIn <= 0) {
      item.quality = MIN_QUALITY;
    } else if (item.sellIn <= DAYS_UNTIL_TRIPLE_BOOST) {
      item.quality += TRIPLE_BOOST;
    } else if (item.sellIn <= DAYS_UNTIL_DOUBLE_BOOST) {
      item.quality += DOUBLE_BOOST;
    } else {
      item.quality += STANDARD_CHANGE;
    }
    this.passDay(item);
    this.clampQuality(item);
  }
}
