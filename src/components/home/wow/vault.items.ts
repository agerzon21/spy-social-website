import type { LangCode } from '../../../i18n'

/**
 * The item cards on the home page: real items of the game, their rarity and their own names in the ten languages, as the
 * app has them (spy-social migrations market_item_names_*, crate_items; localization/translations/rarity.ts). Pictures:
 * src/assets/home/wow/vault/<code>.webp, from public/market-art, 400 px at most.
 */
export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'mythic' | 'legendary'

export interface VaultItem {
  code: string
  rarity: Rarity
  width: number
  height: number
  names: Record<LangCode, string>
}

export const ITEMS: VaultItem[] = [
  { code: 'hat_nom_de_plume', rarity: 'legendary', width: 400, height: 204, names: { en: 'Nom de Plume', es: 'Seudónimo', ru: 'Псевдоним', 'zh-Hans': '笔名', hi: 'छद्मनाम', ar: 'الاسم المستعار', fr: 'Nom de plume', bn: 'ছদ্মনাম', 'pt-BR': 'Pseudônimo', id: 'Nama pena' } },
  { code: 'accessory_snow_globe', rarity: 'rare', width: 174, height: 211, names: { en: 'Snow Globe', es: 'Bola de nieve', ru: 'Снежный шар', 'zh-Hans': '雪花水晶球', hi: 'स्नो ग्लोब', ar: 'كرة الثلج', fr: 'Boule à neige', bn: 'স্নো গ্লোব', 'pt-BR': 'Globo de neve', id: 'Bola salju' } },
  { code: 'glasses_hypno_specs', rarity: 'epic', width: 400, height: 141, names: { en: 'Hypno Specs', es: 'Lentes hipnóticos', ru: 'Гипноочки', 'zh-Hans': '催眠眼镜', hi: 'सम्मोहन चश्मा', ar: 'نظارة التنويم', fr: 'Lunettes hypnotiques', bn: 'সম্মোহনী চশমা', 'pt-BR': 'Óculos hipnóticos', id: 'Kacamata hipnotis' } },
  { code: 'hat_diamond_tiara', rarity: 'mythic', width: 287, height: 216, names: { en: 'Diamond Tiara', es: 'Tiara de diamantes', ru: 'Диадема с бриллиантами', 'zh-Hans': '钻石头冠', hi: 'हीरों का टियारा', ar: 'تاج الماس', fr: 'Diadème de diamants', bn: 'হীরের টায়রা', 'pt-BR': 'Tiara de diamantes', id: 'Tiara berlian' } },
  { code: 'accessory_room_key', rarity: 'uncommon', width: 151, height: 222, names: { en: 'Room Key', es: 'Llave de habitación', ru: 'Ключ от номера', 'zh-Hans': '客房钥匙', hi: 'कमरे की चाबी', ar: 'مفتاح الغرفة', fr: 'Clé de chambre', bn: 'হোটেলের চাবি', 'pt-BR': 'Chave do quarto', id: 'Kunci kamar' } },
  { code: 'accessory_spy_cat', rarity: 'legendary', width: 308, height: 400, names: { en: 'Spy Cat', es: 'Gato espía', ru: 'Кот-шпион', 'zh-Hans': '间谍猫', hi: 'जासूसी बिल्ली', ar: 'قطة تجسس', fr: 'Chat espion', bn: 'গুপ্তচর বিড়াল', 'pt-BR': 'Gato espião', id: 'Kucing mata-mata' } },
  { code: 'hat_fez', rarity: 'rare', width: 237, height: 166, names: { en: 'Fez', es: 'Gorro fez', ru: 'Феска', 'zh-Hans': '菲斯帽', hi: 'फ़ेज़ टोपी', ar: 'طربوش', fr: 'Fez rouge', bn: 'ফেজ টুপি', 'pt-BR': 'Chapéu fez', id: 'Topi fez' } },
  { code: 'outfit_gold_lame_jacket', rarity: 'mythic', width: 370, height: 369, names: { en: 'Gold Lamé Jacket', es: 'Saco dorado', ru: 'Золотой пиджак', 'zh-Hans': '金线西装', hi: 'सुनहरी जैकेट', ar: 'سترة ذهبية', fr: 'Veste lamé or', bn: 'সোনালি জ্যাকেট', 'pt-BR': 'Paletó dourado', id: 'Jas emas' } },
  { code: 'glasses_incognito', rarity: 'legendary', width: 400, height: 169, names: { en: 'Incognito', es: 'De incógnito', ru: 'Инкогнито', 'zh-Hans': '隐姓埋名', hi: 'गुमनाम', ar: 'التخفّي', fr: 'Incognito', bn: 'ছদ্মবেশ', 'pt-BR': 'Incógnito', id: 'Penyamaran' } },
  { code: 'hat_chauffeur_cap', rarity: 'common', width: 313, height: 158, names: { en: 'Chauffeur Cap', es: 'Gorra de chofer', ru: 'Фуражка шофёра', 'zh-Hans': '司机帽', hi: 'ड्राइवर कैप', ar: 'قبعة السائق', fr: 'Casquette de chauffeur', bn: 'শোফারের টুপি', 'pt-BR': 'Quepe de chofer', id: 'Topi sopir' } },
  { code: 'accessory_pocket_watch', rarity: 'epic', width: 228, height: 200, names: { en: 'Pocket Watch', es: 'Reloj de bolsillo', ru: 'Карманные часы', 'zh-Hans': '怀表', hi: 'जेब घड़ी', ar: 'ساعة الجيب', fr: 'Montre à gousset', bn: 'পকেট ঘড়ি', 'pt-BR': 'Relógio de bolso', id: 'Jam saku' } },
  { code: 'celebration_curtain_call', rarity: 'mythic', width: 400, height: 400, names: { en: 'Curtain Call', es: 'Saludo final', ru: 'Поклон', 'zh-Hans': '谢幕', hi: 'पर्दे की सलामी', ar: 'تحية الختام', fr: 'Rappel', bn: 'শেষ অভিবাদন', 'pt-BR': 'Agradecimento final', id: 'Salam Penutup' } },
  { code: 'outfit_diplomatic_immunity', rarity: 'legendary', width: 372, height: 381, names: { en: 'Diplomatic Immunity', es: 'Inmunidad diplomática', ru: 'Дипломатический иммунитет', 'zh-Hans': '外交豁免', hi: 'राजनयिक छूट', ar: 'الحصانة الدبلوماسية', fr: 'Immunité diplomatique', bn: 'কূটনৈতিক দায়মুক্তি', 'pt-BR': 'Imunidade diplomática', id: 'Kekebalan diplomatik' } },
  { code: 'hat_silk_top_hat', rarity: 'epic', width: 400, height: 230, names: { en: 'Silk Top Hat', es: 'Sombrero de copa de seda', ru: 'Шёлковый цилиндр', 'zh-Hans': '丝绸高礼帽', hi: 'रेशमी टॉप हैट', ar: 'قبعة عالية حريرية', fr: 'Haut-de-forme en soie', bn: 'রেশমি টপ হ্যাট', 'pt-BR': 'Cartola de seda', id: 'Topi tinggi sutra' } },
  { code: 'glasses_prism_shades', rarity: 'mythic', width: 400, height: 142, names: { en: 'Prism Shades', es: 'Lentes prisma', ru: 'Очки-призмы', 'zh-Hans': '棱镜墨镜', hi: 'प्रिज़्म चश्मा', ar: 'نظارة المنشور', fr: 'Lunettes prisme', bn: 'প্রিজম চশমা', 'pt-BR': 'Óculos prisma', id: 'Kacamata prisma' } },
  { code: 'accessory_midnight_star', rarity: 'legendary', width: 252, height: 220, names: { en: 'The Midnight Star', es: 'La Estrella de Medianoche', ru: 'Полуночная звезда', 'zh-Hans': '午夜之星', hi: 'आधी रात का सितारा', ar: 'نجمة منتصف الليل', fr: 'L’Étoile de minuit', bn: 'মধ্যরাতের তারা', 'pt-BR': 'A Estrela da Meia-Noite', id: 'Bintang Tengah Malam' } },
]

export const RARITY: Record<LangCode, Record<Rarity, string>> = {
  en: { common: 'Common', uncommon: 'Uncommon', rare: 'Rare', epic: 'Epic', mythic: 'Mythic', legendary: 'Legendary' },
  es: { common: 'Común', uncommon: 'Poco común', rare: 'Raro', epic: 'Épico', mythic: 'Mítico', legendary: 'Legendario' },
  ru: { common: 'Обычный', uncommon: 'Необычный', rare: 'Редкий', epic: 'Эпический', mythic: 'Мифический', legendary: 'Легендарный' },
  'zh-Hans': { common: '普通', uncommon: '优秀', rare: '稀有', epic: '史诗', mythic: '神话', legendary: '传说' },
  hi: { common: 'सामान्य', uncommon: 'असामान्य', rare: 'दुर्लभ', epic: 'एपिक', mythic: 'मिथिक', legendary: 'लेजेंडरी' },
  ar: { common: 'عادي', uncommon: 'غير شائع', rare: 'نادر', epic: 'ملحمي', mythic: 'خرافي', legendary: 'أسطوري' },
  fr: { common: 'Commun', uncommon: 'Peu commun', rare: 'Rare', epic: 'Épique', mythic: 'Mythique', legendary: 'Légendaire' },
  bn: { common: 'সাধারণ', uncommon: 'অসাধারণ', rare: 'বিরল', epic: 'এপিক', mythic: 'মিথিক', legendary: 'লেজেন্ডারি' },
  'pt-BR': { common: 'Comum', uncommon: 'Incomum', rare: 'Raro', epic: 'Épico', mythic: 'Mítico', legendary: 'Lendário' },
  id: { common: 'Biasa', uncommon: 'Tak Biasa', rare: 'Langka', epic: 'Epik', mythic: 'Mitis', legendary: 'Legendaris' },
}
