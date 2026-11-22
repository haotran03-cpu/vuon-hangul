import zone1 from "./vocab_zone1.json";
import zone2 from "./vocab_zone2.json";
import { CROPS, type CropKind } from "../logic/config";

// Định dạng chung của mọi file vocab_zoneN.json.
type VocabFile = {
  zone: number;
  zoneName: string;
  tiers: Record<string, { name: string; xpPerWord: number }>;
  topics: {
    topicId: string; ko: string; vi: string;
    packs: {
      packId: string; tier: number; unlock: string | null;
      words: { id: string; ko: string; rom: string; vi: string; pos: string; ex?: string; exVi?: string; pron?: string }[];
    }[];
  }[];
};

// Thêm khu mới: tạo vocab_zone3.json rồi thêm vào mảng này.
const FILES = [zone1, zone2] as VocabFile[];

export type Word = {
  id: string;
  ko: string;
  rom: string;
  vi: string;
  pos: string;
  ex: string;
  exVi: string;
  pron: string;   // phát âm chuẩn kiểu Naver khi đọc khác cách viết, vd 읽다 → 익따 ("" nếu đọc như viết)
  packId: string;
  zone: number;
};

export type Pack = {
  id: string;
  zone: number;
  topicId: string;
  topicVi: string;
  topicKo: string;
  tier: 1 | 2 | 3;
  tierName: string;
  unlock: string | null;
  words: Word[];
  crop: CropKind;     // loại cây của gói (Cà rốt, Dâu tây…)
  stars: string;      // độ khó hiển thị: ★☆☆ / ★★☆ / ★★★
};

export type Zone = { id: number; name: string; packCount: number };

export const ZONES: Zone[] = FILES.map(f => ({
  id: f.zone,
  name: f.zoneName,
  packCount: f.topics.reduce((n, t) => n + t.packs.length, 0),
}));

export const ZONE_NAME = FILES[0].zoneName;
export const zoneName = (id: number) => ZONES.find(z => z.id === id)?.name ?? `Khu ${id}`;

let packIndex = 0;
export const PACKS: Pack[] = FILES.flatMap(file =>
  file.topics.flatMap(topic =>
    topic.packs.map(pack => ({
      id: pack.packId,
      zone: file.zone,
      topicId: topic.topicId,
      topicVi: topic.vi,
      topicKo: topic.ko,
      tier: pack.tier as 1 | 2 | 3,
      tierName: file.tiers[String(pack.tier)]?.name ?? `Tier ${pack.tier}`,
      unlock: pack.unlock,
      words: pack.words.map(w => ({ ex: "", exVi: "", pron: "", ...w, packId: pack.packId, zone: file.zone })),
      crop: CROPS[packIndex++ % CROPS.length],
      stars: "★".repeat(pack.tier) + "☆".repeat(3 - pack.tier),
    })),
  ),
);

export const ALL_WORDS: Word[] = PACKS.flatMap(p => p.words);

const WORD_BY_ID = new Map(ALL_WORDS.map(w => [w.id, w]));
const PACK_BY_ID = new Map(PACKS.map(p => [p.id, p]));

export const getWord = (id: string) => WORD_BY_ID.get(id)!;
export const getPack = (id: string) => PACK_BY_ID.get(id)!;

// Tên hiển thị của gói: "Hạt Cà rốt · Giới thiệu"
export const packLabel = (p: Pack) => `Hạt ${p.crop.name} · ${p.topicVi}`;

export const POS_VI: Record<string, string> = {
  noun: "danh từ",
  verb: "động từ",
  pronoun: "đại từ",
  phrase: "cụm từ",
  adjective: "tính từ",
  adverb: "trạng từ",
};

// Mở từ trên Từ điển Naver Hàn–Việt (tra nghĩa, nghe giọng người Hàn đọc).
export const naverUrl = (ko: string) =>
  `https://dict.naver.com/vikodict/#/search?query=${encodeURIComponent(ko)}`;
