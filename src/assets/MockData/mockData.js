import { ReactComponent as AK_ORIGINALS } from "../../assets/images/AK Originals.svg?react";
import { ReactComponent as BLACKJACK } from "../../assets/images/Blackjack.svg?react";
import { ReactComponent as BONUS_BATTLES } from "../../assets/images/Bonus_Battle.svg?react";
import { ReactComponent as CHALLENGES } from "../../assets/images/Challenges.svg?react";
import { ReactComponent as SPORTS_IMG } from "../../assets/images/Frame (10).svg?react";
import { ReactComponent as NFT_IMG } from "../../assets/images/Frame (11).svg?react";
import { ReactComponent as FEATURES_IMG } from "../../assets/images/Frame (12).svg?react";
import { ReactComponent as PORTFOLIO_IMG } from "../../assets/images/Frame (13).svg?react";
import { ReactComponent as CLANS_IMG } from "../../assets/images/Frame (14).svg?react";
import { ReactComponent as LOTTERY_IMG } from "../../assets/images/Frame (15).svg?react";
import { ReactComponent as VIDEO_IMG } from "../../assets/images/Frame (16).svg?react";
import { ReactComponent as AWARD_IMG } from "../../assets/images/Frame (17).svg?react";
import { ReactComponent as CASINO_IMG } from "../../assets/images/Frame (9).svg?react";
import { ReactComponent as GAME_SHOWS } from "../../assets/images/Hat.svg?react";
import { ReactComponent as LIVE_CASINO } from "../../assets/images/Live Casino.svg?react";
import { ReactComponent as MARKETPLACE } from "../../assets/images/Marketplace.svg?react";
import { ReactComponent as MY_BETS } from "../../assets/images/MyBets.svg?react";
import { ReactComponent as NFT_LOANS } from "../../assets/images/NFT_Loans.svg?react";
import { ReactComponent as NFT_LOOTBOXES } from "../../assets/images/NFT_Lootboxes.svg?react";
import { ReactComponent as ROLLERCOASTER } from "../../assets/images/Rollercoaster.svg?react";
import { ReactComponent as ROULETTE } from "../../assets/images/Roulette.svg?react";
import { ReactComponent as SETTINGS_TOOL } from "../../assets/images/Settings_Tool.svg?react";
import { ReactComponent as SLOTS } from "../../assets/images/Slots.svg?react";
import { ReactComponent as WITH_SIDEBETS } from "../../assets/images/WithSidebets.svg?react";
import { ReactComponent as JACKPOT_IMG } from "../../assets/images/svg.svg?react";

import { ReactComponent as GEAR } from "../../assets/modelImages/Frame (11).svg?react";
import { ReactComponent as USER } from "../../assets/modelImages/Frame (6).svg?react";
import { ReactComponent as BAG } from "../../assets/modelImages/Frame (7).svg?react";
import { ReactComponent as FLAW } from "../../assets/modelImages/Frame (8).svg?react";
import { ReactComponent as BUILD } from "../../assets/modelImages/Frame (9).svg?react";

import CART_ICON_2 from "../../assets/images/IMAGE (10).webp";
import CART_ICON_3 from "../../assets/images/IMAGE (11).webp";
import CART_ICON_4 from "../../assets/images/IMAGE (12).webp";
import CART_ICON_5 from "../../assets/images/IMAGE (13).webp";
import CART_IMG_1 from "../../assets/images/IMAGE (2).webp";
import BONUSES_IMG_1 from "../../assets/images/IMAGE (33).webp";
import BONUSES_IMG_2 from "../../assets/images/IMAGE (34).webp";
import BONUSES_IMG_3 from "../../assets/images/IMAGE (35).webp";
import BONUSES_IMG_4 from "../../assets/images/IMAGE (36).webp";
import BONUSES_IMG_5 from "../../assets/images/IMAGE (37).webp";
import BONUSES_IMG_6 from "../../assets/images/IMAGE (38).webp";
import NFT_IMG_1 from "../../assets/images/IMAGE (39).webp";
import CART_ICON_1 from "../../assets/images/IMAGE (4).webp";
import NFT_IMG_2 from "../../assets/images/IMAGE (40).webp";
import NFT_IMG_3 from "../../assets/images/IMAGE (41).webp";
import NFT_IMG_4 from "../../assets/images/IMAGE (42).webp";
import CART_IMG_2 from "../../assets/images/IMAGE (5).webp";
import CART_IMG_3 from "../../assets/images/IMAGE (6).webp";
import CART_IMG_4 from "../../assets/images/IMAGE (8).webp";
import CART_IMG_5 from "../../assets/images/IMAGE (9).webp";

import CASINO_IMG_1 from "../../assets/images/IMAGE (14).webp";
import CASINO_IMG_2 from "../../assets/images/IMAGE (15).webp";
import CASINO_IMG_3 from "../../assets/images/IMAGE (16).webp";
import CASINO_IMG_4 from "../../assets/images/IMAGE (17).webp";
import CASINO_IMG_5 from "../../assets/images/IMAGE (18).webp";
import CASINO_IMG_6 from "../../assets/images/IMAGE (19).webp";
import MINE_COVER_IMG from "../../assets/images/mine-cover.webp";
import KENO_COVER_IMG from "../../assets/images/keno-cover.avif";
import NFT_Banner from "./../../assets/images/nft-banner.webp";
import { ROUTES } from "../../constants/routes.constants";
import IMAGES_ALIAS from "../images.js";
import { NUMBER_OF_CASINO_GAMES_ENABLED } from "../../constants/constants.js";

export const SECTIONS = [
  {
    name: "PLAY RAYPTO GAMES",
    selectedOption: null,
    options: [
      {
        icon: IMAGES_ALIAS.Game,
        text: "Casino",
        hasDropdown: true,
        selectedSubOption: null,
        isOpenedDropdown: true,
        sidebarUrl: "/casino",
        useCasinoToggleButton: true,
        expandGroup: "casino", // Options with same group expand/collapse together
        dropdownOptions: [
          {
            icon: IMAGES_ALIAS.Favourites,
            text: "Favourites",
            sidebarUrl: "/raypto-originals",
          },
          {
            icon: IMAGES_ALIAS.Recent,
            text: "Recent",
            sidebarUrl: "/bonus-battles",
          },
          {
            icon: IMAGES_ALIAS.Challenges,
            text: "Challenges",
            sidebarUrl: "/live-casino",
          },
          {
            icon: IMAGES_ALIAS.MyBets,
            text: "My Bets",
            sidebarUrl: ROUTES.MY_BETS,
          },
          // { icon: SLOTS, text: "Slots", sidebarUrl: "/slots" },
          // { icon: GAME_SHOWS, text: "Game Shows", sidebarUrl: "/game-shows" },

          // { icon: ROULETTE, text: "Roulette", sidebarUrl: "/roulette" },
          // { icon: BLACKJACK, text: "Blackjack", sidebarUrl: "/blackjack" },

          // {
          //   icon: CHALLENGES,
          //   text: "With Challenges",
          //   sidebarUrl: "/with-challenges",
          // },
          // { icon: CHALLENGES, text: "Challenges", sidebarUrl: "/challenges" },
          // {
          //   icon: ROLLERCOASTER,
          //   text: "Rollercoaster",
          //   sidebarUrl: "/rollercoaster",
          // },
        ],
      },
      {
        icon: IMAGES_ALIAS.DICE,
        text: "Game category",
        hasDropdown: true,
        selectedSubOption: null,
        isOpenedDropdown: true,
        sidebarUrl: "/casino8",
        expandGroup: "casino", // Expands with Casino option
        dropdownOptions: [
          { icon: IMAGES_ALIAS.SidebarSlots, text: "Slots", sidebarUrl: ROUTES.SLOTS },
          { icon: IMAGES_ALIAS.Table, text: "Table", sidebarUrl: "/casino10" },
          { icon: IMAGES_ALIAS.Live, text: "Live", sidebarUrl: "/casino11" },
          { icon: IMAGES_ALIAS.Lottery, text: "Lottery", sidebarUrl: "/casino12" },
          {
            icon: IMAGES_ALIAS.SidebarNft,
            text: "NFT & Tokenized",
            sidebarUrl: "/casino13",
          },
          {
            icon: IMAGES_ALIAS.Crash,
            text: "Crash & Instant Win",
            sidebarUrl: "/casino14",
          },
          {
            icon: IMAGES_ALIAS.Predictive,
            text: "Predictive Markets",
            sidebarUrl: "/casino15",
          },
        ],
      },
      // {
      //   icon: NFT_IMG,
      //   text: "NFT",
      //   hasDropdown: true,
      //   selectedSubOption: null,
      //   isOpenedDropdown: false,
      //   sidebarUrl: "/nft",
      //   dropdownOptions: [
      //     { icon: NFT_IMG, text: "My NFTs", sidebarUrl: "/nft/portfolio" },
      //     { icon: NFT_LOANS, text: "NFT Loans", sidebarUrl: "/nft/loans" },
      //     {
      //       icon: MARKETPLACE,
      //       text: "Marketplace",
      //       sidebarUrl: "/nft/marketplace",
      //     },
      //     {
      //       icon: NFT_LOOTBOXES,
      //       text: "NFT Lootboxes",
      //       sidebarUrl: "/nft/lootboxes/play",
      //     },
      //     {
      //       icon: SETTINGS_TOOL,
      //       text: "Manage bots",
      //       sidebarUrl: "/nft/rollbot/portfolio",
      //     },
      //     {
      //       icon: SETTINGS_TOOL,
      //       text: "Manage Sportsbots",
      //       sidebarUrl: "/nft/sportsbots/portfolio",
      //     },
      //   ],
      // },
      // {
      //   icon: FEATURES_IMG,
      //   text: "Crypto Futures",
      //   hasDropdown: true,
      //   selectedSubOption: null,
      //   isOpenedDropdown: false,
      //   dropdownOptions: [
      //     {
      //       icon: NFT_IMG,
      //       text: "Crypto Futures",
      //       sidebarUrl: "/nft/portfolio",
      //     },
      //   ], // Add dropdown options and sidebarUrl as needed
      // },
      // {
      //   icon: PORTFOLIO_IMG,
      //   text: "Crypto Portfolio",
      //   hasDropdown: false,
      //   selectedSubOption: null,
      //   isOpenedDropdown: false,
      //   sidebarUrl: "/crypto-portfolio",
      // },
      // {
      //   icon: CLANS_IMG,
      //   text: "Clans",
      //   hasDropdown: false,
      //   selectedSubOption: null,
      //   isOpenedDropdown: false,
      //   sidebarUrl: "/clans",
      // },
    ],
  },
  {
    // name: "OTHER",
    selectedOption: null,
    options: [
      {
        icon: IMAGES_ALIAS.Promotions,
        text: "Promotions",
        sidebarUrl: ROUTES.PROMOTIONS,
      },
      // {
      //   icon: IMAGES_ALIAS.Vip,
      //   text: "Affiliate",
      //   // number: "$31.2",
      //   // count: "10",
      //   sidebarUrl: "/casino2",
      // },

      {
        icon: IMAGES_ALIAS.Blog,
        text: "Blog",
        // number: "$31.2",
        // count: "10",
        sidebarUrl: ROUTES.BLOG,
      },
      {
        icon: IMAGES_ALIAS.ResponsibleGambling,
        text: "Responsible Gambling",
        // number: "$31.2",
        // count: "10",
        sidebarUrl: ROUTES.RESPONSIBLE_GAMBLING,
      },
      {
        icon: IMAGES_ALIAS.Vip,
        text: "VIP Club",
        // number: "$31.2",
        // count: "10",
        sidebarUrl: "/casino3",
        isDisabled: true,
      },
      // { icon: VIDEO_IMG, text: "Streams", sidebarUrl: "/streams" },
    ],
  },
  {
    // name: "EVENTS",
    selectedOption: null,
    options: [
      {
        icon: IMAGES_ALIAS.Sponsorships,
        text: "Sponsorships",
        sidebarUrl: "/casino5",
        isDisabled: true,
      },
      // { icon: IMAGES_ALIAS.SidebarEarphone, text: "Live Support", sidebarUrl: "/casino6", },
      {
        icon: IMAGES_ALIAS.Forum,
        text: "Forum",
        sidebarUrl: "/casino16",
        isDisabled: true,
      },
    ],
  },
];

const cardsArray = [
  {
    id: 1,
    name: "Mines",
    img: IMAGES_ALIAS.MinesCover,
    subcategories: ["Evolution", "Original"],
    path: ROUTES.MINES,
    gameType: 1,
    isDisabled: false,
  },
  {
    id: 2,
    name: "Dice",
    img: IMAGES_ALIAS.DiceCover,
    subcategories: ["Original"],
    path: ROUTES.DICE,
    gameType: 3,
    isDisabled: false,
  },
  {
    id: 3,
    name: "Keno",
    img: IMAGES_ALIAS.KenoCover,
    subcategories: ["Original"],
    path: ROUTES.KENO,
    gameType: 2,
    isDisabled: false,
  },

  {
    id: 4,
    name: "Limbo",
    img: IMAGES_ALIAS.LimboCover,
    subcategories: ["Original"],
    path: ROUTES.LIMBO,
    gameType: 4,
    isDisabled: false,
  },
  {
    id: 5,
    name: "Tower",
    img: IMAGES_ALIAS.TowerCover,
    subcategories: ["Original"],
    path: ROUTES.TOWER,
    gameType: 5,
    isDisabled: false,
  },
  {
    id: 6,
    name: "Wheel",
    img: IMAGES_ALIAS.WheelCover,
    subcategories: ["Original"],
    path: ROUTES.CRASH,
    gameType: 7,
    isDisabled: true,
  },
  {
    id: 7,
    name: "Coin Flip",
    img: IMAGES_ALIAS.CoinFlipCover,
    subcategories: ["Original"],
    path: ROUTES.PLINKO,
    gameType: 8,
    isDisabled: true,
  },

  // {
  //   id: 2,
  //   name: "Wanted Dead or a Wild",
  //   img: CASINO_IMG_2,
  //   subcategories: ["Original"],
  // },
  // {
  //   id: 3,
  //   name: "Gates of Olympus",
  //   img: CASINO_IMG_3,
  //   subcategories: ["Evolution"],
  // },
  // {
  //   id: 4,
  //   name: "Fruit Party",
  //   img: CASINO_IMG_4,
  //   subcategories: ["Belatra", "Original"],
  // },
  // {
  //   id: 5,
  //   name: "Sugar Rush",
  //   img: CASINO_IMG_5,
  //   subcategories: ["Evolution", "Belatra"],
  // },
  // {
  //   id: 6,
  //   name: "Plinko",
  //   img: CASINO_IMG_6,
  //   subcategories: ["Original"],
  // },
];

const cardsArray1 = [...cardsArray];
for (let i = 0; i < 5; i++) {
  cardsArray1.push(...cardsArray.slice(NUMBER_OF_CASINO_GAMES_ENABLED));
  cardsArray1.push(...cardsArray.slice(NUMBER_OF_CASINO_GAMES_ENABLED));
}
export const DATA_CONTENT = {
  categories: [
    {
      name: "Casino",
      subcategories: [
        {
          name: "AK_ORIGINALS",
          cards: cardsArray1,
        },
        // {
        //   name: "SLOTS",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "GAME_SHOWS",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "LIVE_CASINO",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "ROULETTE",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "BLACKJACK",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "WITH_SIDEBETS",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "WITH_CHALLENGES",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "CHALLENGES",
        //   cards: cardsArray1,
        // },
        // {
        //   name: "ROLLERCOASTER",
        //   cards: cardsArray1,
        // },
      ],
    },
    // {
    //   name: "Sports",
    //   subcategories: [
    //     {
    //       name: "SPORTS",
    //       cards: cardsArray1,
    //     },
    //     {
    //       name: "MY_BETS",
    //       cards: cardsArray1,
    //     },
    //   ],
    // },
    // {
    //   name: "Nft",
    //   subcategories: [
    //     {
    //       name: "NFTS",
    //       cards: cardsArray1,
    //     },
    //     {
    //       name: "NFT_LOANS",
    //       cards: cardsArray1,
    //     },
    //     {
    //       name: "MARKETPLACE",
    //       cards: cardsArray1,
    //     },
    //     {
    //       name: "NFT_LOOTBOXES",
    //       cards: cardsArray1,
    //     },
    //     {
    //       name: "MANAGE_BOTS",
    //       cards: cardsArray1,
    //     },
    //     {
    //       name: "MANAGE_SPORSBOTS",
    //       cards: cardsArray1,
    //     },
    //   ],
    // },
  ],
};

export const IMAGES = [
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
  CASINO_IMG_1,
  CASINO_IMG_2,
  CASINO_IMG_3,
  CASINO_IMG_4,
  CASINO_IMG_5,
  CASINO_IMG_6,
];

const originalData = [
  {
    imgSrc: CART_IMG_4,
    cartIconSrc: CART_ICON_4,
    username: "landice",
    price: "500.00",
  },
  {
    imgSrc: CART_IMG_1,
    cartIconSrc: CART_ICON_1,
    username: "Hidden",
    price: "320.00",
  },
  {
    imgSrc: CART_IMG_3,
    cartIconSrc: CART_ICON_3,
    username: "QSharp",
    price: "521.96",
  },
  {
    imgSrc: CART_IMG_2,
    cartIconSrc: CART_ICON_2,
    username: "staymelo7",
    price: "161.06",
  },
  {
    imgSrc: CART_IMG_5,
    cartIconSrc: CART_ICON_5,
    username: "Melody👀🎵",
    price: "29.30",
  },
  {
    imgSrc: CART_IMG_2,
    cartIconSrc: CART_ICON_2,
    username: "staymelo7",
    price: "161.06",
  },
  {
    imgSrc: CART_IMG_5,
    cartIconSrc: CART_ICON_5,
    username: "Melody👀🎵",
    price: "29.30",
  },
  {
    imgSrc: CART_IMG_4,
    cartIconSrc: CART_ICON_4,
    username: "landice",
    price: "500.00",
  },
  {
    imgSrc: CART_IMG_1,
    cartIconSrc: CART_ICON_1,
    username: "Hidden",
    price: "320.00",
  },
  {
    imgSrc: CART_IMG_3,
    cartIconSrc: CART_ICON_3,
    username: "QSharp",
    price: "521.96",
  },
  {
    imgSrc: CART_IMG_2,
    cartIconSrc: CART_ICON_2,
    username: "staymelo7",
    price: "161.06",
  },
  {
    imgSrc: CART_IMG_5,
    cartIconSrc: CART_ICON_5,
    username: "Melody👀🎵",
    price: "29.30",
  },
  {
    imgSrc: CART_IMG_2,
    cartIconSrc: CART_ICON_2,
    username: "staymelo7",
    price: "161.06",
  },
  {
    imgSrc: CART_IMG_5,
    cartIconSrc: CART_ICON_5,
    username: "Melody👀🎵",
    price: "29.30",
  },
];

// Define the options
const options = ["Live", "Month", "Week", "Day"];

// Initialize the WINNER_CARDS object
export const WINNER_CARDS = {};

// Populate WINNER_CARDS with the randomized data for each option
for (const option of options) {
  const shuffledData = [...originalData].sort(() => Math.random() - 0.5);

  WINNER_CARDS[option] = [...shuffledData];
}

export const DAILY_BONUSES = {
  Day: [
    {
      imageSrc: BONUSES_IMG_1,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_2,
      title: "Aj9",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_3,
      title: "hellomotto",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_1,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_2,
      title: "Aj9",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_3,
      title: "hellomotto",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_1,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_2,
      title: "Aj9",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_3,
      title: "hellomotto",
      amount: "$11,393.27",
    },
  ],
  Week: [
    {
      imageSrc: BONUSES_IMG_4,
      title: "theoneforus",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_5,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_6,
      title: "Phil9077",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_1,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_2,
      title: "Aj9",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_3,
      title: "hellomotto",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_4,
      title: "theoneforus",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_5,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_6,
      title: "Phil9077",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_1,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_2,
      title: "Aj9",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_3,
      title: "hellomotto",
      amount: "$11,393.27",
    },
  ],
  Month: [
    {
      imageSrc: BONUSES_IMG_4,
      title: "theoneforus",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_5,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_6,
      title: "Phil9077",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_4,
      title: "theoneforus",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_5,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_6,
      title: "Phil9077",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_4,
      title: "theoneforus",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_5,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_6,
      title: "Phil9077",
      amount: "$11,393.27",
    },
  ],
  All: [
    {
      imageSrc: BONUSES_IMG_1,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_2,
      title: "Aj9",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_3,
      title: "hellomotto",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_4,
      title: "theoneforus",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_5,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_6,
      title: "Phil9077",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_1,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_2,
      title: "Aj9",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_3,
      title: "hellomotto",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_4,
      title: "theoneforus",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_5,
      title: "Hidden",
      amount: "$11,393.27",
    },
    {
      imageSrc: BONUSES_IMG_6,
      title: "Phil9077",
      amount: "$11,393.27",
    },
  ],
};

export const ACCOUNT_DROPDOWN_OPTIONS = [
  {
    label: "Profile",
    route: "/account/profile",
    icon: USER,
    altText: "user",
  },
  {
    label: "Balances",
    route: "/account/balances",
    icon: BAG,
    altText: "bag",
  },
  {
    label: "My Bets",
    route: "/my-bets",
    icon: BUILD,
    altText: "bets",
  },
  {
    label: "Referrals",
    route: "/account/referrals/codes",
    icon: FLAW,
    altText: "flaw",
  },
  {
    label: "Deposits",
    route: "/account/deposits/ALL",
    icon: BUILD,
    altText: "build",
  },
  {
    label: "Withdrawals",
    route: "/account/withdrawals/ALL",
    icon: BUILD,
    altText: "build",
  },
  {
    label: "Settings",
    route: "/account/settings",
    icon: GEAR,
    altText: "gear",
  },
];

export const BUTTONS_MY_BETS = [
  { label: "All", url: "#" },
  { label: "Open Bets", url: "#" },
  { label: "Won", url: "#" },
  { label: "Lost", url: "#" },
  { label: "Cashed Out", url: "#" },
  { label: "Canceled", url: "#" },
  { label: "Refund", url: "#" },
];

export const BUTTONS_NFT_MAIN = [
  { label: "Lobby", url: "/nft" },
  { label: "bots V1", url: "/nft/lobby/rollbots" },
  { label: "Sports bots", url: "/nft/lobby/sportsbots" },
];

export const BUTTONS_MANAGE_ROLLBOTS = [
  { label: "Portfolio", url: "/nft/rollbot/portfolio" },
  { label: "Marketplace", url: "/nft/rollbot/marketplace" },
  { label: "Staked", url: "/nft/rollbot/staked" },
  { label: "Profile", url: "/nft/rollbot/profile" },
];

export const BUTTONS_MANAGE_SPORTSBOTS = [
  { label: "Portfolio", url: "/nft/sportsbots/portfolio" },
  { label: "Marketplace", url: "/nft/sportsbots/marketplace" },
  { label: "Claimed", url: "/nft/sportsbots/claimed" },
];

export const BUTTONS_MY_NFTs = [
  { label: "Portfolio", url: "/nft/portfolio" },
  { label: "Loans", url: "/nft/my-loans" },
  { label: "External", url: "/nft/external" },
];

export const BUTTONS_NFT_MARKETPLACE = [
  { label: "For Sale", url: "/nft/marketplace" },
  { label: "My Sales", url: "/nft/marketplace/my-sales" },
  { label: "My Purchases", url: "/nft/marketplace/my-purchases" },
  { label: "NFT Box", url: "/nft/marketplace/box" },
];

export const BUTTONS_NFT_LOOTBOXES = [
  { label: "Play", url: "/nft/lootboxes/play" },
  { label: "My Lootboxes", url: "/nft/lootboxes/manage" },
];

export const NFT_BANNER_OPTIONS = [
  {
    title: "LOAN YOUR NFTs FOR INSTANT USD,",
    color: "rgb(114, 242, 56)",
    buttonText: "Get Loans",
    image: NFT_Banner,
    url: "/nft/loans",
  },
  {
    title: "RAYPTO NFTS AND CASH FOR A CHANCE TO WIN THE JACKPOT!",
    color: "rgb(255, 232, 26)",
    buttonText: "Play Jackpot",
    image: NFT_Banner,
    url: "/jackpot",
  },
];

// Create an object with the information
export const sharedNFTData = {
  detailsContainerInfo: {
    nftImageSrc:
      "https://sportsbot.rollbot.com/pics/694ea6487fada6b225d344b4abe82d28.webp",
    subtitle: "Sports Rollbots",
    price: "$743",
    title: "#7356 Darts",
    moreInfoLink:
      "https://rollbit.com/nft/eth:0x1de7abda2d73a01aa8dca505bdcb773841211daf/7356",
    openSeaLink:
      "https://opensea.io/assets/ethereum/0x1de7abda2d73a01aa8dca505bdcb773841211daf/7356",
    authorLink: "https://opensea.io/0x772d8d6e4a4a5251d7a174e3f60e3f954b386af0",
    authorName: "Rollbots",
    descriptionPart1:
      "**OWNER COUNT and TRADED VOLUME:** The owner count and volume traded displayed on OpenSea is not entirely accurate. Majority of trading and utility staking happens on.",
    descriptionLink: {
      name: "Rollbot.com",
      link: "https://rollbot.com",
    },
    descriptionPart2: ". Total holder count is more than 4,000.",
    descriptionPart3:
      "A collection of 10,000 unique robots generated algorithmically using over 600 traits with proof of ownership on the Ethereum blockchain and a focus on utility. Inspired by Raypto's first NFT project and other popular utility NFT projects, Sports Rollbots are based on the ERC-721 standard that underlies most digital collectible and utility projects.",
    descriptionPart4:
      "Each Rollbot is a sports-themed piece of digital art that doubles up as a personalised VIP membership for Raypto's new sportsbook. Own a part of Raypto's sportsbook and enjoy the perks!",
    prices: ["$749", "$1.22K", "$1.99K"],
  },
  stats: [
    { title: "Profit Share", value: "$14.61" },
    { title: "Max Free Bet", value: "$50" },
    { title: "Max Combo Boost", value: "109%" },
  ],
  traits: [
    { title: "Dart", value: "Green Pattern Dart" },
    { title: "Quiver", value: "ETH Pattern Quiver" },
    { title: "T-Shirt", value: "Green & Purple T-Shirt" },
    { title: "Background", value: "Orange" },
    { title: "Body", value: "Electric Space Skin" },
    { title: "Eyes", value: "VR Eyes" },
    { title: "Sport", value: "Darts" },
    { title: "Teeth", value: "Silver Lips Mouth" },
  ],
  collection: {
    bannerImageSrc:
      "https://i.seadn.io/gae/57kEC5ISf2rx0C289XRZai0sIbsyKELEskI4tRWkEh8ZcTDZZaVfo8lcybI3jmKCaalzGV3PF6z2V7Fooam99Ef2HYQs-3Grt56srw?w=500&amp;auto=format",
    nftImageSrc:
      "https://i.seadn.io/gae/vY0sat6irhxODPlVqkFbKpwwfvTttLmwa4jj8WfNyLK8s0R7aY_3IgXd38Zb54GA1yKxEXZ0bufRBllQAy_y0mzelIk27A6RaOx22A?w=500&amp;auto=format",
    collectionName: "Sports Rollbots",
    authorLink: "https://opensea.io/0x772d8d6e4a4a5251d7a174e3f60e3f954b386af0",
  },
  links: [
    {
      text: "More Info",
      link:
        "https://rollbit.com/nft/eth:0x1de7abda2d73a01aa8dca505bdcb773841211daf/7356",
    },
    {
      text: "OpenSea",
      link:
        "https://opensea.io/assets/ethereum/0x1de7abda2d73a01aa8dca505bdcb773841211daf/7356",
    },
    {
      text: "Browse Marketplace",
      link:
        "https://rollbit.com/nft/eth:0x1de7abda2d73a01aa8dca505bdcb773841211daf",
    },
    {
      text: "OpenSea",
      link: "https://opensea.io/collection/sportsbots",
    },
  ],
};

export const NFTS_DATA = [
  {
    imageSrc: NFT_IMG_1,
    title: "Golden Grizzly",
    subTitle: "bots",
    amount: "$5.88K",
    buttonText: "OPEN FOR $20",
    prices: [3.66, 6.07, 10.1],
    currentPrice: 4.1,
    hasPercentageText: true,
    id: "eh4ff4sd-44s-asd-1",
    ...sharedNFTData,
    detailsContainerInfo: {
      ...sharedNFTData.detailsContainerInfo,
      nftImageSrc: NFT_IMG_1,
      title: "Golden Grizzly",
      subtitle: "bots",
      prices: ["$3.66k", "$6.07K", "$10.1K"],
    },
  },
  {
    imageSrc: NFT_IMG_2,
    title: "Golden Grizzly",
    subTitle: "bots",
    amount: "$5.88K",
    buttonText: "OPEN FOR $20",
    prices: [3.66, 6.07, 10.1],
    currentPrice: 8.9,
    hasPercentageText: false,
    id: "eh4ff4sd-44s-asd-2",
    ...sharedNFTData,
    detailsContainerInfo: {
      ...sharedNFTData.detailsContainerInfo,
      nftImageSrc: NFT_IMG_2,
      title: "Golden Grizzly",
      subtitle: "bots",
      prices: ["$3.66k", "$6.07K", "$10.1K"],
    },
  },
  {
    imageSrc: NFT_IMG_2,
    title: "Golden Grizzly",
    subTitle: "Sports bots",
    amount: "$9.88K",
    buttonText: "OPEN FOR $35.6",
    prices: [3.66, 6.07, 10.1],
    currentPrice: 9.7,
    hasPercentageText: true,
    id: "eh4ff4sd-44s-asd-3",
    ...sharedNFTData,
    detailsContainerInfo: {
      ...sharedNFTData.detailsContainerInfo,
      nftImageSrc: NFT_IMG_2,
      title: "Golden Grizzly",
      subtitle: "Sports bots",
      prices: ["$3.66k", "$6.07K", "$10.1K"],
    },
  },
  {
    imageSrc: NFT_IMG_3,
    title: "Bored Ape Yacht Club #4848",
    subTitle: "Bored Ape Yacht Club",
    amount: "$490",
    buttonText: "OPEN FOR $20",
    prices: [3.66, 6.07, 10.1],
    currentPrice: 3.8,
    hasPercentageText: false,
    id: "eh4ff4sd-44s-asd-4",
    ...sharedNFTData,
    detailsContainerInfo: {
      ...sharedNFTData.detailsContainerInfo,
      nftImageSrc: NFT_IMG_3,
      title: "Bored Ape Yacht Club #4848",
      subtitle: "Bored Ape Yacht Club",
      prices: ["$3.66k", "$6.07K", "$10.1K"],
    },
  },
  {
    imageSrc: NFT_IMG_4,
    title: "POLITICS IS BULLSHIT #34",
    subTitle: "bots",
    amount: "$700K",
    buttonText: "OPEN FOR $99",
    prices: [3.66, 6.07, 10.1],
    currentPrice: 8.9,
    hasPercentageText: true,
    id: "eh4ff4sd-44s-asd-5",
    ...sharedNFTData,
    detailsContainerInfo: {
      ...sharedNFTData.detailsContainerInfo,
      nftImageSrc: NFT_IMG_4,
      title: "POLITICS IS BULLSHIT #34",
      subtitle: "bots",
      prices: ["$3.66k", "$6.07K", "$10.1K"],
    },
  },
  {
    imageSrc: NFT_IMG_2,
    title: "Golden Grizzly",
    subTitle: "Sports bots",
    amount: "$9.88K",
    buttonText: "OPEN FOR $35.6",
    prices: [3.66, 6.07, 10.1],
    currentPrice: 3.66,
    hasPercentageText: false,
    id: "eh4ff4sd-44s-asd-6",
    ...sharedNFTData,
    detailsContainerInfo: {
      ...sharedNFTData.detailsContainerInfo,
      nftImageSrc: NFT_IMG_2,
      title: "Golden Grizzly",
      subtitle: "Sports bots",
      prices: ["$3.66k", "$6.07K", "$10.1K"],
    },
  },
  {
    imageSrc: NFT_IMG_3,
    title: "Bored Ape Yacht Club #4848",
    subTitle: "Bored Ape Yacht Club",
    amount: "$490",
    buttonText: "OPEN FOR $20",
    prices: [3.66, 6.07, 10.1],
    currentPrice: 9.4,
    hasPercentageText: false,
    id: "eh4ff4sd-44s-asd-7",
    ...sharedNFTData,
    detailsContainerInfo: {
      ...sharedNFTData.detailsContainerInfo,
      nftImageSrc: NFT_IMG_3,
      title: "Bored Ape Yacht Club #4848",
      subtitle: "Bored Ape Yacht Club",
      prices: ["$3.66k", "$6.07K", "$10.1K"],
    },
  },
];
