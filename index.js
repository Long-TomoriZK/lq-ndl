const champions = [
  {
    id: "yorn",
    name: "Yorn",
    skins: [
      { id: "yorn_default", name: "Mặc định" },
      { id: "yorn_tieu_than_ok", name: "Tiểu Thần Ok" },
    ],
  },
  {
    id: "airi",
    name: "Airi",
    skins: [
      { id: "airi_default", name: "Mặc định" },
      { id: "airi_ki_kiem_khach", name: "Kị Kiếm Khách" },
    ],
  },
];

const allSkins = [];
champions.forEach(champion => {
  champion.skins.forEach(skin => {
    allSkins.push({
      championId: champion.id,
      championName: champion.name,
      skinId: skin.id,
      skinName: skin.name
    });
  });
});

module.exports = {
  champions,
  allSkins,
};
