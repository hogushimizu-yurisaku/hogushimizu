/* =====================================================
   ここだけ書き換えれば、サイトの中身が変わります
   ・変えるのは " " の中だけ
   ・行の最後の , は消さない
   ・url が "" のままのリンクは「準備中」と表示されます
   ・項目を消したいときは { から }, までをまるごと削除
   ・パスワードやAPIキーは絶対に書かない(誰でも読めます)
   ===================================================== */
window.SITE = {

  // 個人ページ(ある人だけ書く)
  pages: { yuri: "yuri.html", sakura: "sakura.html" },

  // ⓪ メンバー紹介(members.html)
  // catchcopy:大きめの一言 / comment:そのあとの文 / facts:["項目名", "内容"](行を足せば増えます)
  // other:他己紹介 / color:"lavender"(薄紫) か "yellow"(薄黄色)
  members: [
    {
      id: "yuri", en: "Yuri", name: "佐伯悠里", video: "https://youtu.be/N6B43-QMQYE", icon: "images/yuri_icon.jpg", photo: "images/yuri.jpg",
      mbti: "INTP", tags: ["MBTI大好き"], color: "lavender",
      catchcopy: "考えることが好き。気になることはとことん。",
      comment: "みんなが病まないような考え方ができたらなと思います",
      facts: [["カラー", "薄紫"], ["好きなこと", "人間分析"], ["役割", "話す人"]],
      other: { from: "さくらから見たゆり", text: "親父ギャグ大好きで一生ボケてる。なんでもできそうだけど抜けてるところはサポートしたくなる。" },
      sns: "personal",
    },
    {
      id: "sakura", en: "Sakura", name: "橋本桜", video: "https://youtu.be/9b_qphvLyos", icon: "images/sakura_icon.jpg", photo: "images/sakura.jpg",
      mbti: "ISTP", tags: ["天然"], color: "yellow",
      catchcopy: "楽しいことが1番！自分の好きなことしかしない。",
      comment: "女優になるために頑張ってます！",
      facts: [["カラー", "薄黄色"], ["好きなこと", "寝ること"], ["役割", "天然"]],
      other: { from: "ゆりから見たさくら", text: "根明で一緒にいたら自分も楽しくなってる。可愛いからなんでもしてあげたくなる。" },
      sns: "sakura",
    },
  ],

  // ① プロフィール
  profile: {
    duoPhoto: "images/duo.jpg",           // ほぐし水ページで使う2人の写真(横長)
    catchcopy: "",
    bio: "恋愛・MBTI・心理などをテーマに、\n友人と2人組でYouTubeを中心に発信しています。",   // \n で改行
    // 「もっと読む」を開くと出る文章(空の行で段落が分かれます)
    more: `ゆり・さくら 二人組でYouTubeを始めました！

恋愛トークをしたり、くだらないことで笑ったり、時には真面目な話をしたり。

性格は全然違うけど、だからこそ生まれるゆる〜い空気感が私たちらしさです。

友達とおしゃべりしてるみたいな感覚で、気軽に見てもらえたら嬉しいです！

ぜひ、チャンネル登録よろしくお願いします！`,
  },

  // ② YouTube
  // icon: youtube / tiktok / instagram / x / threads / mail / link / star
  //       または自分の画像 "images/xxx.png"
  youtube: [
    { title: "ほぐし水【ゆりさく】", note: "YouTubeチャンネル", icon: "youtube",   url: "https://youtube.com/channel/UC6k3EGdcTnuvLYV5XHHgtgg" },
  ],

  // ②-2 2人組(ほぐし水)のSNS
  duo: [
    { title: "Instagram", note: "@hogushimizu_yurisaku", icon: "instagram", url: "https://www.instagram.com/hogushimizu_yurisaku" },
    { title: "TikTok",    note: "@hogushimizu_yurisaku", icon: "tiktok",    url: "https://www.tiktok.com/@hogushimizu_yurisaku" },
    { title: "Threads",   note: "@hogushimizu_yurisaku", icon: "threads",   url: "https://www.threads.com/@hogushimizu_yurisaku" },
    { title: "X",         note: "@hogushimizu_ys",       icon: "x",         url: "https://x.com/hogushimizu_ys" },
    { title: "Mail",      note: "yurisakuchannel.03@gmail.com", icon: "mail", url: "mailto:yurisakuchannel.03@gmail.com" },
  ],

  // ②-3 ゆり個人のSNS
  personal: [
    { title: "Instagram", note: "@creamsoda._.etc",        icon: "instagram", url: "https://www.instagram.com/creamsoda._.etc" },
    { title: "TikTok",    note: "@momoyuri_hogushimizu",   icon: "tiktok",    url: "https://www.tiktok.com/@momoyuri_hogushimizu" },
    { title: "Threads",   note: "@creamsoda._.etc",        icon: "threads",   url: "https://www.threads.com/@creamsoda._.etc" },
  ],

  // ②-4 Sakura(さくら)のSNS … url の "" の中にリンクを貼ってください(空のままだと「準備中」と出ます)
  sakura: [
    { title: "Instagram", note: "@hashimoto__sakura", icon: "instagram", url: "https://www.instagram.com/hashimoto__sakura" },
    { title: "TikTok",    note: "@sakura_h__03",      icon: "tiktok",    url: "https://www.tiktok.com/@sakura_h__03" },
    { title: "Threads",   note: "@hashimoto__sakura", icon: "threads",   url: "https://www.threads.com/@hashimoto__sakura" },
  ],

  // ③-0 最新動画(動画の列のいちばん最初に出ます)。新しい動画が出たら、この1行を書き換える
  latest: [
    { title: "今彼女がいない諸君!年末年始に出会いを作る方法", image: "https://i.ytimg.com/vi/nvK6twuG1D4/hq720.jpg", url: "https://youtu.be/nvK6twuG1D4" },
  ],

  // ③ 初めましての方はこちら(横に2つ並びます)
  // image は YouTube の場合 https://i.ytimg.com/vi/動画ID/hq720.jpg(動画IDは youtu.be/ のうしろ)
  start: [
    { title: "男の子向け", image: "https://i.ytimg.com/vi/bsIdNyzkekw/hq720.jpg", url: "https://youtu.be/bsIdNyzkekw" },
    { title: "女の子向け", image: "https://i.ytimg.com/vi/OiAsKOntFJc/hq720.jpg", url: "https://youtu.be/OiAsKOntFJc" },
  ],

  // ③-2 おすすめ動画(小さめに縦に並びます)
  picks: [
    { title: "INTPの生態", image: "https://i.ytimg.com/vi/N6B43-QMQYE/hq720.jpg", url: "https://youtu.be/N6B43-QMQYE" },
    { title: "出会いがない人向け", image: "https://i.ytimg.com/vi/ZI-j2rBxjVs/hq720.jpg", url: "https://youtu.be/ZI-j2rBxjVs" },
    { title: "マッチングアプリを使っている人向け", image: "https://i.ytimg.com/vi/EzPikmi3wtc/hq720.jpg", url: "https://youtu.be/EzPikmi3wtc" },
  ],

  // ④ お問い合わせ・外部サイト
  others: [
    { title: "お問い合わせ", note: "メールはこちら", icon: "mail", url: "mailto:yurisakuchannel.03@gmail.com" },
  ],

};
