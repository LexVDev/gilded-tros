import {Item} from './item';
import {Config} from './config';
import {gildedTrosConfig} from './gilded-tros-config';

export class GildedTros {

    constructor(public items: Array<Item>, private config: Config = gildedTrosConfig) {}

    public updateQuality(): void {
        for (const item of this.items) {
            if (this.config.isLegendary(item.name)) continue;
            this.config.getUpdater(item.name).update(item);
        }
    }

}

