import type { Locale } from '@/i18n/types'
import type { Flavor, FlavorId } from './types'

type FlavorCopy = Pick<Flavor, 'tagline' | 'notes' | 'character' | 'story'>

const ruCopy: Record<FlavorId, FlavorCopy> = {
  citrus: {
    tagline: 'Лайм, имбирь, белый перец — именно в этом порядке.',
    notes: ['Лайм', 'Имбирь', 'Белый перец'],
    character: 'Кислотный / Яркий',
    story:
      'Сначала масло лайма, затем чистый жар имбиря. Белый перец остаётся в финале, поэтому ток не становится сладким.',
  },
  berry: {
    tagline: 'Чёрная смородина, мята, бузина — холодно и темно.',
    notes: ['Чёрная смородина', 'Мята', 'Бузина'],
    character: 'Холодный / Тёмный',
    story:
      'Кожица чёрной смородины, холодная мята, бузина в основе. Тёмный и структурный, с кислотностью вина, а не конфеты.',
  },
  tropic: {
    tagline: 'Манго, маракуйя, юдзу — солнечно, не сладко.',
    notes: ['Манго', 'Маракуйя', 'Юдзу'],
    character: 'Солнечный / Тёплый',
    story:
      'Манго в начале, маракуйя в середине, юдзу на краю. Солнечный и плотный, но не сиропный.',
  },
  original: {
    tagline: 'Оригинальная композиция. Точка отсчёта.',
    notes: ['Цитрусовая цедра', 'Горечавка', 'Минеральный финиш'],
    character: 'Чистый / Базовый',
    story:
      'Композиция дома: цитрусовая цедра, горькая минеральная основа, сухой финиш. Точка отсчёта для остальных четырёх.',
  },
  bubble: {
    tagline: 'Клубника, банан, жвачка — не чувство вины.',
    notes: ['Клубника', 'Банан', 'Жвачка'],
    character: 'Игривый / Сладкий',
    story:
      'Клубника и банан в начале, жвачка на выдохе. Игривый по замыслу, точный по исполнению.',
  },
}

export function getFlavorCopy(flavor: Flavor, locale: Locale): FlavorCopy {
  if (locale === 'ru') return ruCopy[flavor.id]

  return {
    tagline: flavor.tagline,
    notes: flavor.notes,
    character: flavor.character,
    story: flavor.story,
  }
}
