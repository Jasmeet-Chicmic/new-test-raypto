import {ROUTES} from "../../constants/routes.constants";
import IMAGES from "../images";

// Helper function to get localized content with fallback
export const getLocalizedContent = (obj, lang) => {
 if (typeof obj === "string") return obj; // Backwards compatibility
 return obj?.[lang] || obj?.en || obj || "";
};

// Promotional Games Data with multi-language support
export const PROMOTIONAL_GAMES = [
 {
  id: 6,
  slug: "hacksaws-holiday-hunt",
  title: {
   en: "Hacksaw's Holiday Hunt",
   fr: "La Chasse aux Vacances de Hacksaw",
   id: "Perburuan Liburan Hacksaw",
  },
  subtitle: {
   en: "Raypto Originals",
   fr: "Originaux Raypto",
   id: "Raypto Originals",
  },
  image: IMAGES.holidayhunt,
  date: "December 23, 2025 - December 29, 2025",
  category: ["all", "casino"],
  gameType: "slots",
  route: `${ROUTES.PROMOTIONS}/hacksaws-holiday-hunt`,
  content: {
   en: `
        <h2>Hacksaw's Holiday Hunt</h2>
        <p>Find the hidden Candy Cane in the thumbnails of 10 Hacksaw games. Once you spot them, play the games and hit a <strong>Big Win</strong> or <strong>Lucky Win</strong> for your share of $50,000!</p>

        <h2>How To Enter:</h2>
        <ul>
          <li>Place a bet of at least 0.50c USD (or currency equivalent) to qualify for the promotion</li>
          <li>The <strong>Big Wins</strong> prize goes to the largest pay-out on each selected game</li>
          <li>The <strong>Lucky Wins</strong> prize goes to the highest multiplier on each selected game</li>
        </ul>

        <h2>Participating Games</h2>
        <ul>
          <li>10 Hacksaw games featuring a hidden Candy Cane in the thumbnail.</li>
        </ul>

        <h2>Prizes Breakdown</h2>
        <p><strong>'BIGGEST WIN' Prize Per Game:</strong> $2,500 USD</p>
        <p><strong>'LUCKIEST WIN' Prize Per Game:</strong> $2,500 USD</p>

        <h2>Terms and Conditions</h2>
        <ul>
          <li>This promotion runs from December 23rd, 2025 at 05:00 UTC until December 29th, 2025 at 05:00 UTC.</li>
          <li>The minimum bet required to be eligible for this tournament is 50c USD or currency equivalent.</li>
          <li>All bets types are eligible for this promotion.</li>
          <li>Any players found to be using multiple accounts will not be eligible for prizes.</li>
          <li>Raypto reserves the right to hold void, suspend, cancel, or amend this promotion where it becomes necessary to do so.</li>
        </ul>
      `,
   fr: `
        <h2>La Chasse aux Vacances de Hacksaw</h2>
        <p>Trouvez la Canne à Sucre cachée dans les vignettes de 10 jeux Hacksaw. Une fois que vous les avez repérées, jouez aux jeux et décrochez un <strong>Gros Gain</strong> ou un <strong>Gain Chanceux</strong> pour votre part de 50 000 $ !</p>

        <h2>Comment Participer :</h2>
        <ul>
          <li>Placez un pari d'au moins 0,50 USD (ou équivalent en devise) pour être éligible à la promotion</li>
          <li>Le prix <strong>Gros Gains</strong> va au plus gros paiement sur chaque jeu sélectionné</li>
          <li>Le prix <strong>Gains Chanceux</strong> va au multiplicateur le plus élevé sur chaque jeu sélectionné</li>
        </ul>

        <h2>Jeux Participants</h2>
        <ul>
          <li>10 jeux Hacksaw avec une Canne à Sucre cachée dans la vignette.</li>
        </ul>

        <h2>Répartition des Prix</h2>
        <p><strong>Prix 'PLUS GROS GAIN' Par Jeu :</strong> 2 500 USD</p>
        <p><strong>Prix 'GAIN LE PLUS CHANCEUX' Par Jeu :</strong> 2 500 USD</p>

        <h2>Termes et Conditions</h2>
        <ul>
          <li>Cette promotion se déroule du 23 décembre 2025 à 05h00 UTC jusqu'au 29 décembre 2025 à 05h00 UTC.</li>
          <li>La mise minimale requise pour être éligible à ce tournoi est de 50c USD ou équivalent en devise.</li>
          <li>Tous les types de paris sont éligibles pour cette promotion.</li>
          <li>Les joueurs utilisant plusieurs comptes ne seront pas éligibles aux prix.</li>
          <li>Raypto se réserve le droit d'annuler, suspendre ou modifier cette promotion si nécessaire.</li>
        </ul>
      `,
   id: `
        <h2>Perburuan Liburan Hacksaw</h2>
        <p>Temukan Permen Tongkat tersembunyi di thumbnail 10 game Hacksaw. Setelah Anda menemukannya, mainkan game-nya dan raih <strong>Kemenangan Besar</strong> atau <strong>Kemenangan Beruntung</strong> untuk bagian Anda dari $50.000!</p>

        <h2>Cara Mengikuti:</h2>
        <ul>
          <li>Pasang taruhan minimal 0,50 USD (atau setara mata uang) untuk memenuhi syarat promosi</li>
          <li>Hadiah <strong>Kemenangan Besar</strong> diberikan untuk pembayaran terbesar di setiap game yang dipilih</li>
          <li>Hadiah <strong>Kemenangan Beruntung</strong> diberikan untuk pengganda tertinggi di setiap game yang dipilih</li>
        </ul>

        <h2>Game yang Berpartisipasi</h2>
        <ul>
          <li>10 game Hacksaw yang menampilkan Permen Tongkat tersembunyi di thumbnail.</li>
        </ul>

        <h2>Rincian Hadiah</h2>
        <p><strong>Hadiah 'KEMENANGAN TERBESAR' Per Game:</strong> $2.500 USD</p>
        <p><strong>Hadiah 'KEMENANGAN PALING BERUNTUNG' Per Game:</strong> $2.500 USD</p>

        <h2>Syarat dan Ketentuan</h2>
        <ul>
          <li>Promosi ini berlangsung dari 23 Desember 2025 pukul 05:00 UTC hingga 29 Desember 2025 pukul 05:00 UTC.</li>
          <li>Taruhan minimum yang diperlukan untuk memenuhi syarat turnamen ini adalah 50c USD atau setara mata uang.</li>
          <li>Semua jenis taruhan memenuhi syarat untuk promosi ini.</li>
          <li>Pemain yang ditemukan menggunakan banyak akun tidak akan memenuhi syarat untuk hadiah.</li>
          <li>Raypto berhak untuk membatalkan, menangguhkan, atau mengubah promosi ini jika diperlukan.</li>
        </ul>
      `,
  },
 },
 {
  id: 7,
  slug: "pragmatics-festive-rush",
  title: {
   en: "Pragmatic's Festive Rush",
   fr: "La Ruée Festive de Pragmatic",
   id: "Pragmatic's Festive Rush",
  },
  subtitle: {
   en: "Raypto Originals",
   fr: "Originaux Raypto",
   id: "Raypto Originals",
  },
  image: IMAGES.festiveRush,
  date: "December 8, 2025 - December 29, 2025",
  category: ["all", "community"],
  gameType: "live-casino",
  route: `${ROUTES.PROMOTIONS}/pragmatics-festive-rush`,
  content: {
   en: `
        <h2>Pragmatic's Festive Rush</h2>
        <p>Join in the festive rush with a new promo each week, random prize drops, and a huge $100,000 worth of wins!</p>

        <h2>How To Enter</h2>
        <ul>
          <li>Place a bet of at least $5.00 USD (or currency equivalent) on the participating game/s.</li>
        </ul>

        <h2>Weekly Stages</h2>
        <ul>
          <li><strong>Week 1:</strong> Game Show Multiplier Tournament</li>
          <li><strong>Week 2:</strong> Blackjack Prize Drops</li>
          <li><strong>Week 3:</strong> Roulette Consecutive Wins</li>
          <li><strong>Weeks 1 - 3:</strong> Christmas Prize Drops</li>
        </ul>

        <h2>Prize Breakdown</h2>
        <p>Total Prize Pool: $100,000 USD</p>

        <h2>Terms & Conditions</h2>
        <ul>
          <li>Pragmatic's Festive Rush promotion runs from 8th December 2025 at 00:01 UTC until 28th December 2025 at 23:59 UTC.</li>
          <li>The total expected prize pool will be $100,000 USD.</li>
          <li>Any players found to be using multiple accounts will not be eligible for prizes.</li>
          <li>Raypto and Pragmatic Play reserves the right to amend, suspend or cancel this promotion at any time.</li>
        </ul>
      `,
   fr: `
        <h2>La Ruée Festive de Pragmatic</h2>
        <p>Participez à la ruée festive avec une nouvelle promo chaque semaine, des prix aléatoires et 100 000 $ de gains !</p>

        <h2>Comment Participer</h2>
        <ul>
          <li>Placez un pari d'au moins 5,00 USD (ou équivalent en devise) sur le(s) jeu(x) participant(s).</li>
        </ul>

        <h2>Étapes Hebdomadaires</h2>
        <ul>
          <li><strong>Semaine 1 :</strong> Tournoi de Multiplicateurs Game Show</li>
          <li><strong>Semaine 2 :</strong> Drops de Prix Blackjack</li>
          <li><strong>Semaine 3 :</strong> Victoires Consécutives à la Roulette</li>
          <li><strong>Semaines 1 - 3 :</strong> Drops de Prix de Noël</li>
        </ul>

        <h2>Répartition des Prix</h2>
        <p>Cagnotte Totale : 100 000 USD</p>

        <h2>Termes et Conditions</h2>
        <ul>
          <li>La promotion La Ruée Festive de Pragmatic se déroule du 8 décembre 2025 à 00h01 UTC jusqu'au 28 décembre 2025 à 23h59 UTC.</li>
          <li>La cagnotte totale attendue sera de 100 000 USD.</li>
          <li>Les joueurs utilisant plusieurs comptes ne seront pas éligibles aux prix.</li>
          <li>Raypto et Pragmatic Play se réservent le droit de modifier, suspendre ou annuler cette promotion à tout moment.</li>
        </ul>
      `,
   id: `
        <h2>Pragmatic's Festive Rush</h2>
        <p>Ikuti keseruan liburan dengan promo baru setiap minggu, hadiah acak, dan total hadiah senilai $100.000!</p>

        <h2>Cara Mengikuti</h2>
        <ul>
          <li>Pasang taruhan minimal $5,00 USD (atau setara mata uang) pada game yang berpartisipasi.</li>
        </ul>

        <h2>Tahapan Mingguan</h2>
        <ul>
          <li><strong>Minggu 1:</strong> Turnamen Pengganda Game Show</li>
          <li><strong>Minggu 2:</strong> Hadiah Drop Blackjack</li>
          <li><strong>Minggu 3:</strong> Kemenangan Berturut-turut Roulette</li>
          <li><strong>Minggu 1 - 3:</strong> Hadiah Drop Natal</li>
        </ul>

        <h2>Rincian Hadiah</h2>
        <p>Total Hadiah: $100.000 USD</p>

        <h2>Syarat dan Ketentuan</h2>
        <ul>
          <li>Promosi Pragmatic's Festive Rush berlangsung dari 8 Desember 2025 pukul 00:01 UTC hingga 28 Desember 2025 pukul 23:59 UTC.</li>
          <li>Total kumpulan hadiah yang diharapkan adalah $100.000 USD.</li>
          <li>Pemain yang ditemukan menggunakan banyak akun tidak akan memenuhi syarat untuk hadiah.</li>
          <li>Raypto dan Pragmatic Play berhak untuk mengubah, menangguhkan, atau membatalkan promosi ini kapan saja.</li>
        </ul>
      `,
  },
 },
 {
  id: 8,
  slug: "rayptos-weekly-limbo",
  title: {
   en: "Raypto's Weekly Limbo",
   fr: "Le Limbo Hebdomadaire de Raypto",
   id: "Limbo Mingguan Raypto",
  },
  subtitle: {
   en: "Raypto Originals",
   fr: "Originaux Raypto",
   id: "Raypto Originals",
  },
  image: IMAGES.weeklygiveaway,
  date: "December 31, 2025",
  category: ["all", "casino"],
  gameType: "casino",
  route: `${ROUTES.PROMOTIONS}/rayptos-weekly-limbo`,
  content: {
   en: `
        <h2>Raypto's Weekly Limbo</h2>
        <p>Finish off every week on Raypto by entering our random limbo to win a share of $75,000!</p>
        <p>For every $1,000 wagered on our Casino and Sportsbook, you'll automatically earn 1 ticket in Raypto's Weekly Limbo. There's no additional qualifiers so make sure to give yourself the best chance to win by earning as many tickets as you can!</p>
        <p>Winners are announced live on Eddie's stream at 2pm (GMT) every Saturday with the next limbo underway an hour after the last one ends.</p>

        <h2>Prizes Breakdown</h2>
        <p>$75,000.00 - Split between 15 players</p>

        <h2>How to Enter</h2>
        <ul>
          <li>For every $1,000 USD you wager, you will receive 1 ticket.</li>
          <li>Every ticket will correlate to an entry number.</li>
          <li>Giveaway will be drawn on live stream at http://kick.com/Eddie during weekly live stream.</li>
        </ul>

        <h2>Terms and Conditions</h2>
        <ul>
          <li>You must have an account in good standing on Raypto.</li>
          <li>Limbo includes both Casino and Sports wager.</li>
          <li>Raypto reserves the right to hold void, suspend, cancel, or amend this promotion where it becomes necessary to do so.</li>
        </ul>
      `,
   fr: `
        <h2>Le Limbo Hebdomadaire de Raypto</h2>
        <p>Terminez chaque semaine sur Raypto en participant à notre limbo aléatoire pour gagner une part de 75 000 $ !</p>
        <p>Pour chaque 1 000 $ misé sur notre Casino et Sportsbook, vous gagnerez automatiquement 1 ticket dans le Limbo Hebdomadaire de Raypto. Il n'y a pas de qualifications supplémentaires, alors assurez-vous de vous donner la meilleure chance de gagner en gagnant autant de tickets que possible !</p>
        <p>Les gagnants sont annoncés en direct sur le stream d'Eddie à 14h (GMT) chaque samedi, le prochain limbo commençant une heure après la fin du précédent.</p>

        <h2>Répartition des Prix</h2>
        <p>75 000,00 $ - Partagés entre 15 joueurs</p>

        <h2>Comment Participer</h2>
        <ul>
          <li>Pour chaque 1 000 USD que vous misez, vous recevrez 1 ticket.</li>
          <li>Chaque ticket correspondra à un numéro d'entrée.</li>
          <li>Le tirage au sort aura lieu en direct sur http://kick.com/Eddie pendant le stream hebdomadaire.</li>
        </ul>

        <h2>Termes et Conditions</h2>
        <ul>
          <li>Vous devez avoir un compte en règle sur Raypto.</li>
          <li>Le Limbo inclut les mises Casino et Sports.</li>
          <li>Raypto se réserve le droit d'annuler, suspendre ou modifier cette promotion si nécessaire.</li>
        </ul>
      `,
   id: `
        <h2>Limbo Mingguan Raypto</h2>
        <p>Akhiri setiap minggu di Raypto dengan mengikuti limbo acak kami untuk memenangkan bagian dari $75.000!</p>
        <p>Untuk setiap $1.000 yang dipertaruhkan di Casino dan Sportsbook kami, Anda akan secara otomatis mendapatkan 1 tiket di Limbo Mingguan Raypto. Tidak ada kualifikasi tambahan jadi pastikan untuk memberi diri Anda kesempatan terbaik untuk menang dengan mengumpulkan tiket sebanyak mungkin!</p>
        <p>Pemenang diumumkan secara langsung di stream Eddie pada pukul 14:00 (GMT) setiap hari Sabtu dengan limbo berikutnya dimulai satu jam setelah yang terakhir berakhir.</p>

        <h2>Rincian Hadiah</h2>
        <p>$75.000,00 - Dibagi antara 15 pemain</p>

        <h2>Cara Mengikuti</h2>
        <ul>
          <li>Untuk setiap $1.000 USD yang Anda pertaruhkan, Anda akan menerima 1 tiket.</li>
          <li>Setiap tiket akan berkorelasi dengan nomor entri.</li>
          <li>Undian akan dilakukan secara langsung di http://kick.com/Eddie selama siaran langsung mingguan.</li>
        </ul>

        <h2>Syarat dan Ketentuan</h2>
        <ul>
          <li>Anda harus memiliki akun yang bereputasi baik di Raypto.</li>
          <li>Limbo mencakup taruhan Casino dan Olahraga.</li>
          <li>Raypto berhak untuk membatalkan, menangguhkan, atau mengubah promosi ini jika diperlukan.</li>
        </ul>
      `,
  },
 },
];

export default PROMOTIONAL_GAMES;
