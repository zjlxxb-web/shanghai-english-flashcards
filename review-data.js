/* 通用整理卷复习数据层
 * 结构：window.REVIEW_DATA.units[] -> { id, label, title, subtitle, note, groups[] }
 * 每个词条：{ id, en, zh, ipa?, parts?, audioKey }
 *   id      稳定 ID，形如 u8-w01；同时作为图片文件名（images/{id}.png）
 *   audioKey 英文规范化，决定音频路径 assets/audio/{uk|us}/{audioKey}.mp3
 * 新增单元：往 units 里追加一个对象即可，页面与闪卡入口会自动识别。
 */
(function () {
  "use strict";

  function key(en) {
    return en
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function W(id, no, en, ipa, zh, parts) {
    return { id: "u8-" + id, no: no, en: en, ipa: ipa, zh: zh, parts: parts, audioKey: key(en) };
  }
  function P(id, en, zh) {
    return { id: "u8-" + id, en: en, zh: zh, audioKey: key(en) };
  }
  function S(id, en, zh) {
    return { id: "u8-" + id, en: en, zh: zh, audioKey: key(en) };
  }

  var u8 = {
    id: "u8",
    label: "Unit 8",
    title: "Unit 8 整理卷",
    subtitle: "看图认读 · 听音跟读 · 快乐复习",
    note: "沪教版 · 一年级上册",
    groups: [
      {
        key: "words",
        no: "1",
        title: "单词认读",
        req: "复习要求：1、会准确朗读单词。2、知道单词的中文含义。",
        items: [
          W("w01", "1", "bird", "/bɜːd/", "鸟", [["b", "/b/"], ["ir", "/ɜː/"], ["d", "/d/"]]),
          W("w02", "2", "hill", "/hɪl/", "小山", [["h", "/h/"], ["i", "/ɪ/"], ["ll", "/l/"]]),
          W("w03", "3", "two", "/tuː/", "二", [["t", "/t/"], ["wo", "/uː/"]]),
          W("w04", "4", "little", "/ˈlɪtl/", "小的", [["li", "/lɪ/"], ["tt", "/t/"], ["le", "/l/"]]),
          W("w05", "5", "sit", "/sɪt/", "坐", [["s", "/s/"], ["i", "/ɪ/"], ["t", "/t/"]]),
          W("w06", "6", "on", "/ɒn/", "在……上面", [["o", "/ɒ/"], ["n", "/n/"]]),
          W("w07", "7", "one", "/wʌn/", "一", [["o", "/wʌ/"], ["ne", "/n/"]]),
          W("w08", "8", "named", "/neɪmd/", "命名", [["na", "/neɪ/"], ["me", "/m/"], ["d", "/d/"]]),
          W("w09", "9", "fly", "/flaɪ/", "飞", [["fl", "/fl/"], ["y", "/aɪ/"]]),
          W("w10", "10", "away", "/əˈweɪ/", "离开", [["a", "/ə/"], ["way", "/weɪ/"]]),
          W("w11", "11", "come", "/kʌm/", "来", [["c", "/k/"], ["o", "/ʌ/"], ["me", "/m/"]]),
          W("w12", "12", "back", "/bæk/", "回原处", [["b", "/b/"], ["a", "/æ/"], ["ck", "/k/"]]),
          W("w13", "13", "blackbird", "/ˈblækbɜːd/", "燕八哥", [["bl", "/bl/"], ["ack", "/æk/"], ["bird", "/bɜːd/"]]),
          W("w14", "14", "flap", "/flæp/", "拍打", [["fl", "/fl/"], ["a", "/æ/"], ["p", "/p/"]]),
          W("w15", "15", "wing", "/wɪŋ/", "翅膀", [["w", "/w/"], ["i", "/ɪ/"], ["ng", "/ŋ/"]]),
          W("w16", "16", "you", "/juː/", "你", [["y", "/j/"], ["ou", "/uː/"]]),
          W("w18", "17", "can", "/kæn/", "能够", [["c", "/k/"], ["a", "/æ/"], ["n", "/n/"]]),
          W("w19", "18", "do", "/duː/", "做", [["d", "/d/"], ["o", "/uː/"]]),
          W("w20", "19", "too", "/tuː/", "太", [["t", "/t/"], ["oo", "/uː/"]]),
          W("w21", "20", "high", "/haɪ/", "高的", [["h", "/h/"], ["igh", "/aɪ/"]]),
          W("w22", "21", "your", "/jɔː/", "你的（所有格）", [["y", "/j/"], ["our", "/ɔː/"]]),
          W("w23", "22", "my", "/maɪ/", "我的（所有格）", [["m", "/m/"], ["y", "/aɪ/"]]),
          W("w24", "23", "let", "/let/", "让", [["l", "/l/"], ["e", "/e/"], ["t", "/t/"]]),
          W("w25", "24", "me", "/miː/", "我（宾格）", [["m", "/m/"], ["e", "/iː/"]]),
          W("w26", "25", "try", "/traɪ/", "尝试", [["tr", "/tr/"], ["y", "/aɪ/"]]),
          W("w27", "26", "job", "/dʒɒb/", "工作", [["j", "/dʒ/"], ["o", "/ɒ/"], ["b", "/b/"]]),
          W("w28", "27", "Jack", "/dʒæk/", "杰克", [["J", "/dʒ/"], ["a", "/æ/"], ["ck", "/k/"]]),
          W("w29", "28", "Jill", "/dʒɪl/", "吉尔", [["J", "/dʒ/"], ["i", "/ɪ/"], ["ll", "/l/"]])
        ]
      },
      {
        key: "phrases",
        no: "2",
        title: "词组认读",
        req: "复习要求：1、会准确朗读词组。2、知道词组的中文含义。",
        items: [
          P("p01", "have a go", "试一试"),
          P("p02", "fly away", "飞走"),
          P("p03", "come back", "回来"),
          P("p04", "flap wings", "拍打翅膀"),
          P("p05", "two little blackbirds", "两只小的燕八哥"),
          P("p06", "sit on a hill", "坐在小山上"),
          P("p07", "too high", "太高了"),
          P("p08", "act out the story", "表演这个故事")
        ]
      },
      {
        key: "sentences",
        no: "3",
        title: "句子认读",
        req: "复习要求：1、会准确认读句子。2、知道句子的含义。3、划横线的地方会替换。",
        items: [
          S("s01", "You can do it!", "你可以的！"),
          S("s02", "It’s time to fly.", "（学）飞的时间到了！"),
          S("s03", "It’s too high.", "太高了！"),
          S("s04", "Flap your wings. Ready?", "拍打你的翅膀。准备好了吗？"),
          S("s05", "Flap my wings. Hooray!", "拍打我的翅膀。好极了！"),
          S("s06", "Let me try.", "让我试一试。"),
          S("s07", "Good job!", "做得好！")
        ]
      }
    ]
  };

  window.REVIEW_DATA = {
    version: 1,
    imageBase: "images/",
    audioBase: "../assets/audio/",
    units: [u8]
  };
})();
