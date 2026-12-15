import { Controller, Get } from '@nestjs/common';

const GIFT_CATALOG = [
  { id: 'rose', name: 'Kırmızı Gül', coinPrice: 20, asset: 'gift_rose' },
  { id: 'crown', name: 'Kraliyet Tacı', coinPrice: 150, asset: 'gift_crown' },
  { id: 'diamond', name: 'Safir Elmas', coinPrice: 75, asset: 'gift_diamond' },
  { id: 'teddy', name: 'Kalpli Ayıcık', coinPrice: 120, asset: 'gift_teddy' },
  { id: 'rocket', name: 'Yıldız Roketi', coinPrice: 200, asset: 'gift_rocket' },
  { id: 'heart-balloon', name: 'Kalp Balonu', coinPrice: 35, asset: 'gift_heart_balloon' },
  { id: 'trophy', name: 'Şampiyonluk Kupası', coinPrice: 350, asset: 'gift_trophy' },
  { id: 'moon', name: 'Ay ve Yıldız', coinPrice: 500, asset: 'gift_moon' },
] as const;

@Controller('gifts')
export class GiftsController {
  @Get()
  list() {
    return { currency: 'COIN', demoCatalog: true, items: GIFT_CATALOG };
  }
}
