import type { AnalysisResult } from '../types/instagram';
import { parseInstagramJsonText } from './instagramParser';
import { analyzeRelationships } from './relationshipAnalyzer';

const DEMO_FOLLOWERS_1 = [
  'raka.pratama',
  'nabila_kurnia',
  'dimas.saputra21',
  'tiara.widya',
  'farhan_hidayat',
  'salsa.ramadhani',
  'bagas_setiawan',
  'nadia.putri09',
  'rehan.akbar',
  'cinta_melati',
  'yusuf.maulana',
  'putri_anggraini',
  'kevin.wijaya88',
  'aisyah.rahma',
  'galih_nugroho',
  'dewi.kartika_',
  'ilham.fauzi',
  'monica.tan_',
  'rizky.ananda',
  'tasya_febriani',
  'hendra.kusuma',
  'luthfi.hakim',
  'shinta_permata',
  'dafa.ramadhan',
  'kopi.senja.padang',
  'catatan.koding',
  'komunitas.dev.id',
  'studio.pixel.demo',
  'fotografi.jalanan',
  'buku.mingguan',
  'anak.rantau.minang',
  'musik.akustik.id',
  'desain.harian',
  'kuliner.malam.demo',
  'kelas.algoritma',
  'arsip.kampus.demo',
];

const DEMO_FOLLOWERS_2 = [
  'bintang_surya',
  'amelia.zahra',
  'fajar.santoso',
  'intan_cahaya',
  'yoga.pradana',
  'melisa_hasan',
  'raka.pratama', // intentional duplicate across split follower files
];

const DEMO_FOLLOWING = [
  // Mutuals (28 accounts)
  'raka.pratama',
  'nabila_kurnia',
  'dimas.saputra21',
  'tiara.widya',
  'farhan_hidayat',
  'salsa.ramadhani',
  'bagas_setiawan',
  'nadia.putri09',
  'rehan.akbar',
  'cinta_melati',
  'yusuf.maulana',
  'putri_anggraini',
  'kevin.wijaya88',
  'aisyah.rahma',
  'galih_nugroho',
  'dewi.kartika_',
  'ilham.fauzi',
  'monica.tan_',
  'rizky.ananda',
  'tasya_febriani',
  'hendra.kusuma',
  'luthfi.hakim',
  'shinta_permata',
  'dafa.ramadhan',
  'bintang_surya',
  'amelia.zahra',
  'fajar.santoso',
  'intan_cahaya',
  // Not following back (14 fictional accounts)
  'brand.sepatu.demo',
  'akun.meme.harian',
  'portal.tekno.demo',
  'fotografer.kota.demo',
  'kafe.hits.demo',
  'toko.gadget.demo',
  'info.beasiswa.demo',
  'komik.strip.demo',
  'selebgram.fiktif',
  'podcast.malam.demo',
  'arsitektur.minimalis',
  'resep.anak.kos',
  'review.film.demo',
  'catatan.UIUX.demo',
];

function toFollowerJson(usernames: string[]): string {
  const payload = usernames.map((username, index) => ({
    title: '',
    media_list_data: [],
    string_list_data: [
      {
        href: `https://www.instagram.com/${username}`,
        value: username,
        timestamp: 1730000000 + index * 3600,
      },
    ],
  }));
  return JSON.stringify(payload);
}

function toFollowingJson(usernames: string[]): string {
  const payload = {
    relationships_following: usernames.map((username, index) => ({
      title: username,
      string_list_data: [
        {
          href: `https://www.instagram.com/_u/${username}`,
          value: username,
          timestamp: 1731000000 + index * 3600,
        },
      ],
    })),
  };
  return JSON.stringify(payload);
}

export function buildDemoAnalysis(): AnalysisResult {
  const f1Text = toFollowerJson(DEMO_FOLLOWERS_1);
  const f2Text = toFollowerJson(DEMO_FOLLOWERS_2);
  const gText = toFollowingJson(DEMO_FOLLOWING);

  const parsedF1 = parseInstagramJsonText(f1Text, {
    fileName: 'followers_1.json',
    fileSize: f1Text.length,
    slot: 'followers',
  });
  const parsedF2 = parseInstagramJsonText(f2Text, {
    fileName: 'followers_2.json',
    fileSize: f2Text.length,
    slot: 'followers',
  });
  const parsedG = parseInstagramJsonText(gText, {
    fileName: 'following.json',
    fileSize: gText.length,
    slot: 'following',
  });

  if (!parsedF1.ok || !parsedF2.ok || !parsedG.ok) {
    throw new Error('Demo dataset failed parser validation.');
  }

  return analyzeRelationships({
    followerFiles: [parsedF1, parsedF2],
    followingFiles: [parsedG],
    mode: 'demo',
  });
}
