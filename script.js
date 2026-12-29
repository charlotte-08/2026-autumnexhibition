'use strict';
const $ = id => document.getElementById(id);

/* ---------- 內容資料（數字依研究計畫與成果 v4.3） ---------- */
const PLATFORMS = ['Threads', 'Dcard', 'PTT'];
/* 30 個討論串：平台、月份、涉及方案、主題、納入則數、商品偏好、減少浪費、品質與效期、撲空與資訊落差、庫存資訊經驗 */
const THREADS = [
  ["Threads", "2024.07", "未指明", "動機與態度", 571, 7, 2, 5, 9, 0],
  ["Threads", "2025.02", "兩家超商", "其他討論", 43, 0, 1, 0, 3, 3],
  ["Threads", "2025.08", "未指明", "其他討論", 219, 0, 0, 3, 0, 0],
  ["Threads", "2025.10", "兩家超商", "購買策略", 116, 2, 2, 1, 2, 0],
  ["Threads", "2025.12", "i珍食", "購買紀錄與折扣貼紙", 2237, 53, 16, 96, 18, 5],
  ["Threads", "2026.07", "友善食光", "購買分享", 14, 1, 0, 1, 0, 0],
  ["Threads", "2026.10", "友善食光", "購買分享、品質與效期、動機與態度", 84, 19, 0, 19, 0, 0],
  ["Threads", "2026.11", "兩家超商", "購買策略", 332, 7, 0, 1, 9, 2],
  ["Threads", "2026.11", "友善食光", "購買策略", 297, 1, 0, 0, 5, 0],
  ["Threads", "2026.11", "i珍食", "App 與庫存", 9, 0, 0, 0, 0, 3],
  ["Dcard", "2021.05", "友善食光", "App 與庫存、購買策略", 39, 3, 0, 0, 2, 8],
  ["Dcard", "2022.08", "i珍食", "App 與庫存、購買策略", 53, 0, 0, 0, 5, 13],
  ["Dcard", "2022.08", "兩家超商", "店員能不能先留即期品", 591, 7, 3, 7, 25, 26],
  ["Dcard", "2023.08", "i珍食", "購買分享、品質與效期", 165, 13, 2, 28, 3, 1],
  ["Dcard", "2023.10", "友善食光", "購買分享", 27, 1, 0, 0, 4, 5],
  ["Dcard", "2024.03", "i珍食", "動機與態度、品質與效期", 117, 5, 2, 4, 6, 5],
  ["Dcard", "2024.10", "友善食光", "品質與效期、動機與態度", 79, 1, 0, 11, 1, 0],
  ["Dcard", "2025.04", "友善食光", "購買策略", 30, 0, 0, 0, 4, 0],
  ["Dcard", "2025.08", "i珍食", "品質與效期", 25, 0, 0, 12, 0, 0],
  ["Dcard", "2025.10", "i珍食", "第一次買 i珍食的心情", 473, 56, 21, 16, 15, 2],
  ["PTT", "2020.06", "i珍食", "App 與庫存", 105, 0, 2, 1, 0, 0],
  ["PTT", "2020.06", "i珍食", "動機與態度、購買策略", 87, 3, 0, 26, 0, 0],
  ["PTT", "2021.04", "友善食光", "其他討論", 164, 1, 0, 0, 0, 0],
  ["PTT", "2022.02", "兩家超商", "App 與庫存、購買策略", 172, 0, 0, 3, 36, 53],
  ["PTT", "2023.06", "i珍食", "App 與庫存、購買策略", 202, 0, 1, 5, 20, 23],
  ["PTT", "2023.12", "友善食光", "品質與效期、購買分享", 64, 2, 0, 24, 1, 0],
  ["PTT", "2024.02", "i珍食", "購買策略", 43, 0, 0, 0, 1, 0],
  ["PTT", "2024.07", "友善食光", "品質與效期", 193, 0, 0, 112, 0, 0],
  ["PTT", "2024.08", "兩家超商", "品質與效期", 88, 0, 0, 18, 0, 0],
  ["PTT", "2026.03", "兩家超商", "App 與庫存", 49, 1, 0, 0, 0, 1]
];

/* 留言原句選錄：議題、平台、內容（已移除帳號與樓層編號） */
const QUOTES = [
  ["庫存地圖", "Dcard", "不過我有一次看這個地圖想買打折的商品 結果店裡面沒找到🥲"],
  ["庫存地圖", "Dcard", "我在app上看到有7折，結果去店裡都沒有看到7折的東西"],
  ["庫存地圖", "Dcard", "下面有更新時間，有可能是更新前還有 ，但在你去的路上被別人買走了 我今天在app看到的，去到全家都還有看到喔 順便推個 奶油培根義大利麵超好吃"],
  ["庫存地圖", "Dcard", "全家的app真的屌打7-11⋯ 超好用 東西也更多元化 查詢友善時光這個超讚 全家行動購也超讚😂"],
  ["庫存地圖", "Dcard", "看地圖其實也不太準，有時候要打折的東西不會在地圖上，有些地圖上的並沒有在店裡，還是以實際情況為主，建議還是自己再做確認比較好"],
  ["庫存地圖", "Dcard", "因為大部分店家的庫存都不準，當然僅供參考，建議結帳時提問才不會有問題"],
  ["庫存地圖", "Dcard", "的確是參考用的🥹 因為不會即時更新啊🤦🏼‍♀️"],
  ["庫存地圖", "Dcard", "現在有改善了，還是沒有看到的話可能就是被收起來或別人拿在手上逛了"],
  ["庫存地圖", "Dcard", "有些店員不知道是不是會私藏即期品 有時候手機上面看還有庫存但現場卻找不到QQ"],
  ["庫存地圖", "Dcard", "不是員工私藏 因為現場的東西被買走APP可能會沒那麼快更新，所以不是店員私藏 （店員早就吃到膩到不行ㄌ⋯⋯⋯）"],
  ["庫存地圖", "Dcard", "拜託我還有app上面沒有 但現場超多的時候好嗎 App又不一定完全準 現場看到最準啦"],
  ["庫存地圖", "Dcard", "如果他有後來花錢買的話是沒問題 但感覺很差 每次看即期品地圖上面明明有 現場卻沒 白跑一趟"],
  ["庫存地圖", "Dcard", "認同！有時候我都到那家超商了，手機打開看有這個品項但架上就是沒有ಥ_ಥ 如果店員真的想預留那就自己先結帳不要讓他出現在愛珍食的地圖上啊🥲"],
  ["庫存地圖", "Dcard", "我如果到店找不到商品，就會再刷一次地圖，看一下是不是沒有了 因為之前就遇過在家看沙拉還有，大概三分鐘到了看沒有，刷地圖看的確不在清單ㄌ"],
  ["庫存地圖", "Dcard", "在我家旁邊的711 ，地圖上都看得到卡士達半月燒有剩，但每次我都沒買到，因為都不在架上，真的是每次😂"],
  ["庫存地圖", "Dcard", "常常搜尋i珍食地圖 從家裡趕去就會發現賣光了😨 地圖好不準.. 是不是先讓我運動到7-11直接被飢餓沖昏頭 買沒折價的 超會😂"],
  ["庫存地圖", "Dcard", "我都7:58分下去買 有時候還會先看7-11的app裡面有沒有I珍食 但有時候還是現場看比較準，有些店app裡面沒有但現場一堆"],
  ["庫存地圖", "Dcard", "我也有app!我都會提前看哪家還剩什麼i珍食，看要去哪家搶，成功率比較高💪"],
  ["庫存地圖", "Dcard", "個人經驗 7-11的準確度比全家高"],
  ["庫存地圖", "PTT", "最新時間更新後仍顯示有貨，但架上沒有"],
  ["庫存地圖", "PTT", "友善時光準確到可以截圖叫家人代買回家 超讚!"],
  ["庫存地圖", "PTT", "有的店家APP上有 去現場找沒 大概三次就能把這家店排除"],
  ["庫存地圖", "PTT", "變成明明APP一堆的，現場一個都沒有"],
  ["庫存地圖", "PTT", "是系統問題，但差太多了好扯"],
  ["庫存地圖", "Threads", "其實可以上去全家或則7-11的app就可以知道附近全家、7-11有哪些當日的友善時光或則i珍食"],
  ["庫存地圖", "Threads", "剛被買走APP沒有即時更新"],
  ["庫存地圖", "Threads", "笑死，親自觀察 i地圖，真的每日被掃空，這真是最能反應股市的 App"],
  ["庫存地圖", "Threads", "🫪居然有這個的地圖 好酷"],
  ["庫存地圖", "Threads", "很晚回到家都會先開地圖來看有哪些打65折😍"],
  ["庫存地圖", "Threads", "我7.過去看就沒了應該不是delay的問題"],
  ["買不到", "Dcard", "超難買 我家附近的是不是都很愛買超商😂"],
  ["買不到", "Dcard", "股票一跌，我家附近的友善時光跟i珍食越來越難搶了"],
  ["買不到", "Dcard", "時間一到，超商人山人海， 太晚根本搶不到"],
  ["買不到", "Dcard", "乞丐超人真的搶不太到了..除了甜點或沙拉"],
  ["買不到", "Dcard", "我每次去看到i珍食被買光 超不爽"],
  ["買不到", "Dcard", "現在65折超難搶的，拿到的當下真的很爽"],
  ["買不到", "Dcard", "太感動了終於買到了🥹 6折便當都超難買🤣"],
  ["買不到", "Dcard", "我想買還買不到 全被搶完了"],
  ["買不到", "Dcard", "i珍食很多人買耶，我想買常常都買不到，有什麼好丟臉的"],
  ["買不到", "Dcard", "咖哩飯有時候很難買(；д；)"],
  ["買不到", "Dcard", "真的，有些還不錯吃的不一定有"],
  ["買不到", "PTT", "7就算八點去，也是很常撲空"],
  ["買不到", "PTT", "7的每次去都只看過麵包而已 其他完全看不到"],
  ["買不到", "PTT", "甜點常撲空 沙拉沒撲空過"],
  ["買不到", "PTT", "現場空空如也，什麼都沒有"],
  ["買不到", "PTT", "每次去都撲空 店員也都直接說賣完"],
  ["買不到", "PTT", "一個都沒剩，從此就不去7-11買I珍實了，不管原因為何"],
  ["買不到", "PTT", "全家常常買到，7常常買不到+1"],
  ["買不到", "Threads", "有時候我在app上，先看好某間分店的友善時光，才出門去買，但還是撲空。回家打開冰箱才發現是被我媽買走。=="],
  ["買不到", "Threads", "友善時光跟開盲盒一樣，有時候甚至被買光了 花小錢能吃也能玩 賺爛"],
  ["買不到", "Threads", "不是！有善食光超難買到... 幾乎每天都會進便利商店這麼多個月下來只遇到一次"],
  ["買不到", "Threads", "而且手腳要快，常常很快就被拿光了。"],
  ["買不到", "Threads", "乞丐食光後好很多了吧？ 常搶不到"],
  ["買不到", "Threads", "話說萊爾富到底有沒有啊，每次時間內去都沒看到"],
  ["買不到", "Threads", "我總算知道為什麼下班總是吃不到珍食，原來有你們這些大魔王🤣"],
  ["買不到", "Threads", "好幾次都買不到自己想要吃的 就放棄"],
  ["買不到", "Threads", "都被你買走了！我都買不到～～～"],
  ["買不到", "Threads", "請問app有顯示到現場確時沒有商品 或是沒有顯示到現場有的i珍食的商品 是怎麼一回事？"],
  ["買不到", "Threads", "19:30 難怪我剛剛去全家已經沒東西了😮‍💨 準備去蹲一波7-11 誰都不能跟我搶😡"],
  ["買不到", "Threads", "不要提醒 ！這樣我搶不到了"],
  ["買不到", "Threads", "可以增加晚間時段嗎，要加班搶不到😭😭"],
  ["買不到", "Threads", "別再說了..最近準時去都搶不到😭 連另一間也搶不到…大家加油"],
  ["減少浪費", "Dcard", "這樣很好啊 不浪費食物 我就算不缺錢也會想買欸😂"],
  ["減少浪費", "Dcard", "買i珍食還能減少食物浪費，沒什麼好丟臉的…"],
  ["減少浪費", "Dcard", "i珍食主打不浪費是很棒的一件事！"],
  ["減少浪費", "Dcard", "這就是所謂的搶救食物不浪費大作戰！！！！！！！"],
  ["減少浪費", "Dcard", "有想買的又可以不浪費食物、省小錢，不就是個很單純的日常小事嗎"],
  ["減少浪費", "Dcard", "？？？？ 買即期品原來是很羞恥的事情？報廢食物，浪費資源才是該感到羞恥丟臉吧？抱歉，我真的跟不上社會的進展了。"],
  ["減少浪費", "Dcard", "不過就是不浪費食物的美德，有必要上升到貧窮思維嗎😅"],
  ["減少浪費", "Dcard", "可以減少食物浪費 又可以省錢 很讚呀！"],
  ["減少浪費", "Threads", "這種朋友絕對要留一輩子😂支持友善時光，環保愛地球♥️"],
  ["減少浪費", "Threads", "感謝你的整理分享💚這是善食超人不是乞丐..友善對待食物不浪費👏🏻我也都會買…"],
  ["減少浪費", "Threads", "沒事 這樣代表沒有食物被浪費👍"],
  ["減少浪費", "Threads", "是你為地球不浪費食物的徽章集冊😆"],
  ["減少浪費", "Threads", "我是某次超商店員在結帳時推銷，叫我看看有沒有喜歡的，不然要丟掉好可惜，我才開始注意到即期食品。 有時候他們剩太多，還直接買一送一。"],
  ["減少浪費", "Threads", "我覺得很棒，如果沒有用這種方式販售，那些食物都會丟掉 很浪費"],
  ["減少浪費", "Threads", "我自己也常買，除了省一點小錢，也珍惜能吃的東西。"],
  ["減少浪費", "Threads", "你不是乞丐，你是惜食天使。 你是珍惜食材珍惜製作食物的天使。"],
  ["減少浪費", "Threads", "只是不想浪費糧食，我覺得不能用乞丐兩字來稱，雖然加上超人兩字，但我覺得有點貶抑，因為我也吃🤣但沒有這麼狂還紀錄"],
  ["減少浪費", "Threads", "畢竟省錢不是主要目的 而是不要浪費食物 如果超商因為一直報廢而虧錢倒閉 那我也是很困擾的 😢"],
  ["商品偏好", "Dcard", "真的蠻好吃的 而且搞不好比重油重鹹的外食健康（ 誤"],
  ["商品偏好", "Dcard", "乞丐超人萬歲 便當飯糰不健康 那生菜沙拉65折不香嗎？"],
  ["商品偏好", "Dcard", "me too! 而且買到有自己喜歡的口味還會超有成就感🤣🤣"],
  ["商品偏好", "Dcard", "真的很想吃某個東西但太貴下不了手只能等這時候🥲"],
  ["商品偏好", "Dcard", "如果時間允許就會等 但要是我喜歡的食物 很趕時間直接隨便拿"],
  ["商品偏好", "Dcard", "隨緣 有喜歡的食物又剛好到 i 珍食的時間才買 不然明天再來看看或別間店看看"],
  ["商品偏好", "Dcard", "？？？ 我明天的三餐都是三小時前買的i珍食耶 買到自己喜歡的食物還可以打折超快樂！"],
  ["商品偏好", "Dcard", "你好幸運還可以買到自己喜歡的 我常常去看到不喜歡就沒得買 i珍食超棒 星巴克的也是"],
  ["商品偏好", "Dcard", "我想吃的正好有打折 我覺得很幸運"],
  ["商品偏好", "Dcard", "甜點千層滿好吃的 主食就有一個奶油通心麵好吃"],
  ["商品偏好", "Dcard", "什麼買？我每次都19:50準時到場 20:00開搶 誰敢動我最愛的鮪魚飯糰 我就只能下次再搶了"],
  ["商品偏好", "Dcard", "我不會特別因為時間去買打折的 但是如果我本來就想吃的飯糰剛好打折 我會很開心！覺得好幸運！"],
  ["商品偏好", "PTT", "我常吃全家即食品，目前都還蠻不錯的～"],
  ["商品偏好", "PTT", "全家波蘿我最常買鹹奶油波蘿，友善必拿"],
  ["商品偏好", "Threads", "哈哈哈 我跟姨姨很喜歡買誒 便宜好吃"],
  ["商品偏好", "Threads", "好吃蠻主觀的 如果結合兩個問題 我覺得是 青醬筆管麵 蟹黃蝦仁豆腐煲 霜降牛燒肉便當 這三個我覺得很好吃 但是卻很常看到沒人買😂"],
  ["商品偏好", "Threads", "霜降牛燒肉便當真的不錯吃"],
  ["商品偏好", "Threads", "我覺得現在超商食物越做越好吃 以前真的都很難吃 然後現在很多店家還比超商的難吃"],
  ["商品偏好", "Threads", "這本來就很主觀啊，就像我覺得蚵仔超難吃，但還是一堆人很愛，我也不懂 ，反正我覺得超商綠咖喱很好吃"],
  ["商品偏好", "Threads", "65折我都會蹲豪華秘制雙拼，實在是很少出現"],
  ["商品偏好", "Threads", "還行～它友善的時候會更好吃一點"],
  ["商品偏好", "Threads", "冰心巧克力蛋糕的好吃~大推👍"],
  ["商品偏好", "Threads", "好吃😋😋😋不過建議分食😁"],
  ["商品偏好", "Threads", "昨天我買到了友善 士力架的那個閃電泡芙。。。 非常好吃"],
  ["品質與效期", "Dcard", "我記得超商便當不是所有即期都有打折 而且提前幾個小時收掉也比較好吧 現在夏天這麼熱 食物也很容易提前壞掉 提早下架總比客人吃壞肚子跑來客訴好"],
  ["品質與效期", "Dcard", "放便當的冰箱又不是密閉式冰箱= = 很容易因為外在因素影響好嗎 我也真的在超商買過還沒過期 卻有一點點酸味的便當"],
  ["品質與效期", "Dcard", "我吃微波長大的 肚子不會怎樣吧 還沒過期應該還好 只是長期吃可能真的對身體有影響 畢竟微波很多太重口味🤔️"],
  ["品質與效期", "Dcard", "看的不是微波 該看的是背面那一大串的食品添加物"],
  ["品質與效期", "Dcard", "有貼i珍食的是即期的 如果不是要買打折的話 通常會選效期比較長的 不然都花原價了還買即期品 不新鮮"],
  ["品質與效期", "Dcard", "海鮮類的就不要選"],
  ["品質與效期", "Dcard", "我覺得夏天要吃友善時光真的深思 我家附近超商 食品區是放在一進門的地方 常看到一些蛋沙拉或是生菜沙拉 狀況都不太好了"],
  ["品質與效期", "Dcard", "喝過一次酸掉的玉米湯 但因為沒買過以為是正常的風味 直到我買了第二次發現不是那麼回事...."],
  ["品質與效期", "Dcard", "我之前買全家的馬鈴薯沙拉也都是酸的 因為每次買都是酸的我以為本來就是酸的 直到有一天我不是在友善時光買才知道原來不是酸的 艸"],
  ["品質與效期", "Dcard", "我都晚上一開放就買 隔天的誰敢啊"],
  ["品質與效期", "Dcard", "還是建議能自己煮就自己煮，或是買健康餐或其他的，超商東西的鈉含量都超標，每天鈉不超過2000~2400mg都還可以"],
  ["品質與效期", "Dcard", "生菜類的我一定是弄熟才吃， 便當類的也會多微波一分鐘"],
  ["品質與效期", "PTT", "飯糰即期很難吃沒錯啦 飯很硬 但那不是壞掉啊"],
  ["品質與效期", "PTT", "看天氣，冬天我敢，其他季節不敢 XDD"],
  ["品質與效期", "PTT", "滷時蔬吧 裡面有湯湯水水的東西本來就比較危險"],
  ["品質與效期", "PTT", "飯糰通常飯都乾硬"],
  ["品質與效期", "PTT", "沙拉類不買，除非連續寒流"],
  ["品質與效期", "PTT", "有湯汁菜的便當不買 容易餿"],
  ["品質與效期", "PTT", "重鹹重油的可以買 不太會壞"],
  ["品質與效期", "PTT", "飯糰的飯絕對乾硬保證不買"],
  ["品質與效期", "PTT", "友善時光只要在期限內吃完就不應該發生這種事啊"],
  ["品質與效期", "PTT", "花91塊學會分辨什麼是壞掉的食物，應該算值得"],
  ["品質與效期", "PTT", "吃即期品的風險一定變高，尤其是你不知道整個運送上架過程"],
  ["品質與效期", "PTT", "即期之所以即期就是不是最新鮮 自己可以避開的"],
  ["品質與效期", "Threads", "蠻強的，做這個記錄。 雖然一直吃i珍食，可省下不少錢。 但是 超商這些鮮食的調味，總覺得 有點鹹…"],
  ["品質與效期", "Threads", "便利商店食物真的很難吃欸⋯⋯ 不懂大家為什麼都愛吃"],
  ["品質與效期", "Threads", "中間那個冰心，我覺得太甜"],
  ["品質與效期", "Threads", "我現在看到這些食物會跳過，營養價值太低，販售價格太高"]
];

// n：Threads、Dcard、PTT 的則數；threads：出現的討論串數；cut：扣除最長一串後的則數；k：THREADS 的欄位
const TOPICS = [
  { name: '商品偏好', kind: '購買動機', k: 5, n: [90, 86, 7], threads: 18, cut: 130, how: '直接提到或有相關概念',
    points: ['剛好遇到喜歡的口味又有折扣，會特別有成就感。', '有人明確表示，打折的如果不是自己喜歡的就不會買。', '也有人推薦特定品項，或專程尋找某一款商品。'],
    say: ['我想吃的正好有打折', '真的很想吃某個東西', '你好幸運還可以'],
    so: '部分消費者要找的是特定商品。門市還有其他即期品，不能彌補目標商品已經賣完。' },
  { name: '減少浪費', kind: '購買動機', k: 6, n: [21, 28, 3], threads: 10, cut: 36, how: '只計直接提到',
    points: ['有人用減少浪費回應「買即期品很丟臉」的想法。', '有人把減少浪費與省錢並列。', '也有人認為不浪費才是主要目的。'],
    say: ['不過就是不浪費食物', '我自己也常買', '你不是乞丐，你是'],
    so: '減少浪費除了是購買理由，也可能是一種讓購買即期品變得正當的說法。52 則中有 21 則來自同一篇 Dcard 文章，仍須由其他資料檢驗。' },
  { name: '品質與效期', kind: '購買阻礙', k: 7, n: [126, 78, 189], threads: 20, cut: 297, how: '直接提到或有相關概念',
    points: ['吃到變質或吃了不舒服。', '口感變差，例如飯糰的飯變得乾硬。', '懷疑商品上架前離開冷藏太久。', '擔心鈉含量等長期健康問題，這類留言也針對一般超商食品。'],
    say: ['飯糰通常飯都', '有湯汁菜的便當', '吃即期品的風險'],
    so: '有負面經驗的人不一定停止購買，而是避開海鮮等品項、夏天少買，或留意門市冰櫃的溫度。393 則中有 112 則來自一篇討論便當變質的 PTT 文章。' },
  { name: '撲空與資訊落差', kind: '購買阻礙', k: 8, n: [46, 65, 58], threads: 19, cut: 151, how: '只計直接提到',
    points: ['有人準時到場仍然買不到，連另一家門市也沒有。', '有人因為加班，趕不上折扣時段。', '有人看到 App 顯示有貨，從家裡趕去才發現賣完。'],
    say: ['別再說了..', '可以增加晚間', '7就算八點去'],
    so: '169 則中有 77 則同時談到庫存資訊，其餘多半只說商品賣得太快。撲空不完全是資訊問題，但查過 App 的人是依據資訊才出門的。' }
];
const ACTIONS = [
  ['再查一次地圖', '到店後重新整理，確認商品是否已經消失。', '我如果到店找不到商品，就會再刷一次地圖，看一下是不是沒有了……', 'Dcard'],
  ['自己找商品問店員', '依效期找出沒有貼標的商品，請店員刷條碼確認折扣。', '……前幾天去一間app有 現場一樣沒有我就看日期時間 拿去櫃台請他幫我刷 結果是有打折的', 'Dcard'],
  ['改去其他門市', '到附近其他門市，或另一家超商看看。', '……難怪我剛剛去全家已經沒東西了😮‍💨 準備去蹲一波7-11 誰都不能跟我搶😡', 'Threads'],
  ['排除不準的門市', '依過去的經驗判斷哪一家店比較準，等於自行補上 App 沒有提供的資訊。', '有的店家APP上有 去現場找沒 大概三次就能把這家店排除', 'PTT'],
  ['不再購買', '有人落空之後，就不再到該超商購買惜食商品。', '一個都沒剩，從此就不去7-11買I珍實了，不管原因為何', 'PTT']
];

const SERVICES = [['全家友善食光', '查詢後自行到店'], ['7-ELEVEN i珍食', '查詢後自行到店'], ['Too Good To Go', '先預訂再取貨'], ['飛比惜食', '先預訂再取貨']];
const ASPECTS = [
  { name: '商品內容', q: '出發前知道會買到什麼嗎？', a: ['地圖可查品項與庫存數量', '地圖可查品項與庫存數量', '驚喜袋；標示價值，但不承諾事先公布內容', '福袋；內容說明由商家自行撰寫，僅供參考'] },
  { name: '可得性', q: '到店時買得到嗎？', a: ['官方說明每 30 分鐘更新，以現場庫存為主。研究者 2026 年 10 月單次實測，購買後約一小時商品仍在 App 上。未查到保留機制', '官方頁未說明更新頻率，媒體報導為每 5 分鐘。地圖頁底標示更新時間，並註明以門市數量為準。未查到保留機制', '可預訂；店家一般可在取貨前 1 小時取消，必要時更晚', '店家確認後訂單才成立，並保留至領取時段截止；店家可在領取前取消'] },
  { name: '時間成本', q: '什麼時候可以去？', a: ['效期前 7 小時，自 10:00 或 17:00 起', '分為三個時段：10:00–17:00、19:00–19:59 與 20:00–翌日 03:00', '須於指定時段取貨', '須於領取時段取貨'] },
  { name: '價值判斷', q: '價格與價值怎麼呈現？', a: ['接近效期的商品 7 折', '當日到期的指定商品：10:00–17:00 與 20:00–翌日 03:00 為 65 折，19:00–19:59 為 8 折', '以預訂價格銷售，另標示商品價值', '以福袋形式銷售，內容由商家自行撰寫提供'] },
  { name: '異常處理', q: '買不到或取消時怎麼辦？', a: ['由消費者自行決定改去其他門市、改買其他商品或放棄', '由消費者自行決定改去其他門市、改買其他商品或放棄', '取消時通知，並釋出或退還款項；逾時未取仍可能收費', '取消時通知，並退還預付款；逾時未領，店家可不退款'] }
];

const WORRIES = [
  { name: '白跑一趟', info: ['剩餘數量', '更新時間', '前往時間'], how: '放在同一組，數量最醒目，並說明之後賣出的商品可能還沒扣除。', social: '169 則提到撲空與資訊落差；留言者對更新頻率的說法不一致。', base: '兩家超商的更新時間都在頁面最下方；擔心缺貨會降低到店意願（Gao & Su, 2017）。', why: '放在最醒目的位置，是因為庫存會變動，查到有貨不代表到店時還買得到。' },
  { name: '品質不能接受', info: ['到期時間', '商品類別（如海鮮）'], how: '單獨一組，不和折扣時段混在一起。', social: '393 則提到品質或效期；有人避開海鮮等特定類別。', base: '購買意願因品項而異（Pandey et al., 2024）。', why: '讓消費者依自己的標準判斷能不能接受。' },
  { name: '不是自己想買的', info: ['商品名稱'], how: '作為畫面標題，讓消費者先確認是哪一項商品。', social: '183 則提到商品偏好；有人只買自己喜歡的商品。', base: '造訪商店的目標各有不同（Moe & Fader, 2004）。', why: '有些人要找的是特定商品，門市還有其他即期品，不能彌補目標商品已經賣完。' },
  { name: '花了錢不划算', info: ['折扣後價格', '折扣時段'], how: '放在同一組。', social: '有人認為打折後仍然太貴。這個欄位沒有通過檢核，因此不列則數。', base: '價格影響購買意願（Pandey et al., 2024）。', why: '依據比其他三項弱，應視為設計假設。' }
];

const AGREE = '5 點同意程度，另有「無法判斷」';
const EFFECT = '5 點影響程度';
const PATH = [
  { name: '查看地圖', items: [['近三個月內，您是否曾查看便利商店惜食地圖上的門市或商品資訊？', '篩選題，選「有」才繼續作答'], ['近三個月，您看過哪一個地圖？', '全家友善食光、7-ELEVEN i珍食、兩個都看、記不清楚'], ['近三個月查看地圖後，最常出現哪一種結果？', '買到想買的、買了別的、沒有買到、決定不去、記不清楚']] },
  { name: '判斷資訊', items: [['近三個月查看時，我相信地圖顯示的庫存符合門市當下的狀況。', AGREE], ['即使地圖顯示有貨，我仍覺得商品可能在我抵達前售完。', AGREE], ['看完地圖後，我通常有把握決定自己要不要出發。', '5 點同意程度，另有「忘記了」']] },
  { name: '決定出發', intro: '以下因素對您決定「要不要前往門市」有多大影響？', items: [['門市有沒有我想買的商品', EFFECT], ['地圖顯示的剩餘數量', EFFECT], ['我對抵達時是否還買得到的判斷', EFFECT], ['商品的折扣幅度', EFFECT], ['前往門市需要花的時間', EFFECT], ['這家門市是否在我原本的路線上', EFFECT]] }
];

const LEVELS = ['A 現行做法', 'B 說明限制', 'C 說明可靠程度'];
const HYPOS = [
  { name: '剩餘數量', text: '剩 2 件時，消費者會比剩 8 件時更擔心撲空。', note: '比較上下兩列。', cell: (l, q) => q === 2 ? 'hi' : 'lo' },
  { name: '說明方式', text: '看到 C 的人，會比看到 A 的人更有把握做決定。', note: '比較 A 與 C 兩欄。B 用來觀察，不預設方向。', cell: l => l === 2 ? 'hi' : l === 0 ? 'lo' : '' },
  { name: '兩者一起看', text: '說明方式對撲空擔心的影響，在剩 2 件時會比剩 8 件時明顯。', note: '先看 A、B、C 在剩 2 件時差多少，再看剩 8 件時差多少，比較哪一列的差距較大。', cell: (l, q) => q === 2 ? 'hi' : 'lo' }
];

const still = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 共用：一組只能選一個的按鈕 ---------- */
function choices(id, labels, onPick, start = 0) {
  const box = $(id);
  box.innerHTML = labels.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('');
  const pick = i => {
    [...box.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    onPick(i);
  };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  pick(start);
}

/* ---------- 1 社群內容分析 ---------- */
const quote = (text, from) => `<blockquote>${text}<small>${from}</small></blockquote>`;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => n.toLocaleString('en-US');

// 30 個討論串
const MAP = [...TOPICS.map(t => [t.name, t.k]), ['庫存地圖經驗', 9]];
let mapTopic = 3, thread = 23;
function drawInfo() {
  const t = THREADS[thread];
  $('threadInfo').innerHTML = `<div><h3>${t[3]}</h3><p class="note">${t[0]}　${t[1]}　${t[2]}　納入 ${fmt(t[4])} 則</p></div>
    <dl>${MAP.map(([n, k], i) => `<div class="${i === mapTopic ? 'on' : ''}"><dt>${n}</dt><dd>${t[k]}</dd></div>`).join('')}</dl>`;
}
function drawThreads() {
  const [name, k] = MAP[mapTopic];
  const r = n => n ? Math.max(1.6, Math.sqrt(n) * .84) : 0; // 面積與則數成正比
  $('threads').innerHTML = PLATFORMS.map(p => `<div class="lane"><h3>${p}</h3><div class="cells">` + THREADS.map((t, i) => t[0] !== p ? '' :
    `<button type="button" data-t="${i}" aria-pressed="${i === thread}" aria-label="${p} ${t[1]} ${t[3]}，納入 ${t[4]} 則，${name} ${t[k]} 則">
      <svg viewBox="-42 -42 84 84" aria-hidden="true"><circle r="${r(t[4])}"/><circle class="in" r="${r(t[k])}"/></svg><span>${t[1]}</span></button>`).join('') + '</div></div>').join('');
}
choices('mapTopic', MAP.map(m => m[0]), i => { mapTopic = i; drawThreads(); drawInfo(); }, 3);
$('threads').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  thread = +b.dataset.t;
  $('threads').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  drawInfo();
});

// 四個議題
choices('topicPick', TOPICS.map(t => `<small>${t.kind}</small>${t.name}<b>${t.n[0] + t.n[1] + t.n[2]}</b>`), i => {
  const t = TOPICS[i], cat = t.name === '撲空與資訊落差' ? '買不到' : t.name;
  $('topicCard').innerHTML = `<ul class="stats"><li><b>${t.n[0] + t.n[1] + t.n[2]}</b>則（${t.how}）</li><li><b>${t.threads}</b>個討論串</li><li><b>${t.cut}</b>則，扣除最長的一串後</li></ul>
    <div class="split" aria-hidden="true">${t.n.map(v => `<i style="flex-grow:${v}"></i>`).join('')}</div>
    <p class="legend">${t.n.map((v, k) => `<span>${PLATFORMS[k]} ${v}</span>`).join('')}</p>
    <div class="cols"><div><h3>留言談到什麼</h3><ul class="plain">${t.points.map(p => `<li>${p}</li>`).join('')}</ul><p>${t.so}</p></div>
    <div>${t.say.map(s => QUOTES.find(q => q[2].startsWith(s))).map(q => quote(q[2], q[1])).join('')}
    <button type="button" class="ghost" data-wall="${cat}">看更多這類留言</button></div></div>`;
});

// 庫存地圖
const EXP = [['過時或有落差', 78], ['準確、有幫助', 29], ['好壞都有', 14], ['有提到但無法判斷', 29]];
$('exp').innerHTML = `<div class="split tall" aria-hidden="true">${EXP.map(e => `<i style="flex-grow:${e[1]}"></i>`).join('')}</div><ul>${EXP.map(e => `<li><b>${e[1]}</b>${e[0]}</li>`).join('')}</ul>`;
$('dots').innerHTML = [['顯示有，但現場沒有或較少', 66], ['顯示沒有或較少，但現場有', 6], ['其他不一致', 7], ['方向不明', 11]]
  .map(d => `<div><p><b class="big">${d[1]}</b> 則　${d[0]}</p><div class="dotbox" aria-hidden="true">${'<i></i>'.repeat(d[1])}</div></div>`).join('');

// 買不到之後
choices('actPick', ACTIONS.map(a => a[0]), i => { const a = ACTIONS[i]; $('actCard').innerHTML = `<h3>${a[0]}</h3><p>${a[1]}</p>${quote(a[2], a[3])}`; });

// 留言原句
const CATS = ['全部', ...new Set(QUOTES.map(q => q[0]))];
let wallCat = 0, wallPlat = 0, deck = [], at = 0;
const perPage = () => innerWidth < 620 ? 6 : innerWidth < 960 ? 8 : 12;
function deal() {
  if (at >= deck.length) at = 0;
  const page = deck.slice(at, at + perPage());
  at += page.length;
  $('voices').innerHTML = page.map(q => `<li>${q[2]}<small>${q[1]}　${q[0]}</small></li>`).join('');
  $('wallCount').textContent = `選錄 ${deck.length} 則，目前顯示 ${page.length} 則`;
  $('wallMore').hidden = page.length === deck.length;
}
function wall() {
  deck = shuffle(QUOTES.filter(q => (!wallCat || q[0] === CATS[wallCat]) && (!wallPlat || q[1] === PLATFORMS[wallPlat - 1])));
  at = 0; deal();
}
choices('wallTopic', CATS, i => { wallCat = i; wall(); });
choices('wallPlat', ['三個平台', ...PLATFORMS], i => { wallPlat = i; wall(); });
$('wallMore').addEventListener('click', deal);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wall]'); if (!b) return;
  $('wallPlat').children[0].click();
  $('wallTopic').children[CATS.indexOf(b.dataset.wall)].click();
  $('wallSec').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' });
});

/* ---------- 2 跨平台案例比較 ---------- */
choices('aspect', ASPECTS.map(a => a.name), i => {
  $('aspectQ').textContent = ASPECTS[i].q;
  $('cases').innerHTML = SERVICES.map((s, k) => `<div class="card"><h3><small>${s[1]}</small>${s[0]}</h3><p>${ASPECTS[i].a[k]}</p></div>`).join('');
});

/* ---------- 3 設計轉譯 ---------- */
choices('worries', WORRIES.map((w, i) => `<b>0${i + 1}</b>${w.name}`), i => {
  const w = WORRIES[i];
  $('principle').innerHTML = `<div><h3>需要的資訊</h3><ul class="tags">${w.info.map(t => `<li>${t}</li>`).join('')}</ul></div>
    <div><h3>怎麼安排</h3><p>${w.how}</p><p class="note">${w.why}</p></div>
    <div><h3>社群分析的依據</h3><p>${w.social}</p></div>
    <div><h3>案例與文獻的依據</h3><p>${w.base}</p></div>`;
});

/* ---------- 4 前期問卷 ---------- */
choices('path', PATH.map(p => `${p.name}<small>${p.items.length} 題</small>`), i => {
  const p = PATH[i];
  $('questions').innerHTML = (p.intro ? `<h3>${p.intro}</h3>` : '') + `<ul>${p.items.map(q => `<li>${q[0]}<small>${q[1]}</small></li>`).join('')}</ul>`;
});

/* ---------- 5 介面實驗 ---------- */
let level = 0, qty = 2;
function drawPhone() {
  const info = level === 0 ? '' : `<p class="info">3 分鐘前更新，之後賣出或被拿走的商品可能還沒反映</p>` +
    (level === 2 ? `<p class="info c">近 30 天有 86 位顧客回報，其中 26 位表示數量與現場不符</p>` : '');
  $('phone').innerHTML = `<div class="sk" style="width:62%"></div><div class="sk" style="width:38%"></div>
    <p class="q">剩 ${qty} 件</p>${info}
    <div class="sk"></div><div class="sk" style="width:80%"></div>
    <p class="bottom">${level === 0 ? '3 分鐘前更新，' : ''}庫存以門市實際數量為準</p>`;
}
choices('level', LEVELS, i => { level = i; drawPhone(); });
choices('qty', ['剩 2 件', '剩 8 件'], i => { qty = i ? 8 : 2; drawPhone(); });
choices('hypo', HYPOS.map((h, i) => `<b><i>H${i + 1}</i>${h.name}</b>${h.text}`), i => {
  const h = HYPOS[i];
  $('grid32').innerHTML = '<span></span><span>A 現行</span><span>B 限制</span><span>C 可靠</span>' +
    [2, 8].map(q => `<span>剩 ${q} 件</span>` + [0, 1, 2].map(l => `<div class="${h.cell(l, q)}">${'ABC'[l]}${q}</div>`).join('')).join('');
  $('hypoNote').textContent = h.note;
});

/* ---------- 進出房間 ---------- */
const NAMES = { 1: '社群內容分析', 2: '跨平台案例比較', 3: '設計轉譯', 4: '前期問卷', 5: '介面實驗', about: '關於這項研究' };
const base = location.href.split('#')[0];
let current = '', homeY = 0;
history.scrollRestoration = 'manual';

$('steps').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" data-room="${n}" class="${n > 3 ? 'p' : ''}" aria-label="${n} ${NAMES[n]}"><span>${n}</span></button>`).join('');
document.querySelectorAll('.room').forEach(el => {
  const id = el.id.slice(5), next = id === 'about' ? 1 : +id + 1;
  el.querySelector('.room-foot').innerHTML = `<div class="wrap"><button type="button" data-exit>回首頁</button>` +
    (NAMES[next] ? `<button type="button" data-room="${next}">下一個階段：${NAMES[next]}</button>` : '') + '</div>';
});

// 房間內的目錄：橫式固定在左側，直式只在內容最多的第一間顯示
document.querySelectorAll('.room').forEach(el => {
  const secs = [...el.querySelectorAll('section')];
  const toc = document.createElement('nav');
  toc.className = 'toc'; toc.setAttribute('aria-label', '本頁內容');
  toc.innerHTML = secs.map((s, i) => `<button type="button" data-i="${i}">${s.querySelector('h2').textContent}</button>`).join('');
  toc.addEventListener('click', e => { const b = e.target.closest('button'); if (b) secs[b.dataset.i].scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); });
  el.querySelector('.room-head .wrap').append(toc);
});
function spy() {
  if (!current) return;
  const el = $('room-' + current), secs = [...el.querySelectorAll('section')];
  const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let on = 0;
  secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .35) on = i; });
  if (end && scrollY > 0) on = secs.length - 1;
  el.querySelectorAll('.toc button').forEach((b, i) => {
    if (i !== on) return b.removeAttribute('aria-current');
    if (b.getAttribute('aria-current')) return;
    b.setAttribute('aria-current', 'true');
    const toc = b.parentNode;
    toc.scrollTo({ left: b.offsetLeft - toc.offsetLeft - 20, behavior: 'smooth' });
  });
}
// 手機直放：算出標題收起的高度，只留下目錄
function stick() {
  if (current !== '1') return;
  const head = document.querySelector('#room-1 .room-head'), toc = head.querySelector('.toc');
  head.style.setProperty('--stick', $('bar').offsetHeight - head.offsetHeight + toc.offsetHeight + 'px');
}
addEventListener('scroll', spy, { passive: true });
addEventListener('resize', stick);
if (document.fonts) document.fonts.ready.then(stick);

const roomFromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); return NAMES[h] ? h : ''; };
const doorOf = id => document.querySelector(`#home [data-room="${id}"]`);

function swap(to) {
  $('home').hidden = !!to;
  $('bar').hidden = !to;
  document.querySelectorAll('.room').forEach(r => { r.hidden = r.id !== 'room-' + to; });
  $('steps').querySelectorAll('button').forEach(b => b.dataset.room === to ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  document.title = (to ? NAMES[to] + '｜' : '') + '數位惜食服務的消費決策與資訊設計';
  window.scrollTo(0, to ? 0 : homeY);
  stick();
  spy();
}

function show(to) {
  const from = current;
  if (to === from) return;
  if (!from) homeY = window.scrollY;
  current = to;
  const headOf = id => document.querySelector(`#room-${id} .room-head`);
  const a = from ? headOf(from) : doorOf(to);
  const b = to ? headOf(to) : doorOf(from);
  const focus = () => (to ? document.querySelector(`#room-${to} h1`) : doorOf(from)).focus({ preventScroll: true });
  if (document.startViewTransition && !still.matches) {
    a.style.viewTransitionName = 'door';
    const t = document.startViewTransition(() => {
      a.style.viewTransitionName = '';
      swap(to);
      b.style.viewTransitionName = 'door';
      focus();
    });
    t.ready.catch(() => {}); // 連續點選時，前一個轉場會被略過
    t.finished.catch(() => {}).then(() => { a.style.viewTransitionName = b.style.viewTransitionName = ''; });
  } else {
    swap(to);
    const el = to ? $('room-' + to) : $('home');
    el.classList.add('enter');
    el.addEventListener('animationend', () => el.classList.remove('enter'), { once: true });
    focus();
  }
}

// 從首頁進房間會多一筆瀏覽紀錄；房間之間切換則取代同一筆。所以手機的「上一頁」一定回到首頁。
function enter(id) {
  if (current) history.replaceState(history.state, '', base + '#' + id);
  else history.pushState({ fromHome: true }, '', base + '#' + id);
  show(id);
}
function exit() {
  if (history.state && history.state.fromHome) history.back();
  else { history.replaceState(null, '', base); show(''); }
}
document.addEventListener('click', e => {
  const door = e.target.closest('[data-room]');
  if (door) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (door.dataset.room !== current) enter(door.dataset.room);
  } else if (e.target.closest('[data-exit]')) exit();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && current) exit(); });
window.addEventListener('popstate', () => show(roomFromHash()));

current = roomFromHash();
if (current) swap(current);

/* ---------- 展場 iPad：網址加上 ?ipad，閒置 90 秒自動回首頁最上方 ---------- */
if (new URLSearchParams(location.search).has('ipad')) {
  let timer;
  const reset = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { homeY = 0; if (current) exit(); else window.scrollTo(0, 0); }, 90000);
  };
  ['pointerdown', 'keydown', 'scroll'].forEach(t => window.addEventListener(t, reset, { passive: true }));
  reset();
}
