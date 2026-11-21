import vocab from "./vocab_zone1.json";

export type Word = {
  id: string;
  ko: string;
  rom: string;
  vi: string;
  pos: string;
  ex: string;
  exVi: string;
  packId: string;
};

export type Pack = {
  id: string;
  topicId: string;
  topicVi: string;
  topicKo: string;
  tier: 1 | 2 | 3;
  tierName: string;
  unlock: string | null;
  words: Word[];
};

const TIER_NAMES = vocab.tiers as Record<string, { name: string; xpPerWord: number }>;

export const ZONE_NAME = vocab.zoneName;

export const PACKS: Pack[] = vocab.topics.flatMap(topic =>
  topic.packs.map(pack => ({
    id: pack.packId,
    topicId: topic.topicId,
    topicVi: topic.vi,
    topicKo: topic.ko,
    tier: pack.tier as 1 | 2 | 3,
    tierName: TIER_NAMES[String(pack.tier)]?.name ?? `Tier ${pack.tier}`,
    unlock: pack.unlock,
    words: pack.words.map(w => ({ ...w, packId: pack.packId })),
  })),
);

export const ALL_WORDS: Word[] = PACKS.flatMap(p => p.words);

const WORD_BY_ID = new Map(ALL_WORDS.map(w => [w.id, w]));
const PACK_BY_ID = new Map(PACKS.map(p => [p.id, p]));

export const getWord = (id: string) => WORD_BY_ID.get(id)!;
export const getPack = (id: string) => PACK_BY_ID.get(id)!;

export const POS_VI: Record<string, string> = {
  noun: "danh từ",
  verb: "động từ",
  pronoun: "đại từ",
  phrase: "cụm từ",
  adjective: "tính từ",
  adverb: "trạng từ",
};
