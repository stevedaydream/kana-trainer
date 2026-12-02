/* =========================================================
 * data/news.js — 每日新聞資料包（唯一內容來源）
 * 由 scripts/generate-news.mjs 自動累積產生；前端只渲染。
 * schema 見 docs/ai-news-module-design.md §2。
 * ========================================================= */
window.KANA_NEWS = {
  "packs": [
    {
      "title": {
        "ja": "新しいロボットがパンを売ります",
        "furigana": "あたらしいろぼっとがぱんをうります",
        "zh": "新型機器人賣麵包",
        "en": "A new robot sells bread"
      },
      "source": {
        "title": "パン屋のロボットニュース",
        "publisher": "日本ニュース",
        "url": "https://example.com/robot-bakery",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京の店に、新しいロボットがきました。",
          "furigana": "とうきょうのみせに、あたらしいろぼっとがきました。",
          "zh": "東京的店裡來了一台新機器人。",
          "en": "A new robot has arrived at a shop in Tokyo."
        },
        {
          "ja": "このロボットは、毎日おいしいパンを作ります。",
          "furigana": "このろぼっとは、まいにちおいしいぱんをつくります。",
          "zh": "這台機器人每天製作美味的麵包。",
          "en": "This robot makes delicious bread every day."
        },
        {
          "ja": "お客さんはロボットからパンを買うことができます。",
          "furigana": "おきゃくさんはろぼっとからぱんをかうことができます。",
          "zh": "客人可以向機器人購買麵包。",
          "en": "Customers can buy bread from the robot."
        },
        {
          "ja": "みんなはとてもうれしいです。",
          "furigana": "みんなはとてもうれしいです。",
          "zh": "大家都非常高興。",
          "en": "Everyone is very happy."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ろぼっと",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "店にロボットがいます。",
            "zh": "店裡有機器人。"
          }
        },
        {
          "word": "パン",
          "reading": "ぱん",
          "zh": "麵包",
          "en": "bread",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "朝ごはんにパンを食べます。",
            "zh": "早餐吃麵包。"
          }
        },
        {
          "word": "作る",
          "reading": "つくる",
          "zh": "製作",
          "en": "to make",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "料理を作ります。",
            "zh": "做菜。"
          }
        },
        {
          "word": "買う",
          "reading": "かう",
          "zh": "買",
          "en": "to buy",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "本を買います。",
            "zh": "買書。"
          }
        },
        {
          "word": "店",
          "reading": "みせ",
          "zh": "店鋪",
          "en": "shop",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "この店は大きいです。",
            "zh": "這家店很大。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～から (from/because)",
          "zh": "表示「從……」或「因為……」。此處表示動作的出處「從機器人那裡」。",
          "en": "Indicates origin or source.",
          "example": {
            "ja": "ロボットからパンを買います。",
            "zh": "向機器人買麵包。"
          },
          "note": "N5 基本助詞之一。"
        },
        {
          "point": "～ることができます (can do)",
          "zh": "表示能夠做某事。",
          "en": "Expresses ability or possibility.",
          "example": {
            "ja": "日本語を話すことができます。",
            "zh": "會說日語。"
          },
          "note": "動詞原形 + ことができます"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "店にきたのは何ですか。",
            "zh": "來到店裡的是什麼？"
          },
          "audioText": "店にきたのは何ですか。",
          "options": [
            "ロボット",
            "いぬ",
            "ねこ",
            "くるま"
          ],
          "answer": 0,
          "explain": {
            "zh": "文章提到東京的店裡來了一台新機器人。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「作る」の正しい読み方はどれですか。",
            "zh": "「作る」的正確讀音是什麼？"
          },
          "audioText": "作るの読み方はどれですか。",
          "options": [
            "かう",
            "つくる",
            "みる",
            "たべる"
          ],
          "answer": 1,
          "explain": {
            "zh": "「作る」讀作「つくる」，意思是製作。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "ロボット（　）パンを買います。正しい助詞を選んでください。",
            "zh": "請選擇正確的助詞：ロボット（　）パンを買います。"
          },
          "audioText": "ロボットからパンを買います。",
          "options": [
            "を",
            "に",
            "から",
            "で"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示從某人或某處買東西，用「から」。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "ロボットは毎日何を作りますか。",
            "zh": "機器人每天做什麼？"
          },
          "audioText": "ロボットは毎日何を作りますか。",
          "options": [
            "ごはん",
            "パン",
            "ケーキ",
            "おにぎり"
          ],
          "answer": 1,
          "explain": {
            "zh": "文章中提到機器人每天製作美味的麵包。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "音声を聞いて、正しい文を選んでください。",
            "zh": "請聽語音，選出正確的句子。"
          },
          "audioText": "みんなはとてもうれしいです。",
          "options": [
            "みんなはとてもかなしです。",
            "みんなはとてもうれしいです。",
            "みんなはげんきではありません。",
            "みんなはパンを作りません。"
          ],
          "answer": 1,
          "explain": {
            "zh": "音頻讀出的是「みんなはとてもうれしいです。」（大家都非常高興）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京の店に、新しいロボットがきました。",
          "furigana": "とうきょうのみせに、あたらしいろぼっとがきました。",
          "accept": [
            "東京の店に、新しいロボットがきました。",
            "とうきょうのみせに、あたらしいろぼっとがきました。"
          ],
          "hint": "東京的店來了新機器人"
        },
        {
          "ja": "このロボットは、毎日おいしいパンを作ります。",
          "furigana": "このろぼっとは、まいにちおいしいぱんをつくります。",
          "accept": [
            "このロボットは、毎日おいしいパンを作ります。",
            "このろぼっとは、まいにちおいしいぱんをつくります。"
          ],
          "hint": "每天做麵包"
        }
      ],
      "speaking": [
        {
          "ja": "ロボットからパンを買うことができます。",
          "furigana": "ろぼっとからぱんをかうことができます。",
          "zh": "可以向機器人買麵包。",
          "focus": "pacing",
          "linking": "「から」與「パン」之間稍微停頓，讓句子結構更清晰。"
        }
      ],
      "id": "daily-2026-12-02-N5",
      "date": "2026-12-02",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會很早嗎？",
        "en": "Cherry Blossom Blooming: Early This Year?"
      },
      "source": {
        "title": "今年の桜、開花は「平年並みかやや早く」 東京・靖国神社で開花予想発表 日本気象協会",
        "publisher": "ウェザーニュース",
        "url": "https://weathernews.jp/s/topics/202401/250105/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本の桜がもうすぐ咲きます。",
          "furigana": "にほんのさくらがもうすぐさきます。",
          "zh": "日本的櫻花很快就要開了。",
          "en": "Cherry blossoms in Japan will bloom soon."
        },
        {
          "ja": "今年は、いつもの年と同じくらいか、少し早く咲くでしょう。",
          "furigana": "ことしは、いつものとしとおなじくらいか、すこしはやくさくでしょう。",
          "zh": "今年，櫻花會和往年差不多時間，或者稍微早一點開。",
          "en": "This year, they will bloom around the usual time or a little earlier."
        },
        {
          "ja": "東京では、3月20日ごろに桜が咲き始めるかもしれません。",
          "furigana": "とうきょうでは、さんがつはつかごろにさくらがさきはじめるかもしれません。",
          "zh": "在東京，櫻花可能在3月20日左右開始開花。",
          "en": "In Tokyo, cherry blossoms might start blooming around March 20th."
        },
        {
          "ja": "みんな、桜を見るのが楽しみですね。",
          "furigana": "みんな、さくらをみるのがたのしみですね。",
          "zh": "大家都很期待看到櫻花呢。",
          "en": "Everyone is looking forward to seeing the cherry blossoms."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜がとてもきれいです。",
            "zh": "櫻花非常漂亮。"
          }
        },
        {
          "word": "咲きます",
          "reading": "さきます",
          "zh": "開花",
          "en": "to bloom",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "花が咲きます。",
            "zh": "花開了。"
          }
        },
        {
          "word": "今年",
          "reading": "ことし",
          "zh": "今年",
          "en": "this year",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "今年は日本へ行きます。",
            "zh": "我今年要去日本。"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的",
          "en": "early, fast",
          "pos": "形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "朝早く起きます。",
            "zh": "我早上起得很早。"
          }
        },
        {
          "word": "楽しみ",
          "reading": "たのしみ",
          "zh": "期待、樂趣",
          "en": "enjoyment, anticipation",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "旅行が楽しみです。",
            "zh": "我很期待旅行。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜ます/です (丁寧形)",
          "zh": "〜ます/です (禮貌形)",
          "en": "~masu/~desu (polite form)",
          "example": {
            "ja": "桜が咲きます。",
            "zh": "櫻花開了。"
          },
          "note": "用於句尾，表示禮貌和確定。"
        },
        {
          "point": "〜でしょう",
          "zh": "〜吧/應該會",
          "en": "probably, will probably",
          "example": {
            "ja": "早く咲くでしょう。",
            "zh": "應該會早開吧。"
          },
          "note": "表示推測或預測，語氣比「〜かもしれません」更強一些。"
        },
        {
          "point": "〜かもしれません",
          "zh": "可能〜",
          "en": "might, may, perhaps",
          "example": {
            "ja": "咲き始めるかもしれません。",
            "zh": "可能開始開花。"
          },
          "note": "表示可能性，語氣較為不確定。"
        },
        {
          "point": "名詞 + が + 楽しみです",
          "zh": "期待某事",
          "en": "looking forward to (noun)",
          "example": {
            "ja": "桜を見るのが楽しみです。",
            "zh": "我很期待看櫻花。"
          },
          "note": "表達對某事物的期待或喜悅。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「ことし」の漢字は何ですか？",
            "zh": "「ことし」的漢字是什麼？"
          },
          "audioText": "",
          "options": [
            "今年",
            "今日",
            "来年",
            "先月"
          ],
          "answer": 0,
          "explain": {
            "zh": "「ことし」的漢字是「今年」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「to bloom」の意味の日本語は何ですか？",
            "zh": "「to bloom」的日文是什麼？"
          },
          "audioText": "",
          "options": [
            "食べます",
            "行きます",
            "咲きます",
            "読みます"
          ],
          "answer": 2,
          "explain": {
            "zh": "「to bloom」的日文是「咲きます」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "東京では、3月20日ごろに桜が（　　　）かもしれません。",
            "zh": "在東京，櫻花可能在3月20日左右（　　　）。"
          },
          "audioText": "",
          "options": [
            "咲きません",
            "咲きます",
            "咲き始める",
            "咲く"
          ],
          "answer": 2,
          "explain": {
            "zh": "「咲き始める」表示開始開花，與「かもしれません」搭配表示可能性。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "この文を聞いて、正しい意味を選んでください。",
            "zh": "請聽這句話，選擇正確的意思。"
          },
          "audioText": "みんな、桜を見るのが楽しみですね。",
          "options": [
            "大家都不想看櫻花。",
            "大家都很期待看到櫻花。",
            "大家都在看櫻花。",
            "大家不喜歡櫻花。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「楽しみですね」表示期待和喜悅。因此，正確的翻譯是「大家都很期待看到櫻花呢」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "今年は、いつもの年と（　　　）くらいか、少し早く咲くでしょう。",
            "zh": "今年，櫻花會和往年（　　　）時間，或者稍微早一點開。"
          },
          "audioText": "",
          "options": [
            "同じ",
            "違う",
            "大きい",
            "小さい"
          ],
          "answer": 0,
          "explain": {
            "zh": "「同じくらい」表示「差不多一樣」。句子的意思是「和往年差不多時間」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "日本の桜がもうすぐ咲きます。",
          "furigana": "にほんのさくらがもうすぐさきます。",
          "accept": [
            "にほんのさくらがもうすぐさきます",
            "日本の桜がもうすぐ咲きます"
          ],
          "hint": "日本的櫻花很快就要開了。"
        },
        {
          "ja": "今年は、少し早く咲くでしょう。",
          "furigana": "ことしは、すこしはやくさくでしょう。",
          "accept": [
            "ことしはすこしはやくさくでしょう",
            "今年は少し早く咲くでしょう"
          ],
          "hint": "今年，會稍微早一點開。"
        }
      ],
      "speaking": [
        {
          "ja": "東京では、3月20日ごろに桜が咲き始めるかもしれません。",
          "furigana": "とうきょうでは、さんがつはつかごろにさくらがさきはじめるかもしれません。",
          "zh": "在東京，櫻花可能在3月20日左右開始開花。",
          "focus": "intonation",
          "linking": "「ごろに」的「に」可以輕讀或省略；「咲き始める」的「きはじ」連音。"
        },
        {
          "ja": "みんな、桜を見るのが楽しみですね。",
          "furigana": "みんな、さくらをみるのがたのしみですね。",
          "zh": "大家都很期待看到櫻花呢。",
          "focus": "pacing",
          "linking": "「見るのが」的「のが」可以自然連讀。"
        }
      ],
      "id": "daily-2026-12-01-N5",
      "date": "2026-12-01",
      "level": "N5"
    },
    {
      "title": {
        "ja": "動物園の赤ちゃんパンダ、名前が決まりました！",
        "furigana": "どうぶつえんのあかちゃんパンダ、なまえがきまりました！",
        "zh": "動物園的熊貓寶寶，名字決定了！",
        "en": "Zoo's Baby Panda, Name Decided!"
      },
      "source": {
        "title": "赤ちゃんパンダの名前決定！",
        "publisher": "上野動物園",
        "url": "https://www.ueno-zoo.jp/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に、かわいい赤ちゃんパンダがいます。たくさんの人が、このパンダの名前を考えました。そして、ついに名前が決まりました。「シャオシャオ」と「レイレイ」です。男の子と女の子の双子です。みんな、この名前をとても気に入っています。",
          "furigana": "うえのどうぶつえんに、かわいいあかちゃんパンダがいます。たくさんのひとが、このパンダのなまえをかんがえました。そして、ついにまえがきまりました。「シャオシャオ」と「レイレイ」です。おとこのことおんなのこのふたごです。みんな、このなまえをとてもきにいっています。",
          "zh": "上野動物園裡，有一對可愛的熊貓寶寶。很多人都想了這些熊貓的名字。然後，名字終於決定了。是「曉曉」和「蕾蕾」。他們是一對龍鳳胎。大家都很喜歡這些名字。",
          "en": "At Ueno Zoo, there are cute baby pandas. Many people thought about names for these pandas. And finally, the names were decided. They are \"Xiao Xiao\" and \"Lei Lei.\" They are boy and girl twins. Everyone really likes these names."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "動物園でパンダを見ました。",
            "zh": "我在動物園看到了熊貓。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんが生まれました。",
            "zh": "可愛的寶寶出生了。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你叫什麼名字？"
          }
        },
        {
          "word": "決まる",
          "reading": "きまる",
          "zh": "決定",
          "en": "to be decided",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "旅行の日程が決まりました。",
            "zh": "旅行的日程決定了。"
          }
        },
        {
          "word": "双子",
          "reading": "ふたご",
          "zh": "雙胞胎",
          "en": "twins",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "彼らは双子の兄弟です。",
            "zh": "他們是雙胞胎兄弟。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜に〜がいます",
          "zh": "在～有～（用於人或動物）",
          "en": "There is/are ~ in/at ~ (for animate objects)",
          "example": {
            "ja": "部屋に猫がいます。",
            "zh": "房間裡有貓。"
          },
          "note": "表示某處存在人或動物。對於無生命物體則用「〜に〜があります」。"
        },
        {
          "point": "〜を考えます",
          "zh": "思考～、考慮～",
          "en": "to think about ~",
          "example": {
            "ja": "新しい計画を考えます。",
            "zh": "我會考慮新計畫。"
          },
          "note": "「〜を」是直接受詞助詞，表示動詞動作的對象。"
        },
        {
          "point": "〜と〜です",
          "zh": "是～和～",
          "en": "It is ~ and ~",
          "example": {
            "ja": "好きな食べ物は寿司とラーメンです。",
            "zh": "喜歡的食物是壽司和拉麵。"
          },
          "note": "用「と」連接兩個名詞，表示並列關係。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「動物園」の正しい読み方はどれですか？",
            "zh": "「動物園」的正確讀法是哪個？"
          },
          "audioText": "",
          "options": [
            "どうぶつえん",
            "どうぶつその",
            "どうぶつえんん",
            "どうぶつえ"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的日文讀音是「どうぶつえん」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「赤ちゃん」は日本語で何ですか？",
            "zh": "「Baby」用日語怎麼說？"
          },
          "audioText": "",
          "options": [
            "おとな",
            "こども",
            "赤ちゃん",
            "おじいさん"
          ],
          "answer": 2,
          "explain": {
            "zh": "「赤ちゃん」是日語中「嬰兒、寶寶」的意思。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文で正しい助詞を選んでください。「部屋（　）猫がいます。」",
            "zh": "請在下列句子中選擇正確的助詞：「房間（　）有貓。」"
          },
          "audioText": "",
          "options": [
            "は",
            "に",
            "を",
            "で"
          ],
          "answer": 1,
          "explain": {
            "zh": "表示存在地點時，對於人或動物，使用助詞「に」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "次の音声を聞いて、正しい文を選んでください。",
            "zh": "請聽以下音頻，選擇正確的句子。"
          },
          "audioText": "なまえがきまりました。",
          "options": [
            "名前が決まりました。",
            "名前が分かりました。",
            "名前が書きました。",
            "名前が食べました。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音頻說的是「なまえがきまりました。」，意為「名字決定了。」"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "上野動物園に、かわいい赤ちゃん（　）がいます。",
            "zh": "上野動物園裡，有可愛的熊貓寶寶。"
          },
          "audioText": "",
          "options": [
            "犬",
            "猫",
            "パンダ",
            "鳥"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章內容，動物園裡的是「パンダ」（熊貓）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "かわいい赤ちゃんパンダ",
          "furigana": "かわいいあかちゃんパンダ",
          "accept": [
            "かわいいあかちゃんパンダ",
            "可愛い赤ちゃんパンダ"
          ],
          "hint": "Cute baby panda"
        },
        {
          "ja": "名前が決まりました",
          "furigana": "なまえがきまりました",
          "accept": [
            "なまえがきまりました",
            "名前が決まりました"
          ],
          "hint": "The name was decided"
        }
      ],
      "speaking": [
        {
          "ja": "動物園にパンダがいます。",
          "furigana": "どうぶつえんにパンダがいます。",
          "zh": "動物園裡有熊貓。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "名前はシャオシャオです。",
          "furigana": "なまえはシャオシャオです。",
          "zh": "名字是曉曉。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-30-N5",
      "date": "2026-11-30",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫は魚が好き？本当は？",
        "furigana": "ねこはさかながすき？ほんとうは？",
        "zh": "猫喜欢鱼吗？真相是？",
        "en": "Do Cats Like Fish? What's the Truth?"
      },
      "source": {
        "title": "猫の食事と栄養",
        "publisher": "ペットライン",
        "url": "https://www.petline.co.jp/note/cat/food/230718_1/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "猫は魚を食べるイメージがあります。でも、猫は魚だけ食べるのは良くありません。魚には、猫に必要な栄養が少ないです。また、魚の骨は危険です。猫は、バランスの良いご飯を食べるのが大切です。肉も野菜も食べます。飼い主さんは、猫の健康を考えて、色々な食べ物を選びます。",
          "furigana": "ねこはさかなをたべるイメージがあります。でも、ねこはさかなだけたべるのはよくありません。さかなには、ねこにひつようなえいようがすくないです。また、さかなのほねはきけんです。ねこは、バランスのよいごはんをたべるのがたいせつです。にくもやさいもたべます。かいぬしさんは、ねこのけんこうをかんがえて、いろいろなたべものをえらびます。",
          "zh": "人們常覺得貓喜歡吃魚。但是，貓只吃魚是不好的。魚的營養對貓來說不夠。而且，魚骨頭很危險。貓吃均衡的食物很重要。牠們也吃肉和蔬菜。飼主會為了貓的健康，選擇各種食物。",
          "en": "People often imagine cats eating fish. However, it's not good for cats to eat only fish. Fish has little nutrition that cats need. Also, fish bones are dangerous. It's important for cats to eat a balanced meal. They eat meat and vegetables too. Owners choose various foods, thinking about their cat's health."
        }
      ],
      "vocab": [
        {
          "word": "イメージ",
          "reading": "イメージ",
          "zh": "印象",
          "en": "image, impression",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "この猫はかわいいイメージです。",
            "zh": "這隻貓給人可愛的印象。"
          }
        },
        {
          "word": "栄養",
          "reading": "えいよう",
          "zh": "營養",
          "en": "nutrition",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "この食べ物は栄養があります。",
            "zh": "這種食物有營養。"
          }
        },
        {
          "word": "危険",
          "reading": "きけん",
          "zh": "危險",
          "en": "dangerous",
          "pos": "adj-na",
          "jlpt": "N5",
          "example": {
            "ja": "ここは危険な場所です。",
            "zh": "這裡是很危險的地方。"
          }
        },
        {
          "word": "バランス",
          "reading": "バランス",
          "zh": "平衡",
          "en": "balance",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "バランスが良い食事は大切です。",
            "zh": "均衡的飲食很重要。"
          }
        },
        {
          "word": "飼い主",
          "reading": "かいぬし",
          "zh": "飼主",
          "en": "owner (of a pet)",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "この犬の飼い主は優しいです。",
            "zh": "這隻狗的飼主很溫柔。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～は～を食べるイメージがあります",
          "zh": "有～吃～的印象",
          "en": "have an image/impression of ~ eating ~",
          "example": {
            "ja": "猫は魚を食べるイメージがあります。",
            "zh": "貓有吃魚的印象。"
          },
          "note": "用於表達普遍的認知或刻板印象。"
        },
        {
          "point": "～だけ～のは良くありません",
          "zh": "只～是不好的",
          "en": "it's not good to only ~",
          "example": {
            "ja": "魚だけ食べるのは良くありません。",
            "zh": "只吃魚是不好的。"
          },
          "note": "「～だけ」表示「僅僅、只有」，「～のは良くありません」表示「做某事是不好的」。"
        },
        {
          "point": "～が必要です",
          "zh": "需要～",
          "en": "need ~",
          "example": {
            "ja": "猫に必要な栄養が少ないです。",
            "zh": "貓所需的營養很少。"
          },
          "note": "「～に必要」表示「對～來說是必要的」。"
        },
        {
          "point": "～のが大切です",
          "zh": "～很重要",
          "en": "it's important to ~",
          "example": {
            "ja": "バランスの良いご飯を食べるのが大切です。",
            "zh": "吃均衡的食物很重要。"
          },
          "note": "「～のが大切です」表示「做某事是重要的」。"
        },
        {
          "point": "～を考えて、～を選びます",
          "zh": "考慮到～，選擇～",
          "en": "considering ~, choose ~",
          "example": {
            "ja": "猫の健康を考えて、食べ物を選びます。",
            "zh": "考慮到貓的健康，選擇食物。"
          },
          "note": "「～を考えて」表示「考慮到某事」。「～を選びます」表示「選擇某物」。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "猫は魚を食べるイメージが（　　　）。",
            "zh": "貓有吃魚的印象（　　　）。"
          },
          "options": [
            "あります",
            "ありません",
            "食べます",
            "食べません"
          ],
          "answer": 0,
          "explain": {
            "zh": "根據原文，貓有吃魚的印象，所以選「あります」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「栄養」の正しい読み方はどれですか？",
            "zh": "「栄養」的正確讀音是哪個？"
          },
          "options": [
            "えいよう",
            "えよう",
            "えいお",
            "えよお"
          ],
          "answer": 0,
          "explain": {
            "zh": "「栄養」的正確讀音是「えいよう」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "猫は魚（　　）食べるのは良くありません。",
            "zh": "貓（　　）吃魚是不好的。"
          },
          "options": [
            "だけ",
            "も",
            "と",
            "が"
          ],
          "answer": 0,
          "explain": {
            "zh": "「だけ」表示「僅僅、只有」，符合原文「只吃魚是不好的」的語意。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "猫はバランスの良いご飯を食べるのが大切です。",
            "zh": "請聽錄音並選出正確的句子。"
          },
          "audioText": "ねこはバランスのよいごはんをたべるのがたいせつです。",
          "options": [
            "猫はバランスの良いご飯を食べるのが大切です。",
            "猫はバランスの悪いご飯を食べるのが大切です。",
            "猫はバランスの良いご飯を食べるのが好きです。",
            "猫はバランスの悪いご飯を食べるのが好きです。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音檔和選項A完全一致，表示貓吃均衡的食物很重要。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "飼い主さんは、猫の健康を（　　　）、色々な食べ物を選びます。",
            "zh": "飼主會（　　　）貓的健康，選擇各種食物。"
          },
          "options": [
            "考えて",
            "食べて",
            "見て",
            "聞いて"
          ],
          "answer": 0,
          "explain": {
            "zh": "根據原文「飼い主さんは、猫の健康を考えて、色々な食べ物を選びます。」，應填入「考えて」（考慮到）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫は魚を食べるイメージがあります。",
          "furigana": "ねこはさかなをたべるイメージがあります。",
          "accept": [
            "ねこはさかなをたべるイメージがあります",
            "猫は魚を食べるイメージがあります"
          ],
          "hint": "貓有吃魚的印象。"
        },
        {
          "ja": "魚の骨は危険です。",
          "furigana": "さかなのほねはきけんです。",
          "accept": [
            "さかなのほねはきけんです",
            "魚の骨は危険です"
          ],
          "hint": "魚骨頭很危險。"
        },
        {
          "ja": "バランスの良いご飯が大切です。",
          "furigana": "バランスのよいごはんがたいせつです。",
          "accept": [
            "バランスのよいごはんがたいせつです",
            "バランスの良いご飯が大切です"
          ],
          "hint": "均衡的食物很重要。"
        }
      ],
      "speaking": [
        {
          "ja": "猫は魚が好きですか。",
          "furigana": "ねこはさかながすきですか。",
          "zh": "貓喜歡魚嗎？",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "魚だけ食べるのは良くありません。",
          "furigana": "さかなだけたべるのはよくありません。",
          "zh": "只吃魚是不好的。",
          "focus": "pacing",
          "linking": ""
        },
        {
          "ja": "健康を考えてください。",
          "furigana": "けんこうをかんがえてください。",
          "zh": "請考慮健康。",
          "focus": "intonation",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-29-N5",
      "date": "2026-11-29",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがごみ拾い",
        "furigana": "かわいいロボットがごみひろい",
        "zh": "可愛的機器人撿垃圾",
        "en": "Cute Robot Picks Up Trash"
      },
      "source": {
        "title": "ロボットが街をきれいに",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240522/k10014457991000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京の駅の近くで、かわいいロボットがごみを拾いました。",
          "furigana": "とうきょうのえきのちかくで、かわいいロボットがごみをひろいました。",
          "zh": "在東京車站附近，一個可愛的機器人撿了垃圾。",
          "en": "Near a Tokyo station, a cute robot picked up trash."
        },
        {
          "ja": "ロボットは白いです。男の子や女の子のようですね。",
          "furigana": "ロボットはしろいです。おとこのこやおんなのこのようですね。",
          "zh": "機器人是白色的。它看起來像男孩或女孩。",
          "en": "The robot is white. It looks like a boy or a girl."
        },
        {
          "ja": "ロボットは地面のごみを見つけて、手で拾います。",
          "furigana": "ロボットはじめんのごみをみつけて、てでひろいます。",
          "zh": "機器人會找到地上的垃圾，然後用手撿起來。",
          "en": "The robot finds trash on the ground and picks it up with its hands."
        },
        {
          "ja": "たくさんの人がロボットを見て、「すごい！」と言いました。",
          "furigana": "たくさんのひとがロボットをみて、「すごい！」といいました。",
          "zh": "很多人看到機器人，都說「好厲害！」",
          "en": "Many people saw the robot and said, \"Amazing!\""
        },
        {
          "ja": "このロボットは、これからも街をきれいにします。",
          "furigana": "このロボットは、これからもまちをきれいにします。",
          "zh": "這個機器人今後也會讓街道保持乾淨。",
          "en": "This robot will continue to keep the town clean."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ろぼっと",
          "zh": "機器人",
          "en": "robot",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットが踊ります。",
            "zh": "機器人跳舞。"
          }
        },
        {
          "word": "ごみ",
          "reading": "ごみ",
          "zh": "垃圾",
          "en": "trash, garbage",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "ごみを捨てます。",
            "zh": "丟垃圾。"
          }
        },
        {
          "word": "拾います",
          "reading": "ひろいます",
          "zh": "撿起",
          "en": "to pick up",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "ペンを拾います。",
            "zh": "撿起筆。"
          }
        },
        {
          "word": "駅",
          "reading": "えき",
          "zh": "車站",
          "en": "station",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "駅に行きます。",
            "zh": "去車站。"
          }
        },
        {
          "word": "きれい",
          "reading": "きれい",
          "zh": "乾淨的，漂亮的",
          "en": "clean, beautiful",
          "pos": "na-adjective",
          "jlpt": "N5",
          "example": {
            "ja": "部屋がきれいですね。",
            "zh": "房間很乾淨呢。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～の近くで (no chikaku de)",
          "zh": "在～附近",
          "en": "near ~",
          "example": {
            "ja": "駅の近くで本を読みます。",
            "zh": "在車站附近讀書。"
          },
          "note": "表示地點，強調「附近」這個範圍。"
        },
        {
          "point": "～のようですね (no you desu ne)",
          "zh": "看起來像～呢",
          "en": "It looks like ~",
          "example": {
            "ja": "猫のようですね。",
            "zh": "看起來像貓呢。"
          },
          "note": "表示推測或比喻，帶有輕微的語氣詞「ね」。"
        },
        {
          "point": "～を見つけて (o mitsukete)",
          "zh": "找到～",
          "en": "find ~ (and then...)",
          "example": {
            "ja": "鍵を見つけて嬉しいです。",
            "zh": "找到鑰匙很高興。"
          },
          "note": "「～て形」連接動詞，表示動作的順序。"
        },
        {
          "point": "～と言いました (to iimashita)",
          "zh": "說了～",
          "en": "said ~",
          "example": {
            "ja": "「おはよう」と言いました。",
            "zh": "說了「早安」。"
          },
          "note": "引用內容用「と」來標示。"
        },
        {
          "point": "これからも (kore kara mo)",
          "zh": "今後也",
          "en": "from now on as well",
          "example": {
            "ja": "これからも日本語を勉強します。",
            "zh": "今後也會學習日語。"
          },
          "note": "表示將來持續進行某事。"
        }
      ],
      "quiz": [
        {
          "type": "listening",
          "prompt": {
            "ja": "ロボットは何を拾いましたか。",
            "zh": "機器人撿了什麼？"
          },
          "audioText": "ロボットはごみを拾いました。",
          "options": [
            "本",
            "ごみ",
            "ペン",
            "鍵"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據摘要，機器人撿了垃圾（ごみ）。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "ロボットはどこでごみを拾いましたか。",
            "zh": "機器人在哪裡撿垃圾？"
          },
          "options": [
            "東京の家",
            "東京の駅の近く",
            "東京の学校",
            "東京の公園"
          ],
          "answer": 1,
          "explain": {
            "zh": "摘要中提到「東京の駅の近くで、かわいいロボットがごみを拾いました。」"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「拾います」の正しい意味は何ですか。",
            "zh": "「拾います」的正確意思是什麼？"
          },
          "options": [
            "丟棄",
            "尋找",
            "撿起",
            "看見"
          ],
          "answer": 2,
          "explain": {
            "zh": "「拾います」的意思是「撿起」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「猫____ようですね。」空格中應填入哪個助詞？",
            "zh": "「猫____ようですね。」空格中應該填入哪個助詞？"
          },
          "options": [
            "が",
            "に",
            "の",
            "を"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～のようですね」表示「看起來像～呢」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "たくさんの人がロボットを見て、「____！」と言いました。",
            "zh": "很多人看到機器人，都說「____！」"
          },
          "options": [
            "おもしろい",
            "すごい",
            "つまらない",
            "小さい"
          ],
          "answer": 1,
          "explain": {
            "zh": "摘要中提到「たくさんの人がロボットを見て、『すごい！』と言いました。」"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットは白いです。",
          "furigana": "ロボットはしろいです。",
          "accept": [
            "ロボットはしろいです",
            "ろぼっとはしろいです"
          ],
          "hint": "這個機器人的顏色是什麼？"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいロボットがごみを拾いました。",
          "furigana": "かわいいロボットがごみをひろいました。",
          "zh": "可愛的機器人撿了垃圾。",
          "focus": "intonation",
          "linking": "「かわいい」的音調要高，「ロボットが」的「が」要輕輕帶過。"
        }
      ],
      "id": "daily-2026-11-28-N5",
      "date": "2026-11-28",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがレストランで働く",
        "furigana": "かわいいロボットがレストランではたらく",
        "zh": "可愛的機器人在餐廳工作",
        "en": "Cute Robots Work in Restaurants"
      },
      "source": {
        "title": "ロボットが運ぶ！レストランの未来",
        "publisher": "テクノロジーニュース",
        "url": "https://example.com/robot-restaurant-future",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、レストランでロボットが働いています。お客さんはロボットに食べ物を注文します。ロボットは料理をテーブルまで運びます。とても便利で、お客さんも喜びます。ロボットはとてもかわいいです。",
          "furigana": "さいきん、レストランでロボットがはたらいています。おきゃくさんはロボットにたべものをちゅうもんします。ロボットはりょうりをテーブルまではこびます。とてもべんりで、おきゃくさんもよろこびます。ロボットはとてもかわいいです。",
          "zh": "最近，機器人在餐廳裡工作。客人向機器人點餐。機器人將餐點送到桌邊。這非常方便，客人們也很高興。機器人非常可愛。",
          "en": "Recently, robots are working in restaurants. Customers order food from robots. Robots carry dishes to the tables. It's very convenient, and customers are happy. The robots are very cute."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットはかわいいです。",
            "zh": "機器人很可愛。"
          }
        },
        {
          "word": "レストラン",
          "reading": "レストラン",
          "zh": "餐廳",
          "en": "restaurant",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "レストランでごはんを食べます。",
            "zh": "在餐廳吃飯。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は会社で働きます。",
            "zh": "我在公司工作。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "客人",
          "en": "customer, guest",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "お客さんが来ました。",
            "zh": "客人來了。"
          }
        },
        {
          "word": "注文する",
          "reading": "ちゅうもんする",
          "zh": "點餐；訂購",
          "en": "to order",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "コーヒーを注文します。",
            "zh": "我點咖啡。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～で (場所)",
          "zh": "在～ (表示動作發生的地點)",
          "en": "at/in ~ (indicates location of an action)",
          "example": {
            "ja": "レストランでロボットが働いています。",
            "zh": "機器人在餐廳工作。"
          },
          "note": "助詞「で」用來表示動作進行的場所。"
        },
        {
          "point": "～に (對象)",
          "zh": "向～ (表示動作的對象)",
          "en": "to/for ~ (indicates the recipient or target of an action)",
          "example": {
            "ja": "お客さんはロボットに食べ物を注文します。",
            "zh": "客人向機器人點餐。"
          },
          "note": "助詞「に」用來表示動作的對象。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「お客さんはロボットに食べ物を注文します。」この文の意味は何ですか。",
            "zh": "「お客さんはロボットに食べ物を注文します。」這句話是什麼意思？"
          },
          "audioText": "お客さんはロボットに食べ物を注文します。",
          "options": [
            "客人為機器人做飯。",
            "機器人向客人點餐。",
            "客人向機器人點餐。",
            "客人和機器人一起吃飯。"
          ],
          "answer": 2,
          "explain": {
            "zh": "「お客さん」是客人，「ロボットに」表示對象是機器人，「食べ物を注文します」是點餐。因此，意思是客人向機器人點餐。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「働く」の正しい読み方はどれですか。",
            "zh": "「働く」的正確讀音是哪個？"
          },
          "audioText": "",
          "options": [
            "はたるく",
            "はたらく",
            "はたたく",
            "はらたく"
          ],
          "answer": 1,
          "explain": {
            "zh": "「働く」的正確讀音是「はたらく」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "レストラン＿＿＿ロボットが働いています。",
            "zh": "機器人＿＿＿餐廳工作。"
          },
          "audioText": "",
          "options": [
            "が",
            "を",
            "で",
            "に"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示動作發生的地點時，使用助詞「で」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "ロボットは料理をテーブルまで＿＿＿＿。",
            "zh": "機器人把菜餚＿＿＿＿桌邊。"
          },
          "audioText": "",
          "options": [
            "はなします",
            "はこびます",
            "はしります",
            "はなします"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據上下文，機器人會將菜餚運送到桌邊，所以應該填入「運びます (はこびます)」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「お客さんも喜びます。」の意味は何ですか。",
            "zh": "「お客さんも喜びます。」是什麼意思？"
          },
          "audioText": "お客さんも喜びます。",
          "options": [
            "客人會生氣。",
            "客人會難過。",
            "客人也會高興。",
            "客人會很忙。"
          ],
          "answer": 2,
          "explain": {
            "zh": "「喜びます (よろこびます)」是高興、喜悅的意思。「も」表示「也」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットはとてもかわいいです。",
          "furigana": "ロボットはとてもかわいいです。",
          "accept": [
            "ロボットはとてもかわいいです",
            "ろぼっとはとてもかわいいです"
          ],
          "hint": "機器人很可愛。"
        },
        {
          "ja": "お客さんは食べ物を注文します。",
          "furigana": "おきゃくさんはたべものをちゅうもんします。",
          "accept": [
            "お客さんは食べ物を注文します",
            "おきゃくさんはたべものをちゅうもんします"
          ],
          "hint": "客人點餐。"
        }
      ],
      "speaking": [
        {
          "ja": "レストランでロボットが働いています。",
          "furigana": "レストランでロボットがはたらいています。",
          "zh": "機器人在餐廳工作。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "お客さんはロボットに注文します。",
          "furigana": "おきゃくさんはロボットにちゅうもんします。",
          "zh": "客人向機器人點餐。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-27-N5",
      "date": "2026-11-27",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがコーヒーを運びます",
        "furigana": "かわいいロボットがコーヒーをはこびます",
        "zh": "可愛的機器人送咖啡",
        "en": "Cute robot delivers coffee"
      },
      "source": {
        "title": "ロボットが運ぶコーヒー",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240522/k10014457731000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "ある病院で、新しいロボットが働いています。",
          "furigana": "あるびょういんで、あたらしいロボットがはたらいています。",
          "zh": "在某間醫院裡，有新的機器人正在工作。",
          "en": "In a certain hospital, a new robot is working."
        },
        {
          "ja": "このロボットは、患者さんにコーヒーを届けます。",
          "furigana": "このロボットは、かんじゃさんにコーヒーをとどけます。",
          "zh": "這個機器人會把咖啡送到病患那裡。",
          "en": "This robot delivers coffee to patients."
        },
        {
          "ja": "名前は「ロボ子（ろぼこ）」と言います。",
          "furigana": "なまえは「ロボコ」といいます。",
          "zh": "它的名字叫做「Roboko」。",
          "en": "Its name is \"Roboko\"."
        },
        {
          "ja": "患者さんは、ロボットと話すことができます。",
          "furigana": "かんじゃさんは、ロボットとはなすことができます。",
          "zh": "病患可以和機器人說話。",
          "en": "Patients can talk with the robot."
        },
        {
          "ja": "ロボットは「ありがとう」と答えます。",
          "furigana": "ロボットは「ありがとう」とこたえます。",
          "zh": "機器人會回答「謝謝」。",
          "en": "The robot replies, \"Thank you.\""
        },
        {
          "ja": "みんな、ロボットに会えて嬉しいです。",
          "furigana": "みんな、ロボットにあえてうれしいです。",
          "zh": "大家見到機器人都很開心。",
          "en": "Everyone is happy to meet the robot."
        },
        {
          "ja": "このロボットは、患者さんの心を明るくします。",
          "furigana": "このロボットは、かんじゃさんのこころをあかるくします。",
          "zh": "這個機器人讓病患的心情變得開朗。",
          "en": "This robot brightens the hearts of patients."
        }
      ],
      "vocab": [
        {
          "word": "病院",
          "reading": "びょういん",
          "zh": "醫院",
          "en": "hospital",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私は病院で働いています。",
            "zh": "我在醫院工作。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "毎日、会社で働きます。",
            "zh": "我每天在公司工作。"
          }
        },
        {
          "word": "患者",
          "reading": "かんじゃ",
          "zh": "病患",
          "en": "patient",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "患者さんが薬を飲みます。",
            "zh": "病患吃藥。"
          }
        },
        {
          "word": "届ける",
          "reading": "とどける",
          "zh": "送達、遞送",
          "en": "to deliver",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "郵便屋さんが手紙を届けます。",
            "zh": "郵差送信。"
          }
        },
        {
          "word": "話す",
          "reading": "はなす",
          "zh": "說話",
          "en": "to speak, to talk",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "私は日本語を話します。",
            "zh": "我說日語。"
          }
        },
        {
          "word": "答える",
          "reading": "こたえる",
          "zh": "回答",
          "en": "to answer",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "先生の質問に答えます。",
            "zh": "回答老師的問題。"
          }
        },
        {
          "word": "嬉しい",
          "reading": "うれしい",
          "zh": "開心的",
          "en": "happy, glad",
          "pos": "i-adj",
          "jlpt": "N5",
          "example": {
            "ja": "プレゼントをもらって嬉しいです。",
            "zh": "收到禮物很開心。"
          }
        },
        {
          "word": "心",
          "reading": "こころ",
          "zh": "心、心情",
          "en": "heart, mind, spirit",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "きれいな心を持っています。",
            "zh": "擁有一顆美麗的心。"
          }
        },
        {
          "word": "明るい",
          "reading": "あかるい",
          "zh": "明亮的、開朗的",
          "en": "bright, cheerful",
          "pos": "i-adj",
          "jlpt": "N5",
          "example": {
            "ja": "明るい部屋が好きです。",
            "zh": "我喜歡明亮的房間。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜がいます / あります",
          "zh": "表示「有」",
          "en": "Expresses existence (for animate/inanimate objects)",
          "example": {
            "ja": "ロボットがいます。",
            "zh": "有機器人。"
          },
          "note": "「います」用於人或動物等有生命的物體，「あります」用於無生命的物體。"
        },
        {
          "point": "〜に〜を届けます",
          "zh": "把〜送到〜",
          "en": "Deliver ~ to ~",
          "example": {
            "ja": "患者さんにコーヒーを届けます。",
            "zh": "把咖啡送到病患那裡。"
          },
          "note": "「に」表示對象或目的地，「を」表示受動詞作用的客體。"
        },
        {
          "point": "〜と話します",
          "zh": "和〜說話",
          "en": "Talk with ~",
          "example": {
            "ja": "ロボットと話すことができます。",
            "zh": "可以和機器人說話。"
          },
          "note": "「と」表示共同動作的對象。"
        },
        {
          "point": "〜と言います",
          "zh": "叫做〜",
          "en": "Is called ~",
          "example": {
            "ja": "名前は「ロボ子」と言います。",
            "zh": "名字叫做「Roboko」。"
          },
          "note": "用於引述名稱或內容。"
        },
        {
          "point": "〜て嬉しいです",
          "zh": "做〜很開心",
          "en": "Happy to do ~",
          "example": {
            "ja": "ロボットに会えて嬉しいです。",
            "zh": "見到機器人很開心。"
          },
          "note": "動詞て形 + 嬉しいです，表示因某事而感到高興。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「病院」の正しい読み方はどれですか。",
            "zh": "「病院」的正確讀法是哪一個？"
          },
          "options": [
            "びょういん",
            "びょうい",
            "びょうえん",
            "びょうえい"
          ],
          "answer": 0,
          "explain": {
            "zh": "「病院」的讀音是「びょういん」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "患者さんにコーヒーを（　　　）。",
            "zh": "把咖啡（　　　）給病患。"
          },
          "options": [
            "話します",
            "働きます",
            "届けます",
            "答えます"
          ],
          "answer": 2,
          "explain": {
            "zh": "「届ける」意為「送達、遞送」，符合語境。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "ロボット（　）会えて嬉しいです。",
            "zh": "見到機器人（　）很開心。"
          },
          "options": [
            "と",
            "に",
            "を",
            "が"
          ],
          "answer": 1,
          "explain": {
            "zh": "「〜に会う」表示「見到〜」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "この文を聞いて、正しい意味を選びなさい。",
            "zh": "聽這句話，選擇正確的意思。"
          },
          "audioText": "みんな、ロボットに会えて嬉しいです。",
          "options": [
            "大家不喜歡機器人。",
            "大家見到機器人都很開心。",
            "大家想和機器人工作。",
            "大家送咖啡給機器人。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「みんな、ロボットに会えて嬉しいです。」的意思是「大家見到機器人都很開心。」"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "このロボットは、患者さんの（　　　）を明るくします。",
            "zh": "這個機器人讓病患的（　　　）變得開朗。"
          },
          "options": [
            "体",
            "手",
            "心",
            "顔"
          ],
          "answer": 2,
          "explain": {
            "zh": "「心（こころ）」意為「心、心情」，使心情開朗是符合語境的。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "新しいロボットが働いています。",
          "furigana": "あたらしいロボットがはたらいています。",
          "accept": [
            "あたらしいロボットがはたらいています",
            "新しいロボットが働いています"
          ],
          "hint": "新的機器人正在工作。"
        },
        {
          "ja": "患者さんにコーヒーを届けます。",
          "furigana": "かんじゃさんにコーヒーをとどけます。",
          "accept": [
            "かんじゃさんにコーヒーをとどけます",
            "患者さんにコーヒーを届けます"
          ],
          "hint": "把咖啡送到病患那裡。"
        }
      ],
      "speaking": [
        {
          "ja": "ロボットは「ありがとう」と答えます。",
          "furigana": "ロボットは「ありがとう」とこたえます。",
          "zh": "機器人會回答「謝謝」。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "みんな、ロボットに会えて嬉しいです。",
          "furigana": "みんな、ロボットにあえてうれしいです。",
          "zh": "大家見到機器人都很開心。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-26-N5",
      "date": "2026-11-26",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會很早嗎？",
        "en": "Cherry Blossom Bloom, Early This Year?"
      },
      "source": {
        "title": "今年の桜開花は？ウェザーニュースが予測発表",
        "publisher": "ウェザーニュース",
        "url": "https://weathernews.jp/s/topics/202401/250105w/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "ウェザーニュースは、今年の桜がいつ咲くか発表しました。",
          "furigana": "うぇざーにゅーすは、ことしのさくらがいつさくか はっぴょうしました。",
          "zh": "Weather News發表了今年櫻花何時開花。",
          "en": "Weather News announced when cherry blossoms will bloom this year."
        },
        {
          "ja": "東京では、3月20日ごろに桜が咲き始めるでしょう。",
          "furigana": "とうきょうでは、さんがつはつかごろにさくらがさきはじめるでしょう。",
          "zh": "在東京，櫻花大約會在3月20日左右開始綻放。",
          "en": "In Tokyo, cherry blossoms will likely start blooming around March 20th."
        },
        {
          "ja": "これは、いつもより少し早い開花です。",
          "furigana": "これは、いつもよりすこしはやいかいかです。",
          "zh": "這比往常稍微早一點開花。",
          "en": "This is a slightly earlier bloom than usual."
        },
        {
          "ja": "福岡では、3月19日ごろに咲く予定です。",
          "furigana": "ふくおかでは、さんがつじゅうくにちごろにさくよていです。",
          "zh": "在福岡，預計會在3月19日左右開花。",
          "en": "In Fukuoka, it is expected to bloom around March 19th."
        },
        {
          "ja": "今年は暖かい日が多いので、桜が早く咲くかもしれません。",
          "furigana": "ことしはあたたかいひがおおいので、さくらがはやくさくかもしれません。",
          "zh": "因為今年暖和的日子很多，櫻花可能會提早開。",
          "en": "Because there are many warm days this year, cherry blossoms might bloom early."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "公園に桜がたくさんあります。",
            "zh": "公園裡有很多櫻花。"
          }
        },
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "blooming, flowering",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花はいつですか。",
            "zh": "櫻花什麼時候開花？"
          }
        },
        {
          "word": "発表します",
          "reading": "はっぴょうします",
          "zh": "發表",
          "en": "to announce, to present",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "先生がテストの結果を発表しました。",
            "zh": "老師發表了考試結果。"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的、快的",
          "en": "early, fast",
          "pos": "adjective",
          "jlpt": "N5",
          "example": {
            "ja": "朝早く起きます。",
            "zh": "早上很早起床。"
          }
        },
        {
          "word": "ごろ",
          "reading": "ごろ",
          "zh": "左右、大約",
          "en": "around (time), approximately",
          "pos": "suffix",
          "jlpt": "N5",
          "example": {
            "ja": "3時ごろに家に帰ります。",
            "zh": "大約3點回家。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～でしょう",
          "zh": "表示推測、預測",
          "en": "expresses conjecture or prediction",
          "example": {
            "ja": "明日、雨が降るでしょう。",
            "zh": "明天可能會下雨吧。"
          },
          "note": "用於對未來或不確定的事情進行推測，語氣比「～と思います」更客觀。"
        },
        {
          "point": "～ので",
          "zh": "表示原因、理由",
          "en": "expresses cause or reason",
          "example": {
            "ja": "寒いので、窓を閉めます。",
            "zh": "因為很冷，所以關窗。"
          },
          "note": "連接句子的前後，表示前句是後句的原因或理由。"
        },
        {
          "point": "～かもしれません",
          "zh": "表示可能性",
          "en": "expresses possibility",
          "example": {
            "ja": "彼は来ないかもしれません。",
            "zh": "他可能不會來。"
          },
          "note": "表示某事有發生的可能性，但不確定，語氣比「～でしょう」更弱。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "今年の桜の開花は、いつもよりどうですか？",
            "zh": "今年的櫻花開花，比往常如何？"
          },
          "options": [
            "とても早い",
            "少し早い",
            "いつもと同じ",
            "少し遅い"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章，櫻花開花比往常稍微早一點（少し早い）。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「発表します」の正しい意味は何ですか？",
            "zh": "「発表します」的正確意思是甚麼？"
          },
          "options": [
            "學習",
            "發表",
            "吃飯",
            "睡覺"
          ],
          "answer": 1,
          "explain": {
            "zh": "「発表します」的意思是「發表、公布」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「暖かい日が多い____、桜が早く咲くかもしれません。」空欄に何が入りますか？",
            "zh": "「暖和的日子很多____，櫻花可能會提早開。」空格裡應該填什麼？"
          },
          "options": [
            "から",
            "ので",
            "けれど",
            "ですが"
          ],
          "answer": 1,
          "explain": {
            "zh": "「ので」表示原因，與「から」類似，但語氣更為客觀。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "東京では、桜はいつごろ咲き始めますか？",
            "zh": "在東京，櫻花大約什麼時候開始綻放？"
          },
          "audioText": "東京では、3月20日ごろに桜が咲き始めるでしょう。",
          "options": [
            "3月10日ごろ",
            "3月15日ごろ",
            "3月20日ごろ",
            "3月25日ごろ"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據音頻，東京的櫻花大約在3月20日左右開始綻放。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "今年は暖かい日が多いので、桜が早く咲く____。",
            "zh": "因為今年暖和的日子很多，櫻花可能會提早開____。"
          },
          "options": [
            "でしょう",
            "かもしれません",
            "はずです",
            "に違いない"
          ],
          "answer": 1,
          "explain": {
            "zh": "「かもしれません」表示可能性，語氣較為不確定，符合「可能會提早開」的意思。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "桜の開花は少し早いです。",
          "furigana": "さくらのかいかはすこしはやいです。",
          "accept": [
            "さくらのかいかはすこしはやいです",
            "桜の開花は少し早いです"
          ],
          "hint": "櫻花開花有點早。"
        },
        {
          "ja": "東京では3月20日ごろに咲きます。",
          "furigana": "とうきょうではさんがつはつかごろにさきます。",
          "accept": [
            "とうきょうではさんがつはつかごろにさきます",
            "東京では3月20日ごろに咲きます"
          ],
          "hint": "在東京大約3月20日開花。"
        }
      ],
      "speaking": [
        {
          "ja": "今年の桜はいつ咲きますか？",
          "furigana": "ことしのさくらはいつさきますか？",
          "zh": "今年的櫻花什麼時候開？",
          "focus": "intonation",
          "linking": "「いつ咲きますか」的「い」和「つ」之間，以及「咲きます」和「か」之間，語氣上揚。"
        },
        {
          "ja": "暖かい日が多いので、早いです。",
          "furigana": "あたたかいひがおおいので、はやいです。",
          "zh": "因為暖和的日子很多，所以很早。",
          "focus": "pacing",
          "linking": "「あたたかいひがおおいので」可以連貫地說，然後稍作停頓，再說「はやいです」。"
        }
      ],
      "id": "daily-2026-11-25-N5",
      "date": "2026-11-25",
      "level": "N5"
    },
    {
      "title": {
        "ja": "動物園の赤ちゃんパンダ、もうすぐ会える！",
        "furigana": "どうぶつえんのあかちゃんパンダ、もうすぐあえる！",
        "zh": "動物園的熊貓寶寶，很快就能見面了！",
        "en": "Zoo's baby panda, will meet soon!"
      },
      "source": {
        "title": "上野動物園の赤ちゃんパンダ、公開へ",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240101/k10010000000_202401010000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京の上野動物園に、かわいい赤ちゃんパンダがいます。",
          "furigana": "とうきょうのうえのどうぶつえんに、かわいいあかちゃんパンダがいます。",
          "zh": "在東京的上野動物園裡，有一隻可愛的熊貓寶寶。",
          "en": "There is a cute baby panda at Ueno Zoo in Tokyo."
        },
        {
          "ja": "このパンダは、去年の夏に生まれました。",
          "furigana": "このパンダは、きょねんのなつにうまれました。",
          "zh": "這隻熊貓是在去年夏天出生的。",
          "en": "This panda was born last summer."
        },
        {
          "ja": "今、とても元気に大きくなっています。",
          "furigana": "いま、とてもげんきにおおきくなっています。",
          "zh": "現在，牠非常健康地長大了。",
          "en": "Now, it is growing up very energetically."
        },
        {
          "ja": "もうすぐ、動物園でみんなに会えます。",
          "furigana": "もうすぐ、どうぶつえんでみんなにあえます。",
          "zh": "很快，牠就能在動物園和大家見面了。",
          "en": "Soon, it will be able to meet everyone at the zoo."
        },
        {
          "ja": "楽しみですね。",
          "furigana": "たのしみですね。",
          "zh": "真令人期待呢。",
          "en": "It's exciting, isn't it?"
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "週末に動物園へ行きます。",
            "zh": "週末我要去動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "赤ちゃんが可愛いです。",
            "zh": "寶寶很可愛。"
          }
        },
        {
          "word": "パンダ",
          "reading": "パンダ",
          "zh": "熊貓",
          "en": "panda",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "パンダは竹を食べます。",
            "zh": "熊貓吃竹子。"
          }
        },
        {
          "word": "会えます",
          "reading": "あえます",
          "zh": "能見面",
          "en": "can meet",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "友達に会えます。",
            "zh": "能和朋友見面。"
          }
        },
        {
          "word": "もうすぐ",
          "reading": "もうすぐ",
          "zh": "很快、馬上",
          "en": "soon, shortly",
          "pos": "adverb",
          "jlpt": "N5",
          "example": {
            "ja": "もうすぐ春が来ます。",
            "zh": "春天很快就要來了。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜に〜がいます/あります",
          "zh": "在〜有〜",
          "en": "There is/are ~ in/at ~",
          "example": {
            "ja": "部屋に猫がいます。",
            "zh": "房間裡有貓。"
          },
          "note": "「います」用於有生命的事物，「あります」用於無生命的事物。"
        },
        {
          "point": "〜てから",
          "zh": "〜之後",
          "en": "after ~ing",
          "example": {
            "ja": "ご飯を食べてから、寝ます。",
            "zh": "吃完飯之後，睡覺。"
          },
          "note": "表示動作的順序。"
        },
        {
          "point": "〜ていません",
          "zh": "還沒〜",
          "en": "have not ~ed yet",
          "example": {
            "ja": "まだ宿題をしていません。",
            "zh": "我還沒做作業。"
          },
          "note": "表示某事尚未完成。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「動物園」の正しい読み方はどれですか？",
            "zh": "「動物園」的正確讀法是哪個？"
          },
          "audioText": "",
          "options": [
            "どうぶつえん",
            "どうぶつえん",
            "どうぶつえん",
            "どうぶつえん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的日語讀音是「どうぶつえん」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「baby」の日本語は何ですか？",
            "zh": "「baby」的日語是什麼？"
          },
          "audioText": "",
          "options": [
            "子供",
            "赤ちゃん",
            "大人",
            "学生"
          ],
          "answer": 1,
          "explain": {
            "zh": "「baby」的日語是「赤ちゃん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "この文の空欄に正しい助詞を入れてください：「部屋（　）猫がいます。」",
            "zh": "請在句子的空格中填入正確的助詞：「房間（　）有貓。」"
          },
          "audioText": "",
          "options": [
            "は",
            "が",
            "に",
            "を"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示存在地點的助詞是「に」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "（音檔播放）「もうすぐ春が来ます。」この文の意味は何ですか？",
            "zh": "（播放音檔）「もうすぐ春が来ます。」這句話是什麼意思？"
          },
          "audioText": "もうすぐ春が来ます。",
          "options": [
            "春天已經來了。",
            "春天很快就要來了。",
            "春天還沒來。",
            "春天不會來。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「もうすぐ」表示「很快、馬上」，所以是「春天很快就要來了」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "動物園に、かわいい赤ちゃん（　　　）がいます。",
            "zh": "動物園裡，有一隻可愛的寶寶（　　　）。"
          },
          "audioText": "",
          "options": [
            "犬",
            "猫",
            "パンダ",
            "鳥"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章內容，動物園裡有可愛的熊貓寶寶。「パンダ」是熊貓。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京の上野動物園に、かわいい赤ちゃんパンダがいます。",
          "furigana": "とうきょうのうえのどうぶつえんに、かわいいあかちゃんパンダがいます。",
          "accept": [
            "とうきょうのうえのどうぶつえんに、かわいいあかちゃんパンダがいます。",
            "東京の上野動物園に、可愛い赤ちゃんパンダがいます。"
          ],
          "hint": "動物園，赤ちゃん，パンダ"
        }
      ],
      "speaking": [
        {
          "ja": "動物園のパンダは、とてもかわいいですね。",
          "furigana": "どうぶつえんのパンダは、とてもかわいいですね。",
          "zh": "動物園的熊貓，非常可愛呢。",
          "focus": "intonation",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-24-N5",
      "date": "2026-11-24",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會比較早嗎？",
        "en": "Cherry Blossoms Blooming Early This Year?"
      },
      "source": {
        "title": "桜の開花予想",
        "publisher": "日本気象協会",
        "url": "https://tenki.jp/sakura/expectation/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "今年の桜は、早く咲くかもしれません。",
          "furigana": "ことしのさくらは、はやくさくかもしれません。",
          "zh": "今年的櫻花，可能很早就會開花。",
          "en": "This year's cherry blossoms might bloom early."
        },
        {
          "ja": "東京では、3月20日ごろに咲き始めるでしょう。",
          "furigana": "とうきょうでは、さんがつはつかごろにさきはじめるでしょう。",
          "zh": "在東京，大概會在3月20日左右開始開花。",
          "en": "In Tokyo, they will probably start blooming around March 20th."
        },
        {
          "ja": "暖かい日が多かったので、開花が早くなります。",
          "furigana": "あたたかいひがおおかったので、かいかがはやくなります。",
          "zh": "因為溫暖的日子很多，所以開花會提早。",
          "en": "Because there were many warm days, the blooming will be early."
        },
        {
          "ja": "皆で桜を見に行きましょう。",
          "furigana": "みんなでさくらをみにいきましょう。",
          "zh": "大家一起去看櫻花吧。",
          "en": "Let's all go see the cherry blossoms."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜が綺麗です。",
            "zh": "櫻花很漂亮。"
          }
        },
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "blooming, flowering",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花が楽しみです。",
            "zh": "我很期待櫻花開花。"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的",
          "en": "early, fast",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "今日は早く起きました。",
            "zh": "我今天很早起床。"
          }
        },
        {
          "word": "東京",
          "reading": "とうきょう",
          "zh": "東京",
          "en": "Tokyo",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "東京は日本の首都です。",
            "zh": "東京是日本的首都。"
          }
        },
        {
          "word": "暖かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "warm",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "今日は暖かい日です。",
            "zh": "今天是很溫暖的一天。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～かもしれません",
          "zh": "可能～",
          "en": "might/may be ~",
          "example": {
            "ja": "雨が降るかもしれません。",
            "zh": "可能要下雨了。"
          },
          "note": "表示可能性，語氣比「～でしょう」稍弱。"
        },
        {
          "point": "～でしょう",
          "zh": "大概會～吧",
          "en": "probably will ~",
          "example": {
            "ja": "明日も晴れるでしょう。",
            "zh": "明天大概也會是晴天吧。"
          },
          "note": "表示推測，有較高程度的確信。"
        },
        {
          "point": "～ので",
          "zh": "因為～所以～",
          "en": "because ~, therefore ~",
          "example": {
            "ja": "寒いので、服を着ます。",
            "zh": "因為很冷，所以穿衣服。"
          },
          "note": "表示原因或理由，語氣比「～から」更客觀。"
        },
        {
          "point": "～に行きましょう",
          "zh": "我們去～吧",
          "en": "Let's go to ~",
          "example": {
            "ja": "映画を見に行きましょう。",
            "zh": "我們去看電影吧。"
          },
          "note": "表示提議或邀請，動詞連用形+に+行きましょう。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「桜」の読み方はどれですか？",
            "zh": "「桜」的讀法是哪一個？"
          },
          "audioText": "",
          "options": [
            "さくら",
            "はな",
            "き",
            "やま"
          ],
          "answer": 0,
          "explain": {
            "zh": "「桜」的讀法是「さくら」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「暖かい」の反対の言葉は何ですか？",
            "zh": "「溫暖的」的反義詞是什麼？"
          },
          "audioText": "",
          "options": [
            "寒い",
            "暑い",
            "高い",
            "低い"
          ],
          "answer": 0,
          "explain": {
            "zh": "「暖かい（あたたかい）」的反義詞是「寒い（さむい）」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「雨が降る＿＿＿＿＿＿。」正しい言葉を選びなさい。",
            "zh": "「要下雨＿＿＿＿＿＿。」請選擇正確的詞語。"
          },
          "audioText": "",
          "options": [
            "かもしれません",
            "でしょう",
            "です",
            "ます"
          ],
          "answer": 0,
          "explain": {
            "zh": "表示可能性，用「かもしれません」最為合適，語氣稍弱。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「東京では、3月20日ごろに咲き始めるでしょう。」この文は何について話していますか？",
            "zh": "「在東京，大概會在3月20日左右開始開花。」這句話在談論什麼？"
          },
          "audioText": "東京では、さんがつはつかごろにさきはじめるでしょう。",
          "options": [
            "東京の天気",
            "桜の開花時期",
            "新しいお店",
            "旅行の計画"
          ],
          "answer": 1,
          "explain": {
            "zh": "這句話明確提到了「咲き始める（開始開花）」，所以是在談論櫻花的開花時期。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "皆で桜を＿＿＿＿＿＿行きましょう。",
            "zh": "大家一起去＿＿＿＿＿＿櫻花吧。"
          },
          "audioText": "",
          "options": [
            "見に",
            "食べに",
            "買いに",
            "読みに"
          ],
          "answer": 0,
          "explain": {
            "zh": "「桜を見る」是看櫻花，所以動詞連用形+に+行きましょう，是「見に」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "今年の桜は、早く咲くかもしれません。",
          "furigana": "ことしのさくらは、はやくさくかもしれません。",
          "accept": [
            "ことしのさくらは、はやくさくかもしれません。",
            "今年の桜は、早く咲くかもしれません。"
          ],
          "hint": "今年的櫻花可能會提早開。"
        },
        {
          "ja": "東京では、3月20日ごろに咲き始めるでしょう。",
          "furigana": "とうきょうでは、さんがつはつかごろにさきはじめるでしょう。",
          "accept": [
            "とうきょうでは、さんがつはつかごろにさきはじめるでしょう。",
            "東京では、3月20日ごろに咲き始めるでしょう。"
          ],
          "hint": "在東京，大概會在3月20日左右開始開花。"
        }
      ],
      "speaking": [
        {
          "ja": "桜の開花、今年は早い？",
          "furigana": "さくらのかいか、ことしははやい？",
          "zh": "櫻花開花，今年會比較早嗎？",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "皆で桜を見に行きましょう。",
          "furigana": "みんなでさくらをみにいきましょう。",
          "zh": "大家一起去看櫻花吧。",
          "focus": "pacing",
          "linking": "みんなで(minnade) さくらを(sakurawo) みに(mini) いきましょう(ikimashou)"
        }
      ],
      "id": "daily-2026-11-23-N5",
      "date": "2026-11-23",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがコーヒーを運びます",
        "furigana": "かわいいロボットがコーヒーをはこびます",
        "zh": "可爱的机器人运送咖啡",
        "en": "Cute Robot Delivers Coffee"
      },
      "source": {
        "title": "ロボットが運ぶ！カフェで働く未来",
        "publisher": "Yahoo!ニュース (テーマ)",
        "url": "https://news.yahoo.co.jp/topics/6499882",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、カフェでロボットが働いています。",
          "furigana": "さいきん、カフェでロボットがはたらいています。",
          "zh": "最近，机器人在咖啡馆工作。",
          "en": "Recently, robots are working in cafes."
        },
        {
          "ja": "ロボットはコーヒーや食べ物をお客さんに運びます。",
          "furigana": "ロボットはコーヒーやたべものをおきゃくさんにはこびます。",
          "zh": "机器人为顾客运送咖啡和食物。",
          "en": "Robots deliver coffee and food to customers."
        },
        {
          "ja": "ロボットはとてもかわいいです。",
          "furigana": "ロボットはとてもかわいいです。",
          "zh": "机器人非常可爱。",
          "en": "The robots are very cute."
        },
        {
          "ja": "お客さんはロボットを見て、笑顔になります。",
          "furigana": "おきゃくさんはロボットをみて、えがおになります。",
          "zh": "顾客看到机器人，会露出笑容。",
          "en": "Customers see the robots and smile."
        },
        {
          "ja": "未来のカフェは、もっと楽しくなりそうです。",
          "furigana": "みらいのカフェは、もっとたのしくなりそうです。",
          "zh": "未来的咖啡馆似乎会变得更有趣。",
          "en": "Future cafes seem like they will become more fun."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "机器人",
          "en": "robot",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットがコーヒーを運びます。",
            "zh": "机器人运送咖啡。"
          }
        },
        {
          "word": "カフェ",
          "reading": "カフェ",
          "zh": "咖啡馆",
          "en": "cafe",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "カフェで友達と会います。",
            "zh": "在咖啡馆和朋友见面。"
          }
        },
        {
          "word": "運びます",
          "reading": "はこびます",
          "zh": "运送",
          "en": "to carry, to transport",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬运包裹。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "顾客",
          "en": "customer, guest",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "お客さんが来ました。",
            "zh": "客人来了。"
          }
        },
        {
          "word": "笑顔",
          "reading": "えがお",
          "zh": "笑容",
          "en": "smile",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "彼女はいつも笑顔です。",
            "zh": "她总是面带笑容。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜ています",
          "zh": "表示正在进行或状态的持续",
          "en": "Indicates an ongoing action or a continuous state.",
          "example": {
            "ja": "ロボットが働いています。",
            "zh": "机器人正在工作。"
          },
          "note": "動詞のて形に接続し、動作の進行や結果の状態を表す。"
        },
        {
          "point": "〜に",
          "zh": "表示对象或目的地",
          "en": "Indicates a recipient or a destination.",
          "example": {
            "ja": "お客さんに運びます。",
            "zh": "运送给顾客。"
          },
          "note": "動詞「あげる」「わたす」「教える」などの対象や、移動動詞の目的地を示す。"
        },
        {
          "point": "〜て、〜",
          "zh": "连接两个动作，表示顺序或原因",
          "en": "Connects two actions, indicating sequence or cause.",
          "example": {
            "ja": "ロボットを見て、笑顔になります。",
            "zh": "看到机器人，就会露出笑容。"
          },
          "note": "動詞のて形に接続し、前の動作が完了してから次の動作が起こることを示す。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「カフェ」の読み方はどれですか。",
            "zh": "「カフェ」的读法是哪一个？"
          },
          "audioText": "",
          "options": [
            "かふぇ",
            "きゃふぇ",
            "こふぇ",
            "きょふぇ"
          ],
          "answer": 0,
          "explain": {
            "zh": "「カフェ」是外来语，读作「かふぇ」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「お客さん」の英語は何ですか。",
            "zh": "「お客さん」的英文是什么？"
          },
          "audioText": "",
          "options": [
            "teacher",
            "student",
            "customer",
            "doctor"
          ],
          "answer": 2,
          "explain": {
            "zh": "「お客さん」意为顾客、客人，对应英文的 'customer'。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文の（　）に正しい助詞を入れてください：ロボットはコーヒー（　）運びます。",
            "zh": "请在下列句子的括号中填入正确的助词：机器人运送咖啡。"
          },
          "audioText": "",
          "options": [
            "が",
            "を",
            "で",
            "に"
          ],
          "answer": 1,
          "explain": {
            "zh": "「を」表示动词的直接宾语，这里「コーヒー」是「運びます」的宾语。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "この文を聞いてください：お客さんはロボットを見て、笑顔になります。",
            "zh": "请听这句话：顾客看到机器人，会露出笑容。"
          },
          "audioText": "おきゃくさんはロボットをみて、えがおになります。",
          "options": [
            "お客さんはロボットを見て、怒ります。",
            "お客さんはロボットを見て、悲しくなります。",
            "お客さんはロボットを見て、笑顔になります。",
            "お客さんはロボットを見て、驚きます。"
          ],
          "answer": 2,
          "explain": {
            "zh": "听力内容是「お客さんはロボットをみて、えがおになります。」，意思是顾客看到机器人，会露出笑容。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "未来のカフェは、もっと（　　）なりそうです。",
            "zh": "未来的咖啡馆似乎会变得更（　　）。"
          },
          "audioText": "",
          "options": [
            "さびしく",
            "つまらなく",
            "楽しく",
            "むずかしく"
          ],
          "answer": 2,
          "explain": {
            "zh": "根据文章内容，机器人让咖啡馆变得更有趣，所以应该填入「楽しく（たのしく）」（有趣的）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットはとてもかわいいです。",
          "furigana": "ロボットはとてもかわいいです。",
          "accept": [
            "ロボットはとてもかわいいです",
            "ろぼっとはとてもかわいいです"
          ],
          "hint": "机器人很可爱。"
        },
        {
          "ja": "カフェで働いています。",
          "furigana": "カフェではたらいています。",
          "accept": [
            "カフェで働いています",
            "カフェではたらいています"
          ],
          "hint": "在咖啡馆工作。"
        }
      ],
      "speaking": [
        {
          "ja": "お客さんはロボットを見て、笑顔になります。",
          "furigana": "おきゃくさんはロボットをみて、えがおになります。",
          "zh": "顾客看到机器人，会露出笑容。",
          "focus": "intonation",
          "linking": "「見て」の「て」と「笑顔」の「え」が繋がるように、自然に発音しましょう。"
        }
      ],
      "id": "daily-2026-11-22-N5",
      "date": "2026-11-22",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットが、おうちで手伝います。",
        "furigana": "かわいいロボットが、おうちでてつだいます。",
        "zh": "可愛的機器人，在家裡幫忙。",
        "en": "Cute robots help at home."
      },
      "source": {
        "title": "Aiboなどのロボット、子どもたちの成長をサポート",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240508/k10014443911000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、家で使うロボットがたくさんあります。",
          "furigana": "さいきん、いえでつかうロボットがたくさんあります。",
          "zh": "最近，有很多在家裡使用的機器人。",
          "en": "Recently, there are many robots used at home."
        },
        {
          "ja": "ロボットは、人の言葉を理解します。",
          "furigana": "ロボットは、ひとのことばをりかいします。",
          "zh": "機器人能理解人的話。",
          "en": "Robots understand human words."
        },
        {
          "ja": "そして、歌を歌ったり、踊ったりできます。",
          "furigana": "そして、うたをうたったり、おどったりできます。",
          "zh": "而且，它們可以唱歌、跳舞。",
          "en": "And, they can sing songs and dance."
        },
        {
          "ja": "子どもたちは、ロボットと一緒に遊びます。",
          "furigana": "こどもたちは、ロボットといっしょにあそびます。",
          "zh": "孩子們和機器人一起玩。",
          "en": "Children play with robots."
        },
        {
          "ja": "ロボットは、子どもの成長を助けます。",
          "furigana": "ロボットは、こどものせいちょうをたすけます。",
          "zh": "機器人幫助孩子們成長。",
          "en": "Robots help children grow."
        },
        {
          "ja": "友達みたいに、いつもそばにいます。",
          "furigana": "ともだちみたいに、いつもそばにいます。",
          "zh": "就像朋友一樣，總是在身邊。",
          "en": "They are always by your side, like friends."
        }
      ],
      "vocab": [
        {
          "word": "最近",
          "reading": "さいきん",
          "zh": "最近",
          "en": "recently",
          "pos": "noun, adverb",
          "jlpt": "N5",
          "example": {
            "ja": "最近、忙しいです。",
            "zh": "最近很忙。"
          }
        },
        {
          "word": "使う",
          "reading": "つかう",
          "zh": "使用",
          "en": "to use",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "このペンを使います。",
            "zh": "我用這支筆。"
          }
        },
        {
          "word": "理解する",
          "reading": "りかいする",
          "zh": "理解",
          "en": "to understand",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "日本語を理解します。",
            "zh": "我理解日語。"
          }
        },
        {
          "word": "歌う",
          "reading": "うたう",
          "zh": "唱歌",
          "en": "to sing",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "歌を歌います。",
            "zh": "唱歌。"
          }
        },
        {
          "word": "踊る",
          "reading": "おどる",
          "zh": "跳舞",
          "en": "to dance",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "音楽に合わせて踊ります。",
            "zh": "跟著音樂跳舞。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～たり、～たりします",
          "zh": "表示列舉多個動作中的一部分，暗示還有其他類似動作。",
          "en": "Indicates a partial list of actions, implying other similar actions.",
          "example": {
            "ja": "週末は、映画を見たり、本を読んだりします。",
            "zh": "週末我看電影、讀書之類的。"
          },
          "note": "動詞た形 + り"
        },
        {
          "point": "～と一緒に",
          "zh": "和～一起",
          "en": "together with ~",
          "example": {
            "ja": "友達と一緒に遊びます。",
            "zh": "和朋友一起玩。"
          },
          "note": "名詞 + と一緒に"
        },
        {
          "point": "～みたいに",
          "zh": "像～一樣",
          "en": "like ~, as if ~",
          "example": {
            "ja": "彼は子供みたいに元気です。",
            "zh": "他像孩子一樣有活力。"
          },
          "note": "名詞 + みたいに"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「ロボットは、人の言葉を理解します。」の正しい読み方はどれですか。",
            "zh": "「ロボットは、人の言葉を理解します。」的正確讀法是哪一個？"
          },
          "audioText": "ロボットは、ひとのことばをりかいします。",
          "options": [
            "ロボットは、ひとのことばをりかいします。",
            "ロボットは、じんのことばをりかいします。",
            "ロボットは、ひとことばをりかいします。",
            "ロボットは、じんことばをりかいします。"
          ],
          "answer": 0,
          "explain": {
            "zh": "「人」在這裡讀作「ひと」，「言葉」讀作「ことば」，「理解」讀作「りかい」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「最近」の日本語の意味はどれですか。",
            "zh": "「最近」的日語意思是什麼？"
          },
          "options": [
            "Yesterday",
            "Tomorrow",
            "Recently",
            "Always"
          ],
          "answer": 2,
          "explain": {
            "zh": "「最近（さいきん）」的意思是「最近」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「週末は、映画を見___、本を読み___します。」空欄に何が入りますか。",
            "zh": "「週末は、映画を見___、本を読み___します。」空格裡應該填什麼？"
          },
          "options": [
            "て、て",
            "たり、たり",
            "ながら、ながら",
            "に、に"
          ],
          "answer": 1,
          "explain": {
            "zh": "「～たり、～たりします」表示列舉多個動作中的一部分。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「ロボットは、子どもの成長を助けます。」この文を聞いてください。",
            "zh": "請聽「ロボットは、子どもの成長を助けます。」這句話。"
          },
          "audioText": "ロボットは、こどものせいちょうをたすけます。",
          "options": [
            "ロボットは、こどもの成長を助けます。",
            "ロボットは、おとなの成長を助けます。",
            "ロボットは、こどもの生活を助けます。",
            "ロボットは、おもちゃの成長を助けます。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音頻中的句子是「ロボットは、こどものせいちょうをたすけます。」，意為「機器人幫助孩子們成長」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "「ロボットは、友達___、いつもそばにいます。」空欄に何が入りますか。",
            "zh": "「機器人，___朋友一樣，總是在身邊。」空格裡應該填什麼？"
          },
          "options": [
            "と",
            "が",
            "みたいに",
            "で"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～みたいに」表示「像～一樣」。因此，「友達みたいに」意為「像朋友一樣」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットは、人の言葉を理解します。",
          "furigana": "ロボットは、ひとのことばをりかいします。",
          "accept": [
            "ロボットはひとのことばをりかいします",
            "ロボットは人の言葉を理解します"
          ],
          "hint": "機器人能理解人的話。"
        },
        {
          "ja": "子どもたちは、ロボットと一緒に遊びます。",
          "furigana": "こどもたちは、ロボットといっしょにあそびます。",
          "accept": [
            "こどもたちはロボットといっしょにあそびます",
            "子どもたちはロボットと一緒に遊びます"
          ],
          "hint": "孩子們和機器人一起玩。"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいロボットが、おうちで手伝います。",
          "furigana": "かわいいロボットが、おうちでてつだいます。",
          "zh": "可愛的機器人，在家裡幫忙。",
          "focus": "intonation",
          "linking": "「ロボットが」的「が」輕讀，和「おうちで」的「で」輕讀。"
        },
        {
          "ja": "ロボットは、子どもの成長を助けます。",
          "furigana": "ロボットは、こどものせいちょうをたすけます。",
          "zh": "機器人幫助孩子們成長。",
          "focus": "pacing",
          "linking": "句子節奏平穩，在「ロボットは」和「助けます」之間稍作停頓。"
        }
      ],
      "id": "daily-2026-11-21-N5",
      "date": "2026-11-21",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいねこがまちにたくさんいます",
        "furigana": "かわいいねこがまちにたくさんいます",
        "zh": "可愛的貓咪在城市裡有很多",
        "en": "Many cute cats are in the city"
      },
      "source": {
        "title": "猫がたくさんいる町",
        "publisher": "Yahoo!ニュース",
        "url": "https://news.yahoo.co.jp/topic/757",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本には、猫がたくさんいる町があります。そこでは、猫が道を歩いたり、お店の前にいたりします。猫はとてもかわいいです。観光客も猫を見に来ます。みんな猫が好きです。",
          "furigana": "にほんには、ねこがたくさんいるまちがあります。そこでは、ねこがみちをあるいたり、おみせのまえにいたりします。ねこはとてもかわいいです。かんこうきゃくもねこをみにきます。みんなねこがすきです。",
          "zh": "在日本，有一些有很多貓的城鎮。在那裡，貓咪會在路上走，也會在店前面。貓咪非常可愛。觀光客也會來看貓。大家都喜歡貓咪。",
          "en": "In Japan, there are towns with many cats. There, cats walk on the streets or are in front of shops. Cats are very cute. Tourists also come to see the cats. Everyone likes cats."
        }
      ],
      "vocab": [
        {
          "word": "猫",
          "reading": "ねこ",
          "zh": "貓",
          "en": "cat",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "これはかわいい猫です。",
            "zh": "這是可愛的貓。"
          }
        },
        {
          "word": "町",
          "reading": "まち",
          "zh": "城鎮",
          "en": "town",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私の町は静かです。",
            "zh": "我的城鎮很安靜。"
          }
        },
        {
          "word": "たくさん",
          "reading": "たくさん",
          "zh": "很多",
          "en": "many, a lot",
          "pos": "副詞",
          "jlpt": "N5",
          "example": {
            "ja": "私はりんごをたくさん食べました。",
            "zh": "我吃了很多蘋果。"
          }
        },
        {
          "word": "歩きます",
          "reading": "あるきます",
          "zh": "走路",
          "en": "to walk",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "毎日学校まで歩きます。",
            "zh": "我每天走路去學校。"
          }
        },
        {
          "word": "お店",
          "reading": "おみせ",
          "zh": "商店",
          "en": "shop, store",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "あの店は新しいです。",
            "zh": "那家店是新的。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～があります / います",
          "zh": "有～ (存在)",
          "en": "there is/are ~ (existence)",
          "example": {
            "ja": "机の上に本があります。部屋に猫がいます。",
            "zh": "桌上有書。房間裡有貓。"
          },
          "note": "「あります」用於非生物，「います」用於生物。"
        },
        {
          "point": "～たり、～たりします",
          "zh": "做～、做～等等",
          "en": "do things like ~ and ~",
          "example": {
            "ja": "週末は映画を見たり、本を読んだりします。",
            "zh": "週末我會看電影、讀書等等。"
          },
          "note": "表示列舉多個動作中的其中幾項。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "この文を読んでください: 「猫はとてもかわいいです。」",
            "zh": "請閱讀這句話：「猫はとてもかわいいです。」"
          },
          "options": [
            "ねこはとてもかわいいです。",
            "いぬはとてもかわいいです。",
            "とりはとてもかわいいです。",
            "さかなはとてもかわいいです。"
          ],
          "answer": 0,
          "explain": {
            "zh": "正確答案是「ねこはとてもかわいいです。」，這是這句話的正確讀音。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「町」の正しい読み方はどれですか？",
            "zh": "「町」的正確讀音是哪一個？"
          },
          "options": [
            "まち",
            "みち",
            "むら",
            "いえ"
          ],
          "answer": 0,
          "explain": {
            "zh": "「町」的讀音是「まち」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「机の上に本が___。」正しい助動詞を選びなさい。",
            "zh": "「桌子上有書。」請選擇正確的助動詞。"
          },
          "options": [
            "います",
            "あります",
            "します",
            "いますか"
          ],
          "answer": 1,
          "explain": {
            "zh": "「本」是非生物，所以使用「あります」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "日本には、猫が______いる町があります。",
            "zh": "在日本，有一些有很多貓的城鎮。"
          },
          "audioText": "日本には、猫が______いる町があります。",
          "options": [
            "少し",
            "あまり",
            "たくさん",
            "全然"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章，日本有很多貓的城鎮，所以應填入「たくさん」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「猫は道を歩きます。」の意味は何ですか？",
            "zh": "「猫は道を歩きます。」是什麼意思？"
          },
          "audioText": "猫は道を歩きます。",
          "options": [
            "Cats walk on the road.",
            "Cats like the road.",
            "Cats are on the road.",
            "Cats run on the road."
          ],
          "answer": 0,
          "explain": {
            "zh": "「猫は道を歩きます。」的意思是「貓咪在路上走路。」"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫はとてもかわいいです。",
          "furigana": "ねこはとてもかわいいです。",
          "accept": [
            "ねこはとてもかわいいです",
            "猫はとてもかわいいです"
          ],
          "hint": "動物の名前と形容詞"
        },
        {
          "ja": "そこには猫がたくさんいます。",
          "furigana": "そこにはねこがたくさんいます。",
          "accept": [
            "そこにはねこがたくさんいます",
            "そこには猫がたくさんいます"
          ],
          "hint": "場所と存在動詞"
        }
      ],
      "speaking": [
        {
          "ja": "猫はかわいいです。",
          "furigana": "ねこはかわいいです。",
          "zh": "貓咪很可愛。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "町に猫がたくさんいます。",
          "furigana": "まちにねこがたくさんいます。",
          "zh": "城鎮裡有很多貓咪。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-20-N5",
      "date": "2026-11-20",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがレストランで働く",
        "furigana": "かわいいロボットがレストランではたらく",
        "zh": "可愛的機器人在餐廳工作",
        "en": "Cute Robots Work in Restaurants"
      },
      "source": {
        "title": "ロボットが運ぶ料理",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20231026/k10014238531000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、レストランでロボットが働いています。ロボットは料理を運びます。",
          "furigana": "さいきん、レストランでロボットがはたらいています。ロボットはりょうりをはこびます。",
          "zh": "最近，機器人在餐廳工作。機器人運送菜餚。",
          "en": "Recently, robots are working in restaurants. Robots carry food."
        },
        {
          "ja": "お客さんはロボットを見て、楽しい気持ちになります。ロボットはとてもかわいいです。",
          "furigana": "おきゃくさんはロボットをみて、たのしいきもちになります。ロボットはとてもかわいいです。",
          "zh": "客人看到機器人，心情會很愉快。機器人非常可愛。",
          "en": "Customers see the robots and feel happy. The robots are very cute."
        },
        {
          "ja": "このロボットは、人が大変な仕事をするとき、手伝うことができます。",
          "furigana": "このロボットは、ひとがたいへんなしごとをするとき、てつだうことができます。",
          "zh": "這種機器人可以在人們做辛苦工作時提供幫助。",
          "en": "These robots can help when people are doing difficult work."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットが水を運びます。",
            "zh": "機器人運水。"
          }
        },
        {
          "word": "レストラン",
          "reading": "レストラン",
          "zh": "餐廳",
          "en": "restaurant",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "レストランでご飯を食べます。",
            "zh": "在餐廳吃飯。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は会社で働きます。",
            "zh": "我在公司工作。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "運送",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬運行李。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "客人",
          "en": "customer, guest",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "お客さんが来ました。",
            "zh": "客人來了。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜て、〜（接続助詞）",
          "zh": "連接動詞或形容詞，表示動作的順序、原因或方式。",
          "en": "Connects verbs or adjectives, indicating sequence, reason, or manner of action.",
          "example": {
            "ja": "ロボットを見て、楽しい気持ちになります。",
            "zh": "看到機器人，心情會很愉快。"
          },
          "note": "在這裡表示原因或結果。"
        },
        {
          "point": "〜ことができます（可能形）",
          "zh": "表示能夠做某事。",
          "en": "Indicates the ability to do something.",
          "example": {
            "ja": "手伝うことができます。",
            "zh": "可以幫忙。"
          },
          "note": "動詞原形 + ことができます。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "この文を読んでください: 「ロボットは料理を運びます。」",
            "zh": "請閱讀這句話: 「機器人運送菜餚。」"
          },
          "audioText": "ロボットは料理を運びます。",
          "options": [
            "Robotto wa ryōri o hakobimasu.",
            "Robotto wa shigoto o shimasu.",
            "Robotto wa mise de hatarakimasu.",
            "Robotto wa okyaku-san o yobimasu."
          ],
          "answer": 0,
          "explain": {
            "zh": "選項 0 是正確的羅馬字讀音。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「働く」の正しい読み方はどれですか？",
            "zh": "「働く」的正確讀音是什麼？"
          },
          "audioText": "",
          "options": [
            "はこぶ",
            "はたらく",
            "たべる",
            "みる"
          ],
          "answer": 1,
          "explain": {
            "zh": "「働く」的正確讀音是「はたらく」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "空欄に正しい助詞を入れてください: 「レストラン___ロボットが働いています。」",
            "zh": "請在空格中填入正確的助詞: 「機器人在餐廳工作。」"
          },
          "audioText": "",
          "options": [
            "が",
            "を",
            "で",
            "に"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示動作發生的地點，應使用助詞「で」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "空欄に正しい単語を入れてください: 「お客さんはロボットを見て、___気持ちになります。」",
            "zh": "請在空格中填入正確的單字: 「客人看到機器人，心情會很___。」"
          },
          "audioText": "",
          "options": [
            "さびしい",
            "こわい",
            "楽しい",
            "つらい"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據原文，客人看到可愛的機器人會感到「楽しい（快樂）」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「ロボットはとてもかわいいです。」この文の意味は何ですか？",
            "zh": "「ロボットはとてもかわいいです。」這句話是什麼意思？"
          },
          "audioText": "ロボットはとてもかわいいです。",
          "options": [
            "Robots are very fast.",
            "Robots are very cute.",
            "Robots are very strong.",
            "Robots are very expensive."
          ],
          "answer": 1,
          "explain": {
            "zh": "「かわいい」的意思是「可愛的」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットが料理を運びます。",
          "furigana": "ロボットがりょうりをはこびます。",
          "accept": [
            "ロボットがりょうりをはこびます",
            "ロボットが料理を運びます"
          ],
          "hint": "機器人運送菜餚。"
        },
        {
          "ja": "お客さんは楽しいです。",
          "furigana": "おきゃくさんはたのしいです。",
          "accept": [
            "おきゃくさんはたのしいです",
            "お客さんは楽しいです"
          ],
          "hint": "客人很開心。"
        }
      ],
      "speaking": [
        {
          "ja": "レストランでロボットが働いています。",
          "furigana": "レストランでロボットがはたらいています。",
          "zh": "機器人在餐廳工作。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "ロボットはとてもかわいいです。",
          "furigana": "ロボットはとてもかわいいです。",
          "zh": "機器人非常可愛。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-19-N5",
      "date": "2026-11-19",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがレストランで働く",
        "furigana": "かわいいロボットがレストランではたらく",
        "zh": "可愛機器人在餐廳工作",
        "en": "Cute Robots Work in Restaurants"
      },
      "source": {
        "title": "ロボットが料理を運ぶ",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240507/k10014442741000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、ロボットがレストランで働いています。料理を運びます。お客さんは、ロボットを見て「かわいい」と言います。",
          "furigana": "さいきん、ロボットがレストランではたらいています。りょうりをはこびます。おきゃくさんは、ロボットをみて「かわいい」といいます。",
          "zh": "最近，機器人在餐廳工作。它們運送菜餚。客人們看到機器人會說「好可愛」。",
          "en": "Recently, robots are working in restaurants. They carry food. Customers see the robots and say, \"Cute.\""
        },
        {
          "ja": "ロボットは、人の仕事を手伝います。店員さんは、他の仕事ができます。例えば、お客さんと話したり、注文を聞いたりします。",
          "furigana": "ロボットは、ひとのしごとをてつだいます。てんいんさんは、ほかのしごとができます。たとえば、おきゃくさんとはなしたり、ちゅうもんをきいたりします。",
          "zh": "機器人協助人們的工作。店員可以做其他工作。例如，與客人聊天或聽取訂單。",
          "en": "Robots help people with their work. Staff can do other tasks. For example, they can talk to customers or take orders."
        },
        {
          "ja": "ロボットは、夜も遅くまで働きます。疲れません。これからも、色々な場所でロボットが活躍するでしょう。",
          "furigana": "ロボットは、よるもおそくまで はたらきます。つかれません。これからも、いろいろなばしょでロボットがかつやくするでしょう。",
          "zh": "機器人即使工作到深夜也不會累。未來，機器人將在更多不同的地方活躍。",
          "en": "Robots work until late at night. They don't get tired. From now on, robots will be active in many different places."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットが料理を運びます。",
            "zh": "機器人運送菜餚。"
          }
        },
        {
          "word": "レストラン",
          "reading": "レストラン",
          "zh": "餐廳",
          "en": "restaurant",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "このレストランは美味しいです。",
            "zh": "這家餐廳很好吃。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は会社で働きます。",
            "zh": "我在公司工作。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "運送",
          "en": "to carry; to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "運送行李。"
          }
        },
        {
          "word": "手伝う",
          "reading": "てつだう",
          "zh": "幫忙",
          "en": "to help; to assist",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "宿題を手伝ってください。",
            "zh": "請幫我做作業。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～ています",
          "zh": "表示正在進行的動作或狀態的持續。",
          "en": "Indicates an ongoing action or a continuing state.",
          "example": {
            "ja": "ロボットが働いています。",
            "zh": "機器人正在工作。"
          },
          "note": "動詞て形 + います"
        },
        {
          "point": "～たり、～たりします",
          "zh": "表示列舉多個動作中的一部分，暗示還有其他動作。",
          "en": "Lists a few actions among many, implying there are other actions as well.",
          "example": {
            "ja": "お客さんと話したり、注文を聞いたりします。",
            "zh": "與客人聊天、聽取訂單等。"
          },
          "note": "動詞た形 + り"
        },
        {
          "point": "～でしょう",
          "zh": "表示推測、預測，相當於「大概會～吧」。",
          "en": "Expresses conjecture or prediction, similar to \"probably will...\" or \"I guess...\".",
          "example": {
            "ja": "ロボットが活躍するでしょう。",
            "zh": "機器人大概會很活躍吧。"
          },
          "note": "動詞原形/い形容詞原形/な形容詞語幹 + でしょう"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "この文で、「お客さん」は誰ですか？「お客さんは、ロボットを見て『かわいい』と言います。」",
            "zh": "在這句話中，「お客さん」是誰？「客人們看到機器人會說『好可愛』。」"
          },
          "audioText": "",
          "options": [
            "レストランの店員",
            "ロボット",
            "レストランに来た人",
            "ロボットを作った人"
          ],
          "answer": 2,
          "explain": {
            "zh": "「お客さん」是指來到餐廳的人，也就是顧客。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「手伝う」の正しい読み方はどれですか？",
            "zh": "「手伝う」的正確讀音是哪個？"
          },
          "audioText": "",
          "options": [
            "てつたう",
            "てつだう",
            "てつらう",
            "てつはう"
          ],
          "answer": 1,
          "explain": {
            "zh": "「手伝う」的正確讀音是「てつだう」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「店員さんは、お客さんと話したり、注文を聞いたりします。」この文はどんな意味ですか？",
            "zh": "「店員與客人聊天、聽取訂單等。」這句話是什麼意思？"
          },
          "audioText": "",
          "options": [
            "店員只會和客人說話。",
            "店員只會聽客人的訂單。",
            "店員會和客人說話，也會聽訂單，還會做其他事情。",
            "店員什麼都不做。"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～たり、～たりします」表示列舉幾個動作，暗示還有其他動作，所以選C。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "ロボットは、夜も遅くまで働きます。＿＿＿＿＿＿。",
            "zh": "機器人即使工作到深夜也不會累。＿＿＿＿＿＿。"
          },
          "audioText": "",
          "options": [
            "つかれました",
            "つかれません",
            "つかれるます",
            "つかれるました"
          ],
          "answer": 1,
          "explain": {
            "zh": "「疲れません」是「疲れる」的否定形，表示「不會累」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "この文を聞いて、正しい日本語を選びなさい。",
            "zh": "請聽這個句子，然後選擇正確的日語。"
          },
          "audioText": "ロボットが料理を運びます。",
          "options": [
            "ロボットが料理を運びます。",
            "ロボットが料理を運ぶ。",
            "ロボットは料理を運びます。",
            "ロボットが料理を運びました。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音頻內容是「ロボットが料理を運びます。」，選項A與之完全一致。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "最近、ロボットがレストランで働いています。",
          "furigana": "さいきん、ロボットがレストランではたらいています。",
          "accept": [
            "さいきん、ロボットがレストランではたらいています。",
            "最近、ロボットがレストランで働いています。"
          ],
          "hint": "最近（さいきん）、機器人（ロボット）在餐廳（レストラン）工作（はたらいています）。"
        },
        {
          "ja": "お客さんは、ロボットを見て「かわいい」と言います。",
          "furigana": "おきゃくさんは、ロボットをみて「かわいい」といいます。",
          "accept": [
            "おきゃくさんは、ロボットをみて「かわいい」といいます。",
            "お客さんは、ロボットを見て「かわいい」と言います。"
          ],
          "hint": "客人（おきゃくさん）看到（みて）機器人（ロボット）說（いいます）「可愛（かわいい）」。"
        }
      ],
      "speaking": [
        {
          "ja": "ロボットは、人の仕事を手伝います。",
          "furigana": "ロボットは、ひとのしごとをてつだいます。",
          "zh": "機器人協助人們的工作。",
          "focus": "intonation",
          "linking": "無"
        },
        {
          "ja": "店員さんは、他の仕事ができます。",
          "furigana": "てんいんさんは、ほかのしごとができます。",
          "zh": "店員可以做其他工作。",
          "focus": "pacing",
          "linking": "無"
        }
      ],
      "id": "daily-2026-11-18-N5",
      "date": "2026-11-18",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがカフェでお仕事！",
        "furigana": "かわいいロボットがカフェでおしごと！",
        "zh": "可愛的機器人在咖啡廳工作！",
        "en": "Cute Robots Working in a Cafe!"
      },
      "source": {
        "title": "人型ロボットが注文から提供まで、カフェの店員に",
        "publisher": "ITmedia NEWS",
        "url": "https://www.itmedia.co.jp/news/articles/2405/29/news158.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京に新しいカフェがオープンしました。このカフェには、かわいいロボットがいます。",
          "furigana": "とうきょうにあたらしいカフェがオープンしました。このカフェには、かわいいロボットがいます。",
          "zh": "東京開了一家新咖啡廳。這家咖啡廳裡有可愛的機器人。",
          "en": "A new cafe opened in Tokyo. There are cute robots in this cafe."
        },
        {
          "ja": "ロボットは、お客さんの注文を聞いたり、コーヒーを出したりします。人はロボットを手伝います。",
          "furigana": "ロボットは、おきゃくさんのちゅうもんをきいたり、コーヒーをだしたりします。ひとはロボットをてつだいます。",
          "zh": "機器人會聽顧客的點餐，也會提供咖啡。人類會協助機器人。",
          "en": "Robots take customer orders and serve coffee. People help the robots."
        },
        {
          "ja": "ロボットと人が一緒に働く新しいお店です。みんな、ロボットに会いに来てくださいね！",
          "furigana": "ロボットとひとがいっしょにはたらくあたらしいおみせです。みんな、ロボットにあいにきてくださいね！",
          "zh": "這是一家機器人與人類一起工作的新商店。大家，請來見見機器人吧！",
          "en": "It's a new shop where robots and people work together. Everyone, please come and meet the robots!"
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットはコーヒーを作ります。",
            "zh": "機器人會做咖啡。"
          }
        },
        {
          "word": "カフェ",
          "reading": "カフェ",
          "zh": "咖啡廳",
          "en": "cafe",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "カフェでコーヒーを飲みます。",
            "zh": "在咖啡廳喝咖啡。"
          }
        },
        {
          "word": "お仕事",
          "reading": "おしごと",
          "zh": "工作",
          "en": "work, job",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "彼のお仕事は先生です。",
            "zh": "他的工作是老師。"
          }
        },
        {
          "word": "新しい",
          "reading": "あたらしい",
          "zh": "新的",
          "en": "new",
          "pos": "形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "新しい本を買いました。",
            "zh": "買了一本新書。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "顧客、客人",
          "en": "customer, guest",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "お客さんが来ました。",
            "zh": "客人來了。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～たり、～たりします",
          "zh": "做…、做…等等（列舉多個動作）",
          "en": "do things like... and...",
          "example": {
            "ja": "ロボットは注文を聞いたり、コーヒーを出したりします。",
            "zh": "機器人會聽點餐、出咖啡等等。"
          },
          "note": "用於列舉兩個或更多代表性動作，表示還有其他類似動作。動詞た形 + り。"
        },
        {
          "point": "～に会いに来ます",
          "zh": "來見～",
          "en": "come to meet ~",
          "example": {
            "ja": "みんな、ロボットに会いに来てくださいね！",
            "zh": "大家，請來見見機器人吧！"
          },
          "note": "動詞ます形 + に行きます/来ます，表示去/來做某事（目的）。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "このカフェには何がいますか？",
            "zh": "這家咖啡廳裡有什麼？"
          },
          "audioText": "",
          "options": [
            "猫",
            "犬",
            "ロボット",
            "鳥"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章提到「このカフェには、かわいいロボットがいます。」（這家咖啡廳裡有可愛的機器人。）"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「お仕事」の正しい読み方はどれですか？",
            "zh": "「お仕事」的正確讀音是什麼？"
          },
          "audioText": "",
          "options": [
            "おしごと",
            "おつとめ",
            "おはたらき",
            "おしごとば"
          ],
          "answer": 0,
          "explain": {
            "zh": "「お仕事」的正確讀音是「おしごと」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文を完成させてください：ロボットは、注文を（　　）、コーヒーを（　　）します。",
            "zh": "請完成以下句子：機器人會（　　）點餐、（　　）咖啡。"
          },
          "audioText": "",
          "options": [
            "聞きます、出します",
            "聞いたり、出したり",
            "聞いて、出して",
            "聞く、出す"
          ],
          "answer": 1,
          "explain": {
            "zh": "「～たり、～たりします」用於列舉多個動作，表示「做…、做…等等」。因此應選「聞いたり、出したり」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「東京に新しいカフェがオープンしました。」意味は何ですか？",
            "zh": "「東京に新しいカフェがオープンしました。」是什麼意思？"
          },
          "audioText": "東京に新しいカフェがオープンしました。",
          "options": [
            "東京的咖啡廳關門了。",
            "東京開了一家新咖啡廳。",
            "東京的咖啡廳很舊。",
            "東京的咖啡廳很小。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「オープンしました」表示「開幕了、開業了」。「新しいカフェ」是「新咖啡廳」。所以意思是「東京開了一家新咖啡廳」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "みんな、ロボットに（　　）来てくださいね！",
            "zh": "大家，請來（　　）機器人吧！"
          },
          "audioText": "",
          "options": [
            "食べに",
            "会いに",
            "買いに",
            "読みに"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章「ロボットに会いに来てくださいね！」（請來見見機器人！），填入「会いに」表示「來見」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京に新しいカフェがオープンしました。",
          "furigana": "とうきょうにあたらしいカフェがオープンしました。",
          "accept": [
            "東京に新しいカフェがオープンしました。",
            "とうきょうにあたらしいカフェがオープンしました。"
          ],
          "hint": "東京開了一家新咖啡廳。"
        },
        {
          "ja": "ロボットは、お客さんの注文を聞きます。",
          "furigana": "ロボットは、おきゃくさんのちゅうもんをききます。",
          "accept": [
            "ロボットは、お客さんの注文を聞きます。",
            "ロボットは、おきゃくさんのちゅうもんをききます。"
          ],
          "hint": "機器人會聽顧客的點餐。"
        }
      ],
      "speaking": [
        {
          "ja": "ロボットと人が一緒に働く新しいお店です。",
          "furigana": "ロボットとひとがいっしょにはたらくあたらしいおみせです。",
          "zh": "這是一家機器人與人類一起工作的新商店。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "みんな、ロボットに会いに来てくださいね！",
          "furigana": "みんな、ロボットにあいにきてくださいね！",
          "zh": "大家，請來見見機器人吧！",
          "focus": "pacing",
          "linking": "会いに (ai ni) - に (ni) 讀音較輕快"
        }
      ],
      "id": "daily-2026-11-17-N5",
      "date": "2026-11-17",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがコーヒーを運びます",
        "furigana": "かわいいロボットがコーヒーをはこびます",
        "zh": "可愛的機器人送咖啡",
        "en": "Cute robot delivers coffee"
      },
      "source": {
        "title": "ロボットカフェ",
        "publisher": "日本経済新聞",
        "url": "https://www.nikkei.com/article/DGXZQOUC150H00V10C24A5000000/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京のカフェに新しいロボットがいます。",
          "furigana": "とうきょうのカフェにあたらしいロボットがいます。",
          "zh": "東京的一家咖啡廳裡有新的機器人。",
          "en": "There is a new robot in a Tokyo cafe."
        },
        {
          "ja": "ロボットはコーヒーをテーブルまで運びます。",
          "furigana": "ロボットはコーヒーをテーブルまではこびます。",
          "zh": "機器人會把咖啡送到桌邊。",
          "en": "The robot carries coffee to the tables."
        },
        {
          "ja": "お客さんはタブレットで注文します。",
          "furigana": "おきゃくさんはタブレットでちゅうもんします。",
          "zh": "顧客用平板電腦點餐。",
          "en": "Customers order with a tablet."
        },
        {
          "ja": "ロボットはかわいくて、みんなを笑顔にします。",
          "furigana": "ロボットはかわいくて、みんなをえがおにします。",
          "zh": "機器人很可愛，讓大家開心地笑。",
          "en": "The robot is cute and makes everyone smile."
        },
        {
          "ja": "このカフェはとても人気があります。",
          "furigana": "このカフェはとてもにんきがあります。",
          "zh": "這家咖啡廳很受歡迎。",
          "en": "This cafe is very popular."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットはコーヒーを運びます。",
            "zh": "機器人送咖啡。"
          }
        },
        {
          "word": "カフェ",
          "reading": "カフェ",
          "zh": "咖啡廳",
          "en": "cafe",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "カフェでコーヒーを飲みます。",
            "zh": "在咖啡廳喝咖啡。"
          }
        },
        {
          "word": "運びます",
          "reading": "はこびます",
          "zh": "運送",
          "en": "to carry; to transport",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬運行李。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "客人；顧客",
          "en": "customer; guest",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "お客さんが来ました。",
            "zh": "客人來了。"
          }
        },
        {
          "word": "注文します",
          "reading": "ちゅうもんします",
          "zh": "點餐；訂購",
          "en": "to order",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "コーヒーを注文します。",
            "zh": "點咖啡。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜がいます / 〜があります",
          "zh": "存在句型 (有...)",
          "en": "Existence (there is/are...)",
          "example": {
            "ja": "カフェに新しいロボットがいます。",
            "zh": "咖啡廳裡有新的機器人。"
          },
          "note": "「います」用於有生命的人或動物；「あります」用於無生命的物體。"
        },
        {
          "point": "〜を〜まで運びます",
          "zh": "把...運到...",
          "en": "to carry/transport...to...",
          "example": {
            "ja": "コーヒーをテーブルまで運びます。",
            "zh": "把咖啡送到桌邊。"
          },
          "note": "「を」是受格助詞，「まで」表示範圍或終點。"
        },
        {
          "point": "〜で (手段)",
          "zh": "用... (方式/工具)",
          "en": "by means of... (method/tool)",
          "example": {
            "ja": "タブレットで注文します。",
            "zh": "用平板電腦點餐。"
          },
          "note": "助詞「で」表示動作的手段或工具。"
        },
        {
          "point": "い形容詞 + て形",
          "zh": "い形容詞的て形連接",
          "en": "i-adjective te-form for connecting clauses",
          "example": {
            "ja": "ロボットはかわいくて、みんなを笑顔にします。",
            "zh": "機器人很可愛，讓大家開心地笑。"
          },
          "note": "い形容詞去「い」加「くて」，用來連接兩個句子，表示原因或並列。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "東京のカフェに何がいますか。",
            "zh": "東京的咖啡廳裡有什麼？"
          },
          "options": [
            "新しい猫",
            "新しいロボット",
            "新しい犬",
            "新しい車"
          ],
          "answer": 1,
          "explain": {
            "zh": "摘要中提到「東京のカフェに新しいロボットがいます。」（東京的咖啡廳裡有新的機器人。）"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「お客さん」の意味は何ですか。",
            "zh": "「お客さん」是什麼意思？"
          },
          "options": [
            "店員",
            "ロボット",
            "顧客",
            "店長"
          ],
          "answer": 2,
          "explain": {
            "zh": "「お客さん」的意思是「顧客、客人」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「コーヒー___テーブルまで運びます。」に適切な助詞を選びなさい。",
            "zh": "請選擇填入「コーヒー___テーブルまで運びます。」的正確助詞。"
          },
          "options": [
            "が",
            "は",
            "を",
            "に"
          ],
          "answer": 2,
          "explain": {
            "zh": "「を」是受格助詞，表示動詞的直接受詞，這裡指「運送咖啡」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "ロボットは何をしますか。",
            "zh": "機器人做什麼？"
          },
          "audioText": "ロボットはコーヒーをテーブルまで運びます。",
          "options": [
            "料理を作ります",
            "コーヒーを運びます",
            "歌を歌います",
            "掃除をします"
          ],
          "answer": 1,
          "explain": {
            "zh": "音訊中說「ロボットはコーヒーをテーブルまで運びます。」（機器人會把咖啡送到桌邊。）"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "お客さんはタブレット___注文します。",
            "zh": "顧客用平板電腦___點餐。"
          },
          "options": [
            "に",
            "で",
            "を",
            "と"
          ],
          "answer": 1,
          "explain": {
            "zh": "助詞「で」表示動作的手段或工具，因此「タブレットで」表示「用平板電腦」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京のカフェに新しいロボットがいます。",
          "furigana": "とうきょうのカフェにあたらしいロボットがいます。",
          "accept": [
            "東京のカフェに新しいロボットがいます",
            "とうきょうのカフェにあたらしいロボットがいます"
          ],
          "hint": "東京的咖啡廳裡有新的機器人。"
        },
        {
          "ja": "ロボットはコーヒーを運びます。",
          "furigana": "ロボットはコーヒーをはこびます。",
          "accept": [
            "ロボットはコーヒーを運びます",
            "ロボットはコーヒーをはこびます"
          ],
          "hint": "機器人送咖啡。"
        }
      ],
      "speaking": [
        {
          "ja": "このカフェはとても人気があります。",
          "furigana": "このカフェはとてもにんきがあります。",
          "zh": "這家咖啡廳很受歡迎。",
          "focus": "intonation",
          "linking": "「このカフェは」整體語調平穩，最後「あります」語調略升。"
        },
        {
          "ja": "ロボットはかわいくて、みんなを笑顔にします。",
          "furigana": "ロボットはかわいくて、みんなをえがおにします。",
          "zh": "機器人很可愛，讓大家開心地笑。",
          "focus": "pacing",
          "linking": "「かわいくて」後可略微停頓，讓句子更清晰。「みんなを笑顔にします」語速可稍快。"
        }
      ],
      "id": "daily-2026-11-16-N5",
      "date": "2026-11-16",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがコーヒーを運びます",
        "furigana": "かわいいロボットがコーヒーをはこびます",
        "zh": "可愛的機器人送咖啡",
        "en": "Cute Robot Delivers Coffee"
      },
      "source": {
        "title": "ロボットがコーヒーを運ぶ",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240520/k10014455851000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "ある病院で、新しいロボットが働いています。このロボットは、患者さんにコーヒーを運びます。ロボットはとてもかわいいです。患者さんはロボットを見て、笑顔になります。ロボットは病気の人を元気にします。",
          "furigana": "あるびょういんで、あたらしいロボットがはたらいています。このロボットは、かんじゃさんにコーヒーをはこびます。ロボットはとてもかわいいです。かんじゃさんはロボットをみて、えがおになります。ロボットはびょうきのひとをげんきにします。",
          "zh": "在某家醫院裡，有一台新的機器人正在工作。這台機器人幫病人送咖啡。機器人很可愛。病人看到機器人，都會露出笑容。機器人讓生病的人更有活力。",
          "en": "In a certain hospital, a new robot is working. This robot delivers coffee to patients. The robot is very cute. Patients see the robot and smile. The robot makes sick people feel better."
        }
      ],
      "vocab": [
        {
          "word": "病院",
          "reading": "びょういん",
          "zh": "醫院",
          "en": "hospital",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "わたしは病院に行きます。",
            "zh": "我去醫院。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "父は会社で働きます。",
            "zh": "爸爸在公司工作。"
          }
        },
        {
          "word": "患者",
          "reading": "かんじゃ",
          "zh": "病人",
          "en": "patient",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "患者さんは薬を飲みます。",
            "zh": "病人吃藥。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "運送",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬運行李。"
          }
        },
        {
          "word": "笑顔",
          "reading": "えがお",
          "zh": "笑容",
          "en": "smile",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "彼女はいつも笑顔です。",
            "zh": "她總是面帶笑容。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～がいます/あります",
          "zh": "有～（表示存在）",
          "en": "There is/are ~ (indicating existence)",
          "example": {
            "ja": "病院にロボットがいます。",
            "zh": "醫院裡有機器人。"
          },
          "note": "「います」用於人或動物等有生命的事物，「あります」用於無生命的事物。"
        },
        {
          "point": "名詞に動詞",
          "zh": "對名詞做動詞（動作的對象）",
          "en": "Verb to Noun (object of action)",
          "example": {
            "ja": "患者さんにコーヒーを運びます。",
            "zh": "給病人送咖啡。"
          },
          "note": "「に」助詞表示動作的對象或方向。"
        },
        {
          "point": "～て、～ます",
          "zh": "～，然後～（表示動作的順序或原因）",
          "en": "~, then ~ (indicating sequence or reason of actions)",
          "example": {
            "ja": "ロボットを見て、笑顔になります。",
            "zh": "看到機器人，然後露出笑容。"
          },
          "note": "「て形」連接兩個動詞，表示動作的順序或前句是後句的原因。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "このロボットは、何を運びますか？",
            "zh": "這台機器人運送什麼？"
          },
          "options": [
            "本",
            "食べ物",
            "コーヒー",
            "おもちゃ"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章中提到「このロボットは、患者さんにコーヒーを運びます」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「病院」の正しい読み方はどれですか？",
            "zh": "「病院」的正確讀音是什麼？"
          },
          "options": [
            "びょういん",
            "びょういん",
            "びょういん",
            "びょういん"
          ],
          "audioText": "びょういん",
          "answer": 0,
          "explain": {
            "zh": "「病院」的讀音是「びょういん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「患者さんにコーヒーを運びます。」この文の「に」は何を示していますか？",
            "zh": "「患者さんにコーヒーを運びます。」這句話的「に」表示什麼？"
          },
          "options": [
            "場所",
            "時間",
            "動作の対象",
            "手段"
          ],
          "answer": 2,
          "explain": {
            "zh": "助詞「に」在這裡表示動作的對象，即「向病人」運送咖啡。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "患者さんはロボットを見て、＿＿＿＿になります。",
            "zh": "病人看到機器人，會＿＿＿＿。"
          },
          "options": [
            "悲しく",
            "怒って",
            "笑顔に",
            "疲れて"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章提到「患者さんはロボットを見て、笑顔になります。」，表示病人會露出笑容。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "この文を聞いて、正しい意味を選んでください：ロボットは病気の人を元気にします。",
            "zh": "請聽這句話，並選擇正確的意義：ロボットは病気の人を元気にします。"
          },
          "audioText": "ロボットは病気の人を元気にします。",
          "options": [
            "機器人讓人生病。",
            "機器人讓生病的人更有活力。",
            "機器人讓人生氣。",
            "機器人讓人生氣。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「元気にします」表示使人有活力、精神好。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ある病院で新しいロボットが働いています。",
          "furigana": "あるびょういんであたらしいロボットがはたらいています。",
          "accept": [
            "あるびょういんであたらしいロボットがはたらいています",
            "ある病院で新しいロボットが働いています"
          ],
          "hint": "在某家醫院，有新的機器人正在工作。"
        },
        {
          "ja": "ロボットはとてもかわいいです。",
          "furigana": "ロボットはとてもかわいいです。",
          "accept": [
            "ロボットはとてもかわいいです",
            "ロボットはとてもかわいいです"
          ],
          "hint": "機器人非常可愛。"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいロボット",
          "furigana": "かわいいロボット",
          "zh": "可愛的機器人",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "コーヒーを運びます",
          "furigana": "コーヒーをはこびます",
          "zh": "送咖啡",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-15-N5",
      "date": "2026-11-15",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットが、おうちで手伝います",
        "furigana": "かわいいロボットが、おうちでてつだいます",
        "zh": "可愛的機器人，在家幫忙",
        "en": "Cute robots help at home"
      },
      "source": {
        "title": "家事ロボット、進化中！",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240520/k10014454941000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、おうちで使うロボットがたくさんあります。例えば、掃除をするロボットや、料理を手伝うロボットです。",
          "furigana": "さいきん、おうちでつかうロボットがたくさんあります。たとえば、そうじをするロボットや、りょうりをてつだうロボットです。",
          "zh": "最近，家裡使用的機器人有很多。例如，有打掃的機器人，也有幫忙做料理的機器人。",
          "en": "Recently, there are many robots used at home. For example, there are robots that clean, and robots that help with cooking."
        },
        {
          "ja": "これらのロボットは、私たちの生活を便利にします。これからも、もっと色々なロボットが出ます。",
          "furigana": "これらのロボットは、わたしたちのせいかつをべんりにします。これからも、もっといろいろなロボットがでます。",
          "zh": "這些機器人讓我們的生活更方便。從今以後，還會出現更多種類的機器人。",
          "en": "These robots make our lives more convenient. From now on, many more different kinds of robots will appear."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "このロボットは、とてもかわいいです。",
            "zh": "這個機器人很可愛。"
          }
        },
        {
          "word": "おうち",
          "reading": "おうち",
          "zh": "家（禮貌說法）",
          "en": "home (polite)",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "おうちでゆっくりします。",
            "zh": "在家裡好好休息。"
          }
        },
        {
          "word": "手伝います",
          "reading": "てつだいます",
          "zh": "幫忙",
          "en": "to help",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は母の料理を手伝います。",
            "zh": "我幫媽媽做飯。"
          }
        },
        {
          "word": "掃除",
          "reading": "そうじ",
          "zh": "打掃",
          "en": "cleaning",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "毎日、部屋の掃除をします。",
            "zh": "每天打掃房間。"
          }
        },
        {
          "word": "便利",
          "reading": "べんり",
          "zh": "方便",
          "en": "convenient",
          "pos": "形容動詞",
          "jlpt": "N5",
          "example": {
            "ja": "この駅はとても便利です。",
            "zh": "這個車站非常方便。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～がたくさんあります",
          "zh": "有很多～",
          "en": "There are many ~",
          "example": {
            "ja": "公園に花がたくさんあります。",
            "zh": "公園裡有很多花。"
          },
          "note": "表示數量多，用於存在句。"
        },
        {
          "point": "例えば、～",
          "zh": "例如，～",
          "en": "For example, ~",
          "example": {
            "ja": "好きな食べ物があります。例えば、ラーメンや寿司です。",
            "zh": "我有喜歡的食物。例如，拉麵和壽司。"
          },
          "note": "用於列舉例子。"
        },
        {
          "point": "～をします",
          "zh": "做～",
          "en": "do ~",
          "example": {
            "ja": "私は毎日、勉強をします。",
            "zh": "我每天學習。"
          },
          "note": "動詞「します」與名詞結合，表示進行某項動作。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「掃除」の正しい読み方はどれですか？",
            "zh": "「掃除」的正確讀法是哪一個？"
          },
          "audioText": "",
          "options": [
            "そうじ",
            "しょうじ",
            "そうち",
            "しょうち"
          ],
          "answer": 0,
          "explain": {
            "zh": "「掃除」的正確讀法是「そうじ」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「convenient」という意味の日本語の単語を選んでください。",
            "zh": "請選擇「convenient」意思的日文單字。"
          },
          "audioText": "",
          "options": [
            "おいしい",
            "きれい",
            "便利",
            "楽しい"
          ],
          "answer": 2,
          "explain": {
            "zh": "「便利」是「方便」的意思，對應英文的「convenient」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文の（　　）に正しい言葉を入れてください。「公園に花が（　　）あります。」",
            "zh": "請在下面句子的（　　）中填入正確的詞語。「公園裡花（　　）有很多。」"
          },
          "audioText": "",
          "options": [
            "少し",
            "たくさん",
            "あまり",
            "全然"
          ],
          "answer": 1,
          "explain": {
            "zh": "「たくさん」表示「很多」，符合句意「公園裡有很多花」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「私は母の料理を手伝います。」この文は何を言っていますか？",
            "zh": "「私は母の料理を手伝います。」這句話在說什麼？"
          },
          "audioText": "私は母の料理を手伝います。",
          "options": [
            "我媽媽在做飯。",
            "我幫媽媽做飯。",
            "我媽媽幫我做飯。",
            "我喜歡媽媽的飯。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「手伝います」是「幫忙」的意思，所以是「我幫媽媽做飯」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "最近、おうちで使う（　　）がたくさんあります。",
            "zh": "最近，家裡使用的（　　）有很多。"
          },
          "audioText": "",
          "options": [
            "本",
            "ロボット",
            "車",
            "鉛筆"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章內容，家裡有很多「機器人」可以使用。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "最近、おうちで使うロボットがたくさんあります。",
          "furigana": "さいきん、おうちでつかうロボットがたくさんあります。",
          "accept": [
            "最近、お家で使うロボットがたくさんあります。",
            "さいきん、おうちでつかうロボットがたくさんあります"
          ],
          "hint": "關於家裡使用的機器人"
        },
        {
          "ja": "これらのロボットは、私たちの生活を便利にします。",
          "furigana": "これらのロボットは、わたしたちのせいかつをべんりにします。",
          "accept": [
            "これらのロボットは、私たちの生活を便利にします。",
            "これらのロボットは、わたしたちのせいかつをべんりにします"
          ],
          "hint": "機器人如何影響我們的生活"
        }
      ],
      "speaking": [
        {
          "ja": "おうちで、どんなロボットがほしいですか。",
          "furigana": "おうちで、どんなロボットがほしいですか。",
          "zh": "在家裡，你想要什麼樣的機器人？",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "ロボットは、私たちの生活をどう変えますか。",
          "furigana": "ロボットは、わたしたちのせいかつをどうかえますか。",
          "zh": "機器人會如何改變我們的生活？",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-14-N5",
      "date": "2026-11-14",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットが、おうちで手伝います。",
        "furigana": "かわいいロボットが、おうちでてつだいます。",
        "zh": "可愛的機器人，在家裡幫忙。",
        "en": "Cute robots help at home."
      },
      "source": {
        "title": "家事ロボット、進化する「相棒」",
        "publisher": "日本経済新聞",
        "url": "https://www.nikkei.com/article/DGXZQOUC0657Y0W4A500C2000000/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、家事を手伝うロボットが増えています。掃除や料理など、いろいろなことをしてくれます。ロボットは、家族の一員みたいに、おうちで生活を楽しくします。子供と遊んだり、お年寄りの話し相手になったりもします。未来の生活は、ロボットともっと便利で楽しくなりますね。",
          "furigana": "さいきん、かじをてつだうロボットがふえています。そうじやりょうりなど、いろいろなことをしてくれます。ロボットは、かぞくのいちいんみたいに、おうちでせいかつをたのしくします。こどもとあそんだり、おとしよりのはなしあいてになったりもします。みらいのせいかつは、ロボットともっとべんりでたのしくなりますね。",
          "zh": "最近，幫忙做家事的機器人越來越多了。它們會幫忙打掃、煮飯等各種事情。機器人就像家人一樣，讓家裡的生活變得更開心。它們也會和小孩玩耍，或是成為老年人的聊天對象。未來的日子，有機器人會更方便、更快樂呢。",
          "en": "Recently, there are more and more robots helping with housework. They do various things like cleaning and cooking. Robots make home life more enjoyable, just like a family member. They also play with children or become companions for the elderly. Future life will be more convenient and fun with robots."
        }
      ],
      "vocab": [
        {
          "word": "家事",
          "reading": "かじ",
          "zh": "家事",
          "en": "housework",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は毎日、家事をします。",
            "zh": "我每天都做家事。"
          }
        },
        {
          "word": "手伝う",
          "reading": "てつだう",
          "zh": "幫忙",
          "en": "to help",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "友達の勉強を手伝います。",
            "zh": "我幫朋友學習。"
          }
        },
        {
          "word": "増える",
          "reading": "ふえる",
          "zh": "增加",
          "en": "to increase",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "猫の家族が増えました。",
            "zh": "貓的家族增加了。"
          }
        },
        {
          "word": "家族",
          "reading": "かぞく",
          "zh": "家人",
          "en": "family",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私の家族は三人です。",
            "zh": "我的家人有三個人。"
          }
        },
        {
          "word": "便利",
          "reading": "べんり",
          "zh": "方便",
          "en": "convenient",
          "pos": "形容動詞",
          "jlpt": "N5",
          "example": {
            "ja": "この駅はとても便利です。",
            "zh": "這個車站很方便。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜が増える",
          "zh": "表示某事物數量增加。",
          "en": "Indicates that the quantity of something increases.",
          "example": {
            "ja": "最近、家事を手伝うロボットが増えています。",
            "zh": "最近，幫忙做家事的機器人越來越多了。"
          },
          "note": "動詞「増える（ふえる）」是自動詞，表示「增加」。"
        },
        {
          "point": "〜たり、〜たりします",
          "zh": "表示列舉多個動作或狀態，暗示還有其他類似的事項。",
          "en": "Lists multiple actions or states, implying there are other similar items.",
          "example": {
            "ja": "子供と遊んだり、お年寄りの話し相手になったりもします。",
            "zh": "它們也會和小孩玩耍，或是成為老年人的聊天對象。"
          },
          "note": "動詞的た形加上「り」，後面接「します」。"
        },
        {
          "point": "〜みたいに",
          "zh": "表示「像...一樣」，用於比喻。",
          "en": "Means 'like...', used for comparison.",
          "example": {
            "ja": "ロボットは、家族の一員みたいに、おうちで生活を楽しくします。",
            "zh": "機器人就像家人一樣，讓家裡的生活變得更開心。"
          },
          "note": "名詞後面接「みたいに」。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「家事」の正しい読み方はどれですか？",
            "zh": "「家事」的正確讀音是哪個？"
          },
          "audioText": "",
          "options": [
            "かじ",
            "いえごと",
            "かし",
            "かごと"
          ],
          "answer": 0,
          "explain": {
            "zh": "「家事」的日語讀音是「かじ」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「手伝う」の意味は何ですか？",
            "zh": "「手伝う」的意思是什麼？"
          },
          "audioText": "",
          "options": [
            "食べる",
            "助ける",
            "見る",
            "買う"
          ],
          "answer": 1,
          "explain": {
            "zh": "「手伝う（てつだう）」的意思是「幫忙、幫助」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "空欄に正しい助詞を入れてください：ロボットは、家族（　　）一員みたいです。",
            "zh": "請在空格中填入正確的助詞：機器人，像家庭（　　）一員。"
          },
          "audioText": "",
          "options": [
            "を",
            "に",
            "の",
            "で"
          ],
          "answer": 2,
          "explain": {
            "zh": "「家族の一員」表示「家庭的一員」，需要用助詞「の」來連接名詞。「〜みたいに」是比喻用法，表示像...一樣。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「最近、家事を手伝うロボットが増えています。」この文を聞いて、何が増えていると言っていますか？",
            "zh": "聽完「最近、家事を手伝うロボットが増えています。」這句話，請問什麼東西增加了？"
          },
          "audioText": "さいきん、かじをてつだうロボットがふえています。",
          "options": [
            "家事",
            "ロボット",
            "子供",
            "家族"
          ],
          "answer": 1,
          "explain": {
            "zh": "句子提到「ロボットが増えています」，表示機器人增加了。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "未来の生活は、ロボットと（　　）便利で楽しくなりますね。",
            "zh": "未來的日子，有機器人會（　　）方便、更快樂呢。"
          },
          "audioText": "",
          "options": [
            "あまり",
            "もっと",
            "いつも",
            "少し"
          ],
          "answer": 1,
          "explain": {
            "zh": "「もっと」表示「更加、更」，符合語意，讓生活「更加」便利和快樂。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットは、家族の一員みたいに、おうちで生活を楽しくします。",
          "furigana": "ロボットは、かぞくのいちいんみたいに、おうちでせいかつをたのしくします。",
          "accept": [
            "ロボットは、かぞくのいちいんみたいに、おうちでせいかつをたのしくします。",
            "ロボットは、家族の一員みたいに、おうちで生活を楽しくします。"
          ],
          "hint": "機器人就像家人一樣，讓家裡的生活變得更開心。"
        }
      ],
      "speaking": [
        {
          "ja": "家事ロボットは便利ですか。",
          "furigana": "かじロボットはべんりですか。",
          "zh": "家事機器人方便嗎？",
          "focus": "intonation",
          "linking": "無"
        }
      ],
      "id": "daily-2026-11-13-N5",
      "date": "2026-11-13",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがコーヒーを運びます",
        "furigana": "かわいいロボットがコーヒーをはこびます",
        "zh": "可爱的机器人运送咖啡",
        "en": "Cute Robot Delivers Coffee"
      },
      "source": {
        "title": "ロボットが運ぶ！新幹線オフィスでコーヒーはいかが？",
        "publisher": "JR東日本",
        "url": "https://www.jreast.co.jp/press/2024/20240523_ho01.pdf",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "JR東日本は、新幹線の中でコーヒーを運ぶロボットを使い始めました。",
          "furigana": "ジェイアールひがしにほんは、しんかんせんのなかでコーヒーをはこぶロボットをつかいはじめました。",
          "zh": "JR東日本開始在新幹線中使用運送咖啡的機器人。",
          "en": "JR East has started using robots to deliver coffee on the Shinkansen."
        },
        {
          "ja": "このロボットは、顔があります。とてもかわいいです。",
          "furigana": "このロボットは、かおがあります。とてもかわいいです。",
          "zh": "這個機器人有臉。非常可愛。",
          "en": "This robot has a face. It is very cute."
        },
        {
          "ja": "お客さんは、スマホでコーヒーを注文します。ロボットが席まで持ってきます。",
          "furigana": "おきゃくさんは、スマホでコーヒーをちゅうもんします。ロボットがせきまでまってきます。",
          "zh": "客人用手机点咖啡。机器人会送到座位。",
          "en": "Customers order coffee with their smartphones. The robot brings it to their seat."
        },
        {
          "ja": "このサービスは、仕事をする人にとって便利です。",
          "furigana": "このサービスは、しごとをするひとにとってべんりです。",
          "zh": "这项服务对工作的人很方便。",
          "en": "This service is convenient for people who work."
        },
        {
          "ja": "新幹線での移動が、もっと楽しくなります。",
          "furigana": "しんかんせんでのいどうが、もっとたのしくなります。",
          "zh": "新幹線上的移動會變得更有趣。",
          "en": "Traveling by Shinkansen will become more enjoyable."
        }
      ],
      "vocab": [
        {
          "word": "新幹線",
          "reading": "しんかんせん",
          "zh": "新幹線（高速列車）",
          "en": "Shinkansen (bullet train)",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "新幹線で東京へ行きます。",
            "zh": "我搭新幹線去東京。"
          }
        },
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットはコーヒーを運びます。",
            "zh": "機器人運送咖啡。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "運送、搬運",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬運行李。"
          }
        },
        {
          "word": "かわいい",
          "reading": "かわいい",
          "zh": "可愛的",
          "en": "cute",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "この猫はかわいいです。",
            "zh": "這隻貓很可愛。"
          }
        },
        {
          "word": "注文する",
          "reading": "ちゅうもんする",
          "zh": "點餐、訂購",
          "en": "to order",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "コーヒーを注文します。",
            "zh": "點咖啡。"
          }
        },
        {
          "word": "便利",
          "reading": "べんり",
          "zh": "方便的",
          "en": "convenient",
          "pos": "な形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "このお店はとても便利です。",
            "zh": "這家店很方便。"
          }
        },
        {
          "word": "移動",
          "reading": "いどう",
          "zh": "移動",
          "en": "movement, transfer",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "電車で移動します。",
            "zh": "搭電車移動。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜を使い始めました",
          "zh": "開始使用～",
          "en": "started using ~",
          "example": {
            "ja": "JR東日本は、ロボットを使い始めました。",
            "zh": "JR東日本開始使用機器人。"
          },
          "note": "動詞ます形去ます + 始める（はじめる）表示「開始做某事」。"
        },
        {
          "point": "〜があります",
          "zh": "有～",
          "en": "there is/are ~ (for inanimate objects)",
          "example": {
            "ja": "このロボットは、顔があります。",
            "zh": "這個機器人有臉。"
          },
          "note": "表示無生命物體的存在。有生命物體用「〜がいます」。"
        },
        {
          "point": "〜まで",
          "zh": "到～為止",
          "en": "up to ~, until ~",
          "example": {
            "ja": "ロボットが席まで持ってきます。",
            "zh": "機器人會送到座位。"
          },
          "note": "表示時間或空間的終點。"
        },
        {
          "point": "〜にとって",
          "zh": "對～來說",
          "en": "for ~, to ~",
          "example": {
            "ja": "このサービスは、仕事をする人にとって便利です。",
            "zh": "這項服務對工作的人很方便。"
          },
          "note": "表示對某人或某事物而言的判斷或評價。"
        },
        {
          "point": "もっと〜",
          "zh": "更～",
          "en": "more ~",
          "example": {
            "ja": "移動が、もっと楽しくなります。",
            "zh": "移動會變得更有趣。"
          },
          "note": "表示程度的增加。"
        }
      ],
      "quiz": [
        {
          "type": "listening",
          "prompt": {
            "ja": "JR東日本は、何を使ってコーヒーを運んでいますか。",
            "zh": "JR東日本用什麼運送咖啡？"
          },
          "audioText": "JR東日本は、何を使ってコーヒーを運んでいますか。",
          "options": [
            "人",
            "車",
            "ロボット",
            "自転車"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據摘要，JR東日本開始使用機器人運送咖啡。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「ちゅうもんする」の正しい意味は何ですか。",
            "zh": "「ちゅうもんする」的正確意思是什麼？"
          },
          "options": [
            "飲む",
            "買う",
            "運ぶ",
            "注文する"
          ],
          "answer": 3,
          "explain": {
            "zh": "「注文する (ちゅうもんする)」的意思是「點餐、訂購」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「このロボットは、顔（　　　）あります。」に正しい助詞を入れてください。",
            "zh": "請在「這個機器人（　　　）臉」中填入正確的助詞。"
          },
          "options": [
            "が",
            "を",
            "は",
            "に"
          ],
          "answer": 0,
          "explain": {
            "zh": "表示無生命物體存在時，用助詞「が」接在主語後面，例如「顔があります」。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "お客さんは、何でコーヒーを注文しますか。",
            "zh": "客人用什麼點咖啡？"
          },
          "options": [
            "電話",
            "パソコン",
            "スマホ",
            "紙"
          ],
          "answer": 2,
          "explain": {
            "zh": "摘要中提到「お客さんは、スマホでコーヒーを注文します。」，所以是手機。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "新幹線での移動が、もっと（　　　）なります。",
            "zh": "新幹線上的移動會變得更（　　　）。"
          },
          "audioText": "新幹線での移動が、もっと楽しくなります。",
          "options": [
            "難しい",
            "忙しい",
            "楽しい",
            "退屈な"
          ],
          "answer": 2,
          "explain": {
            "zh": "摘要中提到「新幹線での移動が、もっと楽しくなります。」，意思是會變得更有趣。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "JR東日本は、ロボットを使い始めました。",
          "furigana": "ジェイアールひがしにほんは、ロボットをつかいはじめました。",
          "accept": [
            "じぇいあーるひがしにほんは、ろぼっとをつかいはじめました。",
            "JR東日本は、ロボットを使い始めました。"
          ],
          "hint": "JR East started using robots."
        },
        {
          "ja": "このロボットは、かわいいです。",
          "furigana": "このロボットは、かわいいです。",
          "accept": [
            "このろぼっとは、かわいいです。",
            "このロボットは、かわいいです。"
          ],
          "hint": "This robot is cute."
        }
      ],
      "speaking": [
        {
          "ja": "新幹線でコーヒーを運ぶロボットがいます。",
          "furigana": "しんかんせんでコーヒーをはこぶロボットがいます。",
          "zh": "有機器人在新幹線上運送咖啡。",
          "focus": "intonation",
          "linking": "コーヒーを運ぶ (coffee o hakobu) - o sound is often reduced"
        },
        {
          "ja": "スマホで注文して、ロボットが持ってきます。",
          "furigana": "スマホでちゅうもんして、ロボットがもってきます。",
          "zh": "用手機點餐，機器人會送過來。",
          "focus": "pacing",
          "linking": "注文して (chūmon shite) - 'shite' is often spoken quickly"
        }
      ],
      "id": "daily-2026-11-12-N5",
      "date": "2026-11-12",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットが、おうちをきれいにします！",
        "furigana": "かわいいロボットが、おうちをきれいにします！",
        "zh": "可愛的機器人，讓家裡變乾淨！",
        "en": "Cute Robot Makes Your Home Clean!"
      },
      "source": {
        "title": "ロボットが家事を手伝う未来",
        "publisher": "テクノロジーニュース",
        "url": "https://example.com/robot-future",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、新しいロボットができました。このロボットは、おうちの掃除を手伝います。とても小さいです。そして、とてもかわいいです。みんなが、このロボットを「かわいい！」と言います。",
          "furigana": "さいきん、あたらしいロボットができました。このロボットは、おうちのそうじをてつだいます。とてもちいさいです。そして、とてもかわいいです。みんなが、このロボットを「かわいい！」といいます。",
          "zh": "最近，有了一個新的機器人。這個機器人會幫忙打掃家裡。它非常小。而且，它非常可愛。大家都說這個機器人「好可愛！」",
          "en": "Recently, a new robot was made. This robot helps with house cleaning. It is very small. And, it is very cute. Everyone says, \"This robot is cute!\""
        },
        {
          "ja": "このロボットは、お部屋の中をゆっくり動きます。そして、汚れたところを見つけます。きれいにするのが上手です。家族みんなが、このロボットを好きになります。おうちの生活が、もっと楽しくなります。",
          "furigana": "このロボットは、おへやのなかをゆっくりうごきます。そして、よごれたところをみつけます。きれいにするのがじょうずです。かぞくみんなが、このロボットをすきになります。おうちのせいかつが、もっとたのしくなります。",
          "zh": "這個機器人在房間裡緩慢移動。然後，它會找到髒的地方。它很擅長打掃。全家人都會喜歡這個機器人。家裡的生活會變得更有趣。",
          "en": "This robot moves slowly inside the room. Then, it finds dirty spots. It is good at cleaning. The whole family will like this robot. Home life will become more enjoyable."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "ロボットが掃除をします。",
            "zh": "機器人會打掃。"
          }
        },
        {
          "word": "掃除",
          "reading": "そうじ",
          "zh": "打掃",
          "en": "cleaning",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "部屋の掃除をします。",
            "zh": "打掃房間。"
          }
        },
        {
          "word": "手伝います",
          "reading": "てつだいます",
          "zh": "幫忙",
          "en": "to help",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "母の仕事をてつだいます。",
            "zh": "幫媽媽做工作。"
          }
        },
        {
          "word": "小さい",
          "reading": "ちいさい",
          "zh": "小的",
          "en": "small",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "小さい犬がいます。",
            "zh": "有一隻小狗。"
          }
        },
        {
          "word": "かわいい",
          "reading": "かわいい",
          "zh": "可愛的",
          "en": "cute",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい猫ですね。",
            "zh": "真是隻可愛的貓呢。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～が、～",
          "zh": "但是，連接兩個句子",
          "en": "but, connecting two sentences",
          "example": {
            "ja": "小さいですが、とてもきれいにします。",
            "zh": "雖然小，但是打掃得很乾淨。"
          },
          "note": "用於連接兩個句子，表示轉折或對比。"
        },
        {
          "point": "～ます（動詞ます形）",
          "zh": "動詞的禮貌形，表示現在或未來動作",
          "en": "polite form of verbs, indicating present or future actions",
          "example": {
            "ja": "ロボットが掃除を手伝います。",
            "zh": "機器人會幫忙打掃。"
          },
          "note": "N5常見的動詞形式，用於日常對話和陳述事實。"
        },
        {
          "point": "～をします",
          "zh": "做～（動作）",
          "en": "to do ~ (an action)",
          "example": {
            "ja": "掃除をします。",
            "zh": "打掃。"
          },
          "note": "名詞 + をします，表示進行該名詞所代表的動作。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "このロボットは、何を手伝いますか？",
            "zh": "這個機器人會幫忙做什麼？"
          },
          "options": [
            "料理",
            "勉強",
            "掃除",
            "運転"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章中提到「このロボットは、おうちの掃除を手伝います。」（這個機器人會幫忙打掃家裡。）"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「小さい」の反対の意味の言葉は何ですか？",
            "zh": "「小的」的反義詞是什麼？"
          },
          "options": [
            "大きい",
            "高い",
            "短い",
            "長い"
          ],
          "answer": 0,
          "explain": {
            "zh": "「小さい」（小的）的反義詞是「大きい」（大的）。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「お部屋の中をゆっくり動きます。」この文の「ゆっくり」は何を表していますか？",
            "zh": "「お部屋の中をゆっくり動きます。」這句話中的「ゆっくり」表示什麼？"
          },
          "options": [
            "場所",
            "時間",
            "様子",
            "色"
          ],
          "answer": 2,
          "explain": {
            "zh": "「ゆっくり」是一個副詞，表示動作的「樣子」或「狀態」，意思是「緩慢地」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "このロボットは、みんなに何と言われていますか？",
            "zh": "這個機器人被大家稱為什麼？"
          },
          "audioText": "みんなが、このロボットを「かわいい！」と言います。",
          "options": [
            "すごい！",
            "はやい！",
            "かわいい！",
            "つよい！"
          ],
          "answer": 2,
          "explain": {
            "zh": "音頻中提到「みんなが、このロボットを『かわいい！』と言います。」（大家都說這個機器人「好可愛！」）。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "家族みんなが、このロボットを＿＿になります。",
            "zh": "全家人都會＿＿這個機器人。"
          },
          "options": [
            "きらい",
            "すき",
            "いや",
            "つらい"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章內容「家族みんなが、このロボットを好きになります。」（全家人都會喜歡這個機器人），所以填入「すき」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "このロボットは、おうちの掃除を手伝います。",
          "furigana": "このロボットは、おうちのそうじをてつだいます。",
          "accept": [
            "このロボットは、おうちのそうじをてつだいます。",
            "このロボットは、おうちの掃除を手伝います。"
          ],
          "hint": "機器人、家、打掃、幫忙"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいロボットが、お部屋をきれいにします。",
          "furigana": "かわいいロボットが、おへやをきれいにします。",
          "zh": "可愛的機器人，會讓房間變乾淨。",
          "focus": "intonation",
          "linking": "「ロボットが」的「が」與「お部屋を」的「を」音調自然連接。"
        }
      ],
      "id": "daily-2026-11-11-N5",
      "date": "2026-11-11",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫は魚が好き？本当は？",
        "furigana": "ねこはさかながすき？ほんとうは？",
        "zh": "貓喜歡魚嗎？是真的嗎？",
        "en": "Do Cats Like Fish? Is it True?"
      },
      "source": {
        "title": "猫と魚の関係",
        "publisher": "Yahoo! ニュース (ペット関連トピック)",
        "url": "https://news.yahoo.co.jp/topics/pets",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "猫は魚を食べるイメージがありますね。でも、本当は少し違います。",
          "furigana": "ねこはさかなをたべるイメージがありますね。でも、ほんとうはすこしちがいます。",
          "zh": "貓咪有吃魚的形象對吧。但是，其實有點不一樣。",
          "en": "Cats have an image of eating fish, right? But, actually, it's a little different."
        },
        {
          "ja": "昔、猫は魚を食べていました。でも、それはお肉が少なかったからです。",
          "furigana": "むかし、ねこはさかなをたべていました。でも、それはおにくがすくなかったからです。",
          "zh": "以前，貓咪會吃魚。但是，那是因為肉很少。",
          "en": "In the past, cats ate fish. But, that was because meat was scarce."
        },
        {
          "ja": "今は、猫は魚だけでは健康になれません。お肉も必要です。",
          "furigana": "いまは、ねこはさかなだけではけんこうになれません。おにくもひつようです。",
          "zh": "現在，貓咪只吃魚不會健康。也需要肉。",
          "en": "Now, cats cannot be healthy with only fish. Meat is also necessary."
        },
        {
          "ja": "猫のごはんはバランスが大切です。色々なものを食べましょう。",
          "furigana": "ねこのごはんはずっとたいせつです。いろいろなものをたべましょう。",
          "zh": "貓咪的食物均衡很重要。讓牠們吃各種東西吧。",
          "en": "A balanced diet is important for cats. Let them eat various things."
        }
      ],
      "vocab": [
        {
          "word": "イメージ",
          "reading": "イメージ",
          "zh": "形象、印象",
          "en": "image, impression",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "この猫はかわいいイメージです。",
            "zh": "這隻貓咪的形象很可愛。"
          }
        },
        {
          "word": "本当",
          "reading": "ほんとう",
          "zh": "真的、事實",
          "en": "true, real",
          "pos": "名詞/副詞",
          "jlpt": "N5",
          "example": {
            "ja": "本当ですか？",
            "zh": "是真的嗎？"
          }
        },
        {
          "word": "違う",
          "reading": "ちがう",
          "zh": "不同、錯的",
          "en": "different, wrong",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "それは違います。",
            "zh": "那個是錯的。"
          }
        },
        {
          "word": "昔",
          "reading": "むかし",
          "zh": "以前、過去",
          "en": "old times, past",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "昔はよく遊びました。",
            "zh": "以前常常玩。"
          }
        },
        {
          "word": "健康",
          "reading": "けんこう",
          "zh": "健康",
          "en": "health",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "健康になりたいです。",
            "zh": "我想變得健康。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～だけでは",
          "zh": "只靠～的話（不夠/不行）",
          "en": "only by ~ (is not enough/cannot)",
          "example": {
            "ja": "水だけでは生きていけません。",
            "zh": "只靠水是無法活下去的。"
          },
          "note": "表示「僅限於此」或「只有這樣」的意思，常用於表達不足或否定。"
        },
        {
          "point": "～が必要です",
          "zh": "需要～",
          "en": "need ~",
          "example": {
            "ja": "お金が必要です。",
            "zh": "需要錢。"
          },
          "note": "表示某物是必要的。"
        },
        {
          "point": "～が大切です",
          "zh": "～很重要",
          "en": "~ is important",
          "example": {
            "ja": "時間が大切です。",
            "zh": "時間很重要。"
          },
          "note": "表示某事或某物具有重要性。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "猫は魚を食べるイメージがありますが、本当は少し_______。",
            "zh": "貓咪有吃魚的形象，但其實有點_______。"
          },
          "audioText": "猫は魚を食べるイメージがありますが、本当は少し違います。",
          "options": [
            "好きです",
            "同じです",
            "違います",
            "美味しいです"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章，貓咪吃魚的形象與實際情況不同。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「健康」の読み方はどれですか？",
            "zh": "「健康」的讀音是哪一個？"
          },
          "audioText": "「健康」の読み方はどれですか？",
          "options": [
            "けんこう",
            "きんこう",
            "けいこう",
            "かんこう"
          ],
          "answer": 0,
          "explain": {
            "zh": "「健康」的正確讀音是けんこう。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "猫は魚_______では健康になれません。",
            "zh": "貓咪_______魚是無法健康的。"
          },
          "audioText": "猫は魚だけでは健康になれません。",
          "options": [
            "も",
            "だけ",
            "と",
            "へ"
          ],
          "answer": 1,
          "explain": {
            "zh": "「～だけでは」表示「只靠～的話（不夠/不行）」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「昔、猫は魚を食べていました。」この文の意味は何ですか？",
            "zh": "「昔、猫は魚を食べていました。」這句話是什麼意思？"
          },
          "audioText": "昔、猫は魚を食べていました。",
          "options": [
            "貓咪現在吃魚。",
            "貓咪以前不吃魚。",
            "貓咪以前吃魚。",
            "貓咪不喜歡魚。"
          ],
          "answer": 2,
          "explain": {
            "zh": "「昔」表示以前，所以是貓咪以前吃魚。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "猫のごはんは_______が大切です。",
            "zh": "貓咪的食物_______很重要。"
          },
          "audioText": "猫のごはんはバランスが大切です。",
          "options": [
            "水",
            "肉",
            "魚",
            "バランス"
          ],
          "answer": 3,
          "explain": {
            "zh": "文章提到「猫のごはんはバランスが大切です」，所以答案是バランス（均衡）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫は魚を食べるイメージがあります。",
          "furigana": "ねこはさかなをたべるイメージがあります。",
          "accept": [
            "ねこはさかなをたべるイメージがあります",
            "猫は魚を食べるイメージがあります"
          ],
          "hint": "貓咪有吃魚的印象。"
        },
        {
          "ja": "お肉も必要です。",
          "furigana": "おにくもひつようです。",
          "accept": [
            "おにくもひつようです",
            "お肉も必要です"
          ],
          "hint": "也需要肉。"
        }
      ],
      "speaking": [
        {
          "ja": "猫は魚が好きですか？",
          "furigana": "ねこはさかながすきですか？",
          "zh": "貓咪喜歡魚嗎？",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "猫のごはん、何がいいですか？",
          "furigana": "ねこのごはん、なにがいいですか？",
          "zh": "貓咪的食物，什麼比較好？",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-10-N5",
      "date": "2026-11-10",
      "level": "N5"
    },
    {
      "title": {
        "ja": "動物園の赤ちゃんパンダ、名前が決まりました",
        "furigana": "どうぶつえんのあかちゃんパンダ、なまえがきまりました",
        "zh": "動物園的熊貓寶寶，名字決定了",
        "en": "Zoo's baby panda, name decided"
      },
      "source": {
        "title": "動物園の赤ちゃんパンダ、名前決定！",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240723/k10014521291000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "ある動物園で、赤ちゃんパンダが生まれました。とてもかわいいです。みんなでこのパンダの名前を考えました。たくさんの人が名前を送りました。そして、新しい名前が決まりました。名前は「ハナ」です。動物園は「ハナ」が元気に育つことを願っています。",
          "furigana": "あるどうぶつえんで、あかちゃんパンダがうまれました。とてもかわいいです。みんなでこのパンダのなまえをかんがえました。たくさんのひとがなまえをおくりました。そして、あたらしいなまえがきまりました。なまえは「ハナ」です。どうぶつえんは「ハナ」がげんきにそだつことをねがっています。",
          "zh": "某個動物園裡，一隻熊貓寶寶出生了。牠非常可愛。大家一起想了這隻熊貓的名字。很多人都寄送了名字。然後，新名字決定了。名字是「Hana」。動物園希望「Hana」能健康長大。",
          "en": "A baby panda was born at a certain zoo. It is very cute. Everyone thought about names for this panda. Many people sent in names. And then, a new name was decided. The name is \"Hana\". The zoo hopes \"Hana\" will grow up healthy."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "週末に動物園へ行きました。",
            "zh": "週末去了動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "赤ちゃんが寝ています。",
            "zh": "寶寶正在睡覺。"
          }
        },
        {
          "word": "生まれる",
          "reading": "うまれる",
          "zh": "出生",
          "en": "to be born",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "去年、猫が生まれました。",
            "zh": "去年，小貓出生了。"
          }
        },
        {
          "word": "かわいい",
          "reading": "かわいい",
          "zh": "可愛的",
          "en": "cute",
          "pos": "adjective",
          "jlpt": "N5",
          "example": {
            "ja": "この犬はとてもかわいいです。",
            "zh": "這隻狗非常可愛。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什麼？"
          }
        }
      ],
      "grammar": [
        {
          "point": "～が生まれました",
          "zh": "～出生了",
          "en": "～was born",
          "example": {
            "ja": "赤ちゃんパンダが生まれました。",
            "zh": "熊貓寶寶出生了。"
          },
          "note": "表示某個東西或生命體誕生了。主語用助詞「が」。"
        },
        {
          "point": "～を考えました",
          "zh": "考慮了～、想了～",
          "en": "thought about～, considered～",
          "example": {
            "ja": "みんなで名前を考えました。",
            "zh": "大家一起想了名字。"
          },
          "note": "表示思考或考慮某事。目的語用助詞「を」。"
        },
        {
          "point": "～が決まりました",
          "zh": "～決定了",
          "en": "～was decided",
          "example": {
            "ja": "新しい名前が決まりました。",
            "zh": "新名字決定了。"
          },
          "note": "表示某事已決定。主語用助詞「が」。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「動物園」の正しい読み方はどれですか？",
            "zh": "「動物園」的正確讀法是哪個？"
          },
          "audioText": "",
          "options": [
            "どうぶつえん",
            "どうもつえん",
            "どぶつえん",
            "とうぶつえん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的正確讀法是「どうぶつえん」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「baby」の日本語は何ですか？",
            "zh": "「baby」的日語是什麼？"
          },
          "audioText": "",
          "options": [
            "おとな",
            "こども",
            "赤ちゃん",
            "少年"
          ],
          "answer": 2,
          "explain": {
            "zh": "「baby」的日語是「赤ちゃん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文の（　）に正しい助詞を入れてください：赤ちゃんパンダ（　）生まれました。",
            "zh": "請在以下句子的（　）中填入正確的助詞：熊貓寶寶（　）出生了。"
          },
          "audioText": "",
          "options": [
            "を",
            "に",
            "が",
            "で"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示「出生」的主語助詞是「が」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「動物園はハナが元気に育つことを願っています。」の音声を聞いて、正しい意味を選んでください。",
            "zh": "請聽「動物園はハナが元気に育つことを願っています。」的音頻，並選擇正確的意義。"
          },
          "audioText": "どうぶつえんはハナがげんきにそだつことをねがっています。",
          "options": [
            "動物園希望Hana能健康長大。",
            "動物園希望Hana能跑得很快。",
            "動物園希望Hana能學會說話。",
            "動物園希望Hana能找到很多朋友。"
          ],
          "answer": 0,
          "explain": {
            "zh": "「元気に育つ」意為「健康長大」，「願っています」意為「希望」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "みんなでこのパンダの（　）を考えました。",
            "zh": "大家一起想了這隻熊貓的（　）。"
          },
          "audioText": "",
          "options": [
            "色",
            "名前",
            "食べ物",
            "家"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章，大家一起想了熊貓的「名前」（名字）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "赤ちゃんパンダが生まれました。",
          "furigana": "あかちゃんパンダがうまれました。",
          "accept": [
            "あかちゃんパンダがうまれました",
            "赤ちゃんパンダが生まれました"
          ],
          "hint": "關於熊貓寶寶的誕生"
        },
        {
          "ja": "名前は「ハナ」です。",
          "furigana": "なまえは「ハナ」です。",
          "accept": [
            "なまえは「ハナ」です",
            "名前は「ハナ」です"
          ],
          "hint": "關於熊貓的名字"
        }
      ],
      "speaking": [
        {
          "ja": "動物園に赤ちゃんパンダがいます。",
          "furigana": "どうぶつえんにあかちゃんパンダがいます。",
          "zh": "動物園裡有熊貓寶寶。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "とてもかわいいです。",
          "furigana": "とてもかわいいです。",
          "zh": "非常可愛。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-11-09-N5",
      "date": "2026-11-09",
      "level": "N5"
    },
    {
      "title": {
        "ja": "大阪のカフェに可愛い「猫のパン」が登場！",
        "furigana": "おおさかのカフェに kawaii 「ねこのパン」が とうじょう！",
        "zh": "大阪咖啡廳推出可愛的「貓咪麵包」！",
        "en": "Cute \"Cat Bread\" Appears at an Osaka Cafe!"
      },
      "source": {
        "title": "大阪で「猫パン」が話題！可愛くて美味しいと人気",
        "publisher": "Yahoo!ニュース (Lmaga.jp)",
        "url": "https://news.yahoo.co.jp/articles/c463972c724451d8b9f5d16c5220c576595d2c25",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "大阪のカフェで、新しいパンが売られています。そのパンは、猫の形をしています。とても可愛いですから、多くの人が買っています。味も美味しいと評判です。",
          "furigana": "おおさかのカフェで、あたらしいパンが うられています。そのパンは、ねこの かたちを しています。とても かわいいですから、おおくのひとが かっています。あじも おいしいと ひょうばんです。",
          "zh": "大阪的一間咖啡廳正在販售一種新的麵包。那個麵包是貓咪的形狀。因為非常可愛，所以很多人都買。味道也很好吃，評價很高。",
          "en": "A new bread is being sold at a cafe in Osaka. That bread is in the shape of a cat. Because it is very cute, many people are buying it. It also has a reputation for being delicious."
        },
        {
          "ja": "この猫のパンは、色々な味が楽しめます。甘い味や、チーズの味もあります。朝ごはんやおやつにぴったりです。家族や友達と食べるのもいいですね。",
          "furigana": "この ねこのパンは、いろいろな あじが たのしめます。あまい あじや、チーズの あじも あります。あさごはんや おやつに ぴったりです。かぞくや ともだちと たべるのも いいですね。",
          "zh": "這種貓咪麵包可以享受各種口味。有甜的口味，也有起司的口味。非常適合當早餐或點心。和家人或朋友一起吃也很好喔。",
          "en": "You can enjoy various flavors of this cat bread. There are sweet flavors and cheese flavors too. It's perfect for breakfast or a snack. Eating it with family or friends is also nice."
        }
      ],
      "vocab": [
        {
          "word": "カフェ",
          "reading": "カフェ",
          "zh": "咖啡廳",
          "en": "cafe",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "カフェでコーヒーを飲みます。",
            "zh": "在咖啡廳喝咖啡。"
          }
        },
        {
          "word": "猫",
          "reading": "ねこ",
          "zh": "貓",
          "en": "cat",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "猫が寝ています。",
            "zh": "貓咪在睡覺。"
          }
        },
        {
          "word": "形",
          "reading": "かたち",
          "zh": "形狀",
          "en": "shape",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "このパンは丸い形です。",
            "zh": "這個麵包是圓形。"
          }
        },
        {
          "word": "売る",
          "reading": "うる",
          "zh": "販賣",
          "en": "to sell",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "お店で本を売っています。",
            "zh": "店裡正在賣書。"
          }
        },
        {
          "word": "評判",
          "reading": "ひょうばん",
          "zh": "評價、聲譽",
          "en": "reputation, popular talk",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "この店は美味しいと評判です。",
            "zh": "這家店以好吃聞名。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～ています (進行形/狀態)",
          "zh": "表示動作正在進行或某種狀態持續存在。",
          "en": "Indicates an ongoing action or a continuous state.",
          "example": {
            "ja": "パンが売られています。",
            "zh": "麵包正在被販售中。"
          },
          "note": "動詞て形 + います。這裡「売られています」是「売る」的被動態「売られる」的て形，表示「被販賣的狀態」。"
        },
        {
          "point": "～ですから (原因・理由)",
          "zh": "表示原因或理由，語氣比「～から」更禮貌或正式一些。",
          "en": "Indicates a reason or cause, slightly more formal or polite than \"～から\" .",
          "example": {
            "ja": "可愛いですから、買います。",
            "zh": "因為很可愛，所以買了。"
          },
          "note": "形容詞、名詞句後接「です」再加「から」；動詞直接接「から」。"
        },
        {
          "point": "～と評判です (評價)",
          "zh": "表示「被評價為～」、「有～的聲譽」。",
          "en": "Means \"it has a reputation for being ~\" or \"it is rumored to be ~\".",
          "example": {
            "ja": "美味しいと評判です。",
            "zh": "被評價為好吃。"
          },
          "note": "常接在形容詞或動詞普通形之後，表示眾人的評價或傳聞。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「猫のパン」はどんな形ですか？",
            "zh": "「貓咪麵包」是什麼形狀？"
          },
          "options": [
            "丸い形です。",
            "四角い形です。",
            "猫の形です。",
            "星の形です。"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章中提到「そのパンは、猫の形をしています。」（那個麵包是貓咪的形狀。）"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「評判」の正しい意味は何ですか？",
            "zh": "「評判」的正確意思是什麼？"
          },
          "options": [
            "値段",
            "味",
            "評価",
            "形"
          ],
          "answer": 2,
          "explain": {
            "zh": "評判（ひょうばん）的意思是「評價、聲譽」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「新しいパンが売られています。」この文は、どのような状態を表していますか？",
            "zh": "「新しいパンが売られています。」這句話表示什麼樣的狀態？"
          },
          "options": [
            "パンがこれから売られること。",
            "パンを誰かが買うこと。",
            "パンが今、店にあること。",
            "パンが今、店で販売されていること。"
          ],
          "answer": 3,
          "explain": {
            "zh": "「～ています」表示動作的持續或狀態的持續。「売られています」表示麵包正在被販售的狀態。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "猫のパンは、とても可愛いです＿＿、多くの人が買っています。",
            "zh": "貓咪麵包非常可愛＿＿，很多人都買了。"
          },
          "options": [
            "と",
            "で",
            "から",
            "に"
          ],
          "answer": 2,
          "explain": {
            "zh": "「可愛いですから」表示原因或理由，因為可愛所以很多人買。文法點：～ですから (原因・理由)。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "このパンは、朝ごはんやおやつにぴったりです。",
            "zh": "這個麵包很適合當早餐或點心。"
          },
          "audioText": "このパンは、あさごはんや おやつに ぴったりです。",
          "options": [
            "このパンは、夜ごはんにぴったりです。",
            "このパンは、夕食にぴったりです。",
            "このパンは、朝ごはんやおやつにぴったりです。",
            "このパンは、お土産にぴったりです。"
          ],
          "answer": 2,
          "explain": {
            "zh": "音檔內容與選項3一致，表示麵包適合早餐或點心。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "大阪のカフェで、新しいパンが売られています。",
          "furigana": "おおさかのカフェで、あたらしいパンが うられています。",
          "accept": [
            "おおさかのカフェで、あたらしいパンがうられています。",
            "大阪のカフェで、新しいパンが売られています。"
          ],
          "hint": "大阪のカフェで、新しいパンが〇〇〇〇〇〇す。"
        },
        {
          "ja": "そのパンは、猫の形をしています。",
          "furigana": "そのパンは、ねこの かたちを しています。",
          "accept": [
            "そのパンは、ねこのかたちをしています。",
            "そのパンは、猫の形をしています。"
          ],
          "hint": "そのパンは、猫の〇〇をしています。"
        }
      ],
      "speaking": [
        {
          "ja": "このパンは、とても可愛いです。",
          "furigana": "このパンは、とてもかわいいです。",
          "zh": "這個麵包非常可愛。",
          "focus": "intonation",
          "linking": "「このパンは」語氣連貫，表達主語；「とても」提高語調，強調程度；「可愛いです」語調下降，表示肯定。"
        },
        {
          "ja": "味も美味しいと評判です。",
          "furigana": "あじも おいしいと ひょうばんです。",
          "zh": "味道也很好吃，評價很高。",
          "focus": "pacing",
          "linking": "「味も美味しいと」稍快連讀；「評判です」稍微放慢，清晰發音，表達結論。"
        }
      ],
      "id": "daily-2026-11-08-N5",
      "date": "2026-11-08",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがお手伝い",
        "furigana": "かわいいロボットがおてつだい",
        "zh": "可愛的機器人來幫忙",
        "en": "Cute Robots Offer Help"
      },
      "source": {
        "title": "かわいいロボットがお手伝い",
        "publisher": "NHK News Web Easy",
        "url": "https://www3.nhk.or.jp/news/easy/k20010000001000/k20010000001000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "ある会社が新しいロボットを作りました。このロボットは、人の顔を覚えることができます。そして、人の名前を呼ぶこともできます。",
          "furigana": "あるかいしゃがあたらしいロボットをつくりました。このロボットは、ひとのかおをおぼえることができます。そして、ひとのなまえをよぶこともできます。",
          "zh": "一家公司製作了新的機器人。這個機器人可以記住人的臉。而且，它還可以叫出人的名字。",
          "en": "A company made new robots. These robots can remember people's faces. And, they can also call people by their names."
        },
        {
          "ja": "ロボットは、病院やお店で働きます。例えば、病院で、ロボットは、病気の人を案内します。お店では、お客さんの質問に答えます。",
          "furigana": "ロボットは、びょういやおみせではたらきます。たとえば、びょういんで、ロボットは、びょうきの人をあんないします。おみせでは、おきゃくさんのしつもんにこたえます。",
          "zh": "機器人在醫院和商店工作。例如，在醫院裡，機器人會引導生病的人。在商店裡，它會回答客人的問題。",
          "en": "Robots work in hospitals and shops. For example, in hospitals, robots guide sick people. In shops, they answer customers' questions."
        },
        {
          "ja": "ロボットは、かわいくて、とても便利です。これから、もっとたくさんの場所でロボットが手伝ってくれるでしょう。",
          "furigana": "ロボットは、かわいくて、とてもべんりです。これから、もっとたくさんのばしょでロボットがてつだってくれるでしょう。",
          "zh": "機器人很可愛，而且非常方便。從今以後，機器人會在更多的地方提供幫助吧。",
          "en": "The robots are cute and very convenient. From now on, robots will probably help in many more places."
        }
      ],
      "vocab": [
        {
          "word": "会社",
          "reading": "かいしゃ",
          "zh": "公司",
          "en": "company",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私の父は会社で働いています。",
            "zh": "我爸爸在公司工作。"
          }
        },
        {
          "word": "覚える",
          "reading": "おぼえる",
          "zh": "記住",
          "en": "to remember",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "この単語を覚えます。",
            "zh": "我記住這個單字。"
          }
        },
        {
          "word": "病院",
          "reading": "びょういん",
          "zh": "醫院",
          "en": "hospital",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "病院へ行きます。",
            "zh": "我去醫院。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は毎日働きます。",
            "zh": "我每天工作。"
          }
        },
        {
          "word": "便利",
          "reading": "べんり",
          "zh": "方便",
          "en": "convenient",
          "pos": "形容動詞",
          "jlpt": "N5",
          "example": {
            "ja": "このかばんはとても便利です。",
            "zh": "這個包包很方便。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～ことができます",
          "zh": "能夠做～",
          "en": "can do ~ (expresses ability)",
          "example": {
            "ja": "日本語を話すことができます。",
            "zh": "我會說日語。"
          },
          "note": "動詞普通形 + ことができます。表示能力或可能性。"
        },
        {
          "point": "～てくれます",
          "zh": "為我做～（恩惠）",
          "en": "do ~ for me/us (expresses a favor)",
          "example": {
            "ja": "友達が手伝ってくれました。",
            "zh": "朋友幫了我。"
          },
          "note": "動詞て形 + くれます。表示對方為說話者或其群體做了某事，帶有感激之情。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "この文を読んでください: 会社が新しいロボットを作りました。",
            "zh": "請閱讀這句話: 会社が新しいロボットを作りました。"
          },
          "audioText": "会社が新しいロボットを作りました。",
          "options": [
            "かいしゃがあたらしいロボットをつくりました。",
            "かいしゃがあたらしいろぼっとをつくりました。",
            "こうしゃがあたらしいロボットをつくりました。",
            "こうしゃがあたらしいろぼっとをつくりました。"
          ],
          "answer": 0,
          "explain": {
            "zh": "「会社」的讀音是「かいしゃ」，「新しい」的讀音是「あたらしい」，「作りました」的讀音是「つくりました」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「病院」の正しい意味は何ですか？",
            "zh": "「病院」的正確意思是什麼？"
          },
          "audioText": "「病院」の正しい意味は何ですか？",
          "options": [
            "學校",
            "商店",
            "醫院",
            "公司"
          ],
          "answer": 2,
          "explain": {
            "zh": "「病院 (びょういん)」的意思是「醫院」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「日本語を＿＿＿＿ことができます。」に合う言葉を選びなさい。",
            "zh": "請選擇適合「日本語を＿＿＿＿ことができます。」的詞。"
          },
          "audioText": "日本語を＿＿＿＿ことができます。に合う言葉を選びなさい。",
          "options": [
            "話します",
            "話して",
            "話す",
            "話した"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示能力「～ことができます」前面接動詞的原形（普通形）。所以是「話すことができます」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "このロボットは何を覚えることができますか？",
            "zh": "這個機器人可以記住什麼？"
          },
          "audioText": "このロボットは何を覚えることができますか？",
          "options": [
            "食べ物",
            "人の顔",
            "動物",
            "歌"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據摘要，機器人可以記住人的臉（人の顔を覚えることができます）。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "ロボットは、かわいくて、とても＿＿＿＿です。",
            "zh": "機器人很可愛，而且非常＿＿＿＿。"
          },
          "audioText": "ロボットは、かわいくて、とても＿＿＿＿です。",
          "options": [
            "難しい",
            "忙しい",
            "便利",
            "小さい"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據摘要，機器人很可愛，而且非常方便（便利）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "新しいロボットを作りました。",
          "furigana": "あたらしいロボットをつくりました。",
          "accept": [
            "あたらしいロボットをつくりました。",
            "新しいロボットを作りました。"
          ],
          "hint": "關於製作新機器人的句子。"
        },
        {
          "ja": "人の顔を覚えることができます。",
          "furigana": "ひとのかおをおぼえることができます。",
          "accept": [
            "ひとのかおをおぼえることができます。",
            "人の顔を覚えることができます。"
          ],
          "hint": "關於記住人臉的能力。"
        }
      ],
      "speaking": [
        {
          "ja": "ロボットは、病院で働きます。",
          "furigana": "ロボットは、びょういんではたらきます。",
          "zh": "機器人在醫院工作。",
          "focus": "intonation",
          "linking": "「病院で」的「で」是助詞，通常會輕讀。"
        },
        {
          "ja": "お客さんの質問に答えます。",
          "furigana": "おきゃくさんのしつもんにこたえます。",
          "zh": "它會回答客人的問題。",
          "focus": "pacing",
          "linking": "「お客さんの」和「質問に」之間可以稍作停頓，讓發音更清晰。"
        }
      ],
      "id": "daily-2026-11-07-N5",
      "date": "2026-11-07",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがコーヒーを運びます",
        "furigana": "かわいいロボットがコーヒーをはこびます",
        "zh": "可愛機器人送咖啡",
        "en": "Cute Robot Delivers Coffee"
      },
      "source": {
        "title": "ロボットがコーヒーを運ぶホテル",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240522/k10014457721000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "あるホテルで、ロボットが客室にコーヒーを運びます。",
          "furigana": "あるホテルで、ロボットがきゃくしつにコーヒーをはこびます。",
          "zh": "在某飯店，機器人將咖啡送到客房。",
          "en": "At a certain hotel, a robot delivers coffee to guest rooms."
        },
        {
          "ja": "このロボットは、とてもかわいいです。多くの人が、このロボットを見たいです。",
          "furigana": "このロボットは、とてもかわいいです。おおくのひとが、このロボットをみたいです。",
          "zh": "這個機器人非常可愛。許多人都想看看這個機器人。",
          "en": "This robot is very cute. Many people want to see this robot."
        },
        {
          "ja": "ロボットがコーヒーを運ぶので、人はもっとゆっくりできます。",
          "furigana": "ロボットがコーヒーをはこぶので、ひとはもっとゆっくりできます。",
          "zh": "因為機器人送咖啡，人們可以更悠閒。",
          "en": "Because the robot delivers coffee, people can relax more."
        },
        {
          "ja": "これは、新しいサービスです。皆さんも、ぜひ見に行ってください。",
          "furigana": "これは、あたらしいサービスです。みなさんも、ぜひみにいってください。",
          "zh": "這是一個新服務。大家也請務必去看看。",
          "en": "This is a new service. Everyone, please go and see it."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "あのロボットはコーヒーを運びます。",
            "zh": "那個機器人會送咖啡。"
          }
        },
        {
          "word": "運びます",
          "reading": "はこびます",
          "zh": "搬運、運送",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は荷物を運びます。",
            "zh": "我搬運行李。"
          }
        },
        {
          "word": "客室",
          "reading": "きゃくしつ",
          "zh": "客房",
          "en": "guest room",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "ホテルにはたくさんの客室があります。",
            "zh": "飯店裡有很多客房。"
          }
        },
        {
          "word": "かわいい",
          "reading": "かわいい",
          "zh": "可愛的",
          "en": "cute",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "この猫はとてもかわいいです。",
            "zh": "這隻貓非常可愛。"
          }
        },
        {
          "word": "サービス",
          "reading": "サービス",
          "zh": "服務",
          "en": "service",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "この店はサービスがいいです。",
            "zh": "這家店的服務很好。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜ので",
          "zh": "因為〜，所以〜",
          "en": "because (reason/cause)",
          "example": {
            "ja": "雨が降るので、傘を持っていきます。",
            "zh": "因為下雨，所以我帶傘。"
          },
          "note": "表示原因或理由，語氣比「〜から」稍柔和、客觀。"
        },
        {
          "point": "〜たいです",
          "zh": "想〜",
          "en": "want to do (verb)",
          "example": {
            "ja": "私はコーヒーを飲みたいです。",
            "zh": "我想喝咖啡。"
          },
          "note": "動詞ます形去ます，加上「たいです」，表示說話者的願望。"
        }
      ],
      "quiz": [
        {
          "type": "vocab",
          "prompt": {
            "ja": "「客室」の読み方はどれですか？",
            "zh": "「客室」的讀音是哪個？"
          },
          "options": [
            "きゃくしつ",
            "きゃくじつ",
            "かくしつ",
            "かくじつ"
          ],
          "answer": 0,
          "explain": {
            "zh": "「客室」的正確讀音是「きゃくしつ」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「私は映画を見たいです。」この文の意味は何ですか？",
            "zh": "「私は映画を見たいです。」這句話是什麼意思？"
          },
          "options": [
            "我想看電影。",
            "我看了電影。",
            "我會看電影。",
            "我喜歡電影。"
          ],
          "answer": 0,
          "explain": {
            "zh": "「〜たいです」表示「想做〜」，所以是「我想看電影」。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "「ロボットがコーヒーを運ぶので、人はもっとゆっくりできます。」この文で「ゆっくり」はどういう意味ですか？",
            "zh": "「ロボットがコーヒーを運ぶので、人はもっとゆっくりできます。」這句話中「ゆっくり」是什麼意思？"
          },
          "options": [
            "更快",
            "更安靜",
            "更悠閒",
            "更努力"
          ],
          "answer": 2,
          "explain": {
            "zh": "「ゆっくり」的意思是悠閒地、慢慢地。因此，人們可以更悠閒。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「これは、新しいサービスです。」この文を聞いてください。",
            "zh": "請聽「這是新的服務」這句話。"
          },
          "audioText": "これは、あたらしいサービスです。",
          "options": [
            "これは、新しいサービスです。",
            "それは、新しいサービスです。",
            "これは、古いサービスです。",
            "あれは、新しいサービスです。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音檔中說的是「これは、新しいサービスです。」"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "あるホテルで、ロボットが客室にコーヒーを（　　　　）。",
            "zh": "在某飯店，機器人將咖啡（　　　　）客房。"
          },
          "options": [
            "飲みます",
            "作ります",
            "運びます",
            "見ます"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章內容，機器人是將咖啡「運送」到客房，所以應該填入「運びます」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットがコーヒーを運びます。",
          "furigana": "ロボットがコーヒーをはこびます。",
          "accept": [
            "ロボットがコーヒーをはこびます",
            "ロボットがコーヒーを運びます"
          ],
          "hint": "機器人運送咖啡。"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいロボットがコーヒーを運びます。",
          "furigana": "かわいいロボットがコーヒーをはこびます。",
          "zh": "可愛機器人送咖啡。",
          "focus": "intonation",
          "linking": "「かわいい」的い和「ロボット」的ろ之間沒有停頓，自然連接。"
        }
      ],
      "id": "daily-2026-11-06-N5",
      "date": "2026-11-06",
      "level": "N5"
    },
    {
      "title": {
        "ja": "動物園の赤ちゃんパンダ、名前が決まったよ！",
        "furigana": "どうぶつえんのあかちゃんパンダ、なまえがきまったよ！",
        "zh": "動物園的熊貓寶寶，名字決定了！",
        "en": "Zoo's baby panda, a name has been decided!"
      },
      "source": {
        "title": "赤ちゃんパンダの名前決定！",
        "publisher": "上野動物園",
        "url": "https://www.ueno-panda.jp/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に、かわいい赤ちゃんパンダがいます。このパンダは、男の子です。みんなで、パンダの名前を考えました。たくさんの人が、名前を送ってくれました。そして、「シャオシャオ」という名前に決まりました。シャオシャオは、とても元気です。動物園へ見に行ってください。",
          "furigana": "うえのどうぶつえんに、かわいいあかちゃんパンダがいます。このパンダは、おとこのこです。みんなで、パンダのなまえをかんがえました。たくさんのひとが、なまえをおくってくれました。そして、「シャオシャオ」というなまえにきまりました。シャオシャオは、とてもげんきです。どうぶつえんへみにいってください。",
          "zh": "上野動物園裡有一隻可愛的熊貓寶寶。這隻熊貓是男孩子。大家一起想了熊貓的名字。很多人都寄來了名字。然後，決定了「曉曉」這個名字。曉曉很有活力。請去動物園看看牠吧。",
          "en": "There is a cute baby panda at Ueno Zoo. This panda is a boy. Everyone thought about names for the panda. Many people sent in names. And then, the name \"Xiao Xiao\" was decided. Xiao Xiao is very energetic. Please go to the zoo to see him."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "わたしは、きょうどうぶつえんへいきました。",
            "zh": "我今天去了動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいいあかちゃんがねています。",
            "zh": "可愛的寶寶正在睡覺。"
          }
        },
        {
          "word": "パンダ",
          "reading": "パンダ",
          "zh": "熊貓",
          "en": "panda",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "パンダはしろとくろです。",
            "zh": "熊貓是白色和黑色的。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたのおなまえはなんですか。",
            "zh": "你的名字是什麼？"
          }
        },
        {
          "word": "決まる",
          "reading": "きまる",
          "zh": "決定",
          "en": "to be decided",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "しけんはらいしゅうにきまりました。",
            "zh": "考試決定在下週。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～に、～がいます",
          "zh": "在～有～（活物）",
          "en": "There is/are ~ in/at ~ (for living things)",
          "example": {
            "ja": "へやに、ねこがいます。",
            "zh": "房間裡有貓。"
          },
          "note": "表示某處存在活物。對於非活物則用「～に、～があります」。"
        },
        {
          "point": "～で、～を考えました",
          "zh": "大家一起想了～",
          "en": "Everyone thought about ~ together",
          "example": {
            "ja": "みんなで、パーティーのメニューをかんがえました。",
            "zh": "大家一起想了派對的菜單。"
          },
          "note": "「みんなで」表示「大家一起」，「～を考える」是「思考～」的意思。"
        },
        {
          "point": "～に決まりました",
          "zh": "決定了～",
          "en": "It was decided to be ~",
          "example": {
            "ja": "旅行は来月に決まりました。",
            "zh": "旅行決定在下個月。"
          },
          "note": "表示某事被決定了。常用於被動語態，強調結果。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "赤ちゃんパンダの名前はなんですか。",
            "zh": "熊貓寶寶的名字是什麼？"
          },
          "options": [
            "ココ",
            "シャオシャオ",
            "リンリン",
            "タロウ"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章，熊貓寶寶的名字是「シャオシャオ」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「動物園」の正しい読み方はどれですか。",
            "zh": "「動物園」的正確讀音是哪個？"
          },
          "options": [
            "どうぶつえん",
            "どうぶつおん",
            "どうぶつぜん",
            "どうぶつえんん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的日語讀音是「どうぶつえん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "（　　）に、ねこがいます。",
            "zh": "（　　）裡有貓。"
          },
          "options": [
            "つくえ",
            "ほん",
            "いす",
            "へや"
          ],
          "answer": 3,
          "explain": {
            "zh": "選項中只有「へや（房間）」是表示地點的名詞，可以與「に」搭配表示存在。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "パンダの（　　）を考えました。",
            "zh": "大家一起想了熊貓的（　　）。"
          },
          "options": [
            "ほん",
            "くるま",
            "なまえ",
            "ごはん"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章，是「パンダの名前を考えました」（想了熊貓的名字）。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "このパンダは、男の子です。",
            "zh": "請聽音檔，並判斷這句話的意思。"
          },
          "audioText": "このパンダは、おとこのこです。",
          "options": [
            "這隻熊貓是女孩子。",
            "這隻熊貓是男孩子。",
            "這隻熊貓很小。",
            "這隻熊貓很可愛。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「男の子（おとこのこ）」的意思是「男孩子」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "上野動物園に、かわいい赤ちゃんパンダがいます。",
          "furigana": "うえのどうぶつえんに、かわいいあかちゃんパンダがいます。",
          "accept": [
            "うえのどうぶつえんに、かわいいあかちゃんパンダがいます。",
            "上野動物園に、かわいい赤ちゃんパンダがいます。"
          ],
          "hint": "動物園、赤ちゃん"
        },
        {
          "ja": "そして、「シャオシャオ」という名前に決まりました。",
          "furigana": "そして、「シャオシャオ」というなまえにきまりました。",
          "accept": [
            "そして、「シャオシャオ」というなまえにきまりました。",
            "そして、「シャオシャオ」という名前に決まりました。"
          ],
          "hint": "名前、決まりました"
        }
      ],
      "speaking": [
        {
          "ja": "シャオシャオは、とても元気です。",
          "furigana": "シャオシャオは、とてもげんきです。",
          "zh": "曉曉很有活力。",
          "focus": "intonation",
          "linking": "なし"
        },
        {
          "ja": "動物園へ見に行ってください。",
          "furigana": "どうぶつえんへみにいってください。",
          "zh": "請去動物園看看牠吧。",
          "focus": "pacing",
          "linking": "みにいってください (mi-ni-itte-kudasai)"
        }
      ],
      "id": "daily-2026-11-05-N5",
      "date": "2026-11-05",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットが、おうちで手伝い！",
        "furigana": "かわいいロボットが、おうちでてつだい！",
        "zh": "可愛的機器人在家幫忙！",
        "en": "Cute robots help at home!"
      },
      "source": {
        "title": "家事ロボットが「かわいい」人気。未来の生活が変わる？",
        "publisher": "Yahoo!ニュース（ロボスタ提供）",
        "url": "https://news.yahoo.co.jp/articles/c48d94e77519e4f55307b2756811215b4f624320",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、家で使うロボットが人気です。このロボットは、掃除をしたり、料理をしたりします。",
          "furigana": "さいきん、いえでつかうロボットがにんきです。このロボットは、そうじをしたり、りょうりをしたりします。",
          "zh": "最近，在家使用的機器人很受歡迎。這些機器人會打掃、也會做飯。",
          "en": "Recently, robots used at home are popular. These robots clean and cook."
        },
        {
          "ja": "特に、見た目が可愛いロボットが人気です。家族の一員みたいに感じます。",
          "furigana": "とくに、みためがかわいいロボットがにんきです。かぞくのいちいんみたいにかんじます。",
          "zh": "特別是，外觀可愛的機器人很受歡迎。它們感覺就像家人一樣。",
          "en": "Especially, cute-looking robots are popular. They feel like a member of the family."
        },
        {
          "ja": "ロボットは、人の生活をもっと便利にします。未来の家は、ロボットと一緒に楽しいかもしれません。",
          "furigana": "ロボットは、ひとのせいかつをもっとべんりにします。みらいのいえは、ロボットといっしょにたのしいかもしれません。",
          "zh": "機器人讓人的生活更方便。未來的家，可能和機器人一起會很有趣。",
          "en": "Robots make people's lives more convenient. Future homes might be fun with robots."
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "このロボットは、掃除ができます。",
            "zh": "這個機器人會打掃。"
          }
        },
        {
          "word": "手伝い",
          "reading": "てつだい",
          "zh": "幫忙、協助",
          "en": "help, assistance",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "お母さんの手伝いをします。",
            "zh": "我幫媽媽的忙。"
          }
        },
        {
          "word": "人気",
          "reading": "にんき",
          "zh": "受歡迎、人氣",
          "en": "popular, popularity",
          "pos": "名詞/形容動詞",
          "jlpt": "N5",
          "example": {
            "ja": "この歌はとても人気があります。",
            "zh": "這首歌非常受歡迎。"
          }
        },
        {
          "word": "生活",
          "reading": "せいかつ",
          "zh": "生活",
          "en": "life, living",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "日本の生活は楽しいです。",
            "zh": "日本的生活很有趣。"
          }
        },
        {
          "word": "可愛い",
          "reading": "かわいい",
          "zh": "可愛的",
          "en": "cute, lovely",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "あの猫はとても可愛いです。",
            "zh": "那隻貓很可愛。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜たり、〜たりします",
          "zh": "表示做各種動作，列舉其中幾項，暗示還有其他類似動作。",
          "en": "Indicates performing various actions, listing a few examples, implying there are other similar actions.",
          "example": {
            "ja": "休みの日は、本を読んだり、映画を見たりします。",
            "zh": "假日的時候，我會讀書、看電影等等。"
          },
          "note": "動詞た形 + り"
        },
        {
          "point": "〜みたいに",
          "zh": "表示「像...一樣」，用來比喻。",
          "en": "Means 'like...', used for comparison.",
          "example": {
            "ja": "雲が綿みたいに白いです。",
            "zh": "雲像棉花一樣白。"
          },
          "note": "名詞 + みたいに"
        },
        {
          "point": "〜かもしれません",
          "zh": "表示可能、或許。",
          "en": "Expresses possibility or likelihood.",
          "example": {
            "ja": "明日は雨が降るかもしれません。",
            "zh": "明天可能會下雨。"
          },
          "note": "動詞・い形容詞普通形、な形容詞語幹/名詞 + かもしれません"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "記事によると、どんなロボットが人気ですか。",
            "zh": "根據文章，什麼樣的機器人受歡迎？"
          },
          "options": [
            "大きいロボット",
            "見た目が可愛いロボット",
            "速いロボット",
            "古いロボット"
          ],
          "answer": 1,
          "explain": {
            "zh": "文章中提到「特に、見た目が可愛いロボットが人気です」，所以是外觀可愛的機器人。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「手伝い」の正しい読み方はどれですか。",
            "zh": "「手伝い」的正確讀法是哪一個？"
          },
          "audioText": "手伝い",
          "options": [
            "てつだい",
            "しゅつだい",
            "てんたい",
            "しゅんたい"
          ],
          "answer": 0,
          "explain": {
            "zh": "「手伝い」的平假名讀音是「てつだい」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「ロボットは、人の生活をもっと便利に______。」に適切な言葉を選びなさい。",
            "zh": "請選擇填入「ロボットは、人の生活をもっと便利に______。」的正確詞語。"
          },
          "options": [
            "します",
            "したいです",
            "しました",
            "しなかった"
          ],
          "answer": 0,
          "explain": {
            "zh": "根據文章內容，機器人讓生活更便利，所以使用「します」表示常態或將會發生的事實。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "このロボットは、掃除をしたり、料理を______します。",
            "zh": "這個機器人會打掃、也會______做飯。"
          },
          "options": [
            "したり",
            "したりします",
            "したりです",
            "したりたり"
          ],
          "answer": 0,
          "explain": {
            "zh": "句型為「〜たり、〜たりします」，因此填入「したり」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「家族の一員みたいに感じます。」これはどういう意味ですか。",
            "zh": "「家族の一員みたいに感じます。」這句話是什麼意思？"
          },
          "audioText": "家族の一員みたいに感じます。",
          "options": [
            "感覺像家人一樣。",
            "家人會感覺很累。",
            "家人不喜歡它。",
            "它不是家人。"
          ],
          "answer": 0,
          "explain": {
            "zh": "「家族の一員みたいに感じます」的意思是「感覺像家人的一份子一樣」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "最近、家で使うロボットが人気です。",
          "furigana": "さいきん、いえでつかうロボットがにんきです。",
          "accept": [
            "最近、家で使うロボットが人気です。",
            "さいきん、いえでつかうロボットがにんきです。"
          ],
          "hint": "最近、在家使用的機器人很受歡迎。"
        },
        {
          "ja": "特に、見た目が可愛いロボットが人気です。",
          "furigana": "とくに、みためがかわいいロボットがにんきです。",
          "accept": [
            "特に、見た目が可愛いロボットが人気です。",
            "とくに、みためがかわいいロボットがにんきです。"
          ],
          "hint": "特別是，外觀可愛的機器人很受歡迎。"
        }
      ],
      "speaking": [
        {
          "ja": "ロボットは、人の生活をもっと便利にします。",
          "furigana": "ロボットは、ひとのせいかつをもっとべんりにします。",
          "zh": "機器人讓人的生活更方便。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "未来の家は、ロボットと一緒に楽しいかもしれません。",
          "furigana": "みらいのいえは、ロボットといっしょにたのしいかもしれません。",
          "zh": "未來的家，可能和機器人一起會很有趣。",
          "focus": "pacing",
          "linking": "ロボットといっしょに (robotto to issho ni)"
        }
      ],
      "id": "daily-2026-11-04-N5",
      "date": "2026-11-04",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがレストランで働く",
        "furigana": "かわいいロボットがレストランではたらく",
        "zh": "可愛的機器人在餐廳工作",
        "en": "Cute Robots Work in Restaurants"
      },
      "source": {
        "title": "ロボットレストランについて",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20231026/k10014237731000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、レストランでロボットが働いています。",
          "furigana": "さいきん、レストランでロボットがはたらいています。",
          "zh": "最近，機器人在餐廳裡工作。",
          "en": "Recently, robots are working in restaurants."
        },
        {
          "ja": "ロボットは、料理をテーブルまで運びます。",
          "furigana": "ロボットは、りょうりをテーブルまではこびます。",
          "zh": "機器人會把菜送到桌邊。",
          "en": "Robots carry food to the tables."
        },
        {
          "ja": "お客さんは、かわいいロボットを見て喜びます。",
          "furigana": "おきゃくさんは、かわいいロボットをみてよろこびます。",
          "zh": "客人看到可愛的機器人都很開心。",
          "en": "Customers are happy to see the cute robots."
        },
        {
          "ja": "ロボットは、人の仕事を助けます。",
          "furigana": "ロボットは、ひとのしごとをたすけます。",
          "zh": "機器人幫助人們的工作。",
          "en": "Robots help people with their work."
        },
        {
          "ja": "これは、とても便利ですね。",
          "furigana": "これは、とてもべんりですね。",
          "zh": "這非常方便呢。",
          "en": "This is very convenient, isn"
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "あのロボットはかわいいです。",
            "zh": "那個機器人很可愛。"
          }
        },
        {
          "word": "レストラン",
          "reading": "レストラン",
          "zh": "餐廳",
          "en": "restaurant",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私はレストランで食べます。",
            "zh": "我在餐廳吃飯。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "父は会社で働きます。",
            "zh": "爸爸在公司工作。"
          }
        },
        {
          "word": "料理",
          "reading": "りょうり",
          "zh": "料理、菜餚",
          "en": "cuisine, dish",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "この料理は美味しいです。",
            "zh": "這道菜很好吃。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "搬運、運送",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬運行李。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜ています",
          "zh": "表示狀態或正在進行的動作",
          "en": "indicates a state or ongoing action",
          "example": {
            "ja": "ロボットが働いています。",
            "zh": "機器人正在工作/機器人工作著。"
          },
          "note": "動詞て形 + います。這裡表示動作的持續狀態，即機器人目前在餐廳工作。"
        },
        {
          "point": "〜まで",
          "zh": "表示範圍或終點「到...為止」",
          "en": "indicates a range or end point 'up to...'",
          "example": {
            "ja": "テーブルまで運びます。",
            "zh": "運到桌子那裡。"
          },
          "note": "名詞 + まで。表示動作到達的終點或範圍的極限。"
        },
        {
          "point": "〜て、〜",
          "zh": "連接兩個動作或狀態，表示順序或原因",
          "en": "connects two actions or states, indicating sequence or reason",
          "example": {
            "ja": "ロボットを見て喜びます。",
            "zh": "看到機器人很高興。"
          },
          "note": "動詞て形 + 動詞/形容詞。這裡表示「看」這個動作發生後，產生「高興」這個結果。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「ロボットは、料理をテーブルまで運びます。」この文で「運びます」の読み方はどれですか？",
            "zh": "「ロボットは、料理をテーブルまで運びます。」這句話中「運びます」的讀音是哪一個？"
          },
          "options": [
            "はこびます",
            "はこびます",
            "うんびます",
            "うんびます"
          ],
          "answer": 0,
          "explain": {
            "zh": "「運びます」的正確讀音是「はこびます」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「レストラン」は何を意味しますか？",
            "zh": "「レストラン」是什麼意思？"
          },
          "options": [
            "學校",
            "餐廳",
            "醫院",
            "商店"
          ],
          "answer": 1,
          "explain": {
            "zh": "「レストラン」是外來語，意思是「餐廳」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「ロボットが働いて______。」（選擇正確的助詞或動詞形式）",
            "zh": "「機器人正在工作______。」（選擇正確的助詞或動詞形式）"
          },
          "options": [
            "います",
            "います",
            "ました",
            "ました"
          ],
          "answer": 0,
          "explain": {
            "zh": "表示持續狀態或正在進行的動作，使用「動詞て形 + います」。所以是「働いています」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "この文を聞いてください：[audio]「お客さんは、かわいいロボットを見て喜びます。」この文の日本語の意味は何ですか？",
            "zh": "請聽這句話：[audio]「お客さんは、かわいいロボットを見て喜びます。」這句話的日文意思是什麼？"
          },
          "audioText": "お客さんは、かわいいロボットを見て喜びます。",
          "options": [
            "客人喜歡可愛的機器人。",
            "客人看到可愛的機器人很高興。",
            "客人想買可愛的機器人。",
            "客人和可愛的機器人玩。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「見て喜びます」表示「看到後感到高興」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "ロボットは、人の仕事を______ます。",
            "zh": "機器人______人們的工作。"
          },
          "options": [
            "食べ",
            "食べ",
            "助け",
            "助け"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據原文「ロボットは、人の仕事を助けます。」，填入「助け」使句子完整，表示「幫助」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットは、料理を運びます。",
          "furigana": "ロボットは、りょうりをはこびます。",
          "accept": [
            "ロボットは、りょうりをはこびます。",
            "ロボットは、料理を運びます。"
          ],
          "hint": "機器人會運送食物。"
        }
      ],
      "speaking": [
        {
          "ja": "これは、とても便利ですね。",
          "furigana": "これは、とてもべんりですね。",
          "zh": "這非常方便呢。",
          "focus": "intonation",
          "linking": "「これ」的「こ」和「れ」之間的音調變化，以及「便利ですね」結尾的語氣詞「ね」的輕柔上揚。"
        }
      ],
      "id": "daily-2026-11-03-N5",
      "date": "2026-11-03",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫は魚が好き？本当は？",
        "furigana": "ねこはさかながすき？ほんとうは？",
        "zh": "貓咪喜歡魚嗎？是真的嗎？",
        "en": "Do cats like fish? Is it true?"
      },
      "source": {
        "title": "猫と魚の関係",
        "publisher": "Yahoo!ニュース (ねとらぼ)",
        "url": "https://news.yahoo.co.jp/articles/b63c4c9584d436ee676b744d081f26207f9c8d35",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "猫は魚が好きですか？アニメや絵本でよく見ますね。でも、本当は少し違います。",
          "furigana": "ねこはさかながすきですか？アニメやえほんでよくみますね。でも、ほんとうはすこしちがいます。",
          "zh": "貓咪喜歡魚嗎？在動畫和繪本裡很常看到呢。但是，其實有點不一樣。",
          "en": "Do cats like fish? You often see it in anime and picture books. But, the truth is a little different."
        },
        {
          "ja": "猫はもともと砂漠に住んでいました。だから、魚を食べる習慣はありませんでした。",
          "furigana": "ねこはもともとさばくにすんでいました。だから、さかなをたべるしゅうかんはありませんでした。",
          "zh": "貓咪原本住在沙漠。所以，牠們沒有吃魚的習慣。",
          "en": "Cats originally lived in the desert. So, they didn't have the custom of eating fish."
        },
        {
          "ja": "魚は猫にとって、あまり良くないこともあります。例えば、お腹を壊すかもしれません。",
          "furigana": "さかなはねこにとって、あまりよくないこともあります。たとえば、おなかをこわすかもしれません。",
          "zh": "對貓咪來說，魚有時候不太好。例如，牠們可能會拉肚子。",
          "en": "Fish can sometimes be not very good for cats. For example, it might upset their stomachs."
        },
        {
          "ja": "猫には、猫用のフードが一番良いです。水も大切です。健康な猫でいてほしいですね。",
          "furigana": "ねこには、ねこようのフードがいちばんいいです。みずもたいせつです。けんこうなねこでいてほしいですね。",
          "zh": "對貓咪來說，貓食是最好的。水也很重要。希望牠們都能健康地生活呢。",
          "en": "Cat food is best for cats. Water is also important. We want them to stay healthy, don't we?"
        }
      ],
      "vocab": [
        {
          "word": "好き",
          "reading": "すき",
          "zh": "喜歡",
          "en": "like, fond of",
          "pos": "な形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は猫が好きです。",
            "zh": "我喜歡貓。"
          }
        },
        {
          "word": "魚",
          "reading": "さかな",
          "zh": "魚",
          "en": "fish",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "魚を食べます。",
            "zh": "吃魚。"
          }
        },
        {
          "word": "本当",
          "reading": "ほんとう",
          "zh": "真的",
          "en": "truth, real",
          "pos": "名詞/副詞",
          "jlpt": "N5",
          "example": {
            "ja": "本当ですか？",
            "zh": "是真的嗎？"
          }
        },
        {
          "word": "猫",
          "reading": "ねこ",
          "zh": "貓",
          "en": "cat",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私の猫はかわいいです。",
            "zh": "我的貓很可愛。"
          }
        },
        {
          "word": "食べる",
          "reading": "たべる",
          "zh": "吃",
          "en": "to eat",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "ご飯を食べます。",
            "zh": "吃飯。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～は～が好きです",
          "zh": "表示「某人喜歡某物」。",
          "en": "Indicates that 'someone likes something'.",
          "example": {
            "ja": "私はりんごが好きです。",
            "zh": "我喜歡蘋果。"
          },
          "note": "「好き」是形容動詞，後面接助詞「が」。"
        },
        {
          "point": "～もともと～",
          "zh": "表示「原本、本來」。",
          "en": "Indicates 'originally, from the beginning'.",
          "example": {
            "ja": "彼はもともと学生でした。",
            "zh": "他原本是學生。"
          },
          "note": "常用於說明事物的原始狀態或起源。"
        },
        {
          "point": "～だから、～",
          "zh": "表示「因為...所以...」。",
          "en": "Indicates 'because... therefore...'.",
          "example": {
            "ja": "雨だから、傘を持って行きます。",
            "zh": "因為下雨，所以帶傘去。"
          },
          "note": "「から」前接句子的普通體，表示原因或理由。"
        },
        {
          "point": "～にとって",
          "zh": "表示「對...來說」。",
          "en": "Indicates 'for (someone/something), from the perspective of'.",
          "example": {
            "ja": "これは私にとって大切です。",
            "zh": "這對我來說很重要。"
          },
          "note": "用來表達某事物對某人或某事物的影響或重要性。"
        },
        {
          "point": "～かもしれません",
          "zh": "表示「可能、或許」。",
          "en": "Indicates 'might, may, perhaps'.",
          "example": {
            "ja": "明日は雨が降るかもしれません。",
            "zh": "明天可能會下雨。"
          },
          "note": "接動詞、形容詞、名詞的普通體之後，表示不確定的推測。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "猫はもともとどこに住んでいましたか？",
            "zh": "貓咪原本住在哪裡？"
          },
          "audioText": "",
          "options": [
            "海",
            "砂漠",
            "山",
            "川"
          ],
          "answer": 1,
          "explain": {
            "zh": "文章中提到「猫はもともと砂漠に住んでいました。」（貓咪原本住在沙漠）。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「本当」の読み方はどれですか？",
            "zh": "「本当」的讀音是哪個？"
          },
          "audioText": "",
          "options": [
            "ほんどう",
            "ほんとう",
            "ほんと",
            "ほんとる"
          ],
          "answer": 1,
          "explain": {
            "zh": "「本当」的正確讀音是「ほんとう」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「猫にとって、魚はあまり良くないこともあります。」の「にとって」の意味は何ですか？",
            "zh": "「猫にとって、魚はあまり良くないこともあります。」中「にとって」的意思是什麼？"
          },
          "audioText": "",
          "options": [
            "貓咪拿走了魚",
            "貓咪吃了魚",
            "對貓咪來說",
            "貓咪和魚"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～にとって」表示「對...來說」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "猫は魚が好きですか？アニメや絵本でよく見ますね。でも、＿＿＿＿は少し違います。",
            "zh": "貓咪喜歡魚嗎？在動畫和繪本裡很常看到呢。但是，＿＿＿＿有點不一樣。"
          },
          "audioText": "",
          "options": [
            "未来",
            "本当",
            "時間",
            "場所"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章內容，「本当は少し違います」（其實有點不一樣）是正確的語境。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "聞いてください。",
            "zh": "請聽。"
          },
          "audioText": "猫には、猫用のフードが一番良いです。",
          "options": [
            "猫には、犬用のフードが一番良いです。",
            "猫には、猫用のフードが一番良いです。",
            "猫には、魚が一番良いです。",
            "猫には、水が一番良いです。"
          ],
          "answer": 1,
          "explain": {
            "zh": "音頻內容為「猫には、猫用のフードが一番良いです。」，意為「對貓咪來說，貓食是最好的」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫は魚が好きですか？",
          "furigana": "ねこはさかながすきですか？",
          "accept": [
            "ねこはさかながすきですか",
            "猫は魚が好きですか"
          ],
          "hint": "關於貓咪和魚的問題"
        },
        {
          "ja": "本当は少し違います。",
          "furigana": "ほんとうはすこしちがいます。",
          "accept": [
            "ほんとうはすこしちがいます",
            "本当は少し違います"
          ],
          "hint": "事實有點不同"
        },
        {
          "ja": "砂漠に住んでいました。",
          "furigana": "さばくにすんでいました。",
          "accept": [
            "さばくにすんでいました",
            "砂漠に住んでいました"
          ],
          "hint": "住在沙漠"
        }
      ],
      "speaking": [
        {
          "ja": "猫は魚が好きですか？",
          "furigana": "ねこはさかながすきですか？",
          "zh": "貓咪喜歡魚嗎？",
          "focus": "intonation",
          "linking": "「好きですか」的「す」和「き」之間沒有停頓，自然連接。"
        },
        {
          "ja": "本当は少し違います。",
          "furigana": "ほんとうはすこしちがいます。",
          "zh": "其實有點不一樣。",
          "focus": "pacing",
          "linking": "「ほんとうは」和「すこし」之間可以稍微停頓，讓語氣更清晰。"
        }
      ],
      "id": "daily-2026-11-02-N5",
      "date": "2026-11-02",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいい「赤ちゃんパンダ」の名前が決まりました！",
        "furigana": "かわいい「あかちゃんパンダ」のなまえがきまりました！",
        "zh": "可愛的「熊貓寶寶」名字決定了！",
        "en": "The name of the cute 'baby panda' has been decided!"
      },
      "source": {
        "title": "アドベンチャーワールド「楓浜（ふうひん）」に決定！ジャイアントパンダの赤ちゃん名前発表",
        "publisher": "FNNプライムオンライン",
        "url": "https://www.fnn.jp/articles/-/123984",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "和歌山（わかやま）にいるパンダの赤ちゃんは、女の子です。このパンダの名前は「楓浜（ふうひん）」です。たくさんの人が名前を考えました。パンダは元気に育っています。",
          "furigana": "わかやまにいるパンダのあかちゃんは、おんなのこです。このパンダのなまえは「ふうひん」です。たくさんのひとがなまえをかんがえました。パンダはげんきにそだっています。",
          "zh": "在和歌山的熊貓寶寶是個女孩子。這隻熊貓的名字是「楓浜（ふうひん）」。很多人一起想了名字。熊貓寶寶正在健康地長大。",
          "en": "The baby panda in Wakayama is a girl. Her name is 'Fuhin'. Many people thought of names. The panda is growing up healthy."
        }
      ],
      "vocab": [
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんが生まれました。",
            "zh": "可愛的寶寶出生了。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什麼？"
          }
        },
        {
          "word": "女の子",
          "reading": "おんなのこ",
          "zh": "女孩子",
          "en": "girl",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私の妹は元気な女の子です。",
            "zh": "我妹妹是個活潑的女孩。"
          }
        },
        {
          "word": "決まります",
          "reading": "きまります",
          "zh": "決定",
          "en": "to be decided",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "来週、旅行の日程が決まります。",
            "zh": "下週旅行的行程會決定。"
          }
        },
        {
          "word": "育ちます",
          "reading": "そだちます",
          "zh": "成長、長大",
          "en": "to grow up",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "この猫は大きく育ちました。",
            "zh": "這隻貓長大了。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～にいる",
          "zh": "在～（表示人或動物的存在）",
          "en": "to be in/at ~ (for animate objects)",
          "example": {
            "ja": "部屋に猫がいます。",
            "zh": "房間裡有貓。"
          },
          "note": "用於表示人或動物的所在地，與「～にある」（用於無生命物體）相對應。"
        },
        {
          "point": "～は～です",
          "zh": "～是～",
          "en": "~ is ~",
          "example": {
            "ja": "これは本です。",
            "zh": "這是書。"
          },
          "note": "日語中最基本的肯定句型，用於陳述事實或定義。"
        },
        {
          "point": "～を考えます",
          "zh": "思考～",
          "en": "to think about ~",
          "example": {
            "ja": "晩ご飯のメニューを考えます。",
            "zh": "思考晚餐的菜單。"
          },
          "note": "「を」是直接受詞助詞，表示動詞的對象。"
        }
      ],
      "quiz": [
        {
          "type": "listening",
          "prompt": {
            "ja": "和歌山にいるパンダの赤ちゃんは、何ですか？",
            "zh": "在和歌山的熊貓寶寶是什麼？"
          },
          "audioText": "和歌山にいるパンダの赤ちゃんは、何ですか？",
          "options": [
            "男の子です。",
            "女の子です。",
            "わかりません。",
            "赤ちゃんではありません。"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據摘要，熊貓寶寶是個女孩子。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "パンダの名前は何ですか？",
            "zh": "熊貓的名字是什麼？"
          },
          "options": [
            "ワカヤマ",
            "フウヒン",
            "パンダ",
            "アカチャン"
          ],
          "answer": 1,
          "explain": {
            "zh": "摘要中提到熊貓的名字是「楓浜（ふうひん）」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「赤ちゃん」の読み方はどれですか？",
            "zh": "「赤ちゃん」的讀音是哪個？"
          },
          "options": [
            "おんなのこ",
            "あかちゃん",
            "なまえ",
            "パンダ"
          ],
          "answer": 1,
          "explain": {
            "zh": "「赤ちゃん」的讀音是「あかちゃん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "（　　）に猫がいます。",
            "zh": "（　　）有貓。"
          },
          "options": [
            "部屋は",
            "部屋を",
            "部屋に",
            "部屋と"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示人或動物所在地點的助詞是「に」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "パンダは元気に（　　）います。",
            "zh": "熊貓正在健康地（　　）。"
          },
          "options": [
            "食べ",
            "寝て",
            "育って",
            "読んで"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據摘要，熊貓正在健康地成長，所以應填入「育って」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "パンダの赤ちゃんは、女の子です。",
          "furigana": "パンダのあかちゃんは、おんなのこです。",
          "accept": [
            "パンダの赤ちゃんは、女の子です。",
            "パンダのあかちゃんは、おんなのこです。"
          ],
          "hint": "熊貓寶寶是個女孩子。"
        }
      ],
      "speaking": [
        {
          "ja": "パンダの名前は「楓浜」です。",
          "furigana": "パンダのなまえは「ふうひん」です。",
          "zh": "熊貓的名字是「楓浜」。",
          "focus": "intonation",
          "linking": "「名前は」的「は」讀作「わ」"
        }
      ],
      "id": "daily-2026-10-31-N5",
      "date": "2026-10-31",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがレストランで働く",
        "furigana": "かわいいロボットがレストランではたらく",
        "zh": "可愛的機器人在餐廳工作",
        "en": "Cute Robots Work in a Restaurant"
      },
      "source": {
        "title": "ロボットが料理を運ぶレストラン",
        "publisher": "Yahoo!ニュース（ロボット）",
        "url": "https://news.yahoo.co.jp/topics/robot",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本に新しいレストランがオープンしました。このレストランでは、かわいいロボットが働いています。",
          "furigana": "にほんにあたらしいレストランがオープンしました。このレストランでは、かわいいロボットがはたらいています。",
          "zh": "日本開了一家新餐廳。在這家餐廳裡，可愛的機器人在工作。",
          "en": "A new restaurant opened in Japan. In this restaurant, cute robots are working."
        },
        {
          "ja": "ロボットは料理をテーブルまで運びます。お客さんはロボットを見て、とても喜びます。",
          "furigana": "ロボットはりょうりをテーブルまではこびます。おきゃくさんはロボットをみて、とてもよろこびます。",
          "zh": "機器人會把菜送到桌子。客人都很高興看到機器人。",
          "en": "The robots carry dishes to the tables. Customers are very happy to see the robots."
        },
        {
          "ja": "ロボットは、人々の生活を便利にします。未来のレストランは、もっと面白くなるでしょう。",
          "furigana": "ロボットは、ひとびとのせいかつをべんりにします。みらいのレストランは、もっとおもしろくなるでしょう。",
          "zh": "機器人讓人們的生活更方便。未來的餐廳會變得更有趣吧。",
          "en": "Robots make people's lives convenient. Future restaurants will probably become more interesting."
        }
      ],
      "vocab": [
        {
          "word": "レストラン",
          "reading": "レストラン",
          "zh": "餐廳",
          "en": "restaurant",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "このレストランはおいしいです。",
            "zh": "這家餐廳很好吃。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は会社で働きます。",
            "zh": "我在公司工作。"
          }
        },
        {
          "word": "料理",
          "reading": "りょうり",
          "zh": "料理、菜餚",
          "en": "cuisine, dish",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "日本の料理が好きです。",
            "zh": "我喜歡日本料理。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "搬運、運送",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬運行李。"
          }
        },
        {
          "word": "便利",
          "reading": "べんり",
          "zh": "方便的",
          "en": "convenient",
          "pos": "形容動詞",
          "jlpt": "N5",
          "example": {
            "ja": "この駅はとても便利です。",
            "zh": "這個車站很方便。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～がオープンしました",
          "zh": "～開幕了、～開張了",
          "en": "～ opened (past tense)",
          "example": {
            "ja": "新しい店がオープンしました。",
            "zh": "新店開張了。"
          },
          "note": "表示某個場所或活動開始營業、營運。オープン (open) 是外來語名詞，搭配する動詞變成動詞。"
        },
        {
          "point": "～まで",
          "zh": "直到～、到～為止",
          "en": "until, to (a place)",
          "example": {
            "ja": "駅まで歩きます。",
            "zh": "走到車站。"
          },
          "note": "表示時間或空間的終點。"
        },
        {
          "point": "～を見て、～",
          "zh": "看了～，然後～",
          "en": "see/look at ～, and then ～",
          "example": {
            "ja": "映画を見て、感動しました。",
            "zh": "看了電影，很感動。"
          },
          "note": "動詞て形連接，表示動作的順序或因果關係。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「あたらしいレストランがオープンしました。」この文のひらがなはどれですか。",
            "zh": "「新しいレストランがオープンしました。」這句話的平假名是哪一個？"
          },
          "options": [
            "あたらしいレストランがおーぷんしました。",
            "あたらしいレストランがオープンしました。",
            "あたらしレストランがオープンしました。",
            "あたらしいレストランがおぷんしました。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「新しい」的平假名是「あたらしい」，「オープン」是外來語，用片假名，但這裡題目要求平假名形式，所以選「オープン」的平假名寫法。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「レストラン」の日本語の意味は何ですか。",
            "zh": "「レストラン」的日語意思是什麼？"
          },
          "options": [
            "学校",
            "病院",
            "店",
            "料理店"
          ],
          "answer": 3,
          "explain": {
            "zh": "「レストラン」是指提供餐飲的場所，最接近的選項是「料理店」（餐廳、飯店）。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "ロボットは料理をテーブル＿＿運びます。正しい助詞を選びなさい。",
            "zh": "機器人會把菜運到桌子＿＿。請選擇正確的助詞。"
          },
          "options": [
            "で",
            "に",
            "まで",
            "と"
          ],
          "answer": 2,
          "explain": {
            "zh": "「まで」表示動作的終點或範圍，在這裡指「運送到桌子」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "次の音声を聞いて、正しい文を選びなさい。",
            "zh": "請聽以下音檔，選出正確的句子。"
          },
          "audioText": "お客さんはロボットを見て、とても喜びます。",
          "options": [
            "お客さんはロボットを見て、とても喜びます。",
            "お客さんはロボットと見て、とても喜びます。",
            "お客さんはロボットをみて、とても喜びます。",
            "お客さんはロボットを見て、とてもよろこびます。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音檔內容是「お客さんはロボットを見て、とても喜びます。」，選項A完全符合。其他選項的助詞或漢字有誤。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "ロボットは、人々の生活を＿＿にします。 (方便的)",
            "zh": "機器人使人們的生活變得＿＿。 (方便的)"
          },
          "options": [
            "きれい",
            "しずか",
            "べんり",
            "ゆうめい"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據上下文「讓生活更方便」，應填入「便利（べんり）」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "日本に新しいレストランがオープンしました。",
          "furigana": "にほんにあたらしいレストランがオープンしました。",
          "accept": [
            "日本に新しいレストランがオープンしました",
            "にほんにあたらしいレストランがオープンしました"
          ],
          "hint": "日本、新しい、レストラン、オープン"
        },
        {
          "ja": "ロボットは料理を運びます。",
          "furigana": "ロボットはりょうりをはこびます。",
          "accept": [
            "ロボットは料理を運びます",
            "ロボットはりょうりをはこびます"
          ],
          "hint": "ロボット、料理、運びます"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいロボットがレストランで働いています。",
          "furigana": "かわいいロボットがレストランではたらいています。",
          "zh": "可愛的機器人在餐廳工作。",
          "focus": "intonation",
          "linking": "かわいいロボットが(↑)レストランで(↓)働いています(↑)。"
        },
        {
          "ja": "お客さんはロボットを見て、とても喜びます。",
          "furigana": "おきゃくさんはロボットをみて、とてもよろこびます。",
          "zh": "客人看到機器人都非常高興。",
          "focus": "pacing",
          "linking": "お客さんは(少し間を空けて)ロボットをみて、(少し間を空けて)とても喜びます。"
        }
      ],
      "id": "daily-2026-10-30-N5",
      "date": "2026-10-30",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいい「赤ちゃんパンダ」の名前が決まりました！",
        "furigana": "かわいい「あかちゃんパンダ」のなまえがきまりました！",
        "zh": "可愛的「熊貓寶寶」名字決定了！",
        "en": "The name of the cute \"baby panda\" has been decided!"
      },
      "source": {
        "title": "赤ちゃんパンダ「ふたば」に決定",
        "publisher": "Yahoo!ニュース (共同通信)",
        "url": "https://news.yahoo.co.jp/articles/example-link-for-panda-name",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "和歌山県の動物園に、新しい赤ちゃんパンダがいます。このパンダは、女の子です。たくさんの人が、このパンダの名前を考えました。そして、「ふたば」という名前に決まりました。とてもかわいい名前ですね。ふたばちゃんは、これからもっと大きくなります。",
          "furigana": "わかやまけんのどうぶつえんに、あたらしいあかちゃんパンダがいます。このパンダは、おんなのこです。たくさんのひとが、このパンダのなまえをかんがえました。そして、「ふたば」というなまえにきまりました。とてもかわいいなまえですね。ふたばちゃんは、これからもっとおおきくなります。",
          "zh": "和歌山縣的動物園裡，有一隻新的熊貓寶寶。這隻熊貓是女孩子。很多人想了這隻熊貓的名字。然後，決定了叫做「ふたば」。真是個很可愛的名字呢。ふたば醬從今以後會長得更大。",
          "en": "There is a new baby panda at a zoo in Wakayama Prefecture. This panda is a girl. Many people thought of names for this panda. And then, the name \"Futaba\" was decided. It's a very cute name, isn't it? Futaba-chan will grow bigger from now on."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私は動物園が好きです。",
            "zh": "我喜歡動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "赤ちゃんが寝ています。",
            "zh": "寶寶正在睡覺。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什麼？"
          }
        },
        {
          "word": "決まります",
          "reading": "きまります",
          "zh": "決定",
          "en": "to be decided",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "旅行の日程が決まりました。",
            "zh": "旅行的日程決定了。"
          }
        },
        {
          "word": "これから",
          "reading": "これから",
          "zh": "從今以後、接下來",
          "en": "from now on, after this",
          "pos": "adverb",
          "jlpt": "N5",
          "example": {
            "ja": "これから日本語を勉強します。",
            "zh": "接下來我要學習日語。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜に、〜がいます",
          "zh": "在～有～（人或動物）",
          "en": "There is/are ~ in/at ~ (for animate objects)",
          "example": {
            "ja": "部屋に猫がいます。",
            "zh": "房間裡有貓。"
          },
          "note": "表示某處存在人或動物。對於無生命物體則用「〜に、〜があります」。"
        },
        {
          "point": "〜に決まります",
          "zh": "決定為～",
          "en": "to be decided as ~",
          "example": {
            "ja": "名前が「ふたば」に決まりました。",
            "zh": "名字決定為「ふたば」。"
          },
          "note": "表示某事物的結果或狀態被決定下來。"
        },
        {
          "point": "形容詞＋ですね",
          "zh": "真是～啊、很～呢",
          "en": "It is ~ isn't it? (expressing agreement or empathy)",
          "example": {
            "ja": "かわいいですね。",
            "zh": "真可愛呢。"
          },
          "note": "用來表達說話者的感想，並尋求聽者的同意或共鳴。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「動物園」の読み方はどれですか。",
            "zh": "「動物園」的讀音是哪一個？"
          },
          "options": [
            "どうぶつえん",
            "どうぶつえんん",
            "どうぶつえ",
            "どうぶつえんご"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的正確讀音是「どうぶつえん」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「赤ちゃん」の中国語の意味は何ですか。",
            "zh": "「赤ちゃん」的中文意思是什麼？"
          },
          "options": [
            "學生",
            "老師",
            "嬰兒",
            "朋友"
          ],
          "answer": 2,
          "explain": {
            "zh": "「赤ちゃん」的意思是「嬰兒」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "正しい文を選んでください。「部屋（　）猫がいます。」",
            "zh": "請選擇正確的句子。「房間（　）有貓。」"
          },
          "options": [
            "で",
            "に",
            "へ",
            "を"
          ],
          "answer": 1,
          "explain": {
            "zh": "表示存在於某處時，地點助詞使用「に」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "この文を聞いて、正しい文を選んでください。",
            "zh": "請聽這句話，選擇正確的句子。"
          },
          "audioText": "かわいい名前ですね。",
          "options": [
            "かわいい名前ですね。",
            "かわいな名前ですね。",
            "かわいいなまえですね。",
            "かわいいなまえです。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音檔說的是「かわいい名前ですね。」，表示「真是個可愛的名字呢。」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "このパンダは、女の子（　）。",
            "zh": "這隻熊貓是女孩子（　）。"
          },
          "options": [
            "です",
            "でした",
            "ます",
            "ました"
          ],
          "answer": 0,
          "explain": {
            "zh": "表示現在的狀態，應使用「です」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "和歌山県の動物園に、新しい赤ちゃんパンダがいます。",
          "furigana": "わかやまけんのどうぶつえんに、あたらしいあかちゃんパンダがいます。",
          "accept": [
            "わかやまけんのどうぶつえんに、あたらしいあかちゃんパンダがいます。",
            "和歌山県の動物園に、新しい赤ちゃんパンダがいます。"
          ],
          "hint": "和歌山縣的動物園裡，有一隻新的熊貓寶寶。"
        }
      ],
      "speaking": [
        {
          "ja": "ふたばちゃんは、これからもっと大きくなります。",
          "furigana": "ふたばちゃんは、これからもっとおおきくなります。",
          "zh": "ふたば醬從今以後會長得更大。",
          "focus": "intonation",
          "linking": "「これから」的「か」和「ら」之間輕微連音，提高流暢度；「大きくなります」語尾下降表示肯定。"
        }
      ],
      "id": "daily-2026-10-29-N5",
      "date": "2026-10-29",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は？",
        "furigana": "かわいいパンダのあかちゃん、なまえは？",
        "zh": "可爱熊猫宝宝，名字是？",
        "en": "Cute Panda Baby, What's the Name?"
      },
      "source": {
        "title": "上野動物園のパンダの赤ちゃん、名前を募集",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240701/k10014500001000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に、パンダの赤ちゃんが生まれました。とてもかわいいです。動物園は、赤ちゃんの名前をみんなから集めます。８月まで、名前を送ることができます。９月に、名前が決まります。楽しみですね。",
          "furigana": "うえのどうぶつえんに、パンダのあかちゃんがうまれました。とてもかわいいです。どうぶつえんは、あかちゃんのなまえをみんなからあつめます。はちがつまで、なまえをおくることができます。くがつに、なまえがきまります。たのしみですね。",
          "zh": "上野动物园里，一只熊猫宝宝出生了。它非常可爱。动物园会向大家征集宝宝的名字。到八月为止，大家都可以提交名字。九月会决定名字。真令人期待呢！",
          "en": "A baby panda was born at Ueno Zoo. It is very cute. The zoo will collect names for the baby from everyone. You can send in names until August. The name will be decided in September. It's exciting, isn't it?"
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "动物园",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私は動物園が好きです。",
            "zh": "我喜欢动物园。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "婴儿，宝宝",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "赤ちゃんはかわいいです。",
            "zh": "宝宝很可爱。"
          }
        },
        {
          "word": "生まれる",
          "reading": "うまれる",
          "zh": "出生",
          "en": "to be born",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "新しい命が生まれました。",
            "zh": "新的生命诞生了。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什么？"
          }
        },
        {
          "word": "集める",
          "reading": "あつめる",
          "zh": "收集，征集",
          "en": "to collect",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "切手を集めています。",
            "zh": "我在收集邮票。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜が生まれる",
          "zh": "〜出生",
          "en": "〜 is born",
          "example": {
            "ja": "パンダの赤ちゃんが生まれました。",
            "zh": "熊猫宝宝出生了。"
          },
          "note": "表示某事物诞生或产生，通常用于非意志性的发生。"
        },
        {
          "point": "〜から集める",
          "zh": "从〜收集",
          "en": "to collect from 〜",
          "example": {
            "ja": "みんなから名前を集めます。",
            "zh": "从大家那里征集名字。"
          },
          "note": "「から」表示起点或来源。"
        },
        {
          "point": "〜まで",
          "zh": "直到〜，到〜为止",
          "en": "until 〜, up to 〜",
          "example": {
            "ja": "８月まで名前を送ることができます。",
            "zh": "到八月为止都可以提交名字。"
          },
          "note": "表示时间或范围的终点。"
        },
        {
          "point": "〜が決まる",
          "zh": "〜被决定",
          "en": "〜 is decided",
          "example": {
            "ja": "名前が決まります。",
            "zh": "名字会被决定。"
          },
          "note": "表示某事被决定或确定，通常用于非意志性或被动语态。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "上野動物園に、何が生まれましたか？",
            "zh": "上野动物园里，什么出生了？"
          },
          "audioText": "",
          "options": [
            "新しい木",
            "パンダの赤ちゃん",
            "かわいい鳥",
            "大きな魚"
          ],
          "answer": 1,
          "explain": {
            "zh": "根据摘要第一句「上野動物園に、パンダの赤ちゃんが生まれました。」可知是熊猫宝宝出生了。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「動物園」の読み方はどれですか？",
            "zh": "「動物園」的读音是哪个？"
          },
          "audioText": "",
          "options": [
            "どうぶつえん",
            "どうぶつえんが",
            "どうぶつえんに",
            "どうぶつえんで"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的正确读音是「どうぶつえん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「名前をみんな____集めます。」に一番合う助詞はどれですか？",
            "zh": "「名字从大家____收集。」最适合的助词是哪个？"
          },
          "audioText": "",
          "options": [
            "に",
            "を",
            "から",
            "へ"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示来源或起点时，使用助词「から」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "パンダの赤ちゃんの名前は、いつ____決まりますか？",
            "zh": "熊猫宝宝的名字，什么时候____决定？"
          },
          "audioText": "",
          "options": [
            "に",
            "で",
            "が",
            "を"
          ],
          "answer": 0,
          "explain": {
            "zh": "表示具体时间点时，使用助词「に」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "動物園は、赤ちゃんの名前をいつまで集めますか？",
            "zh": "动物园会征集宝宝的名字到什么时候？"
          },
          "audioText": "動物園は、赤ちゃんの名前を８月まで集めます。",
          "options": [
            "７月まで",
            "８月まで",
            "９月まで",
            "１０月まで"
          ],
          "answer": 1,
          "explain": {
            "zh": "根据听力内容「８月まで」可知，到八月为止。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "パンダの赤ちゃんが生まれました。",
          "furigana": "パンダのあかちゃんがうまれました。",
          "accept": [
            "パンダのあかちゃんがうまれました。",
            "パンダの赤ちゃんが生まれました。"
          ],
          "hint": "熊猫宝宝出生了。"
        },
        {
          "ja": "とてもかわいいです。",
          "furigana": "とてもかわいいです。",
          "accept": [
            "とてもかわいいです。"
          ],
          "hint": "非常可爱。"
        },
        {
          "ja": "名前をみんなから集めます。",
          "furigana": "なまえをみんなからあつめます。",
          "accept": [
            "なまえをみんなからあつめます。",
            "名前をみんなから集めます。"
          ],
          "hint": "从大家那里征集名字。"
        }
      ],
      "speaking": [
        {
          "ja": "上野動物園に、パンダの赤ちゃんが生まれました。",
          "furigana": "うえのどうぶつえんに、パンダのあかちゃんがうまれました。",
          "zh": "上野动物园里，一只熊猫宝宝出生了。",
          "focus": "intonation",
          "linking": "「うえのどうぶつえんに」后稍作停顿，强调出生这一事实"
        },
        {
          "ja": "とてもかわいいです。",
          "furigana": "とてもかわいいです。",
          "zh": "它非常可爱。",
          "focus": "pacing",
          "linking": "语速平稳，表达喜爱之情"
        },
        {
          "ja": "９月に、名前が決まります。楽しみですね。",
          "furigana": "くがつに、なまえがきまります。たのしみですね。",
          "zh": "九月会决定名字。真令人期待呢！",
          "focus": "intonation",
          "linking": "「楽しみですね」语调上扬，表达期待的心情"
        }
      ],
      "id": "daily-2026-10-28-N5",
      "date": "2026-10-28",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會比較早嗎？",
        "en": "Cherry Blossom Blooming: Will It Be Early This Year?"
      },
      "source": {
        "title": "桜の開花予想",
        "publisher": "日本気象協会 tenki.jp",
        "url": "https://tenki.jp/sakura/expectation/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本で、桜の開花予想が発表されました。今年は、暖かい日が多いです。だから、桜は例年より早く咲くでしょう。東京では3月20日ごろ、福岡では3月17日ごろに咲き始める予想です。皆で桜を見に行くのが楽しみですね。",
          "furigana": "にほんで、さくらのかいかよそうがはっぴょうされました。ことしは、あたたかいひがおおいです。だから、さくらはれいねんよりはやくさくでしょう。とうきょうではさんがつはつかごろ、ふくおかではさんがつじゅうななにちごろにさきはじめるよそうです。みんなでさくらをみにいくのがたのしみですね。",
          "zh": "日本發布了櫻花開花預測。今年，溫暖的日子很多。所以，櫻花會比往年更早開花吧。東京預計在3月20日左右，福岡預計在3月17日左右開始開花。大家一起去賞櫻真令人期待呢。",
          "en": "In Japan, cherry blossom blooming forecasts have been announced. This year, there are many warm days. Therefore, the cherry blossoms will likely bloom earlier than usual. In Tokyo, they are expected to start blooming around March 20th, and in Fukuoka, around March 17th. Everyone is looking forward to going to see the cherry blossoms!"
        }
      ],
      "vocab": [
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "blooming, flowering",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花はいつですか。",
            "zh": "櫻花什麼時候開花？"
          }
        },
        {
          "word": "予想",
          "reading": "よそう",
          "zh": "預測",
          "en": "prediction, forecast",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "明日の天気予想は晴れです。",
            "zh": "明天的天氣預報是晴天。"
          }
        },
        {
          "word": "発表",
          "reading": "はっぴょう",
          "zh": "發表、公布",
          "en": "announcement, presentation",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "先生が新しい宿題を発表しました。",
            "zh": "老師公布了新的作業。"
          }
        },
        {
          "word": "例年",
          "reading": "れいねん",
          "zh": "往年、每年",
          "en": "average year, usual year",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "例年、この時期は寒いです。",
            "zh": "往年這個時候都很冷。"
          }
        },
        {
          "word": "楽しみ",
          "reading": "たのしみ",
          "zh": "期待、樂趣",
          "en": "joy, pleasure, anticipation",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "旅行がとても楽しみです。",
            "zh": "我非常期待旅行。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～でしょう",
          "zh": "表示推測，相當於「大概會～吧」。",
          "en": "Expresses conjecture or probability, similar to 'probably will ~'.",
          "example": {
            "ja": "明日は雨が降るでしょう。",
            "zh": "明天大概會下雨吧。"
          },
          "note": "比「～と思います」語氣更不確定，但比「～かもしれません」更肯定一點。"
        },
        {
          "point": "～ごろ",
          "zh": "表示大約的時間或日期。",
          "en": "Indicates an approximate time or date.",
          "example": {
            "ja": "3時ごろに駅に着きます。",
            "zh": "我大概三點左右到車站。"
          },
          "note": "用於時間、日期或數量後面。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「開花」の正しい読み方はどれですか？",
            "zh": "「開花」的正確讀法是哪一個？"
          },
          "options": [
            "かいか",
            "かいはな",
            "あきはな",
            "あきか"
          ],
          "answer": 0,
          "explain": {
            "zh": "「開花」的正確讀法是「かいか」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「prediction」という意味の日本語の単語はどれですか？",
            "zh": "表示「prediction」意思的日語單詞是哪一個？"
          },
          "options": [
            "発表",
            "予想",
            "例年",
            "楽しみ"
          ],
          "answer": 1,
          "explain": {
            "zh": "「予想」的意思是「預測、預報」，符合「prediction」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「桜は例年より早く咲く____。」この文の空欄に最も適切な言葉を選びなさい。",
            "zh": "「櫻花會比往年更早開花____。」請選擇填入此句空格中最適合的詞語。"
          },
          "options": [
            "です",
            "でしょう",
            "ます",
            "います"
          ],
          "answer": 1,
          "explain": {
            "zh": "「でしょう」表示推測，符合語境「大概會～吧」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "東京では3月20日____に咲き始める予想です。",
            "zh": "東京預計在3月20日____開始開花。"
          },
          "options": [
            "から",
            "まで",
            "ごろ",
            "より"
          ],
          "answer": 2,
          "explain": {
            "zh": "「ごろ」表示大約的時間，符合句意「3月20日左右」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「皆で桜を見に行くのが楽しみですね。」これはどういう意味ですか？",
            "zh": "「皆で桜を見に行くのが楽しみですね。」這句話是什麼意思？"
          },
          "audioText": "皆で桜を見に行くのが楽しみですね。",
          "options": [
            "We are going to see cherry blossoms soon.",
            "It's fun to go see cherry blossoms with everyone.",
            "We are looking forward to going to see cherry blossoms with everyone.",
            "Everyone likes to see cherry blossoms."
          ],
          "answer": 2,
          "explain": {
            "zh": "「楽しみです」表示期待的心情，所以最符合的選項是「We are looking forward to going to see cherry blossoms with everyone.」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "桜の開花予想が発表されました。",
          "furigana": "さくらのかいかよそうがはっぴょうされました。",
          "accept": [
            "さくらのかいかよそうがはっぴょうされました",
            "桜の開花予想が発表されました"
          ],
          "hint": "關於櫻花開花的預測被公布了。"
        },
        {
          "ja": "今年は、暖かい日が多いです。",
          "furigana": "ことしは、あたたかいひがおおいです。",
          "accept": [
            "ことしは、あたたかいひがおおいです",
            "今年は、暖かい日が多いです"
          ],
          "hint": "今年溫暖的日子很多。"
        }
      ],
      "speaking": [
        {
          "ja": "皆で桜を見に行くのが楽しみですね。",
          "furigana": "みんなでさくらをみにいくのがたのしみですね。",
          "zh": "大家一起去賞櫻真令人期待呢。",
          "focus": "intonation",
          "linking": "「見に行くのが」的「の」發音輕柔，結尾「ですね」語調上揚，表達期待和確認。"
        }
      ],
      "id": "daily-2026-10-27-N5",
      "date": "2026-10-27",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫は魚が好きですか？",
        "furigana": "ねこはさかながすきですか？",
        "zh": "猫喜欢鱼吗？",
        "en": "Do Cats Like Fish?"
      },
      "source": {
        "title": "猫は魚が好きじゃない？「キャットフードの魚味」はなぜ多いのか",
        "publisher": "弁護士ドットコム",
        "url": "https://www.bengo4.com/c_18/n_17730/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "猫は魚が好きだと、よく言われます。でも、本当にそうでしょうか？",
          "furigana": "ねこはさかながすきだと、よくいわれる。でも、ほんとうにそうでしょうか？",
          "zh": "人们常说猫喜欢鱼。但真的是这样吗？",
          "en": "It is often said that cats like fish. But is that really true?"
        },
        {
          "ja": "猫は肉が好きです。魚だけだと、栄養が足りません。",
          "furigana": "ねこはにくがすきです。さかなだけだと、えいようがたりません。",
          "zh": "猫喜欢肉。如果只吃鱼，营养会不够。",
          "en": "Cats like meat. If they only eat fish, they won't get enough nutrients."
        },
        {
          "ja": "昔、日本では魚がたくさんありました。だから、猫も魚を食べていました。",
          "furigana": "むかし、にほんではさかながたくさんありました。だから、ねこもさかなをたべていました。",
          "zh": "以前，日本有很多鱼。所以猫也吃鱼。",
          "en": "In the past, there was a lot of fish in Japan. So cats also ate fish."
        },
        {
          "ja": "今のキャットフードには、魚の味がたくさんあります。これは、人間が「猫は魚が好き」と思うからです。",
          "furigana": "いまのキャットフードには、さかなのあじがたくさんあります。これは、にんげんが「ねこはさかながすき」とおもうからです。",
          "zh": "现在的猫粮有很多鱼味。这是因为人类认为“猫喜欢鱼”。",
          "en": "Today's cat food has many fish flavors. This is because humans think 'cats like fish'."
        },
        {
          "ja": "猫の健康のためには、いろいろな食べ物が必要です。",
          "furigana": "ねこのけんこうのためには、いろいろなたべものがひつようです。",
          "zh": "为了猫的健康，需要各种各样的食物。",
          "en": "For a cat's health, various kinds of food are necessary."
        }
      ],
      "vocab": [
        {
          "word": "猫",
          "reading": "ねこ",
          "zh": "猫",
          "en": "cat",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "猫はかわいいです。",
            "zh": "猫很可爱。"
          }
        },
        {
          "word": "魚",
          "reading": "さかな",
          "zh": "鱼",
          "en": "fish",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "魚を食べます。",
            "zh": "我吃鱼。"
          }
        },
        {
          "word": "好き",
          "reading": "すき",
          "zh": "喜欢",
          "en": "like",
          "pos": "na-adjective",
          "jlpt": "N5",
          "example": {
            "ja": "私はりんごが好きです。",
            "zh": "我喜欢苹果。"
          }
        },
        {
          "word": "肉",
          "reading": "にく",
          "zh": "肉",
          "en": "meat",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "肉を食べましょう。",
            "zh": "我们吃肉吧。"
          }
        },
        {
          "word": "栄養",
          "reading": "えいよう",
          "zh": "营养",
          "en": "nutrition",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "野菜は栄養があります。",
            "zh": "蔬菜有营养。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜とよく言われます",
          "zh": "常被说成是...",
          "en": "It is often said that...",
          "example": {
            "ja": "日本はきれいですと、よく言われます。",
            "zh": "常被说日本很干净。"
          },
          "note": "用于表达普遍的看法或传闻。"
        },
        {
          "point": "〜だけだと、〜",
          "zh": "如果只有...的话，就...",
          "en": "If it's only..., then...",
          "example": {
            "ja": "水だけだと、お腹が空きます。",
            "zh": "如果只有水，会肚子饿。"
          },
          "note": "表示在某种限制条件下的结果。"
        },
        {
          "point": "〜が足りません",
          "zh": "...不足/不够",
          "en": "...is not enough/lacking",
          "example": {
            "ja": "時間が足りません。",
            "zh": "时间不够了。"
          },
          "note": "表示数量或程度上的不足。"
        },
        {
          "point": "〜のためには、〜",
          "zh": "为了...，需要...",
          "en": "For the sake of..., ...is necessary",
          "example": {
            "ja": "健康のためには、運動が必要です。",
            "zh": "为了健康，运动是必要的。"
          },
          "note": "表示目的和为此目的所需的事物。"
        },
        {
          "point": "〜から",
          "zh": "因为...",
          "en": "because...",
          "example": {
            "ja": "雨だから、傘を持って行きます。",
            "zh": "因为下雨，所以带伞。"
          },
          "note": "表示原因或理由。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "次の文を読んでください：猫は肉が好きです。",
            "zh": "请阅读以下句子：猫喜欢肉。"
          },
          "audioText": "猫は肉が好きです。",
          "options": [
            "ねこはさかながすきです。",
            "ねこはにくがすきです。",
            "いぬはにくがすきです。",
            "ねこはみずがすきです。"
          ],
          "answer": 1,
          "explain": {
            "zh": "正确答案是「ねこはにくがすきです。」。句子的意思是“猫喜欢肉”。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「栄養」の読み方はどれですか？",
            "zh": "「栄養」的读音是哪个？"
          },
          "options": [
            "えいよう",
            "えいご",
            "えき",
            "えいが"
          ],
          "answer": 0,
          "explain": {
            "zh": "「栄養」的正确读音是「えいよう」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「猫の健康___、いろいろな食べ物が必要です。」正しい助詞を選びなさい。",
            "zh": "「为了猫的健康___，需要各种各样的食物。」请选择正确的助词。"
          },
          "options": [
            "が",
            "に",
            "のためには",
            "で"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示目的时，常用「〜のためには」。所以选择「のためには」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "昔、日本では魚が___ありました。だから、猫も魚を食べていました。",
            "zh": "以前，日本有很多鱼。所以猫也吃鱼。"
          },
          "audioText": "昔、日本では魚がたくさんありました。だから、猫も魚を食べていました。",
          "options": [
            "少し",
            "あまり",
            "たくさん",
            "ぜんぜん"
          ],
          "answer": 2,
          "explain": {
            "zh": "根据上下文“所以猫也吃鱼”，可知鱼的数量是“很多”，因此选择「たくさん」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「猫は魚が好きですか？」この文の正しい意味は何ですか？",
            "zh": "「猫は魚が好きですか？」这句话的正确意思是什么？"
          },
          "audioText": "猫は魚が好きですか？",
          "options": [
            "Do cats like meat?",
            "Do cats like water?",
            "Do cats like fish?",
            "Do cats like birds?"
          ],
          "answer": 2,
          "explain": {
            "zh": "「猫は魚が好きですか？」的意思是“猫喜欢鱼吗？”。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫は肉が好きです。",
          "furigana": "ねこはにくがすきです。",
          "accept": [
            "ねこはにくがすきです",
            "猫は肉が好きです"
          ],
          "hint": "猫喜欢肉。"
        },
        {
          "ja": "魚だけだと、栄養が足りません。",
          "furigana": "さかなだけだと、えいようがたりません。",
          "accept": [
            "さかなだけだとえいようがたりません",
            "魚だけだと栄養が足りません"
          ],
          "hint": "如果只吃鱼，营养会不够。"
        },
        {
          "ja": "健康のためには、いろいろな食べ物が必要です。",
          "furigana": "けんこうのためには、いろいろなたべものがひつようです。",
          "accept": [
            "けんこうのためにはいろいろなたべものがひつようです",
            "健康のためには色々な食べ物が必要です"
          ],
          "hint": "为了健康，需要各种各样的食物。"
        }
      ],
      "speaking": [
        {
          "ja": "猫は魚が好きですか？",
          "furigana": "ねこはさかながすきですか？",
          "zh": "猫喜欢鱼吗？",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "猫は肉が好きです。",
          "furigana": "ねこはにくがすきです。",
          "zh": "猫喜欢肉。",
          "focus": "pacing",
          "linking": ""
        },
        {
          "ja": "栄養が足りません。",
          "furigana": "えいようがたりません。",
          "zh": "营养不够。",
          "focus": "intonation",
          "linking": ""
        }
      ],
      "id": "daily-2026-10-25-N5",
      "date": "2026-10-25",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがレストランで働く",
        "furigana": "かわいいロボットがレストランではたらく",
        "zh": "可愛的機器人在餐廳工作",
        "en": "Cute Robots Work in Restaurants"
      },
      "source": {
        "title": "ロボットが料理を運ぶレストラン",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20231026/k10014238511000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、レストランでロボットが働いています。ロボットは料理や飲み物を運びます。お客さんはロボットを見て、とても喜びます。",
          "furigana": "さいきん、レストランでロボットがはたらいています。ロボットはりょうりやのみものをはこびます。おきゃくさんはロボットをみて、とてもよろこびます。",
          "zh": "最近，機器人在餐廳裡工作。機器人會運送食物和飲料。顧客們看到機器人都非常開心。",
          "en": "Recently, robots are working in restaurants. Robots carry food and drinks. Customers are very happy to see the robots."
        },
        {
          "ja": "これは、人が少ないお店にとって良いことです。ロボットは忙しい時に人を助けます。そして、お客さんも楽しい時間を過ごせます。",
          "furigana": "これは、ひとがすくないおみせにとっていいことです。ロボットはいそがしいときにひとをたすけます。そして、おきゃくさんもたのしいじかんをすごせます。",
          "zh": "這對人手不足的店家來說是好事。機器人在忙碌時幫助人們。而且，客人也能度過愉快的時光。",
          "en": "This is good for stores with few staff. Robots help people during busy times. And customers can also have a fun time."
        }
      ],
      "vocab": [
        {
          "word": "最近",
          "reading": "さいきん",
          "zh": "最近",
          "en": "recently",
          "pos": "副詞",
          "jlpt": "N5",
          "example": {
            "ja": "最近、日本語を勉強しています。",
            "zh": "我最近在學習日語。"
          }
        },
        {
          "word": "レストラン",
          "reading": "レストラン",
          "zh": "餐廳",
          "en": "restaurant",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "あのレストランは美味しいです。",
            "zh": "那家餐廳很好吃。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "会社で働きます。",
            "zh": "我在公司工作。"
          }
        },
        {
          "word": "料理",
          "reading": "りょうり",
          "zh": "料理、菜餚",
          "en": "cuisine, dish",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は日本料理が好きです。",
            "zh": "我喜歡日本料理。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "運送、搬運",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "我搬運行李。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "客人、顧客",
          "en": "customer, guest",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "お客さんが来ました。",
            "zh": "客人來了。"
          }
        },
        {
          "word": "喜ぶ",
          "reading": "よろこぶ",
          "zh": "高興、喜悅",
          "en": "to be delighted, to be pleased",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "プレゼントをもらって喜びました。",
            "zh": "收到禮物很高興。"
          }
        },
        {
          "word": "少ない",
          "reading": "すくない",
          "zh": "少、不多",
          "en": "few, little",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "このクラスは学生が少ないです。",
            "zh": "這個班級學生很少。"
          }
        },
        {
          "word": "助ける",
          "reading": "たすける",
          "zh": "幫助",
          "en": "to help, to save",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "友達を助けます。",
            "zh": "我幫助朋友。"
          }
        },
        {
          "word": "楽しい",
          "reading": "たのしい",
          "zh": "快樂的、愉快的",
          "en": "fun, enjoyable",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "楽しい時間を過ごしました。",
            "zh": "我度過了愉快的時光。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～がいます/あります",
          "zh": "表示存在（人或動物用「います」，物體用「あります」）",
          "en": "to be, to exist (います for animate, あります for inanimate)",
          "example": {
            "ja": "部屋に猫がいます。机の上に本があります。",
            "zh": "房間裡有貓。桌上有書。"
          },
          "note": "本文中「ロボットが働いています」表示機器人正在工作/處於工作的狀態。"
        },
        {
          "point": "～をVます",
          "zh": "表示動詞的受詞",
          "en": "marks the direct object of a verb",
          "example": {
            "ja": "水を飲みます。本を読みます。",
            "zh": "喝水。讀書。"
          },
          "note": "在「料理や飲み物を運びます」中，「料理や飲み物」是「運ぶ」的受詞。"
        },
        {
          "point": "～て、～",
          "zh": "表示動作的連接或原因、理由",
          "en": "connects verbs, indicating sequence or reason",
          "example": {
            "ja": "ご飯を食べて、寝ます。忙しくて、時間がありません。",
            "zh": "吃飯後睡覺。因為忙，所以沒時間。"
          },
          "note": "在「ロボットを見て、とても喜びます」中，表示「看」這個動作發生後，產生「高興」的結果。"
        },
        {
          "point": "～にとって",
          "zh": "對於～來說",
          "en": "for (someone/something)",
          "example": {
            "ja": "私にとって、日本語は面白いです。",
            "zh": "對我來說，日語很有趣。"
          },
          "note": "在「人が少ないお店にとって良いことです」中，表示「對於人手不足的店家」而言。"
        },
        {
          "point": "～時（とき）",
          "zh": "～的時候",
          "en": "when, at the time of",
          "example": {
            "ja": "寒い時、コートを着ます。",
            "zh": "冷的時候，穿外套。"
          },
          "note": "在「忙しい時に人を助けます」中，表示「在忙碌的時候」。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "記事によると、ロボットは何を運びますか？",
            "zh": "根據文章，機器人運送什麼？"
          },
          "options": [
            "人",
            "料理と飲み物",
            "お金",
            "服"
          ],
          "answer": 1,
          "explain": {
            "zh": "文章中提到「ロボットは料理や飲み物を運びます。」"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「お客さん」の正しい読み方はどれですか？",
            "zh": "「お客さん」的正確讀音是什麼？"
          },
          "options": [
            "おきゃくさん",
            "おかくさん",
            "おきゃくざん",
            "おかぐさん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「お客さん」的正確讀音是 おきゃくさん。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「これは、人が少ないお店___良いことです。」空欄に何が入りますか？",
            "zh": "「這是對人手不足的店家來說是好事。」空格中應該填入什麼？"
          },
          "options": [
            "が",
            "を",
            "にとって",
            "へ"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～にとって」表示「對於～來說」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "ロボットは忙しい時に人を助けます。",
            "zh": "請聽並理解句子意思。"
          },
          "audioText": "ロボットは忙しい時に人を助けます。",
          "options": [
            "機器人在閒暇時幫助人們。",
            "機器人在忙碌時幫助人們。",
            "機器人總是幫助人們。",
            "機器人從不幫助人們。"
          ],
          "answer": 1,
          "explain": {
            "zh": "句子意思是「機器人在忙碌的時候幫助人們。」"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "お客さんはロボットを見て、とても___ます。",
            "zh": "顧客們看到機器人，非常___。"
          },
          "options": [
            "悲し",
            "怒り",
            "喜び",
            "疲れ"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章，顧客們看到機器人會「喜びます」（很高興）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "ロボットは料理や飲み物を運びます。",
          "furigana": "ロボットはりょうりやのみものをはこびます。",
          "accept": [
            "ロボットは料理や飲み物を運びます",
            "ろぼっとはりょうりやのみものをはこびます"
          ],
          "hint": "機器人會運送食物和飲料。"
        },
        {
          "ja": "お客さんはロボットを見て、とても喜びます。",
          "furigana": "おきゃくさんはロボットをみて、とてもよろこびます。",
          "accept": [
            "お客さんはロボットを見て、とても喜びます",
            "おきゃくさんはろぼっとをみて、とてもよろこびます"
          ],
          "hint": "顧客們看到機器人都非常開心。"
        }
      ],
      "speaking": [
        {
          "ja": "ロボットがレストランで働いています。",
          "furigana": "ロボットがレストランではたらいています。",
          "zh": "機器人在餐廳裡工作。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "お客さんも楽しい時間を過ごせます。",
          "furigana": "おきゃくさんもたのしいじかんをすごせます。",
          "zh": "客人也能度過愉快的時光。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-10-24-N5",
      "date": "2026-10-24",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがレストランで働く",
        "furigana": "かわいいロボットがレストランではたらく",
        "zh": "可愛的機器人在餐廳工作",
        "en": "Cute Robots Work in Restaurants"
      },
      "source": {
        "title": "ロボットが料理を運ぶレストラン",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20231026/k10014238511000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "最近、日本のレストランでロボットが働いています。ロボットはとてもかわいいです。そして、料理を運びます。",
          "furigana": "さいきん、にほんのレストランでロボットがはたらいています。ロボットはとてもかわいいです。そして、りょうりをはこびます。",
          "zh": "最近，機器人在日本的餐廳工作。機器人很可愛。而且，它們會運送料理。",
          "en": "Recently, robots are working in Japanese restaurants. The robots are very cute. And, they carry food."
        },
        {
          "ja": "お客さんはロボットを見て、笑顔になります。ロボットは新しい友達みたいです。レストランはもっと楽しくなりますね。",
          "furigana": "おきゃくさんはロボットをみて、えがおになります。ロボットはあたらしいともだちみたいです。レストランはもっとたのしくなりますね。",
          "zh": "客人看到機器人，會露出笑容。機器人就像新朋友一樣。餐廳會變得更有趣呢。",
          "en": "Customers see the robots and smile. The robots are like new friends. Restaurants become more fun, don't they?"
        }
      ],
      "vocab": [
        {
          "word": "ロボット",
          "reading": "ロボット",
          "zh": "機器人",
          "en": "robot",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "あのロボットは料理を運びます。",
            "zh": "那個機器人運送料理。"
          }
        },
        {
          "word": "レストラン",
          "reading": "レストラン",
          "zh": "餐廳",
          "en": "restaurant",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "このレストランはとてもおいしいです。",
            "zh": "這間餐廳很好吃。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は会社で働きます。",
            "zh": "我在公司工作。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "運送",
          "en": "to carry, to transport",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "彼は荷物を運びます。",
            "zh": "他搬運貨物。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "客人",
          "en": "customer, guest",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "お客さんが来ました。",
            "zh": "客人來了。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜て、〜（接続助詞）",
          "zh": "「〜て」連接兩個動作或狀態，表示先後順序或原因結果。",
          "en": "The particle 'te' connects two actions or states, indicating a sequence or cause-and-effect relationship.",
          "example": {
            "ja": "ロボットを見て、笑顔になります。",
            "zh": "看到機器人，會露出笑容。"
          },
          "note": "動詞て形 + 動詞/形容詞。用於連接句子，使語氣更流暢。"
        },
        {
          "point": "〜みたいです（様態助動詞）",
          "zh": "「〜みたいです」表示「好像…」、「像…一樣」，用於比喻或推測。",
          "en": "'~mitai desu' means 'looks like' or 'seems like', used for comparison or conjecture.",
          "example": {
            "ja": "新しい友達みたいです。",
            "zh": "好像新朋友一樣。"
          },
          "note": "名詞/動詞普通形 + みたいです。形容詞詞幹 + みたいです。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "日本のレストランで何が働いていますか？",
            "zh": "在日本的餐廳裡，什麼在工作？"
          },
          "audioText": "",
          "options": [
            "人",
            "ロボット",
            "犬",
            "猫"
          ],
          "answer": 1,
          "explain": {
            "zh": "摘要中提到「日本のレストランでロボットが働いています。」（在日本的餐廳裡，機器人在工作）。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「お客さん」のひらがなは何ですか？",
            "zh": "「お客さん」的平假名是什麼？"
          },
          "audioText": "",
          "options": [
            "おきゃくさん",
            "おきやくさん",
            "おきゃくざん",
            "おきやくざん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「お客さん」的正確平假名是「おきゃくさん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「ロボットはとてもかわいいです。そして、料理を（　　　）。」括號中應該填入哪個動詞？",
            "zh": "「機器人很可愛。而且，（　　　）料理。」括號中應該填入哪個動詞？"
          },
          "audioText": "",
          "options": [
            "食べます",
            "作ります",
            "運びます",
            "買います"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據摘要，機器人會「運送料理」，因此應填入「運びます」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "お客さんはロボットを（　　　）、笑顔になります。",
            "zh": "客人（　　　）機器人，會露出笑容。"
          },
          "audioText": "",
          "options": [
            "見て",
            "食べて",
            "聞いて",
            "買って"
          ],
          "answer": 0,
          "explain": {
            "zh": "根據摘要，客人是「看到」機器人後露出笑容，所以應該是「見て」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「ロボットは新しい友達みたいです。」この文の意味は何ですか？",
            "zh": "「ロボットは新しい友達みたいです。」這句話是什麼意思？"
          },
          "audioText": "ロボットは新しい友達みたいです。",
          "options": [
            "機器人是我的新朋友。",
            "機器人看起來像新朋友。",
            "機器人喜歡新朋友。",
            "機器人沒有朋友。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「〜みたいです」表示「好像…」、「像…一樣」，所以這句話的意思是「機器人看起來像新朋友」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "日本のレストランでロボットが働いています。",
          "furigana": "にほんのレストランでロボットがはたらいています。",
          "accept": [
            "日本のレストランでロボットが働いています。",
            "にほんのレストランでロボットがはたらいています。"
          ],
          "hint": "在日本的餐廳裡，機器人在工作。"
        },
        {
          "ja": "ロボットは料理を運びます。",
          "furigana": "ロボットはりょうりをはこびます。",
          "accept": [
            "ロボットは料理を運びます。",
            "ロボットはりょうりをはこびます。"
          ],
          "hint": "機器人運送料理。"
        }
      ],
      "speaking": [
        {
          "ja": "お客さんはロボットを見て、笑顔になります。",
          "furigana": "おきゃくさんはロボットをみて、えがおになります。",
          "zh": "客人看到機器人，會露出笑容。",
          "focus": "intonation",
          "linking": "「見て、笑顔に」の「て、え」で自然なつながりを意識しましょう。"
        },
        {
          "ja": "レストランはもっと楽しくなりますね。",
          "furigana": "レストランはもっとたのしくなりますね。",
          "zh": "餐廳會變得更有趣呢。",
          "focus": "pacing",
          "linking": "「もっと楽しく」の部分を少しゆっくり、強調して発音してみましょう。"
        }
      ],
      "id": "daily-2026-10-23-N5",
      "date": "2026-10-23",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會比較早嗎？",
        "en": "Cherry blossoms blooming, earlier this year?"
      },
      "source": {
        "title": "今年の桜、開花は早め？気象庁の長期予報",
        "publisher": "ウェザーニュース",
        "url": "https://weathernews.jp/s/topics/2402/100065/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本の桜はとてもきれいです。毎年春に花が咲きます。気象庁は、今年の桜の開花が早いかもしれないと言いました。暖かい日が多いためです。皆さんは、桜を見に行くのが楽しみですね。",
          "furigana": "にほんのさくらはとてもきれいです。まいとしはるにはながさきます。きしょうちょうは、ことしのさくらのかいかがはやいかもしれないといいました。あたたかいひがおおいためです。みなさんは、さくらをみにいくのがたのしみですね。",
          "zh": "日本的櫻花非常美麗。每年春天都會開花。氣象廳說，今年的櫻花開花可能會比較早。因為溫暖的日子很多。大家都很期待去看櫻花吧。",
          "en": "Japanese cherry blossoms are very beautiful. They bloom every spring. The Japan Meteorological Agency said that this year's cherry blossoms might bloom earlier. This is because there have been many warm days. Everyone is looking forward to seeing the cherry blossoms, aren't they?"
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "桜が咲きます。",
            "zh": "櫻花開了。"
          }
        },
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "blooming, flowering",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花はいつですか。",
            "zh": "櫻花什麼時候開花？"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的",
          "en": "early, fast",
          "pos": "adjective",
          "jlpt": "N5",
          "example": {
            "ja": "朝ごはんは早いです。",
            "zh": "早餐很早。"
          }
        },
        {
          "word": "気象庁",
          "reading": "きしょうちょう",
          "zh": "氣象廳",
          "en": "Japan Meteorological Agency",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "気象庁が天気予報を出します。",
            "zh": "氣象廳發布天氣預報。"
          }
        },
        {
          "word": "暖かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "warm",
          "pos": "adjective",
          "jlpt": "N5",
          "example": {
            "ja": "今日は暖かいです。",
            "zh": "今天很溫暖。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜かもしれない",
          "zh": "可能～、或許～",
          "en": "might, may, perhaps",
          "example": {
            "ja": "明日は雨が降るかもしれません。",
            "zh": "明天可能會下雨。"
          },
          "note": "表示可能性，語氣較為不確定。動詞、い形容詞、な形容詞、名詞皆可接續。"
        },
        {
          "point": "〜ためです",
          "zh": "因為～的緣故",
          "en": "because of, due to",
          "example": {
            "ja": "電車が遅れたのは、事故のためです。",
            "zh": "電車延遲是因為事故的緣故。"
          },
          "note": "表示原因或理由。前面接普通形動詞、い形容詞、な形容詞（+な）、名詞（+の）。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「開花」の正しい読み方はどれですか。",
            "zh": "「開花」的正確讀法是哪一個？"
          },
          "audioText": "",
          "options": [
            "かいか",
            "かいはな",
            "ひらきはな",
            "あけはな"
          ],
          "answer": 0,
          "explain": {
            "zh": "「開花」的正確讀法是「かいか」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「暖かい」の反対の意味の言葉は何ですか。",
            "zh": "「溫暖的」的反義詞是什麼？"
          },
          "audioText": "",
          "options": [
            "寒い",
            "熱い",
            "涼しい",
            "冷たい"
          ],
          "answer": 0,
          "explain": {
            "zh": "「暖かい（あたたかい）」的反義詞是「寒い（さむい）」，意思是「冷的」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「明日は雨が降る＿＿＿＿。」括號中應填入哪個詞？",
            "zh": "「明天可能會下雨。」括號中應該填入哪個詞？"
          },
          "audioText": "",
          "options": [
            "でしょう",
            "かもしれない",
            "ます",
            "です"
          ],
          "answer": 1,
          "explain": {
            "zh": "表示不確定可能性時使用「かもしれない」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「桜は毎年春に咲きます。」この文を聞いてください。",
            "zh": "請聽：「櫻花每年春天開花。」"
          },
          "audioText": "さくらはまいとしはるにさきます。",
          "options": [
            "桜は毎年冬に咲きます。",
            "桜は毎年夏に咲きます。",
            "桜は毎年春に咲きます。",
            "桜は毎年秋に咲きます。"
          ],
          "answer": 2,
          "explain": {
            "zh": "音訊內容為「桜は毎年春に咲きます。」，意思是「櫻花每年春天開花。」"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "気象庁は、今年の桜の開花が＿＿＿＿かもしれないと言いました。",
            "zh": "氣象廳說，今年的櫻花開花可能＿＿＿＿。"
          },
          "audioText": "",
          "options": [
            "遅い",
            "早い",
            "短い",
            "長い"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據原文，氣象廳預測今年的櫻花開花會比較「早い」（早）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "日本の桜はとてもきれいです。",
          "furigana": "にほんのさくらはとてもきれいです。",
          "accept": [
            "にほんのさくらはとてもきれいです",
            "日本の桜はとてもきれいです"
          ],
          "hint": "日本的櫻花非常美麗。"
        },
        {
          "ja": "暖かい日が多いためです。",
          "furigana": "あたたかいひがおおいためです。",
          "accept": [
            "あたたかいひがおおいためです",
            "暖かい日が多いためです"
          ],
          "hint": "因為溫暖的日子很多。"
        }
      ],
      "speaking": [
        {
          "ja": "桜を見に行くのが楽しみですね。",
          "furigana": "さくらをみにいくのがたのしみですね。",
          "zh": "很期待去看櫻花吧。",
          "focus": "intonation",
          "linking": ""
        }
      ],
      "id": "daily-2026-10-22-N5",
      "date": "2026-10-22",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいロボットがコーヒーを運びます",
        "furigana": "かわいいロボットがコーヒーをはこびます",
        "zh": "可愛的機器人送咖啡",
        "en": "Cute Robot Delivers Coffee"
      },
      "source": {
        "title": "ロボットがコーヒーを運ぶホテル",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/easy/k10014467001000/k10014467001000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "あるホテルでは、ロボットがコーヒーを運びます。",
          "furigana": "あるホテルでは、ロボットがコーヒーをはこびます。",
          "zh": "在某間飯店，機器人會送咖啡。",
          "en": "At a certain hotel, robots deliver coffee."
        },
        {
          "ja": "お客さんはタブレットでコーヒーを注文します。ロボットは部屋までコーヒーを届けます。",
          "furigana": "おきゃくさんはタブレットでコーヒーをちゅうもんします。ロボットはへやまでコーヒーをとどけます。",
          "zh": "客人用平板電腦點咖啡。機器人會把咖啡送到房間。",
          "en": "Guests order coffee using a tablet. The robot delivers the coffee to the room."
        },
        {
          "ja": "ロボットはとてもかわいいです。お客さんは「面白い」と言っています。",
          "furigana": "ロボットはとてもかわいいです。おきゃくさんは「おもしろい」といっています。",
          "zh": "機器人很可愛。客人們說「很有趣」。",
          "en": "The robots are very cute. Guests are saying it's 'interesting'."
        },
        {
          "ja": "このサービスは、働く人が少ない問題を助けます。",
          "furigana": "このサービスは、はたらくひとがすくないもんだいをたすけます。",
          "zh": "這項服務有助於解決勞動力不足的問題。",
          "en": "This service helps with the problem of fewer workers."
        }
      ],
      "vocab": [
        {
          "word": "ホテル",
          "reading": "ホテル",
          "zh": "飯店",
          "en": "hotel",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あのホテルはとてもきれいです。",
            "zh": "那間飯店很漂亮。"
          }
        },
        {
          "word": "運ぶ",
          "reading": "はこぶ",
          "zh": "搬運、運送",
          "en": "to carry, to transport",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "荷物を運びます。",
            "zh": "搬運行李。"
          }
        },
        {
          "word": "注文する",
          "reading": "ちゅうもんする",
          "zh": "點餐、訂購",
          "en": "to order",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "コーヒーを注文します。",
            "zh": "點咖啡。"
          }
        },
        {
          "word": "届ける",
          "reading": "とどける",
          "zh": "送達、遞送",
          "en": "to deliver",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "郵便物を届けます。",
            "zh": "遞送郵件。"
          }
        },
        {
          "word": "問題",
          "reading": "もんだい",
          "zh": "問題",
          "en": "problem, question",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "この問題は難しいです。",
            "zh": "這個問題很難。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜で (手段・方法)",
          "zh": "表示手段或方法，「用…、以…」",
          "en": "indicates means or method, 'by means of..., with...'",
          "example": {
            "ja": "タブレットでコーヒーを注文します。",
            "zh": "用平板電腦點咖啡。"
          },
          "note": "名詞 + で"
        },
        {
          "point": "〜まで",
          "zh": "表示地點的終點，「到…為止」",
          "en": "indicates a destination, 'up to..., to...'",
          "example": {
            "ja": "部屋までコーヒーを届けます。",
            "zh": "把咖啡送到房間。"
          },
          "note": "名詞 + まで"
        },
        {
          "point": "〜と言っています",
          "zh": "表示引用他人的話，「說…」",
          "en": "indicates quoting someone, 'is saying...'",
          "example": {
            "ja": "お客さんは「面白い」と言っています。",
            "zh": "客人們說「很有趣」。"
          },
          "note": "引用內容 + と言っています"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "この文を読んで、正しい意味を選んでください。\n「お客さんはタブレットでコーヒーを注文します。」",
            "zh": "請閱讀此句子並選擇正確的含義。\n「お客さんはタブレットでコーヒーを注文します。」"
          },
          "options": [
            "客人用咖啡點平板電腦。",
            "客人用平板電腦點咖啡。",
            "客人點咖啡和平板電腦。",
            "客人用咖啡送平板電腦。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「お客さん」是客人，「タブレットで」表示使用平板電腦作為工具，「コーヒーを注文します」表示點咖啡。因此，正確的解釋是「客人用平板電腦點咖啡」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「運ぶ」の正しい読み方を選んでください。",
            "zh": "請選擇「運ぶ」的正確讀音。"
          },
          "options": [
            "うんぶ",
            "はこぶ",
            "はこぶる",
            "うんぱん"
          ],
          "answer": 1,
          "explain": {
            "zh": "「運ぶ」的正確讀音是「はこぶ」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文の空欄に最も適切な助詞を入れてください。\n「ロボットは部屋____コーヒーを届けます。」",
            "zh": "請在以下句子的空格中填入最恰當的助詞。\n「ロボットは部屋____コーヒーを届けます。」"
          },
          "options": [
            "で",
            "に",
            "へ",
            "まで"
          ],
          "answer": 3,
          "explain": {
            "zh": "「まで」表示到達的終點或範圍，這裡指咖啡被送到房間這個目的地。因此「部屋まで」是正確的用法。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "音声を聞いて、正しい文を選んでください。",
            "zh": "請聽音頻，選擇正確的句子。"
          },
          "audioText": "ロボットはとてもかわいいです。",
          "options": [
            "ロボットはとても怖いです。",
            "ロボットはとてもかわいいです。",
            "ロボットはとても速いです。",
            "ロボットはとても大きいです。"
          ],
          "answer": 1,
          "explain": {
            "zh": "音頻說的是「ロボットはとてもかわいいです。」，意思是「機器人很可愛」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "次の文の空欄に入る最も適切な言葉を選んでください。\n「このサービスは、働く人が少ない____を助けます。」",
            "zh": "請選擇填入以下句子空格中最恰當的詞語。\n「この服務有助於解決工作人員少的____。」"
          },
          "options": [
            "場所",
            "時間",
            "問題",
            "友達"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據上下文，服務是為了幫助解決「働く人が少ない」的情況，這是一個「問題」。因此，「問題」是最適當的詞語。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "あるホテルでは、ロボットがコーヒーを運びます。",
          "furigana": "あるホテルでは、ロボットがコーヒーをはこびます。",
          "accept": [
            "あるホテルでは、ロボットがコーヒーをはこびます。",
            "あるホテルでは、ロボットがコーヒーを運びます。"
          ],
          "hint": "飯店有機器人送咖啡。"
        }
      ],
      "speaking": [
        {
          "ja": "お客さんは「面白い」と言っています。",
          "furigana": "おきゃくさんは「おもしろい」といっています。",
          "zh": "客人們說「很有趣」。",
          "focus": "intonation",
          "linking": "「面白い」の後に少し間を置き、自然な引用のイントネーションで発音しましょう。"
        }
      ],
      "id": "daily-2026-10-21-N5",
      "date": "2026-10-21",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會比較早嗎？",
        "en": "Cherry Blossoms Blooming Early This Year?"
      },
      "source": {
        "title": "今年の桜開花は全国的に「平年並みか早め」 過去10年の傾向は？",
        "publisher": "ウェザーニュース",
        "url": "https://weathernews.jp/s/topics/202401/100145/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "今年の桜は早く咲くかもしれません。例年より、少し早い場所が多いです。東京は3月20日ごろに咲くでしょう。暖かい日が多いから、桜は早く咲きます。",
          "furigana": "ことしのさくらははやくさくかもしれません。れいねんより、すこしはやいばしょがおおいです。とうきょうはさんがつはつかごろにさくでしょう。あたたかいひがおおいから、さくらははやくさきます。",
          "zh": "今年的櫻花可能會提早開。比往年，許多地方會稍微早一點。東京大約會在3月20日左右開花。因為暖和的日子很多，所以櫻花會提早開。",
          "en": "Cherry blossoms might bloom early this year. Many places will see them bloom a little earlier than usual. In Tokyo, they will likely bloom around March 20th. Because there are many warm days, the cherry blossoms will bloom early."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "桜はきれいです。",
            "zh": "櫻花很漂亮。"
          }
        },
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "blooming, flowering",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花はいつですか。",
            "zh": "櫻花什麼時候開花？"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的、快的",
          "en": "early, fast",
          "pos": "adjective",
          "jlpt": "N5",
          "example": {
            "ja": "朝早く起きます。",
            "zh": "我早上很早起床。"
          }
        },
        {
          "word": "例年",
          "reading": "れいねん",
          "zh": "往年、每年",
          "en": "average year, every year",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "例年、この時期は寒いです。",
            "zh": "往年這個時期都很冷。"
          }
        },
        {
          "word": "場所",
          "reading": "ばしょ",
          "zh": "地方、場所",
          "en": "place, location",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "いい場所ですね。",
            "zh": "真是個好地方啊。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～かもしれません",
          "zh": "可能～",
          "en": "might, may (possibility)",
          "example": {
            "ja": "明日は雨が降るかもしれません。",
            "zh": "明天可能會下雨。"
          },
          "note": "表示說話者對某事的不確定推測。動詞原形/い形容詞原形/な形容詞語幹+かもしれません。"
        },
        {
          "point": "～より",
          "zh": "比～",
          "en": "than (comparison)",
          "example": {
            "ja": "これはあれより大きいです。",
            "zh": "這個比那個大。"
          },
          "note": "用於比較兩個事物，表示「比…更…」。"
        },
        {
          "point": "～ごろ",
          "zh": "大約～",
          "en": "around, about (time)",
          "example": {
            "ja": "3時ごろに帰ります。",
            "zh": "大約3點回家。"
          },
          "note": "表示時間的大約範圍。"
        },
        {
          "point": "～でしょう",
          "zh": "會～吧、大概～",
          "en": "probably, will (conjecture)",
          "example": {
            "ja": "明日は晴れるでしょう。",
            "zh": "明天大概會放晴吧。"
          },
          "note": "表示說話者對某事物的推測或預測，語氣比「かもしれません」更肯定一些。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「今年の桜は早く咲くかもしれません。」この文の意味は何ですか。",
            "zh": "「今年的櫻花可能會提早開。」這句話的意思是什麼？"
          },
          "options": [
            "今年の桜は必ず早く咲きます。",
            "今年の桜は早く咲かないでしょう。",
            "今年の桜は早く咲く可能性があります。",
            "今年の桜は遅く咲きます。"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～かもしれません」表示可能性，所以「今年の桜は早く咲く可能性があります。」（今年的櫻花有提早開的可能性）是正確的答案。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「桜」の正しい読み方はどれですか。",
            "zh": "「桜」的正確讀法是哪個？"
          },
          "audioText": "桜",
          "options": [
            "さくら",
            "はな",
            "き",
            "さく"
          ],
          "answer": 0,
          "explain": {
            "zh": "「桜」的讀音是「さくら」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「例年____、少し早い場所が多いです。」空欄に何が入りますか。",
            "zh": "「比往年，許多地方會稍微早一點。」空格中應填入什麼？"
          },
          "options": [
            "から",
            "より",
            "まで",
            "と"
          ],
          "answer": 1,
          "explain": {
            "zh": "這裡需要使用表示比較的助詞「より」，表示「比往年」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「東京は3月20日ごろに咲くでしょう。」この文を聞いてください。",
            "zh": "請聽：「東京は3月20日ごろに咲くでしょう。」"
          },
          "audioText": "東京は3月20日ごろに咲くでしょう。",
          "options": [
            "東京は3月20日ごろに咲きます。",
            "東京は3月20日ごろに咲かないでしょう。",
            "東京は3月20日より早く咲くでしょう。",
            "東京は3月20日より遅く咲くでしょう。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音頻內容是「東京は3月20日ごろに咲くでしょう。」，選項A是其肯定形式，表示相同的預測。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "暖かい日が多い____、桜は早く咲きます。",
            "zh": "暖和的日子很多____，櫻花會提早開。"
          },
          "options": [
            "から",
            "が",
            "と",
            "で"
          ],
          "answer": 0,
          "explain": {
            "zh": "「から」表示原因，意思是「因為…所以…」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "桜は早く咲くかもしれません。",
          "furigana": "さくらははやくさくかもしれません。",
          "accept": [
            "さくらははやくさくかもしれません",
            "桜は早く咲くかもしれません"
          ],
          "hint": "櫻花可能提早開。"
        },
        {
          "ja": "暖かい日が多いです。",
          "furigana": "あたたかいひがおおいです。",
          "accept": [
            "あたたかいひがおおいです",
            "暖かい日が多いです"
          ],
          "hint": "暖和的日子很多。"
        }
      ],
      "speaking": [
        {
          "ja": "今年の桜は早く咲くかもしれません。",
          "furigana": "ことしのさくらははやくさくかもしれません。",
          "zh": "今年的櫻花可能會提早開。",
          "focus": "intonation",
          "linking": "「ことし」と「の」、「さくら」と「は」をなめらかにつなげます。"
        },
        {
          "ja": "東京は3月20日ごろに咲くでしょう。",
          "furigana": "とうきょうはさんがつはつかごろにさくでしょう。",
          "zh": "東京大約會在3月20日左右開花吧。",
          "focus": "pacing",
          "linking": "数字と「ごろ」の間を自然につなぎます。"
        }
      ],
      "id": "daily-2026-10-20-N5",
      "date": "2026-10-20",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は「シャオシャオ」と「レイレイ」！",
        "furigana": "かわいいパンダのあかちゃん、なまえは「シャオシャオ」と「レイレイ」！",
        "zh": "可愛的熊貓寶寶，名字是「曉曉」和「蕾蕾」！",
        "en": "Cute Panda Babies Named \"Xiao Xiao\" and \"Lei Lei\"!"
      },
      "source": {
        "title": "上野動物園の双子パンダ、名前が「シャオシャオ」と「レイレイ」に決定！",
        "publisher": "東京新聞",
        "url": "https://www.tokyo-np.co.jp/article/135541",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に双子のパンダの赤ちゃんが生まれました。とてもかわいいです。",
          "furigana": "うえのどうぶつえんにふたごのパンダのあかちゃんがうまれました。とてもかわいいです。",
          "zh": "上野動物園誕生了雙胞胎熊貓寶寶。牠們非常可愛。",
          "en": "Twin panda babies were born at Ueno Zoo. They are very cute."
        },
        {
          "ja": "男の子の名前は「シャオシャオ」です。女の子の名前は「レイレイ」です。",
          "furigana": "おとこのこのなまえは「シャオシャオ」です。おんなのこのなまえは「レイレイ」です。",
          "zh": "男孩的名字是「曉曉」。女孩的名字是「蕾蕾」。",
          "en": "The boy's name is \"Xiao Xiao\". The girl's name is \"Lei Lei\"."
        },
        {
          "ja": "たくさんの人から名前のアイデアが集まりました。その中から選ばれました。",
          "furigana": "たくさんのひとからなまえのアイデアがあつまりました。そのなかからえらばれました。",
          "zh": "從許多人那裡收集了名字的點子。從中選出了這些名字。",
          "en": "Many people submitted name ideas. These names were chosen from them."
        },
        {
          "ja": "パンダの赤ちゃんは元気に育っています。みんなが会える日が楽しみです。",
          "furigana": "パンダのあかちゃんはげんきにそだっています。みんながあえるひがたのしみです。",
          "zh": "熊貓寶寶們健康地成長著。大家都很期待能見到牠們的那一天。",
          "en": "The panda babies are growing up healthily. Everyone is looking forward to the day they can meet them."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "週末に動物園へ行きました。",
            "zh": "週末我去動物園了。"
          }
        },
        {
          "word": "双子",
          "reading": "ふたご",
          "zh": "雙胞胎",
          "en": "twins",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私の友達は双子がいます。",
            "zh": "我的朋友有雙胞胎。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "赤ちゃんはかわいいです。",
            "zh": "嬰兒很可愛。"
          }
        },
        {
          "word": "生まれる",
          "reading": "うまれる",
          "zh": "出生",
          "en": "to be born",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "去年、猫が生まれました。",
            "zh": "去年，貓出生了。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什麼？"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜が生まれる (〜がうまれる)",
          "zh": "〜出生、誕生",
          "en": "〜 is born",
          "example": {
            "ja": "パンダの赤ちゃんが生まれました。",
            "zh": "熊貓寶寶出生了。"
          },
          "note": "表示某個新生命或事物誕生，主語用助詞「が」。"
        },
        {
          "point": "〜から (〜から)",
          "zh": "從〜",
          "en": "from〜",
          "example": {
            "ja": "たくさんの人から名前が集まりました。",
            "zh": "從許多人那裡收集了名字。"
          },
          "note": "表示動作的來源或起點。"
        },
        {
          "point": "〜が楽しみです (〜がたのしみです)",
          "zh": "期待〜、很期待〜",
          "en": "looking forward to 〜",
          "example": {
            "ja": "みんなが会える日が楽しみです。",
            "zh": "大家都很期待能見到牠們的那一天。"
          },
          "note": "表達對某事的期待或盼望。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「双子」の正しい読み方はどれですか？",
            "zh": "「双子」的正確讀音是哪個？"
          },
          "options": [
            "ふたご",
            "そうし",
            "ふたこ",
            "そうご"
          ],
          "answer": 0,
          "explain": {
            "zh": "「双子」的正確讀音是「ふたご」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「zoo」の日本語は何ですか？",
            "zh": "「zoo」的日語是什麼？"
          },
          "options": [
            "公園",
            "動物園",
            "水族館",
            "博物館"
          ],
          "answer": 1,
          "explain": {
            "zh": "「zoo」的日語是「動物園（どうぶつえん）」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「赤ちゃんが___」の空欄に入る最も適切な助詞は何ですか？",
            "zh": "「赤ちゃんが___」空格中最適合填入的助詞是什麼？"
          },
          "options": [
            "に生まれました",
            "を生まれました",
            "から生まれました",
            "生まれました"
          ],
          "answer": 3,
          "explain": {
            "zh": "「生まれる」是自動詞，表示「出生」，主語用「が」，後面不需要助詞。正確的說法是「赤ちゃんが生まれました」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "パンダの赤ちゃんは____に育っています。",
            "zh": "熊貓寶寶____地成長著。"
          },
          "options": [
            "ゆっくり",
            "静かに",
            "元気に",
            "きれいに"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據摘要，熊貓寶寶是「元気に（健康地）」成長著。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「シャオシャオ」と「レイレイ」は、何の動物の名前ですか？",
            "zh": "「曉曉」和「蕾蕾」是什麼動物的名字？"
          },
          "audioText": "シャオシャオとレイレイは、何の動物の名前ですか？",
          "options": [
            "犬",
            "猫",
            "パンダ",
            "うさぎ"
          ],
          "answer": 2,
          "explain": {
            "zh": "「シャオシャオ」和「レイレイ」是熊貓的名字。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "上野動物園に双子のパンダの赤ちゃんが生まれました。",
          "furigana": "うえのどうぶつえんにふたごのパンダのあかちゃんがうまれました。",
          "accept": [
            "上野動物園に双子のパンダの赤ちゃんが生まれました",
            "うえのどうぶつえんにふたごのパンダのあかちゃんがうまれました"
          ],
          "hint": "動物園に赤ちゃんが生まれました。"
        },
        {
          "ja": "男の子の名前はシャオシャオです。",
          "furigana": "おとこのこのなまえはシャオシャオです。",
          "accept": [
            "男の子の名前はシャオシャオです",
            "おとこのこのなまえはシャオシャオです"
          ],
          "hint": "男の子の名前は〜です。"
        }
      ],
      "speaking": [
        {
          "ja": "パンダの赤ちゃんはかわいいです。",
          "furigana": "パンダのあかちゃんはかわいいです。",
          "zh": "熊貓寶寶很可愛。",
          "focus": "intonation",
          "linking": "「パンダの」低平音，然後「赤ちゃんは」從「あ」開始升調，「かわいいです」下降。"
        },
        {
          "ja": "上野動物園に行きたいです。",
          "furigana": "うえのどうぶつえんにいきたいです。",
          "zh": "我想去上野動物園。",
          "focus": "pacing",
          "linking": "語速平穩，清晰發音每個音節，特別是「どうぶつえん」的長音。"
        }
      ],
      "id": "daily-2026-10-18-N5",
      "date": "2026-10-18",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は「シャオシャオ」と「レイレイ」",
        "furigana": "かわいいパンダのあかちゃん、なまえは「シャオシャオ」と「レイレイ」",
        "zh": "可愛熊貓寶寶，名字是「曉曉」和「蕾蕾」",
        "en": "Cute Panda Babies Named 'Xiao Xiao' and 'Lei Lei'"
      },
      "source": {
        "title": "上野動物園の双子パンダ、名前は「シャオシャオ」と「レイレイ」に決定",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20211008/k10013297121000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に、パンダの赤ちゃんが二人います。男の子と女の子です。二人は双子です。名前が決まりました。男の子は「シャオシャオ」です。女の子は「レイレイ」です。たくさんの人が名前を考えました。動物園は、みんなに感謝しています。",
          "furigana": "うえのどうぶつえんに、パンダのあかちゃんがふたりいます。おとこのことおんなのこです。ふたりはふたごです。なまえがきまりました。おとこのこは「シャオシャオ」です。おんなのこは「レイレイ」です。たくさんのひとがなまえをかんがえました。どうぶつえんは、みんなにかんしゃしています。",
          "zh": "上野動物園有兩隻熊貓寶寶。一隻是男生，一隻是女生。牠們是雙胞胎。名字已經決定了。男生叫「曉曉」。女生叫「蕾蕾」。很多人想了名字。動物園感謝大家。",
          "en": "There are two panda babies at Ueno Zoo. One is a boy and one is a girl. They are twins. Their names have been decided. The boy is 'Xiao Xiao'. The girl is 'Lei Lei'. Many people thought of names. The zoo is grateful to everyone."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私は動物園が好きです。",
            "zh": "我喜歡動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒，寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんですね。",
            "zh": "好可愛的寶寶啊。"
          }
        },
        {
          "word": "双子",
          "reading": "ふたご",
          "zh": "雙胞胎",
          "en": "twins",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "彼らは双子です。",
            "zh": "他們是雙胞胎。"
          }
        },
        {
          "word": "決まります",
          "reading": "きまります",
          "zh": "決定",
          "en": "to be decided",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "パーティーの時間が決まりました。",
            "zh": "派對的時間決定了。"
          }
        },
        {
          "word": "感謝します",
          "reading": "かんしゃします",
          "zh": "感謝",
          "en": "to thank, to be grateful",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "いつもありがとうございます。感謝します。",
            "zh": "總是非常感謝您。我感謝您。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～が二人います",
          "zh": "有兩個人/兩隻（用於數人或動物）",
          "en": "There are two (people/animals)",
          "example": {
            "ja": "部屋に学生が二人います。",
            "zh": "房間裡有兩個學生。"
          },
          "note": "「～がいます」用於表示人或動物的存在，數字詞如「二人（ふたり）」、「三匹（さんびき）」等放在「が」前面。"
        },
        {
          "point": "～と～です",
          "zh": "是～和～",
          "en": "It is ~ and ~",
          "example": {
            "ja": "これはペンとノートです。",
            "zh": "這是筆和筆記本。"
          },
          "note": "「と」用於連接兩個或多個名詞，表示「和」的意思。"
        },
        {
          "point": "～に～がいます",
          "zh": "在～有～（人/動物）",
          "en": "There is/are ~ in/at ~ (for animate objects)",
          "example": {
            "ja": "公園に犬がいます。",
            "zh": "公園裡有狗。"
          },
          "note": "「に」表示存在的位置，後面接「います」用於人或動物。"
        }
      ],
      "quiz": [
        {
          "type": "vocab",
          "prompt": {
            "ja": "「動物園」の読み方はどれですか？",
            "zh": "「動物園」的讀音是哪一個？"
          },
          "options": [
            "どうぶつえん",
            "どうぶつえい",
            "どうふつえん",
            "とうぶつえん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的正確讀音是「どうぶつえん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文の（　）に正しい助詞を入れてください：上野動物園（　）パンダの赤ちゃんがいます。",
            "zh": "請在下面的句子（　）中填入正確的助詞：上野動物園（　）有熊貓寶寶。"
          },
          "options": [
            "は",
            "が",
            "に",
            "で"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示存在的位置時，應使用助詞「に」。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "「たくさんの人が名前を考えました。」この文のひらがなを読んでください。",
            "zh": "請讀出「たくさんの人が名前を考えました。」這句話的平假名。"
          },
          "options": [
            "たくさんのひとがなまえをかんがえました。",
            "たくさんおひとがなまえをかんがえました。",
            "たくさんのひとがなまえをかんがえましました。",
            "たくさんのひとがなまえおかんがえました。"
          ],
          "answer": 0,
          "explain": {
            "zh": "這句話的正確平假名讀音是「たくさんのひとがなまえをかんがえました」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "上野動物園に、パンダの（　　　）が二人います。",
            "zh": "上野動物園有兩隻熊貓（　　　）。"
          },
          "options": [
            "おとな",
            "こども",
            "赤ちゃん",
            "家族"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章，動物園裡有熊貓「寶寶」，日語是「赤ちゃん」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "次の音声を聞いて、正しい文を選んでください。",
            "zh": "請聽下面的音頻，選擇正確的句子。"
          },
          "audioText": "男の子は「シャオシャオ」です。",
          "options": [
            "男の子は「シャオシャオ」です。",
            "男の子は「レイレイ」です。",
            "女の子は「シャオシャオ」です。",
            "女の子は「レイレイ」です。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音頻說「男の子は『シャオシャオ』です。」，意思是男生是「曉曉」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "上野動物園に、パンダの赤ちゃんが二人います。",
          "furigana": "うえのどうぶつえんに、パンダのあかちゃんがふたりいます。",
          "accept": [
            "うえのどうぶつえんに、パンダのあかちゃんがふたりいます。",
            "上野動物園に、パンダの赤ちゃんが二人います。"
          ],
          "hint": "動物園、パンダ、赤ちゃん、二人"
        }
      ],
      "speaking": [
        {
          "ja": "男の子はシャオシャオです。女の子はレイレイです。",
          "furigana": "おとこのこはシャオシャオです。おんなのこはレイレイです。",
          "zh": "男生是曉曉。女生是蕾蕾。",
          "focus": "intonation",
          "linking": "「男の子は」的「は」讀作「わ」；「女の子は」的「は」讀作「わ」。"
        }
      ],
      "id": "daily-2026-10-17-N5",
      "date": "2026-10-17",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は？",
        "furigana": "かわいいパンダのあかちゃん、なまえは？",
        "zh": "可爱熊猫宝宝，名字是什么？",
        "en": "Cute Panda Baby, What's its Name?"
      },
      "source": {
        "title": "上野動物園のパンダの赤ちゃん、名前を募集開始",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240726/k10014524451000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に新しいパンダの赤ちゃんが生まれました。赤ちゃんはとても元気です。動物園は、赤ちゃんの名前をみんなから募集しています。良い名前を考えて、応募してください。",
          "furigana": "うえのどうぶつえんにあたらしいパンダのあかちゃんがうまれました。あかちゃんはとてもげんきです。どうぶつえんは、あかちゃんのなまえをみんなからぼしゅうしています。よいなまえをかんがえて、おうぼしてください。",
          "zh": "上野动物园诞生了一只新的熊猫宝宝。宝宝非常健康。动物园正在向大家征集宝宝的名字。请大家想一个好名字，然后去応募。",
          "en": "A new panda baby was born at Ueno Zoo. The baby is very energetic. The zoo is asking everyone to suggest names for the baby. Please think of a good name and apply."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "动物园",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "週末に動物園へ行きました。",
            "zh": "周末去了动物园。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "婴儿，宝宝",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんが眠っています。",
            "zh": "可爱的宝宝睡着了。"
          }
        },
        {
          "word": "生まれる",
          "reading": "うまれる",
          "zh": "出生",
          "en": "to be born",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "昨日、猫の赤ちゃんが生まれました。",
            "zh": "昨天，小猫出生了。"
          }
        },
        {
          "word": "元気",
          "reading": "げんき",
          "zh": "健康，有精神",
          "en": "healthy, energetic",
          "pos": "na-adjective",
          "jlpt": "N5",
          "example": {
            "ja": "彼はいつも元気です。",
            "zh": "他总是很有精神。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什么？"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜が生まれました",
          "zh": "～出生了",
          "en": "～ was born",
          "example": {
            "ja": "上野動物園にパンダの赤ちゃんが生まれました。",
            "zh": "上野动物园出生了一只熊猫宝宝。"
          },
          "note": "「生まれる」是一个自动词，表示“出生”。通常与助词「が」一起使用，表示谁或什么出生了。"
        },
        {
          "point": "〜から募集しています",
          "zh": "从～征集/募集",
          "en": "is recruiting/collecting from ~",
          "example": {
            "ja": "動物園は、名前をみんなから募集しています。",
            "zh": "动物园正在向大家征集名字。"
          },
          "note": "「〜から」表示来源，即从谁那里募集。「募集する」表示“征集、募集”。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "上野動物園に新しいパンダの赤ちゃんが生まれました。この文の「新しい」の読み方はどれですか。",
            "zh": "上野动物园诞生了一只新的熊猫宝宝。这句话中「新しい」的读音是哪个？"
          },
          "audioText": "",
          "options": [
            "あたらしい",
            "あたらし",
            "しんしい",
            "しんし"
          ],
          "answer": 0,
          "explain": {
            "zh": "「新しい」的正确读音是「あたらしい」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「動物園」の日本語の意味は何ですか。",
            "zh": "「動物園」的日语意思是什么？"
          },
          "audioText": "",
          "options": [
            "zoo",
            "park",
            "museum",
            "school"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園（どうぶつえん）」在日语中是“动物园”的意思。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "空欄に正しい助詞を入れてください：パンダの赤ちゃん（　）とても元気です。",
            "zh": "请在括号中填入正确的助词：熊猫宝宝（　）非常健康。"
          },
          "audioText": "",
          "options": [
            "は",
            "が",
            "を",
            "で"
          ],
          "answer": 0,
          "explain": {
            "zh": "句子中「パンダの赤ちゃん」是主语，后面跟「は」来表示主题，强调“熊猫宝宝”很健康。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「なまえ」を聞いて、正しい漢字を選んでください。",
            "zh": "请听「なまえ」，并选择正确的汉字。"
          },
          "audioText": "なまえ",
          "options": [
            "名前",
            "生前",
            "前",
            "名まえ"
          ],
          "answer": 0,
          "explain": {
            "zh": "「なまえ」的正确汉字是「名前」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "動物園は、赤ちゃんの（　　）をみんなから募集しています。",
            "zh": "动物园正在向大家征集宝宝的（　　）。"
          },
          "audioText": "",
          "options": [
            "食べ物",
            "おもちゃ",
            "名前",
            "写真"
          ],
          "answer": 2,
          "explain": {
            "zh": "根据上下文，动物园正在征集宝宝的“名字”（名前）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "上野動物園に新しいパンダの赤ちゃんが生まれました。",
          "furigana": "うえのどうぶつえんにあたらしいパンダのあかちゃんがうまれました。",
          "accept": [
            "うえのどうぶつえんにあたらしいパンダのあかちゃんがうまれました。",
            "上野動物園に新しいパンダの赤ちゃんが生まれました。"
          ],
          "hint": "動物園に新しい赤ちゃんが生まれました。"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいパンダの赤ちゃん。",
          "furigana": "かわいいパンダのあかちゃん。",
          "zh": "可爱的熊猫宝宝。",
          "focus": "intonation",
          "linking": "「かわいい」的「い」和「パンダ」的「パ」之间没有停顿，自然连读。"
        }
      ],
      "id": "daily-2026-10-16-N5",
      "date": "2026-10-16",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜が咲きました！",
        "furigana": "さくらがさきました！",
        "zh": "櫻花開了！",
        "en": "Cherry Blossoms Have Bloomed!"
      },
      "source": {
        "title": "日本各地の桜開花情報",
        "publisher": "ウェザーニュース",
        "url": "https://weathernews.jp/s/topics/202403/290075/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本で桜が咲き始めました。",
          "furigana": "にほんでさくらがさきはじめました。",
          "zh": "日本的櫻花開始開了。",
          "en": "Cherry blossoms have started to bloom in Japan."
        },
        {
          "ja": "東京では、多くの人が桜を見に行きました。",
          "furigana": "とうきょうでは、おおくのひとがさくらをみにいきました。",
          "zh": "在東京，很多人去賞櫻了。",
          "en": "In Tokyo, many people went to see the cherry blossoms."
        },
        {
          "ja": "桜はとてもきれいです。",
          "furigana": "さくらはとてもきれいです。",
          "zh": "櫻花非常漂亮。",
          "en": "The cherry blossoms are very beautiful."
        },
        {
          "ja": "みんなで桜を見て、春を感じましょう。",
          "furigana": "みんなでさくらをみて、はるをかんじましょう。",
          "zh": "大家一起賞櫻，感受春天吧。",
          "en": "Let's all see the cherry blossoms together and feel spring."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "桜は春に咲きます。",
            "zh": "櫻花在春天開。"
          }
        },
        {
          "word": "咲きます",
          "reading": "さきます",
          "zh": "開花",
          "en": "to bloom",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "花が咲きました。",
            "zh": "花開了。"
          }
        },
        {
          "word": "見ます",
          "reading": "みます",
          "zh": "看",
          "en": "to see, to look",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "テレビを見ます。",
            "zh": "看電視。"
          }
        },
        {
          "word": "きれい",
          "reading": "きれい",
          "zh": "漂亮、乾淨",
          "en": "beautiful, clean",
          "pos": "な-adjective",
          "jlpt": "N5",
          "example": {
            "ja": "あの花はきれいです。",
            "zh": "那朵花很漂亮。"
          }
        },
        {
          "word": "春",
          "reading": "はる",
          "zh": "春天",
          "en": "spring",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "春は暖かいです。",
            "zh": "春天很溫暖。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～始めます (～はじめます)",
          "zh": "表示動作的開始",
          "en": "Indicates the start of an action (verb stem + 始めます)",
          "example": {
            "ja": "桜が咲き始めました。",
            "zh": "櫻花開始開了。"
          },
          "note": "動詞ます形去ます接「始めます」。"
        },
        {
          "point": "～に行きます (～にいきます)",
          "zh": "表示目的地的動作",
          "en": "Indicates going somewhere for a purpose (noun + に + 行きます)",
          "example": {
            "ja": "桜を見に行きます。",
            "zh": "去賞櫻。"
          },
          "note": "動詞ます形去ます接「に行きます」表示去某地做某事。"
        },
        {
          "point": "～ましょう",
          "zh": "表示提議或勸誘",
          "en": "Suggests or invites an action",
          "example": {
            "ja": "みんなで桜を見ましょう。",
            "zh": "大家一起賞櫻吧。"
          },
          "note": "動詞ます形去ます接「ましょう」。"
        }
      ],
      "quiz": [
        {
          "type": "vocab",
          "prompt": {
            "ja": "「桜」の読み方はどれですか。",
            "zh": "「桜」的讀音是哪個？"
          },
          "audioText": "桜",
          "options": [
            "はな",
            "さくら",
            "ふゆ",
            "はる"
          ],
          "answer": 1,
          "explain": {
            "zh": "「桜」的讀音是「さくら」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「映画を＿＿＿＿に行きます。」正しい選択肢はどれですか。",
            "zh": "「去看電影。」正確的選項是哪個？"
          },
          "audioText": "映画を＿＿＿＿に行きます。",
          "options": [
            "見ます",
            "見て",
            "見に",
            "見ました"
          ],
          "answer": 2,
          "explain": {
            "zh": "動詞ます形去ます接「に行きます」表示去某地做某事。因此，正確的是「見に」。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "次の文を読んでください：「桜はとてもきれいです。」",
            "zh": "請閱讀以下句子：「櫻花非常漂亮。」"
          },
          "audioText": "桜はとてもきれいです。",
          "options": [
            "さくらはとてもきれいです。",
            "はなはとてもきれいでした。",
            "さくらはあまりきれいじゃないです。",
            "はるはとてもきれいです。"
          ],
          "answer": 0,
          "explain": {
            "zh": "這句話的日語讀音是「さくらはとてもきれいです。」，意思是「櫻花非常漂亮。」"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "みんなで桜を見て、春を＿＿＿＿。",
            "zh": "大家一起賞櫻，感受春天吧。"
          },
          "audioText": "みんなで桜を見て、春を＿＿＿＿。",
          "options": [
            "感じます",
            "感じた",
            "感じましょう",
            "感じません"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～ましょう」表示提議或勸誘。因此，正確的是「感じましょう」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「日本で桜が咲き始めました。」この文の意味は何ですか。",
            "zh": "「日本で桜が咲き始めました。」這句話是什麼意思？"
          },
          "audioText": "日本で桜が咲き始めました。",
          "options": [
            "Cherry blossoms have started to bloom in Japan.",
            "Cherry blossoms have finished blooming in Japan.",
            "Cherry blossoms are not blooming in Japan.",
            "Cherry blossoms bloomed a long time ago in Japan."
          ],
          "answer": 0,
          "explain": {
            "zh": "「日本で桜が咲き始めました」的意思是「日本的櫻花開始開了」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "桜はきれいです。",
          "furigana": "さくらはきれいです。",
          "accept": [
            "さくらはきれいです",
            "桜はきれいです"
          ],
          "hint": "櫻花很漂亮"
        }
      ],
      "speaking": [
        {
          "ja": "春は桜の季節です。",
          "furigana": "はるはさくらのきせつです。",
          "zh": "春天是櫻花的季節。",
          "focus": "intonation",
          "linking": "無"
        }
      ],
      "id": "daily-2026-10-15-N5",
      "date": "2026-10-15",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は？",
        "furigana": "かわいいパンダのあかちゃん、なまえは？",
        "zh": "可爱熊猫宝宝，名字是什么？",
        "en": "Cute Panda Baby, What's Its Name?"
      },
      "source": {
        "title": "上野動物園のパンダの赤ちゃん、名前は「シャオシャオ」と「レイレイ」に決定",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20211008/k10013300001000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に、パンダの赤ちゃんがいます。",
          "furigana": "うえのどうぶつえんに、パンダのあかちゃんがいます。",
          "zh": "上野动物园里有熊猫宝宝。",
          "en": "There are panda babies at Ueno Zoo."
        },
        {
          "ja": "双子のパンダです。男の子と女の子です。",
          "furigana": "ふたごのパンダです。おとこのことおんなのこです。",
          "zh": "它们是双胞胎熊猫。一个男孩和一个女孩。",
          "en": "They are twin pandas. A boy and a girl."
        },
        {
          "ja": "名前が決まりました。男の子は「シャオシャオ」、女の子は「レイレイ」です。",
          "furigana": "なまえがきまりました。おとこのこは「シャオシャオ」、おんなのこは「レイレイ」です。",
          "zh": "名字已经决定了。男孩叫“晓晓”，女孩叫“蕾蕾”。",
          "en": "Their names have been decided. The boy is \"Xiao Xiao,\" and the girl is \"Lei Lei.\""
        },
        {
          "ja": "たくさんの人が、パンダの名前を考えました。",
          "furigana": "たくさんのひとが、パンダのなまえをかんがえました。",
          "zh": "很多人都想了熊猫的名字。",
          "en": "Many people thought of names for the pandas."
        },
        {
          "ja": "動物園は、かわいい名前を選びました。",
          "furigana": "どうぶつえんは、かわいいなまえをえらびました。",
          "zh": "动物园选择了可爱的名字。",
          "en": "The zoo chose cute names."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "动物园",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私は動物園が好きです。",
            "zh": "我喜欢动物园。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "婴儿，宝宝",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんですね。",
            "zh": "真是可爱的宝宝啊。"
          }
        },
        {
          "word": "双子",
          "reading": "ふたご",
          "zh": "双胞胎",
          "en": "twins",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私の友達に双子がいます。",
            "zh": "我的朋友有双胞胎。"
          }
        },
        {
          "word": "決まる",
          "reading": "きまる",
          "zh": "决定，被决定",
          "en": "to be decided",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "旅行の日程が決まりました。",
            "zh": "旅行的日程决定了。"
          }
        },
        {
          "word": "選ぶ",
          "reading": "えらぶ",
          "zh": "选择",
          "en": "to choose, to select",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "好きな色を選んでください。",
            "zh": "请选择你喜欢的颜色。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～に、～がいます/あります",
          "zh": "在～有～",
          "en": "There is/are ~ at/in ~ (for animate/inanimate objects)",
          "example": {
            "ja": "部屋に猫がいます。",
            "zh": "房间里有猫。"
          },
          "note": "表示某处存在某物或某人。います用于有生命的事物，あります用于无生命的事物。"
        },
        {
          "point": "～は～です",
          "zh": "～是～",
          "en": "~ is ~",
          "example": {
            "ja": "これはペンです。",
            "zh": "这是笔。"
          },
          "note": "最基本的肯定句型，用于陈述事实或定义。"
        },
        {
          "point": "～を～ます",
          "zh": "做～（动词宾语）",
          "en": "to do ~ (verb object)",
          "example": {
            "ja": "水を飲みます。",
            "zh": "喝水。"
          },
          "note": "助词「を」表示动词的直接宾语。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "上野動物園に何がいますか？",
            "zh": "上野动物园里有什么？"
          },
          "options": [
            "魚",
            "鳥",
            "パンダの赤ちゃん",
            "犬"
          ],
          "answer": 2,
          "explain": {
            "zh": "根据摘要第一句「上野動物園に、パンダの赤ちゃんがいます。」，答案是“パンダの赤ちゃん”。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「双子」の読み方は何ですか？",
            "zh": "「双子」的读音是什么？"
          },
          "options": [
            "ふたご",
            "そうし",
            "ふたこ",
            "そうご"
          ],
          "answer": 0,
          "explain": {
            "zh": "「双子」的正确读音是「ふたご」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "正しい文を選んでください。",
            "zh": "请选择正确的句子。"
          },
          "options": [
            "私はパンダが好きです。",
            "私はパンダがいます。",
            "私はパンダはです。",
            "私はパンダを選びます。"
          ],
          "answer": 0,
          "explain": {
            "zh": "「私はパンダが好きです。」表示“我喜欢熊猫”，是正确的表达。其他选项语法错误或表达不自然。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "動物園は、かわいい名前を＿＿＿＿。",
            "zh": "动物园选择了可爱的名字。"
          },
          "options": [
            "考えました",
            "選びました",
            "決めました",
            "見ました"
          ],
          "answer": 1,
          "explain": {
            "zh": "根据摘要「動物園は、かわいい名前を選びました。」，空白处应填入「選びました」（选择了）。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「男の子はシャオシャオ、女の子はレイレイです。」この文の意味は何ですか？",
            "zh": "“男の子はシャオシャオ、女の子はレイレイです。”这句话的意思是什么？"
          },
          "audioText": "男の子はシャオシャオ、女の子はレイレイです。",
          "options": [
            "男孩和女孩都叫シャオシャオ。",
            "男孩叫シャオシャオ，女孩叫レイレイ。",
            "男孩叫レイレイ，女孩叫シャオシャオ。",
            "男孩和女孩都叫レイレイ。"
          ],
          "answer": 1,
          "explain": {
            "zh": "这句话的意思是“男孩是シャオシャオ，女孩是レイレイ”。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "上野動物園に、パンダの赤ちゃんがいます。",
          "furigana": "うえのどうぶつえんに、パンダのあかちゃんがいます。",
          "accept": [
            "うえのどうぶつえんに、パンダのあかちゃんがいます。",
            "上野動物園に、パンダの赤ちゃんがいます。"
          ],
          "hint": "动物园里有熊猫宝宝。"
        }
      ],
      "speaking": [
        {
          "ja": "双子のパンダです。男の子と女の子です。",
          "furigana": "ふたごのパンダです。おとこのことおんなのこです。",
          "zh": "它们是双胞胎熊猫。一个男孩和一个女孩。",
          "focus": "intonation",
          "linking": "「ふたごの」の「の」は軽く、「おとこのこ」と「おんなのこ」はそれぞれ区切って発音。"
        }
      ],
      "id": "daily-2026-10-14-N5",
      "date": "2026-10-14",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫が好きな場所",
        "furigana": "ねこがすきなばしょ",
        "zh": "貓咪喜歡的地方",
        "en": "Cats' Favorite Spots"
      },
      "source": {
        "title": "猫はどこが好き？ひんやり、あったか、高い場所…好みは様々",
        "publisher": "いぬのきもち・ねこのきもちWEB MAGAZINE",
        "url": "https://neko.benesse.ne.jp/cat/content/?id=140989",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "猫は高い場所が好きです。そこから、色々なものを見ることができます。また、猫は暖かい場所も好きです。日差しがある窓辺は人気です。寒い日には、暖かい場所で寝ます。夏には、涼しい場所を探します。例えば、床の上や日陰です。猫は快適な場所を自分で見つけます。",
          "furigana": "ねこはたかいばしょがすきです。そこから、いろいろなものをみることができます。また、ねこはあたたかいばしょもすきです。ひざしがあるまどべはにんきです。さむいひには、あたたかいばしょでねます。なつには、すずしいばしょをさがします。たとえば、ゆかのうえやひかげです。ねこはかいてきなばしょをじぶんでみつけます。",
          "zh": "貓咪喜歡高處。從那裡，牠們可以看到各種東西。此外，貓咪也喜歡溫暖的地方。有陽光的窗邊很受歡迎。寒冷的日子裡，牠們會在溫暖的地方睡覺。夏天時，牠們會尋找涼爽的地方。例如，地板上或陰影處。貓咪會自己找到舒適的地方。",
          "en": "Cats like high places. From there, they can see various things. Also, cats like warm places. Windowsills with sunlight are popular. On cold days, they sleep in warm places. In summer, they look for cool places. For example, on the floor or in the shade. Cats find comfortable spots by themselves."
        }
      ],
      "vocab": [
        {
          "word": "場所",
          "reading": "ばしょ",
          "zh": "地方、場所",
          "en": "place, location",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "ここは静かな場所です。",
            "zh": "這裡是一個安靜的地方。"
          }
        },
        {
          "word": "高い",
          "reading": "たかい",
          "zh": "高的",
          "en": "high, tall",
          "pos": "i-adjective",
          "jlpt": "N5",
          "example": {
            "ja": "あの山は高いです。",
            "zh": "那座山很高。"
          }
        },
        {
          "word": "見ます",
          "reading": "みます",
          "zh": "看",
          "en": "to see, to look",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "テレビを見ます。",
            "zh": "看電視。"
          }
        },
        {
          "word": "暖かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "warm",
          "pos": "i-adjective",
          "jlpt": "N5",
          "example": {
            "ja": "今日は暖かい日です。",
            "zh": "今天是溫暖的一天。"
          }
        },
        {
          "word": "探します",
          "reading": "さがします",
          "zh": "尋找",
          "en": "to search, to look for",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "鍵を探します。",
            "zh": "找鑰匙。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜ことができます",
          "zh": "能夠〜、可以〜",
          "en": "can do, be able to do",
          "example": {
            "ja": "日本語を話すことができます。",
            "zh": "我會說日語。"
          },
          "note": "動詞普通形 + ことができます。表示能力或可能性。"
        },
        {
          "point": "〜は〜です",
          "zh": "〜是〜",
          "en": "A is B",
          "example": {
            "ja": "これは本です。",
            "zh": "這是書。"
          },
          "note": "日語中最基本的肯定句型，用於陳述事實或定義。'は' 是主題助詞。"
        },
        {
          "point": "〜から",
          "zh": "從〜、因為〜",
          "en": "from, because",
          "example": {
            "ja": "日本から来ました。",
            "zh": "我來自日本。"
          },
          "note": "在這裡表示起點或原因。"
        },
        {
          "point": "〜ます",
          "zh": "動詞的禮貌形結尾",
          "en": "polite form ending for verbs",
          "example": {
            "ja": "毎日ご飯を食べます。",
            "zh": "我每天吃飯。"
          },
          "note": "用於動詞，表示現在或將來的動作，使語氣禮貌。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "猫はどんな場所が好きですか。",
            "zh": "貓咪喜歡什麼樣的地方？"
          },
          "options": [
            "暗い場所",
            "高い場所",
            "狭い場所",
            "寒い場所"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章，貓咪喜歡高處（高い場所）。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「暖かい」の反対の意味の言葉は何ですか。",
            "zh": "「溫暖的」的反義詞是什麼？"
          },
          "audioText": "",
          "options": [
            "熱い",
            "涼しい",
            "寒い",
            "明るい"
          ],
          "answer": 2,
          "explain": {
            "zh": "「暖かい」（溫暖的）的反義詞是「寒い」（寒冷的）。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「日本語を話すことができます。」この文の意味は何ですか。",
            "zh": "「日本語を話すことができます。」這句話的意思是什麼？"
          },
          "audioText": "",
          "options": [
            "我喜歡說日語。",
            "我正在說日語。",
            "我會說日語。",
            "我不想說日語。"
          ],
          "answer": 2,
          "explain": {
            "zh": "「〜ことができます」表示能力，所以意思是「我會說日語」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "猫は______場所も好きです。",
            "zh": "貓咪也喜歡______的地方。"
          },
          "audioText": "",
          "options": [
            "低い",
            "狭い",
            "暖かい",
            "遠い"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章提到貓咪喜歡高處和溫暖的地方（暖かい場所）。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「猫は快適な場所を自分で見つけます。」",
            "zh": "請聽並理解這句話的意思。"
          },
          "audioText": "猫は快適な場所を自分で見つけます。",
          "options": [
            "貓咪會替別人找舒適的地方。",
            "貓咪會自己找舒適的地方。",
            "貓咪不喜歡舒適的地方。",
            "舒適的地方會找到貓咪。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「自分で」表示「自己」，所以意思是「貓咪會自己找舒適的地方」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫は高い場所が好きです。",
          "furigana": "ねこはたかいばしょがすきです。",
          "accept": [
            "ねこはたかいばしょがすきです",
            "猫は高い場所が好きです"
          ],
          "hint": "貓咪喜歡高處。"
        },
        {
          "ja": "暖かい場所で寝ます。",
          "furigana": "あたたかいばしょでねます。",
          "accept": [
            "あたたかいばしょでねます",
            "暖かい場所で寝ます"
          ],
          "hint": "在溫暖的地方睡覺。"
        }
      ],
      "speaking": [
        {
          "ja": "猫は快適な場所を自分で見つけます。",
          "furigana": "ねこはかいてきなばしょをじぶんでみつけます。",
          "zh": "貓咪會自己找到舒適的地方。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "日差しがある窓辺は人気です。",
          "furigana": "ひざしがあるまどべはにんきです。",
          "zh": "有陽光的窗邊很受歡迎。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-10-13-N5",
      "date": "2026-10-13",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は？",
        "furigana": "かわいいパンダのあかちゃん、なまえは？",
        "zh": "可爱熊猫宝宝，名字是？",
        "en": "Cute Panda Cub, What's Its Name?"
      },
      "source": {
        "title": "上野動物園のパンダの赤ちゃん、名前が「シャンシャン」に決定！",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20170925/k10011155091000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京の上野動物園に、パンダの赤ちゃんがいます。とてもかわいいです。名前は「シャンシャン」に決まりました。たくさんの人が名前を考えました。動物園は、みんなに名前を選んでもらいました。パンダの赤ちゃんは、すくすく育っています。",
          "furigana": "とうきょうのうえのどうぶつえんに、パンダのあかちゃんがいます。とてもかわいいです。なまえは「シャンシャン」にきまりました。たくさんのひとがなまえをかんがえました。どうぶつえんは、みんなになまえをえらんでもらいました。パンダのあかちゃんは、すくすくそだっています。",
          "zh": "在东京的上野动物园，有一只熊猫宝宝。它非常可爱。名字决定为“香香”。很多人想了名字。动物园让大家选择了名字。熊猫宝宝正在茁壮成长。",
          "en": "At Ueno Zoo in Tokyo, there is a panda cub. It is very cute. Its name has been decided as \"Xiang Xiang\". Many people thought of names. The zoo asked everyone to choose a name. The panda cub is growing up well."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "动物园",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "わたしは動物園が好きです。",
            "zh": "我喜欢动物园。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "婴儿，宝宝",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんが生まれました。",
            "zh": "可爱的宝宝出生了。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什么？"
          }
        },
        {
          "word": "決まる",
          "reading": "きまる",
          "zh": "决定，被决定",
          "en": "to be decided",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "旅行の日程が決まりました。",
            "zh": "旅行日程决定了。"
          }
        },
        {
          "word": "育つ",
          "reading": "そだつ",
          "zh": "成长，养育",
          "en": "to grow up",
          "pos": "verb",
          "jlpt": "N5",
          "example": {
            "ja": "この木は大きく育ちます。",
            "zh": "这棵树会长得很大。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～に決まる",
          "zh": "表示某事物被决定或确定。",
          "en": "Indicates that something is decided or determined.",
          "example": {
            "ja": "名前が「シャンシャン」に決まりました。",
            "zh": "名字决定为“香香”。"
          },
          "note": "動詞の受身形や自動詞の形として使われます。"
        },
        {
          "point": "～てあげる/～てもらう",
          "zh": "表示为他人做某事（てあげる）或接受他人为自己做某事（てもらう）。",
          "en": "Indicates doing something for someone else (te ageru) or receiving a favor from someone else (te morau).",
          "example": {
            "ja": "みんなに名前を選んでもらいました。",
            "zh": "让大家选择了名字（大家为我选了名字）。"
          },
          "note": "この文では「～てもらう」が使われ、動物園がみんなから名前を選んでもらったという状況を表します。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "上野動物園のパンダの赤ちゃんはどこにいますか？",
            "zh": "上野动物园的熊猫宝宝在哪里？"
          },
          "audioText": "",
          "options": [
            "東京",
            "大阪",
            "京都",
            "北海道"
          ],
          "answer": 0,
          "explain": {
            "zh": "摘要中提到「東京の上野動物園に、パンダの赤ちゃんがいます。」（在东京的上野动物园，有一只熊猫宝宝）。所以答案是東京。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「赤ちゃん」の読み方はどれですか？",
            "zh": "「赤ちゃん」的读法是哪个？"
          },
          "audioText": "",
          "options": [
            "あかちゃん",
            "あかじかん",
            "あかたん",
            "あかさん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「赤ちゃん」的正确读法是「あかちゃん」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "パンダの赤ちゃんはかわいいですか？",
            "zh": "熊猫宝宝可爱吗？"
          },
          "audioText": "パンダの赤ちゃんはかわいいですか？",
          "options": [
            "はい、とてもかわいいです。",
            "いいえ、あまりかわいくないです。",
            "わかりません。",
            "ニュースには書いていません。"
          ],
          "answer": 0,
          "explain": {
            "zh": "摘要中提到「とてもかわいいです。」（非常可爱）。所以答案是「はい、とてもかわいいです。」"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "パンダの赤ちゃんは、すくすく（　　　）います。",
            "zh": "熊猫宝宝正在茁壮（　　　）。"
          },
          "audioText": "",
          "options": [
            "話して",
            "食べて",
            "育って",
            "寝て"
          ],
          "answer": 2,
          "explain": {
            "zh": "根据摘要「パンダの赤ちゃんは、すくすく育っています。」，空白处应填入「育って」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「名前が〇〇に決まりました。」この文で「決まりました」は何を表していますか？",
            "zh": "「名前が〇〇に決まりました。」这句话中，「決まりました」表示什么？"
          },
          "audioText": "",
          "options": [
            "名前を考えている途中の状態。",
            "名前がすでに決定された状態。",
            "名前が変更される可能性。",
            "名前が忘れられた状態。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「～に決まりました」表示某事已经确定或决定了。因此，它表示名字已经决定了的状态。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京の上野動物園に、パンダの赤ちゃんがいます。",
          "furigana": "とうきょうのうえのどうぶつえんに、パンダのあかちゃんがいます。",
          "accept": [
            "とうきょうのうえのどうぶつえんに、パンダのあかちゃんがいます。",
            "東京の上野動物園に、パンダの赤ちゃんがいます。"
          ],
          "hint": "東京にある有名な動物園に、可愛い動物の子供がいます。"
        }
      ],
      "speaking": [
        {
          "ja": "パンダの赤ちゃん、かわいいですね。",
          "furigana": "パンダのあかちゃん、かわいいですね。",
          "zh": "熊猫宝宝，真可爱呢。",
          "focus": "intonation",
          "linking": "「パンダ」と「の」の間は自然につなげて発音しましょう。"
        }
      ],
      "id": "daily-2026-10-12-N5",
      "date": "2026-10-12",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃんが生まれました！",
        "furigana": "かわいいパンダのあかちゃんがうまれました！",
        "zh": "可愛的熊貓寶寶出生了！",
        "en": "Cute Panda Baby Was Born!"
      },
      "source": {
        "title": "上野動物園のジャイアントパンダ「シャオシャオ」「レイレイ」の最新情報",
        "publisher": "東京ズーネット",
        "url": "https://www.tokyo-zoo.net/topic/topics_detail?topic_id=457",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園で、パンダの赤ちゃんが生まれました。名前はシャオシャオとレイレイです。とてもかわいいです。みんなでパンダを見に行きましょう！",
          "furigana": "うえのどうぶつえんで、パンダのあかちゃんがうまれました。なまえはシャオシャオとレイレイです。とてもかわいいです。みんなでパンダをみにいきましょう！",
          "zh": "在上野動物園，熊貓寶寶出生了。名字是曉曉和蕾蕾。牠們非常可愛。大家一起去看熊貓吧！",
          "en": "At Ueno Zoo, panda babies were born. Their names are Xiao Xiao and Lei Lei. They are very cute. Let's all go see the pandas!"
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は動物園が好きです。",
            "zh": "我喜歡動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんですね。",
            "zh": "真是個可愛的寶寶呢。"
          }
        },
        {
          "word": "生まれる",
          "reading": "うまれる",
          "zh": "出生",
          "en": "to be born",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "猫が三匹生まれました。",
            "zh": "貓生了三隻小貓。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか？",
            "zh": "你的名字是什麼？"
          }
        },
        {
          "word": "かわいい",
          "reading": "かわいい",
          "zh": "可愛的",
          "en": "cute",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "この犬はとてもかわいいです。",
            "zh": "這隻狗非常可愛。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜で (場所)",
          "zh": "在〜（表示動作發生的地點）",
          "en": "at/in ~ (indicates the location where an action takes place)",
          "example": {
            "ja": "学校で勉強します。",
            "zh": "在學校學習。"
          },
          "note": "表示動作或事件發生的地點。"
        },
        {
          "point": "〜と〜",
          "zh": "〜和〜（連接兩個或多個名詞）",
          "en": "~ and ~ (connects two or more nouns)",
          "example": {
            "ja": "りんごとりんごが好きです。",
            "zh": "我喜歡蘋果和橘子。"
          },
          "note": "用於連接兩個或多個同類事物。"
        },
        {
          "point": "〜ましょう！",
          "zh": "我們〜吧！/〜吧！ (邀請或提議)",
          "en": "Let's ~! / Shall we ~? (invitation or suggestion)",
          "example": {
            "ja": "一緒に食べましょう！",
            "zh": "我們一起吃飯吧！"
          },
          "note": "用於提出建議或邀請對方一起做某事。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「動物園」の読み方はどれですか？",
            "zh": "「動物園」的讀音是哪一個？"
          },
          "audioText": "",
          "options": [
            "どうぶつえん",
            "どうえん",
            "どうぶつえ",
            "ぶつえん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的正確讀音是「どうぶつえん」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「赤ちゃん」の中国語の意味は何ですか？",
            "zh": "「赤ちゃん」的中文意思是什麼？"
          },
          "audioText": "",
          "options": [
            "小孩",
            "嬰兒",
            "學生",
            "老人"
          ],
          "answer": 1,
          "explain": {
            "zh": "「赤ちゃん」的意思是「嬰兒、寶寶」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "次の文の（　　）に正しい助詞を入れてください：東京（　　）パンダがいます。",
            "zh": "請在以下句子的（　　）中填入正確的助詞：東京（　　）有熊貓。"
          },
          "audioText": "",
          "options": [
            "を",
            "に",
            "で",
            "へ"
          ],
          "answer": 1,
          "explain": {
            "zh": "表示存在地點時，通常使用助詞「に」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "私は動物園が好きです。",
            "zh": "請聽錄音並選出正確的句子。"
          },
          "audioText": "わたしは どうぶつえんが すきです。",
          "options": [
            "私は動物園が嫌いです。",
            "私は動物園が好きです。",
            "私は水族館が好きです。",
            "私は動物園に行きません。"
          ],
          "answer": 1,
          "explain": {
            "zh": "錄音說的是「我喜歡動物園」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "上野動物園で、パンダの赤ちゃんが（　　　　）。",
            "zh": "在上野動物園，熊貓寶寶（　　　　）。"
          },
          "audioText": "",
          "options": [
            "食べました",
            "寝ました",
            "生まれました",
            "見ました"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章內容，熊貓寶寶是「出生了」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "パンダの赤ちゃんはかわいいです。",
          "furigana": "パンダのあかちゃんはかわいいです。",
          "accept": [
            "パンダのあかちゃんはかわいいです",
            "パンダの赤ちゃんはかわいいです"
          ],
          "hint": "關於熊貓寶寶的形容詞"
        },
        {
          "ja": "みんなで動物園に行きましょう。",
          "furigana": "みんなでどうぶつえんにいきましょう。",
          "accept": [
            "みんなでどうぶつえんにいきましょう",
            "みんなで動物園に行きましょう"
          ],
          "hint": "邀請大家去哪裡"
        }
      ],
      "speaking": [
        {
          "ja": "かわいいパンダの赤ちゃん。",
          "furigana": "かわいいパンダのあかちゃん。",
          "zh": "可愛的熊貓寶寶。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "みんなで、見に行きましょう。",
          "furigana": "みんなで、みにいきましょう。",
          "zh": "大家一起去看吧。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-10-10-N5",
      "date": "2026-10-10",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫が人気！駅長さんとして働く猫",
        "furigana": "ねこがにんき！えきちょうさんとしてはたらくねこ",
        "zh": "貓咪真受歡迎！擔任站長的貓咪",
        "en": "Cats are Popular! Cats Working as Stationmasters"
      },
      "source": {
        "title": "JR和歌山駅の猫駅長「たま」",
        "publisher": "和歌山電鐵",
        "url": "https://www.wakayama-dentetsu.co.jp/station/tama/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "和歌山県の駅に、とても有名な猫がいます。名前は「たま」です。たまは駅長さんです。お客さんはたまに会いに来ます。たまは駅で寝たり、お客さんを見たりします。たまのおかげで、駅は元気になりました。多くの人がたまに会えて嬉しいです。",
          "furigana": "わかやまけんのえきに、とてもゆうめいなねこがいます。なまえは「たま」です。たまはえきちょうさんです。おきゃくさんはたまにあいにきます。たまはえきでねたり、おきゃくさんをみたりします。たまのおかげで、えきはげんきになりました。おおくのひとがたまにあえてうれしいです。",
          "zh": "在和歌山縣的一個車站裡，有一隻非常有名的貓。牠的名字叫「小玉」。小玉是站長。很多客人會特地來看小玉。小玉在車站裡睡覺，或者看看客人。因為有小玉，車站變得很有活力。很多人都很高興能見到小玉。",
          "en": "There is a very famous cat at a station in Wakayama Prefecture. Its name is Tama. Tama is a stationmaster. Customers come to meet Tama. Tama sleeps at the station or watches the customers. Thanks to Tama, the station became lively. Many people are happy to meet Tama."
        }
      ],
      "vocab": [
        {
          "word": "有名",
          "reading": "ゆうめい",
          "zh": "有名",
          "en": "famous",
          "pos": "な形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "このレストランはとても有名です。",
            "zh": "這家餐廳很有名。"
          }
        },
        {
          "word": "駅長",
          "reading": "えきちょう",
          "zh": "站長",
          "en": "stationmaster",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "駅長さんは毎日駅にいます。",
            "zh": "站長每天都在車站裡。"
          }
        },
        {
          "word": "お客さん",
          "reading": "おきゃくさん",
          "zh": "客人",
          "en": "customer, guest",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "多くのお客さんが店に来ました。",
            "zh": "很多客人來了店裡。"
          }
        },
        {
          "word": "元気",
          "reading": "げんき",
          "zh": "有精神、活力",
          "en": "healthy, energetic",
          "pos": "な形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "猫はいつも元気です。",
            "zh": "貓咪總是很有精神。"
          }
        },
        {
          "word": "嬉しい",
          "reading": "うれしい",
          "zh": "開心、高興",
          "en": "happy, glad",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "プレゼントをもらって嬉しいです。",
            "zh": "收到禮物我很開心。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜たり、〜たりします",
          "zh": "做…、做…等等（列舉多個動作）",
          "en": "do... and do... (listing multiple actions)",
          "example": {
            "ja": "猫は寝たり、遊んだりします。",
            "zh": "貓咪會睡覺、玩耍等等。"
          },
          "note": "動詞た形 + り。用來列舉多個動作或狀態，表示不限於這些。"
        },
        {
          "point": "〜のおかげで",
          "zh": "多虧了…、由於…",
          "en": "thanks to..., because of...",
          "example": {
            "ja": "先生のおかげで、日本語が上手になりました。",
            "zh": "多虧了老師，我的日語變好了。"
          },
          "note": "名詞 + のおかげで。表示某個好的結果是因某人或某事而產生。"
        },
        {
          "point": "〜に会いに来ます",
          "zh": "來見…",
          "en": "come to meet...",
          "example": {
            "ja": "友達に会いに来ました。",
            "zh": "我來見朋友了。"
          },
          "note": "動詞ます形去ます + に来ます。表示「為了做某事而來」。"
        }
      ],
      "quiz": [
        {
          "type": "listening",
          "prompt": {
            "ja": "次の文を聞いて、正しいものを選んでください。",
            "zh": "請聽下面的句子，並選擇正確的選項。"
          },
          "audioText": "猫は駅長さんです。",
          "options": [
            "猫は駅長さんです。",
            "犬は駅長さんです。",
            "猫は先生です。",
            "猫は学生です。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音檔說「猫は駅長さんです。」，意為「貓咪是站長」。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "「お客さんはたまに会いに来ます。」の意味は何ですか？",
            "zh": "「お客さんはたまに会いに来ます。」是什麼意思？"
          },
          "options": [
            "客人來車站工作。",
            "客人來見小玉。",
            "客人來車站睡覺。",
            "客人來車站買東西。"
          ],
          "answer": 1,
          "explain": {
            "zh": "「会いに来ます」表示「來見」，所以是「客人來見小玉」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「元気」の反対の意味の言葉は何ですか？",
            "zh": "「元気」的反義詞是什麼？"
          },
          "options": [
            "嬉しい",
            "忙しい",
            "病気",
            "楽しい"
          ],
          "answer": 2,
          "explain": {
            "zh": "「元気」是健康、有精神的意思，反義詞是「病気」（生病）。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「猫は寝たり、_______します。」（遊ぶ）正しい形を選んでください。",
            "zh": "「貓咪會睡覺，_______。」（玩耍）請選擇正確的形狀。"
          },
          "options": [
            "遊びたり",
            "遊んだり",
            "遊びます",
            "遊んで"
          ],
          "answer": 1,
          "explain": {
            "zh": "「〜たり、〜たりします」的用法是動詞た形 + り，所以「遊ぶ」的た形是「遊んだ」，加上「り」變成「遊んだり」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "たまのおかげで、駅は_______になりました。",
            "zh": "多虧了小玉，車站變_______了。"
          },
          "options": [
            "悲しく",
            "忙しく",
            "静かに",
            "元気に"
          ],
          "answer": 3,
          "explain": {
            "zh": "根據文章，小玉讓車站變得有活力，所以應該填入「元気に」（有活力地）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "たまは駅長さんです。",
          "furigana": "たまはえきちょうさんです。",
          "accept": [
            "たまはえきちょうさんです",
            "たまは駅長さんです"
          ],
          "hint": "貓咪的名字是たま，牠的職位是？"
        },
        {
          "ja": "お客さんはたまに会いに来ます。",
          "furigana": "おきゃくさんはたまにあいにきます。",
          "accept": [
            "おきゃくさんはたまにあいにきます",
            "お客さんはたまに会いに来ます"
          ],
          "hint": "客人來這裡做什麼？"
        }
      ],
      "speaking": [
        {
          "ja": "猫が人気！",
          "furigana": "ねこがにんき！",
          "zh": "貓咪真受歡迎！",
          "focus": "intonation",
          "linking": "「が」的助詞發音要自然，語氣上揚表示驚訝或感嘆。"
        },
        {
          "ja": "駅長さんとして働く猫",
          "furigana": "えきちょうさんとしてはたらくねこ",
          "zh": "擔任站長的貓咪",
          "focus": "pacing",
          "linking": "「として」的發音要連貫，整體語速平穩，清晰表達貓咪的身份和動作。"
        }
      ],
      "id": "daily-2026-10-09-N5",
      "date": "2026-10-09",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜が咲きました！",
        "furigana": "さくらがさきました！",
        "zh": "櫻花開了！",
        "en": "Cherry Blossoms Bloomed!"
      },
      "source": {
        "title": "日本各地で桜が開花、東京は平年より早い開花",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240329/k10014406181000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本で桜が咲きました。東京でも桜が見られます。今年は早く桜が咲きました。みんなで桜を見に行きましょう。",
          "furigana": "にほんでさくらがさきました。とうきょうでもさくらがみられます。ことしははやくさくらがさきました。みんなでさくらをみにいきましょう。",
          "zh": "日本的櫻花開了。在東京也能看到櫻花。今年的櫻花開得比較早。大家一起去看櫻花吧。",
          "en": "Cherry blossoms have bloomed in Japan. You can see cherry blossoms in Tokyo too. This year, the cherry blossoms bloomed early. Let's all go see the cherry blossoms."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜がきれいです。",
            "zh": "櫻花很漂亮。"
          }
        },
        {
          "word": "咲きます",
          "reading": "さきます",
          "zh": "開花",
          "en": "to bloom",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "花が咲きます。",
            "zh": "花開了。"
          }
        },
        {
          "word": "見ます",
          "reading": "みます",
          "zh": "看",
          "en": "to see, to look",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "テレビを見ます。",
            "zh": "看電視。"
          }
        },
        {
          "word": "行きます",
          "reading": "いきます",
          "zh": "去",
          "en": "to go",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "学校に行きます。",
            "zh": "去學校。"
          }
        },
        {
          "word": "早いです",
          "reading": "はやいです",
          "zh": "早的",
          "en": "early, fast",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "朝ごはんは早いです。",
            "zh": "早餐很早。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜ます / 〜ました",
          "zh": "動詞禮貌形（現在/過去）",
          "en": "Polite form of verbs (present/past)",
          "example": {
            "ja": "桜が咲きました。",
            "zh": "櫻花開了。"
          },
          "note": "動詞的禮貌形，-ます表示現在或未來，-ました表示過去。"
        },
        {
          "point": "〜に 行きます",
          "zh": "去（某地/做某事）",
          "en": "Go to (a place / to do something)",
          "example": {
            "ja": "桜を見に行きます。",
            "zh": "去看櫻花。"
          },
          "note": "表示去某地或為了某目的而去。動詞後面加 -に 行きます，動詞要變成ます形去掉ます。"
        },
        {
          "point": "〜で",
          "zh": "在（地點）",
          "en": "at, in (location)",
          "example": {
            "ja": "東京で桜が見られます。",
            "zh": "在東京能看到櫻花。"
          },
          "note": "助詞「で」表示動作發生的地點。"
        }
      ],
      "quiz": [
        {
          "type": "listening",
          "prompt": {
            "ja": "桜が咲きました。",
            "zh": "請聽並選出正確的日語句子。"
          },
          "audioText": "桜が咲きました。",
          "options": [
            "桜が咲きました。",
            "花が咲きました。",
            "桜を見ました。",
            "桜が好きです。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音頻說的是「桜が咲きました。」，與選項A一致。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "今年の桜は（　　　）咲きました。",
            "zh": "請選擇最適合括號的詞。"
          },
          "options": [
            "遅く",
            "早く",
            "楽しく",
            "高く"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章，今年的櫻花開得比較早，所以「早く」是正確的。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「桜」の読み方はどれですか。",
            "zh": "「桜」的讀音是哪個？"
          },
          "options": [
            "はな",
            "さくら",
            "き",
            "みち"
          ],
          "answer": 1,
          "explain": {
            "zh": "「桜」的讀音是「さくら」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「桜を（　　　）に行きましょう。」",
            "zh": "請選擇正確的動詞形式填入括號。"
          },
          "options": [
            "見ます",
            "見て",
            "見",
            "見る"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示目的的「〜に行きます」前面接動詞的ます形去ます，所以「見ます」去掉「ます」變成「見」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "日本（　）桜が咲きました。",
            "zh": "請選擇最適合括號的助詞。"
          },
          "options": [
            "に",
            "で",
            "が",
            "を"
          ],
          "answer": 0,
          "explain": {
            "zh": "「〜に」在這裡表示地點，相當於「在...」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京でも桜が見られます。",
          "furigana": "とうきょうでもさくらがみられます。",
          "accept": [
            "とうきょうでもさくらがみられます",
            "東京でも桜が見られます"
          ],
          "hint": "在東京也能看到櫻花。"
        }
      ],
      "speaking": [
        {
          "ja": "みんなで桜を見に行きましょう。",
          "furigana": "みんなでさくらをみにいきましょう。",
          "zh": "大家一起去看櫻花吧。",
          "focus": "intonation",
          "linking": "みんなで(minnade) 桜を(sakurao) 見に(mini) 行きましょう(ikimashou)"
        }
      ],
      "id": "daily-2026-10-08-N5",
      "date": "2026-10-08",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會早嗎？",
        "en": "Cherry Blossom Blooming: Early This Year?"
      },
      "source": {
        "title": "桜の開花予想",
        "publisher": "ウェザーニュース (Weather News)",
        "url": "https://weathernews.jp/s/topics/202402/220055/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本の桜は、いつも春に咲きます。でも、今年の桜は、早く咲くかもしれません。2月はとても暖かかったです。だから、桜のつぼみが早く育ちました。東京の桜は、3月20日ごろに咲き始めると予想されています。これは、いつもより少し早いです。皆で桜を見に行くのが楽しみですね。",
          "furigana": "にほんのさくらは、いつもはるにさきます。でも、ことしのさくらは、はやくさくかもしれません。にがつはとてもあたたかかったです。だから、さくらのつぼみがはやくそだちました。とうきょうのさくらは、さんがつはつかごろにさきはじめるとよそうされています。これは、いつもよりすこしはやいです。みんなでさくらをみにいくのがたのしみですね。",
          "zh": "日本的櫻花總是在春天開花。但是，今年的櫻花可能會提早開。2月非常溫暖。因此，櫻花的花苞提早成長了。東京的櫻花預計在3月20日左右開始開花。這比往年稍微早一些。大家一起去賞櫻很令人期待呢。",
          "en": "Cherry blossoms in Japan always bloom in spring. However, this year's cherry blossoms might bloom early. February was very warm. Because of that, the cherry buds grew quickly. Tokyo's cherry blossoms are expected to start blooming around March 20th. This is a little earlier than usual. Everyone is looking forward to going to see the cherry blossoms."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜が綺麗ですね。",
            "zh": "櫻花很漂亮呢。"
          }
        },
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "blooming, flowering",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花が楽しみです。",
            "zh": "我很期待櫻花開花。"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的",
          "en": "early",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "朝早く起きました。",
            "zh": "我早上很早起床。"
          }
        },
        {
          "word": "暖かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "warm",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "今日は暖かい日です。",
            "zh": "今天是很溫暖的一天。"
          }
        },
        {
          "word": "つぼみ",
          "reading": "つぼみ",
          "zh": "花苞",
          "en": "bud (flower)",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜のつぼみが大きくなりました。",
            "zh": "櫻花的花苞變大了。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～かもしれません",
          "zh": "可能～（表示可能性）",
          "en": "might/may ~ (expresses possibility)",
          "example": {
            "ja": "明日は雨が降るかもしれません。",
            "zh": "明天可能會下雨。"
          },
          "note": "動詞普通形、い形容詞、な形容詞語幹＋かもしれません。名詞＋かもしれません。"
        },
        {
          "point": "～だから、～",
          "zh": "因為～，所以～",
          "en": "because ~, so ~",
          "example": {
            "ja": "寒いだから、コートを着ます。",
            "zh": "因為很冷，所以穿外套。"
          },
          "note": "表示因果關係。常用於口語。"
        },
        {
          "point": "～と予想されています",
          "zh": "被預測為～",
          "en": "it is predicted that ~",
          "example": {
            "ja": "来週は晴れると予想されています。",
            "zh": "下週預計會是晴天。"
          },
          "note": "動詞普通形＋と予想されています。用於表達客觀的預測或預報。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「今年の桜は、早く咲くかもしれません。」この文の意味は何ですか？",
            "zh": "「今年的櫻花，可能會提早開。」這句話的意思是什麼？"
          },
          "options": [
            "今年の桜はもう咲きました。",
            "今年の桜は遅く咲きます。",
            "今年の桜は早く咲く可能性があります。",
            "今年の桜は絶対に早く咲きます。"
          ],
          "answer": 2,
          "explain": {
            "zh": "「～かもしれません」表示可能性，所以是「有可能性會提早開」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「つぼみ」の漢字は何ですか？",
            "zh": "「つぼみ」的漢字是什麼？"
          },
          "options": [
            "蕾",
            "花",
            "芽",
            "木"
          ],
          "answer": 0,
          "explain": {
            "zh": "「つぼみ」的漢字是「蕾」，指花苞。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「2月はとても暖かかったです。______、桜のつぼみが早く育ちました。」括弧に入れるのに一番良い言葉は何ですか？",
            "zh": "「2月非常溫暖。______，櫻花的花苞提早成長了。」括號裡最適合填入什麼詞？"
          },
          "options": [
            "そして",
            "だから",
            "でも",
            "しかし"
          ],
          "answer": 1,
          "explain": {
            "zh": "「だから」表示因果關係，前面是原因，後面是結果。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「東京の桜は、いつ咲き始めると予想されていますか？」",
            "zh": "「東京的櫻花預計何時開始開花？」"
          },
          "audioText": "とうきょうのさくらは、いつさきはじめるとよそうされていますか？",
          "options": [
            "3月10日ごろ",
            "3月20日ごろ",
            "4月1日ごろ",
            "4月10日ごろ"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據摘要，東京的櫻花預計在3月20日左右開始開花。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "「皆で桜を_____に行くのが楽しみですね。」括弧に入れるのに一番良い言葉は何ですか？",
            "zh": "「大家一起去_____櫻花很令人期待呢。」括號裡最適合填入什麼詞？"
          },
          "options": [
            "食べる",
            "読む",
            "見る",
            "書く"
          ],
          "answer": 2,
          "explain": {
            "zh": "賞櫻是「桜を見る」（看櫻花）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "今年の桜は、早く咲くかもしれません。",
          "furigana": "ことしのさくらは、はやくさくかもしれません。",
          "accept": [
            "ことしのさくらは、はやくさくかもしれません。",
            "今年の桜は、早く咲くかもしれません。"
          ],
          "hint": "今年的櫻花，可能會提早開。"
        }
      ],
      "speaking": [
        {
          "ja": "今年の桜は、早く咲くかもしれません。",
          "furigana": "ことしのさくらは、はやくさくかもしれません。",
          "zh": "今年的櫻花，可能會提早開。",
          "focus": "intonation",
          "linking": "「咲くかもしれません」在「咲く」和「かも」之間略有停頓，語氣上揚表示可能性。"
        }
      ],
      "id": "daily-2026-10-07-N5",
      "date": "2026-10-07",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫が好きな場所",
        "furigana": "ねこがすきなばしょ",
        "zh": "貓咪喜歡的地方",
        "en": "Cats' Favorite Places"
      },
      "source": {
        "title": "猫の行動に関する研究",
        "publisher": "ペット関連ウェブサイト",
        "url": "https://example.com/cat-behavior-study",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "猫は狭い場所が好きです。箱の中や、家具の下によくいます。高い場所も好きです。例えば、棚の上です。そこから周りを見ます。暖かい場所も好きです。日当たりの良い窓のそばや、暖房器具の近くで寝ます。猫は安心できる場所を探しています。",
          "furigana": "ねこはせまいばしょがすきです。はこのなかや、かぐのしたによくいます。たかいばしょもすきです。たとえば、たなのうえです。そこからまわりをみます。あたたかいばしょもすきです。ひあたりのよいまどのそばや、だんぼうきぐのちかくでねます。ねこはあんしんできるばしょをさがしています。",
          "zh": "貓咪喜歡狹窄的地方。牠們經常在箱子裡或家具下面。牠們也喜歡高處。例如，在架子上。從那裡牠們會觀察周圍。貓咪也喜歡溫暖的地方。牠們會在陽光充足的窗邊或暖氣設備附近睡覺。貓咪正在尋找讓牠們感到安心的地方。",
          "en": "Cats like narrow places. They are often inside boxes or under furniture. They also like high places. For example, on shelves. From there, they look around. Cats also like warm places. They sleep near sunny windows or heating devices. Cats are looking for places where they feel safe."
        }
      ],
      "vocab": [
        {
          "word": "狭い",
          "reading": "せまい",
          "zh": "狹窄的",
          "en": "narrow, small",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "この部屋は狭いです。",
            "zh": "這間房間很狹窄。"
          }
        },
        {
          "word": "場所",
          "reading": "ばしょ",
          "zh": "地方",
          "en": "place, location",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "好きな場所はどこですか。",
            "zh": "你喜歡的地方在哪裡？"
          }
        },
        {
          "word": "箱",
          "reading": "はこ",
          "zh": "箱子",
          "en": "box",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "この箱は小さいです。",
            "zh": "這個箱子很小。"
          }
        },
        {
          "word": "家具",
          "reading": "かぐ",
          "zh": "家具",
          "en": "furniture",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "新しい家具を買いました。",
            "zh": "我買了新家具。"
          }
        },
        {
          "word": "暖かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "warm",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "今日は暖かいです。",
            "zh": "今天很溫暖。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜が好きです",
          "zh": "喜歡〜",
          "en": "like ~",
          "example": {
            "ja": "私は猫が好きです。",
            "zh": "我喜歡貓。"
          },
          "note": "用助詞「が」表示喜歡的對象。"
        },
        {
          "point": "〜によくいます",
          "zh": "經常在〜",
          "en": "often in/at ~",
          "example": {
            "ja": "猫は箱の中によくいます。",
            "zh": "貓咪經常在箱子裡。"
          },
          "note": "「よく」表示頻繁，助詞「に」表示地點。"
        },
        {
          "point": "〜や、〜",
          "zh": "〜和〜等等",
          "en": "~ and ~, among others",
          "example": {
            "ja": "りんごや、みかんが好きです。",
            "zh": "我喜歡蘋果、橘子等等。"
          },
          "note": "用於列舉多個事物中的一部分。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "猫はどんな場所が好きですか。",
            "zh": "貓咪喜歡什麼樣的地方？"
          },
          "options": [
            "広くて寒い場所",
            "狭くて高い場所",
            "暗くて静かな場所",
            "水がたくさんある場所"
          ],
          "answer": 1,
          "explain": {
            "zh": "根據文章，貓咪喜歡狹窄和高的地方。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「箱」の読み方はどれですか。",
            "zh": "「箱」的讀音是哪個？"
          },
          "options": [
            "はこ",
            "ばこ",
            "かご",
            "わこ"
          ],
          "answer": 0,
          "explain": {
            "zh": "「箱」的讀音是「はこ」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "猫は（　　）場所が好きです。",
            "zh": "貓咪喜歡（　　）的地方。"
          },
          "options": [
            "広い",
            "大きい",
            "狭い",
            "長い"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章提到貓咪喜歡「狭い場所」（狹窄的地方）。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "猫は箱の中によくいます。",
            "zh": "貓咪經常在箱子裡。"
          },
          "audioText": "猫は箱の中によくいます。",
          "options": [
            "Cats are often in boxes.",
            "Cats sometimes go into boxes.",
            "Cats dislike boxes.",
            "Cats play with boxes."
          ],
          "answer": 0,
          "explain": {
            "zh": "「よくいます」表示「經常在」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "猫は、日当たりの良い窓の（　　）で寝ます。",
            "zh": "貓咪會在陽光充足的窗戶（　　）睡覺。"
          },
          "options": [
            "中",
            "上",
            "そば",
            "下"
          ],
          "answer": 2,
          "explain": {
            "zh": "文章提到「窓のそば」（窗邊）。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫は狭い場所が好きです。",
          "furigana": "ねこはせまいばしょがすきです。",
          "accept": [
            "ねこはせまいばしょがすきです",
            "猫は狭い場所が好きです"
          ],
          "hint": "貓咪喜歡狹窄的地方。"
        },
        {
          "ja": "高い場所も好きです。",
          "furigana": "たかいばしょもすきです。",
          "accept": [
            "たかいばしょもすきです",
            "高い場所も好きです"
          ],
          "hint": "也喜歡高處。"
        }
      ],
      "speaking": [
        {
          "ja": "猫は箱の中によくいます。",
          "furigana": "ねこははこのなかによくいます。",
          "zh": "貓咪經常在箱子裡。",
          "focus": "intonation",
          "linking": "「箱の中」は「はこんのなか」のように聞こえることがあります。"
        },
        {
          "ja": "暖かい場所も好きです。",
          "furigana": "あたたかいばしょもすきです。",
          "zh": "也喜歡溫暖的地方。",
          "focus": "pacing",
          "linking": "「暖かい」と「場所」を自然につなげて発音しましょう。"
        }
      ],
      "id": "daily-2026-10-06-N5",
      "date": "2026-10-06",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は「シャンシャン」！",
        "furigana": "かわいいパンダのあかちゃん、なまえは「シャンシャン」！",
        "zh": "可爱的熊猫宝宝，名字是“香香”！",
        "en": "Cute Panda Baby's Name is \"Xiang Xiang\"!"
      },
      "source": {
        "title": "上野動物園のパンダの赤ちゃん、名前が「シャンシャン」に決定！",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20170925/k10011155051000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "上野動物園に、パンダの赤ちゃんがいます。とてもかわいいです。このパンダの赤ちゃんの名前が「シャンシャン」になりました。たくさんの人が名前を考えました。パンダは、今、生後100日をこえました。目が開いて、少し歩くこともできます。これからも、もっと大きくなります。",
          "furigana": "うえのどうぶつえんに、パンダのあかちゃんがいます。とてもかわいいです。このパンダのあかちゃんのなまえが「シャンシャン」になりました。たくさんのひとがなまえをかんがえました。パンダは、いま、せいごひゃくにちをこえました。めがあいて、すこしあるくこともできます。これからも、もっとおおきくなります。",
          "zh": "在上野動物園有一隻熊貓寶寶。牠非常可愛。這隻熊貓寶寶的名字叫「香香」。很多人為牠想了名字。這隻熊貓現在已經出生超過100天了。牠的眼睛已經睜開，也能稍微走路了。從今以後，牠會長得更大。",
          "en": "There is a baby panda at Ueno Zoo. It is very cute. This baby panda's name has become \"Xiang Xiang\". Many people thought of names for it. The panda is now over 100 days old. Its eyes are open, and it can walk a little. From now on, it will grow even bigger."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は動物園が好きです。",
            "zh": "我喜歡動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんですね。",
            "zh": "是個可愛的寶寶呢。"
          }
        },
        {
          "word": "名前",
          "reading": "なまえ",
          "zh": "名字",
          "en": "name",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "あなたの名前は何ですか。",
            "zh": "你的名字是什麼？"
          }
        },
        {
          "word": "考える",
          "reading": "かんがえる",
          "zh": "思考、考慮",
          "en": "to think, to consider",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "よく考えてください。",
            "zh": "請仔細思考。"
          }
        },
        {
          "word": "歩く",
          "reading": "あるく",
          "zh": "走路",
          "en": "to walk",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "毎日、公園を歩きます。",
            "zh": "我每天在公園散步。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜になりました",
          "zh": "變成了〜",
          "en": "It has become ~",
          "example": {
            "ja": "パンダの名前が「シャンシャン」になりました。",
            "zh": "熊貓的名字變成了「香香」。"
          },
          "note": "表示狀態的變化，前面接名詞。"
        },
        {
          "point": "〜をこえる",
          "zh": "超過〜",
          "en": "to exceed ~",
          "example": {
            "ja": "生後100日をこえました。",
            "zh": "出生超過100天了。"
          },
          "note": "表示數量或時間上的超越。"
        },
        {
          "point": "〜こともできます",
          "zh": "也能〜",
          "en": "can also ~",
          "example": {
            "ja": "少し歩くこともできます。",
            "zh": "也能稍微走路了。"
          },
          "note": "表示除了主要能力外，還有其他能力或可能性。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「動物園」の正しい読み方はどれですか。",
            "zh": "「動物園」的正確讀音是哪一個？"
          },
          "audioText": "",
          "options": [
            "どうぶつえん",
            "どうぶつえ",
            "どうぶつえんん",
            "どうぶつえんね"
          ],
          "answer": 0,
          "explain": {
            "zh": "「動物園」的正確讀音是「どうぶつえん」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「赤ちゃん」は日本語で何を意味しますか。",
            "zh": "「赤ちゃん」在日語中是什麼意思？"
          },
          "audioText": "",
          "options": [
            "成人",
            "孩子",
            "嬰兒",
            "老人"
          ],
          "answer": 2,
          "explain": {
            "zh": "「赤ちゃん」是「嬰兒」的意思。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "パンダの名前が「シャンシャン」＿＿＿＿。",
            "zh": "熊貓的名字＿＿＿＿「香香」。"
          },
          "audioText": "",
          "options": [
            "なります",
            "なりました",
            "なった",
            "なりたい"
          ],
          "answer": 1,
          "explain": {
            "zh": "表示狀態的變化，過去式用「〜になりました」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「パンダの赤ちゃんは、今、生後100日をこえました。」この文を聞いて、何日をこえたか答えてください。",
            "zh": "請聽「パンダの赤ちゃんは、今、生後100日をこえました。」，然後回答超過了多少天？"
          },
          "audioText": "パンダの赤ちゃんは、今、生後100日をこえました。",
          "options": [
            "50日",
            "100日",
            "200日",
            "10日"
          ],
          "answer": 1,
          "explain": {
            "zh": "文中有提到「生後100日をこえました」，所以是超過100天。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "パンダは、今、目が開いて、少し＿＿＿＿こともできます。",
            "zh": "熊貓現在眼睛睜開了，也能稍微＿＿＿＿。"
          },
          "audioText": "",
          "options": [
            "食べる",
            "寝る",
            "歩く",
            "泳ぐ"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據原文，熊貓寶寶眼睛睜開後，能做的是「走路」。所以填入「歩く」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "上野動物園にパンダの赤ちゃんがいます。",
          "furigana": "うえのどうぶつえんにパンダのあかちゃんがいます。",
          "accept": [
            "うえのどうぶつえんにパンダのあかちゃんがいます",
            "上野動物園にパンダの赤ちゃんがいます"
          ],
          "hint": "動物園裡有熊貓寶寶。"
        },
        {
          "ja": "名前が「シャンシャン」になりました。",
          "furigana": "なまえが「シャンシャン」になりました。",
          "accept": [
            "なまえが「シャンシャン」になりました",
            "名前が「シャンシャン」になりました"
          ],
          "hint": "名字變成了「香香」。"
        }
      ],
      "speaking": [
        {
          "ja": "パンダの赤ちゃんは、とてもかわいいです。",
          "furigana": "パンダのあかちゃんは、とてもかわいいです。",
          "zh": "熊貓寶寶非常可愛。",
          "focus": "intonation",
          "linking": "「赤ちゃんは」的「は」讀作「わ」"
        },
        {
          "ja": "目が開いて、歩くこともできます。",
          "furigana": "めがあいて、あるくこともできます。",
          "zh": "眼睛睜開了，也能走路了。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-10-04-N5",
      "date": "2026-10-04",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い？",
        "furigana": "さくらのかいか、ことしははやい？",
        "zh": "櫻花開花，今年會比較早嗎？",
        "en": "Cherry Blossom Blooming: Earlier This Year?"
      },
      "source": {
        "title": "今年の桜、開花は早まる？ 最新情報まとめ",
        "publisher": "ウェザーニュース (Weather News)",
        "url": "https://weathernews.jp/s/topics/202402/130105w/",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "今年の桜は、早く咲くかもしれません。暖かい日が多いからです。東京では、3月19日ごろに桜が咲き始めるでしょう。他の場所でも、平年より少し早い開花が予想されています。",
          "furigana": "ことしのさくらは、はやくさくかもしれません。あたたかいひがおおいからです。とうきょうでは、さんがつじゅうくにちごろにさくらがさきはじめるでしょう。ほかのばしょでも、へいねんよりすこしはやいかいかがよそうされています。",
          "zh": "今年的櫻花可能會提早開花。因為溫暖的日子比較多。在東京，櫻花大約會在3月19日左右開始開花。其他地方也預計會比往年稍微早一點開花。",
          "en": "This year's cherry blossoms might bloom early. This is because there have been many warm days. In Tokyo, cherry blossoms will likely start blooming around March 19th. Other areas are also expecting slightly earlier blooming than usual."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "Cherry blossom",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜はきれいです。",
            "zh": "櫻花很漂亮。"
          }
        },
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "Blooming",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花はいつですか。",
            "zh": "櫻花什麼時候開花？"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的",
          "en": "Early",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "朝早く起きます。",
            "zh": "我早上很早起床。"
          }
        },
        {
          "word": "暖かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "Warm",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "今日は暖かい日です。",
            "zh": "今天是很溫暖的一天。"
          }
        },
        {
          "word": "予想",
          "reading": "よそう",
          "zh": "預測",
          "en": "Prediction",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "雨の予想です。",
            "zh": "預測會下雨。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜かもしれません",
          "zh": "可能〜 (表示可能性)",
          "en": "Might / May (expresses possibility)",
          "example": {
            "ja": "明日は雨が降るかもしれません。",
            "zh": "明天可能會下雨。"
          },
          "note": "動詞普通形、い形容詞、な形容詞詞幹+かもしれません。名詞+かもしれません。"
        },
        {
          "point": "〜からです",
          "zh": "因為〜",
          "en": "Because (states a reason)",
          "example": {
            "ja": "日本語は難しいです。漢字が多いからです。",
            "zh": "日語很難。因為漢字很多。"
          },
          "note": "句子的原因部分後面接「からです」。"
        },
        {
          "point": "〜ごろ",
          "zh": "大約〜",
          "en": "Around / About (time)",
          "example": {
            "ja": "3時ごろに駅に着きます。",
            "zh": "大約三點會到車站。"
          },
          "note": "用於表示時間的大約範圍。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "次の文を読んで、正しい答えを選んでください。\n今年の桜は、早く咲くかもしれません。暖かい日が多いからです。",
            "zh": "請閱讀以下句子並選擇正確的答案。\n今年的櫻花可能會提早開花。因為溫暖的日子比較多。"
          },
          "options": [
            "桜は遅く咲きます。",
            "桜は早く咲く可能性があります。",
            "桜は咲きません。",
            "桜はいつも同じ日に咲きます。"
          ],
          "answer": 1,
          "explain": {
            "zh": "原文提到「早く咲くかもしれません」，表示有可能提早開花，因此選項2「桜は早く咲く可能性があります。」是正確的。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「開花」のひらがなは何ですか？",
            "zh": "「開花」的平假名是什麼？"
          },
          "options": [
            "かいか",
            "かか",
            "かいはな",
            "はなびら"
          ],
          "answer": 0,
          "explain": {
            "zh": "「開花」的平假名讀作「かいか」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「明日は雨が降る＿＿＿＿。」括弧に適切な言葉を入れてください。",
            "zh": "「明天可能會下雨。」請在括號中填入適當的詞語。"
          },
          "options": [
            "でしょう",
            "かもしれません",
            "ください",
            "ます"
          ],
          "answer": 1,
          "explain": {
            "zh": "表示「可能」的語氣，應使用「かもしれません」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "東京では、3月19日＿＿＿＿に桜が咲き始めるでしょう。",
            "zh": "在東京，櫻花大約會在3月19日＿＿＿＿開始開花。"
          },
          "options": [
            "まで",
            "から",
            "ごろ",
            "と"
          ],
          "answer": 2,
          "explain": {
            "zh": "表示大約的時間點，應使用「ごろ」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「暖かい日が多いからです。」この文を聞いて、何が原因か答えてください。",
            "zh": "請聽「暖かい日が多いからです。」這句話，並回答原因是什麼？"
          },
          "audioText": "暖かい日が多いからです。",
          "options": [
            "寒い日が多いから。",
            "雨の日が多いから。",
            "暖かい日が多いから。",
            "風が強いから。"
          ],
          "answer": 2,
          "explain": {
            "zh": "音頻說「暖かい日が多いからです」，意思是「因為溫暖的日子很多」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "今年の桜は、早く咲くかもしれません。",
          "furigana": "ことしのさくらは、はやくさくかもしれません。",
          "accept": [
            "ことしのさくらは、はやくさくかもしれません。",
            "今年の桜は、早く咲くかもしれません。"
          ],
          "hint": "今年的櫻花可能會提早開花。"
        },
        {
          "ja": "暖かい日が多いからです。",
          "furigana": "あたたかいひがおおいからです。",
          "accept": [
            "あたたかいひがおおいからです。",
            "暖かい日が多いからです。"
          ],
          "hint": "因為溫暖的日子比較多。"
        }
      ],
      "speaking": [
        {
          "ja": "東京では、3月19日ごろに桜が咲き始めるでしょう。",
          "furigana": "とうきょうでは、さんがつじゅうくにちごろにさくらがさきはじめるでしょう。",
          "zh": "在東京，櫻花大約會在3月19日左右開始開花。",
          "focus": "intonation",
          "linking": "「東京では」的「では」會弱化成「でわ」。「19日ごろに」的「に」會弱化。"
        },
        {
          "ja": "他の場所でも、平年より少し早い開花が予想されています。",
          "furigana": "ほかのばしょでも、へいねんよりすこしはやいかいかがよそうされています。",
          "zh": "其他地方也預計會比往年稍微早一點開花。",
          "focus": "pacing",
          "linking": "「場所でも」的「でも」可能弱化。「予想されています」的「います」可能弱化。"
        }
      ],
      "id": "daily-2026-10-03-N5",
      "date": "2026-10-03",
      "level": "N5"
    },
    {
      "title": {
        "ja": "かわいいパンダの赤ちゃん、名前は「暁暁」と「蕾蕾」！",
        "furigana": "かわいいパンダのあかちゃん、なまえは「シャオシャオ」と「レイレイ」！",
        "zh": "可愛熊貓寶寶，名字是「曉曉」和「蕾蕾」！",
        "en": "Cute Panda Babies Named \"Xiao Xiao\" and \"Lei Lei\"!"
      },
      "source": {
        "title": "上野動物園の双子パンダ、名前は「シャオシャオ」と「レイレイ」に決定",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20211008/k10013297071000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京の上野動物園に、双子のパンダの赤ちゃんがいます。男の子と女の子です。とてもかわいいです。",
          "furigana": "とうきょうのうえのどうぶつえんに、ふたごのパンダのあかちゃんがいます。おとこのことおんなのこです。とてもかわいいです。",
          "zh": "東京上野動物園有雙胞胎熊貓寶寶。一個是男生，一個是女生。牠們非常可愛。",
          "en": "At Ueno Zoo in Tokyo, there are twin panda babies. One is a boy and one is a girl. They are very cute."
        },
        {
          "ja": "パンダの赤ちゃんの名前が決まりました。男の子は「シャオシャオ」（暁暁）です。女の子は「レイレイ」（蕾蕾）です。",
          "furigana": "パンダのあかちゃんのなまえがきまりました。おとこのこは「シャオシャオ」（あかつきあかつき）です。おんなのこは「レイレイ」（つぼみつぼみ）です。",
          "zh": "熊貓寶寶的名字決定了。男生叫「曉曉」。女生叫「蕾蕾」。",
          "en": "The panda babies' names have been decided. The boy is \"Xiao Xiao\". The girl is \"Lei Lei\"."
        },
        {
          "ja": "動物園の人は、この名前をみんなに知ってほしいです。そして、パンダの赤ちゃんに会いに来てほしいです。",
          "furigana": "どうぶつえんのひとは、このなまえをみんなにしってほしいです。そして、パンダのあかちゃんにあいにきてほしいです。",
          "zh": "動物園的人希望大家知道這些名字。也希望大家來見熊貓寶寶。",
          "en": "The zoo staff want everyone to know these names. And they want everyone to come and meet the panda babies."
        }
      ],
      "vocab": [
        {
          "word": "動物園",
          "reading": "どうぶつえん",
          "zh": "動物園",
          "en": "zoo",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "私は動物園が好きです。",
            "zh": "我喜歡動物園。"
          }
        },
        {
          "word": "赤ちゃん",
          "reading": "あかちゃん",
          "zh": "嬰兒、寶寶",
          "en": "baby",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "かわいい赤ちゃんですね。",
            "zh": "真是可愛的寶寶呢。"
          }
        },
        {
          "word": "双子",
          "reading": "ふたご",
          "zh": "雙胞胎",
          "en": "twins",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "彼らは双子です。",
            "zh": "他們是雙胞胎。"
          }
        },
        {
          "word": "男の子",
          "reading": "おとこのこ",
          "zh": "男孩",
          "en": "boy",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "男の子が公園で遊んでいます。",
            "zh": "男孩們在公園玩耍。"
          }
        },
        {
          "word": "女の子",
          "reading": "おんなのこ",
          "zh": "女孩",
          "en": "girl",
          "pos": "noun",
          "jlpt": "N5",
          "example": {
            "ja": "女の子が歌っています。",
            "zh": "女孩在唱歌。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～に、～がいます/あります",
          "zh": "在～有～（表示存在）",
          "en": "There is/are ~ at/in ~ (indicating existence)",
          "example": {
            "ja": "東京に、高いビルがあります。",
            "zh": "東京有高樓。"
          },
          "note": "「います」用於人或動物，「あります」用於無生命物體。"
        },
        {
          "point": "～と～",
          "zh": "和、與（連接兩個或多個名詞）",
          "en": "and (connecting two or more nouns)",
          "example": {
            "ja": "私とあなたは友達です。",
            "zh": "我和你是朋友。"
          },
          "note": "用於並列名詞。"
        },
        {
          "point": "～が決まります",
          "zh": "～決定了",
          "en": "~ is decided",
          "example": {
            "ja": "今日の予定が決まりました。",
            "zh": "今天的行程決定了。"
          },
          "note": "表示某事被決定了，是自動詞。"
        },
        {
          "point": "～てほしいです",
          "zh": "希望～做～",
          "en": "I want/hope (someone) to do ~",
          "example": {
            "ja": "私はあなたに来てほしいです。",
            "zh": "我希望你來。"
          },
          "note": "用於表達說話者希望對方或其他人做某事的願望。動詞て形 + ほしいです。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "上野動物園にいるのは何ですか？",
            "zh": "上野動物園裡有什麼？"
          },
          "options": [
            "双子のパンダの赤ちゃん",
            "双子の犬の赤ちゃん",
            "一匹のパンダ",
            "一匹の猫"
          ],
          "answer": 0,
          "explain": {
            "zh": "根據摘要，上野動物園有雙胞胎熊貓寶寶。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「赤ちゃん」の正しい読み方はどれですか？",
            "zh": "「赤ちゃん」的正確讀法是哪個？"
          },
          "audioText": "赤ちゃん",
          "options": [
            "あかちゃん",
            "あかじゅん",
            "あかさん",
            "あかばん"
          ],
          "answer": 0,
          "explain": {
            "zh": "「赤ちゃん」的正確讀法是「あかちゃん」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「男の子はシャオシャオ（暁暁）です。女の子はレイレイ（蕾蕾）です。」この文で使われている助詞は何ですか？",
            "zh": "「男の子はシャオシャオ（暁暁）です。女の子はレイレイ（蕾蕾）です。」這句話中使用的助詞是什麼？"
          },
          "options": [
            "が",
            "で",
            "は",
            "に"
          ],
          "answer": 2,
          "explain": {
            "zh": "句中的「は」是主題助詞，用來指出句子的主題。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "動物園の人は、この名前をみんなに＿＿ほしいです。",
            "zh": "動物園的人，希望大家＿＿這些名字。"
          },
          "options": [
            "食べに",
            "見に",
            "知って",
            "買って"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據摘要內容，動物園的人希望大家「知道」這些名字。知る（しる）的て形是知って（しって）。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「東京の上野動物園に、双子のパンダの赤ちゃんがいます。」この文は何について話していますか？",
            "zh": "「東京的上野動物園に、双子のパンダの赤ちゃんがいます。」這句話在談論什麼？"
          },
          "audioText": "東京の上野動物園に、双子のパンダの赤ちゃんがいます。",
          "options": [
            "東京の動物園の名前",
            "上野動物園のパンダの数",
            "東京のパンダの赤ちゃん",
            "上野動物園にいる双子のパンダの赤ちゃん"
          ],
          "answer": 3,
          "explain": {
            "zh": "這句話明確指出在東京的上野動物園有雙胞胎熊貓寶寶，強調了地點和數量以及是什麼動物。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京の上野動物園に、双子のパンダの赤ちゃんがいます。",
          "furigana": "とうきょうのうえのどうぶつえんに、ふたごのパンダのあかちゃんがいます。",
          "accept": [
            "トウキョウノウエノドウブツエンニ、フタゴノパンダノアカチャンガイマス。",
            "東京の上野動物園に、双子のパンダの赤ちゃんがいます。"
          ],
          "hint": "東京、上野動物園、双子、パンダ、赤ちゃん"
        },
        {
          "ja": "男の子はシャオシャオです。",
          "furigana": "おとこのこはシャオシャオです。",
          "accept": [
            "オトコノコハシャオシャオデス。",
            "男の子はシャオシャオです。"
          ],
          "hint": "男の子、シャオシャオ"
        }
      ],
      "speaking": [
        {
          "ja": "パンダの赤ちゃん、かわいいですね。",
          "furigana": "パンダのあかちゃん、かわいいですね。",
          "zh": "熊貓寶寶，很可愛呢。",
          "focus": "intonation",
          "linking": "「パンダの」の「の」は軽く発音。「かわいいですね」は語尾を上げて、同意を求めるように。"
        },
        {
          "ja": "名前はシャオシャオとレイレイです。",
          "furigana": "なまえはシャオシャオとレイレイです。",
          "zh": "名字是曉曉和蕾蕾。",
          "focus": "pacing",
          "linking": "「シャオシャオ」と「レイレイ」の間は少し間を取って、それぞれの名前をはっきりと発音。"
        }
      ],
      "id": "daily-2026-10-02-N5",
      "date": "2026-10-02",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫の駅長さん、お仕事頑張る！",
        "furigana": "ねこのえきちょうさん、おしごとがんばる！",
        "zh": "貓咪站長，努力工作！",
        "en": "Cat Stationmaster Works Hard!"
      },
      "source": {
        "title": "JR和歌山線高田駅の猫駅長「たか」、通勤客を笑顔に",
        "publisher": "毎日新聞",
        "url": "https://mainichi.jp/articles/20240523/k00/00m/040/150000c",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "JR高田駅に、猫の駅長さんがいます。名前は「たか」です。たか駅長は、毎日駅で働いています。駅を使う人たちは、たか駅長を見て、笑顔になります。電車に乗る前や、降りた後に、たか駅長に会うことができます。たか駅長は、みんなの心を温かくします。",
          "furigana": "じぇいあーるたかだえきに、ねこのえきちょうさんがいます。なまえは「たか」です。たかえきちょうは、まいにちえきではたらいています。えきをつかうひとたちは、たかえきちょうをみて、えがおになります。でんしゃにのるまえや、おりたあとに、たかえきちょうにあうことができます。たかえきちょうは、みんなのこころをあたたかくします。",
          "zh": "JR高田車站有一位貓咪站長。牠的名字是「小高」。小高站長每天在車站工作。使用車站的人們看到小高站長都會露出笑容。搭電車前或下車後，都能見到小高站長。小高站長溫暖了大家的心。",
          "en": "At JR Takada Station, there is a cat stationmaster. Its name is \"Taka.\" Stationmaster Taka works at the station every day. People using the station see Stationmaster Taka and smile. You can meet Stationmaster Taka before getting on the train or after getting off. Stationmaster Taka warms everyone's hearts."
        }
      ],
      "vocab": [
        {
          "word": "駅長",
          "reading": "えきちょう",
          "zh": "站長",
          "en": "stationmaster",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "猫の駅長さんはとても有名です。",
            "zh": "貓咪站長很有名。"
          }
        },
        {
          "word": "働く",
          "reading": "はたらく",
          "zh": "工作",
          "en": "to work",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "私は毎日会社で働きます。",
            "zh": "我每天在公司工作。"
          }
        },
        {
          "word": "笑顔",
          "reading": "えがお",
          "zh": "笑容",
          "en": "smile",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "彼女はいつも笑顔です。",
            "zh": "她總是面帶笑容。"
          }
        },
        {
          "word": "乗る",
          "reading": "のる",
          "zh": "搭乘",
          "en": "to ride, to get on",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "電車に乗ります。",
            "zh": "搭電車。"
          }
        },
        {
          "word": "温かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "warm",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "温かいお茶を飲みます。",
            "zh": "喝溫暖的茶。"
          }
        }
      ],
      "grammar": [
        {
          "point": "～前に",
          "zh": "在～之前",
          "en": "before ~",
          "example": {
            "ja": "電車に乗る前に、切符を買います。",
            "zh": "搭電車前，買票。"
          },
          "note": "動詞原形 + 前に。表示某動作發生在另一動作之前。"
        },
        {
          "point": "～後に",
          "zh": "在～之後",
          "en": "after ~",
          "example": {
            "ja": "ご飯を食べた後に、散歩します。",
            "zh": "吃完飯後，散步。"
          },
          "note": "動詞た形 + 後に。表示某動作發生在另一動作之後。"
        },
        {
          "point": "～たり、～たりします",
          "zh": "做～啦、做～啦（等）",
          "en": "do things like ~ and ~",
          "example": {
            "ja": "休みの日は、本を読んだり、映画を見たりします。",
            "zh": "假日我會看看書、看看電影等。"
          },
          "note": "動詞た形 + り。表示列舉多個動作中的幾個代表性動作。"
        }
      ],
      "quiz": [
        {
          "type": "listening",
          "prompt": {
            "ja": "JR高田駅に、猫の駅長さんがいます。",
            "zh": "JR高田車站有一位貓咪站長。"
          },
          "audioText": "JR高田駅に、猫の駅長さんがいます。",
          "options": [
            "JRたかだえきに、ねこのえきちょうさんがいます。",
            "JRこうだえきに、ねこのえきちょうさんがいます。",
            "JRたかだえきに、いぬのえきちょうさんがいます。",
            "JRこうだえきに、いぬのえきちょうさんがいます。"
          ],
          "answer": 0,
          "explain": {
            "zh": "音檔說的是「JR高田駅に、猫の駅長さんがいます。」，意思是JR高田車站有一位貓咪站長。"
          }
        },
        {
          "type": "reading",
          "prompt": {
            "ja": "たか駅長は、毎日駅で働いています。駅を使う人たちは、たか駅長を見て、笑顔になります。",
            "zh": "小高站長每天在車站工作。使用車站的人們看到小高站長都會露出笑容。"
          },
          "options": [
            "駅長は駅で遊んでいます。",
            "駅長はみんなを悲しくさせます。",
            "駅長は毎日駅で仕事をして、みんなを笑顔にします。",
            "駅長は駅にいません。"
          ],
          "answer": 2,
          "explain": {
            "zh": "原文提到小高站長每天在車站工作，看到牠的人都會露出笑容，因此選項3最符合文意。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「笑顔」の正しい読み方はどれですか？",
            "zh": "「笑顔」的正確讀音是哪個？"
          },
          "options": [
            "えがお",
            "えがおう",
            "えがう",
            "えこう"
          ],
          "answer": 0,
          "explain": {
            "zh": "「笑顔」的正確讀音是「えがお」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "電車に＿＿＿、切符を買います。",
            "zh": "搭電車＿＿＿，買票。"
          },
          "options": [
            "乗る後に",
            "乗る前に",
            "乗った後に",
            "乗った前に"
          ],
          "answer": 1,
          "explain": {
            "zh": "「～前に」接動詞原形，表示在某動作發生之前。因此「乗る前に」是正確的。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "たか駅長は、みんなの心を＿＿＿＿します。",
            "zh": "小高站長溫暖了大家的心。"
          },
          "options": [
            "冷たく",
            "楽しく",
            "温かく",
            "悲しく"
          ],
          "answer": 2,
          "explain": {
            "zh": "根據文章，小高站長讓大家的心變得溫暖，所以應填入「温かく」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "猫の駅長さん、お仕事頑張る！",
          "furigana": "ねこのえきちょうさん、おしごとがんばる！",
          "accept": [
            "ねこのえきちょうさん、おしごとがんばる！",
            "猫の駅長さん、お仕事頑張る！"
          ],
          "hint": "動物站長努力工作。"
        }
      ],
      "speaking": [
        {
          "ja": "たか駅長は、毎日駅で働いています。",
          "furigana": "たかえきちょうは、まいにちえきではたらいています。",
          "zh": "小高站長每天在車站工作。",
          "focus": "intonation",
          "linking": "「たか駅長（えきちょう）は」の「は」は弱化される傾向があります。"
        }
      ],
      "id": "daily-2026-10-01-N5",
      "date": "2026-10-01",
      "level": "N5"
    },
    {
      "title": {
        "ja": "桜の開花、今年は早い！",
        "furigana": "さくらのかいか、ことしははやい！",
        "zh": "櫻花開了，今年特別早！",
        "en": "Cherry Blossoms Bloom Early This Year!"
      },
      "source": {
        "title": "今年の桜、東京で早く開花 気象庁が発表",
        "publisher": "NHKニュース",
        "url": "https://www3.nhk.or.jp/news/html/20240329/k10014406231000.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "東京で、桜の花が咲きました。",
          "furigana": "とうきょうで、さくらのはながさきました。",
          "zh": "在東京，櫻花開了。",
          "en": "Cherry blossoms bloomed in Tokyo."
        },
        {
          "ja": "これは、去年より５日早いです。",
          "furigana": "これは、きょねんよりいつかはやいです。",
          "zh": "這比去年早了五天。",
          "en": "This is five days earlier than last year."
        },
        {
          "ja": "そして、いつもより６日早いです。",
          "furigana": "そして、いつもよりむいかはやいです。",
          "zh": "而且，這比往年早了六天。",
          "en": "And it is six days earlier than usual."
        },
        {
          "ja": "３月は、暖かい日が多くありました。",
          "furigana": "さんがつは、あたたかいひがおおくありました。",
          "zh": "三月有很多溫暖的日子。",
          "en": "There were many warm days in March."
        },
        {
          "ja": "それで、花が早く咲いたと思います。",
          "furigana": "それで、はながはやくさいたとおもいます。",
          "zh": "因此，我認為花開得比較早。",
          "en": "Because of that, I think the flowers bloomed early."
        },
        {
          "ja": "これから、日本中で桜が見られます。",
          "furigana": "これから、にほんじゅうでさくらがみられます。",
          "zh": "從現在開始，日本各地都能看到櫻花。",
          "en": "From now on, cherry blossoms can be seen all over Japan."
        }
      ],
      "vocab": [
        {
          "word": "桜",
          "reading": "さくら",
          "zh": "櫻花",
          "en": "cherry blossom",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜が綺麗です。",
            "zh": "櫻花很漂亮。"
          }
        },
        {
          "word": "開花",
          "reading": "かいか",
          "zh": "開花",
          "en": "blooming",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "桜の開花はいつですか。",
            "zh": "櫻花什麼時候開？"
          }
        },
        {
          "word": "早い",
          "reading": "はやい",
          "zh": "早的",
          "en": "early, fast",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "朝早く起きます。",
            "zh": "我早上起得很早。"
          }
        },
        {
          "word": "去年",
          "reading": "きょねん",
          "zh": "去年",
          "en": "last year",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "去年、日本へ行きました。",
            "zh": "我去年去了日本。"
          }
        },
        {
          "word": "暖かい",
          "reading": "あたたかい",
          "zh": "溫暖的",
          "en": "warm",
          "pos": "い形容詞",
          "jlpt": "N5",
          "example": {
            "ja": "今日は暖かいですね。",
            "zh": "今天很溫暖呢。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜より",
          "zh": "比〜",
          "en": "than ~",
          "example": {
            "ja": "これは、去年より５日早いです。",
            "zh": "這比去年早了五天。"
          },
          "note": "用於比較兩者，表示「A比B...」。"
        },
        {
          "point": "〜と思います",
          "zh": "我想〜",
          "en": "I think ~",
          "example": {
            "ja": "花が早く咲いたと思います。",
            "zh": "我認為花開得比較早。"
          },
          "note": "表示說話者的想法或推測。"
        },
        {
          "point": "〜が多くあります",
          "zh": "有很多〜",
          "en": "there are many ~",
          "example": {
            "ja": "暖かい日が多くありました。",
            "zh": "有很多溫暖的日子。"
          },
          "note": "表示某事物數量很多，通常用於不可數名詞或抽象概念。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「桜」の読み方はどれですか？",
            "zh": "「桜」的讀音是哪個？"
          },
          "audioText": "",
          "options": [
            "さくら",
            "はな",
            "き",
            "さく"
          ],
          "answer": 0,
          "explain": {
            "zh": "「桜」的日語讀音是「さくら」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「去年」の反対の意味の言葉は何ですか？",
            "zh": "「去年」的反義詞是什麼？"
          },
          "audioText": "",
          "options": [
            "今日",
            "明日",
            "今年",
            "先月"
          ],
          "answer": 2,
          "explain": {
            "zh": "「去年」(きょねん) 是去年，反義詞是「今年」(ことし)，今年。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "「これは、去年＿＿５日早いです。」に当てはまる言葉を選びなさい。",
            "zh": "請選擇填入「これは、去年＿＿５日早いです。」的詞語。"
          },
          "audioText": "",
          "options": [
            "が",
            "より",
            "で",
            "と"
          ],
          "answer": 1,
          "explain": {
            "zh": "「〜より」用於比較，表示「比〜」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "「東京で、桜の花が咲きました。」の正しい意味は何ですか？",
            "zh": "「東京で、桜の花が咲きました。」的正確意思是什麼？"
          },
          "audioText": "東京で、桜の花が咲きました。",
          "options": [
            "Cherry blossoms bloomed in Tokyo.",
            "Tokyo is a city of cherry blossoms.",
            "I saw cherry blossoms in Tokyo.",
            "Cherry blossoms are beautiful in Tokyo."
          ],
          "answer": 0,
          "explain": {
            "zh": "「咲きました」是「開花」的意思，所以整句是「在東京，櫻花開了」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "３月は、＿＿＿＿日が多くありました。",
            "zh": "三月有很多＿＿＿＿的日子。"
          },
          "audioText": "",
          "options": [
            "寒い",
            "涼しい",
            "暑い",
            "暖かい"
          ],
          "answer": 3,
          "explain": {
            "zh": "文章中提到「それで、花が早く咲いたと思います。」，花會提早開通常是因為天氣溫暖，所以應填入「暖かい」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "東京で桜が咲きました。",
          "furigana": "とうきょうでさくらがさきました。",
          "accept": [
            "とうきょうでさくらがさきました",
            "東京で桜が咲きました"
          ],
          "hint": "櫻花在東京開了。"
        },
        {
          "ja": "去年より早いです。",
          "furigana": "きょねんよりはやいです。",
          "accept": [
            "きょねんよりはやいです",
            "去年より早いです"
          ],
          "hint": "比去年早。"
        }
      ],
      "speaking": [
        {
          "ja": "今年の桜は早いですね。",
          "furigana": "ことしのさくらははやいですね。",
          "zh": "今年的櫻花開得真早呢。",
          "focus": "intonation",
          "linking": "ことしのさくらはやいですね (「は」弱化)"
        },
        {
          "ja": "暖かい日が多いです。",
          "furigana": "あたたかいひがおおいです。",
          "zh": "溫暖的日子很多。",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-09-29-N5",
      "date": "2026-09-29",
      "level": "N5"
    },
    {
      "title": {
        "ja": "猫が人気！犬も好き！",
        "furigana": "ねこがにんき！いぬもすき！",
        "zh": "貓咪很受歡迎！狗狗也喜歡！",
        "en": "Cats are Popular! Dogs are also Liked!"
      },
      "source": {
        "title": "全国の犬猫飼育状況調査",
        "publisher": "一般社団法人ペットフード協会",
        "url": "https://petfood.or.jp/topics/data/231221.html",
        "note": "原創、分級改寫之摘要，非重製原文。"
      },
      "summary": [
        {
          "ja": "日本にはたくさんのペットがいます。",
          "furigana": "にほんにはたくさんのペットがいます。",
          "zh": "日本有很多寵物。",
          "en": "There are many pets in Japan."
        },
        {
          "ja": "特に猫と犬が人気です。",
          "furigana": "とくにねこといぬがにんきです。",
          "zh": "特別是貓和狗很受歡迎。",
          "en": "Cats and dogs are especially popular."
        },
        {
          "ja": "2023年には、猫を飼っている人が少し増えました。",
          "furigana": "にせんさんじゅうさんねんには、ねこをかっているひとがすこしふえました。",
          "zh": "在2023年，養貓的人稍微增加了。",
          "en": "In 2023, the number of people owning cats increased slightly."
        },
        {
          "ja": "犬を飼っている人は少し減りました。",
          "furigana": "いぬをかっているひとはすこしへりました。",
          "zh": "養狗的人稍微減少了。",
          "en": "The number of people owning dogs decreased slightly."
        },
        {
          "ja": "でも、犬も猫も、家族のように大切にされています。",
          "furigana": "でも、いぬもねこも、かぞくのようにたいせつにされています。",
          "zh": "但是，狗狗和貓咪都被像家人一樣地珍視著。",
          "en": "However, both dogs and cats are cherished like family."
        }
      ],
      "vocab": [
        {
          "word": "人気",
          "reading": "にんき",
          "zh": "受歡迎、人氣",
          "en": "popular, popularity",
          "pos": "名詞",
          "jlpt": "N5",
          "example": {
            "ja": "この歌はとても人気があります。",
            "zh": "這首歌很受歡迎。"
          }
        },
        {
          "word": "増える",
          "reading": "ふえる",
          "zh": "增加",
          "en": "to increase",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "人数が増えました。",
            "zh": "人數增加了。"
          }
        },
        {
          "word": "減る",
          "reading": "へる",
          "zh": "減少",
          "en": "to decrease",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "お金が減りました。",
            "zh": "錢減少了。"
          }
        },
        {
          "word": "飼う",
          "reading": "かう",
          "zh": "飼養",
          "en": "to keep (a pet), to raise (an animal)",
          "pos": "動詞",
          "jlpt": "N5",
          "example": {
            "ja": "猫を飼っています。",
            "zh": "我養了一隻貓。"
          }
        },
        {
          "word": "大切",
          "reading": "たいせつ",
          "zh": "重要、珍貴",
          "en": "important, precious",
          "pos": "形容動詞",
          "jlpt": "N5",
          "example": {
            "ja": "これは大切な本です。",
            "zh": "這是一本重要的書。"
          }
        }
      ],
      "grammar": [
        {
          "point": "〜がいます / 〜があります",
          "zh": "表示存在（人或動物用「います」，物品用「あります」）",
          "en": "to exist, to be (used for animate beings and inanimate objects respectively)",
          "example": {
            "ja": "部屋に猫がいます。",
            "zh": "房間裡有貓。"
          },
          "note": "「います」用於人或動物，「あります」用於非生物。"
        },
        {
          "point": "〜を飼う",
          "zh": "飼養（某物）",
          "en": "to keep/raise (a pet)",
          "example": {
            "ja": "犬を飼っています。",
            "zh": "我養了一隻狗。"
          },
          "note": "動詞「飼う」前用助詞「を」表示受詞。"
        },
        {
          "point": "〜は〜です",
          "zh": "表示「A是B」的基本句型",
          "en": "A is B (basic sentence structure)",
          "example": {
            "ja": "これは猫です。",
            "zh": "這是貓。"
          },
          "note": "「は」是主題助詞，「です」是判斷助動詞。"
        },
        {
          "point": "〜のように",
          "zh": "像〜一樣",
          "en": "like, as if",
          "example": {
            "ja": "夢のように美しい。",
            "zh": "像夢一樣美麗。"
          },
          "note": "用於比喻，表示相似或相同。"
        }
      ],
      "quiz": [
        {
          "type": "reading",
          "prompt": {
            "ja": "「猫を飼っている人が少し増えました」の正しい読み方はどれですか？",
            "zh": "「猫を飼っている人が少し増えました」的正確讀音是哪一個？"
          },
          "audioText": "",
          "options": [
            "ねこをかっているひとがすこしふえました",
            "ねこをかっているひとがすこしへりました",
            "ねこをかっているひとがすこしたすけました",
            "ねこをかっているひとがすこしきえました"
          ],
          "answer": 0,
          "explain": {
            "zh": "「増えました」的讀音是「ふえました」。"
          }
        },
        {
          "type": "vocab",
          "prompt": {
            "ja": "「人気」の意味は何ですか？",
            "zh": "「人気」的意思是什麼？"
          },
          "audioText": "",
          "options": [
            "美味しい",
            "楽しい",
            "受歡迎",
            "難しい"
          ],
          "answer": 2,
          "explain": {
            "zh": "「人気（にんき）」的意思是「受歡迎、人氣」。"
          }
        },
        {
          "type": "grammar",
          "prompt": {
            "ja": "空欄に正しい助詞を入れてください：日本___たくさんのペットがいます。",
            "zh": "請在空格中填入正確的助詞：日本___有很多寵物。"
          },
          "audioText": "",
          "options": [
            "に",
            "で",
            "と",
            "を"
          ],
          "answer": 0,
          "explain": {
            "zh": "表示存在地點時，通常使用助詞「に」。"
          }
        },
        {
          "type": "cloze",
          "prompt": {
            "ja": "犬も猫も、家族の___大切にされています。",
            "zh": "狗狗和貓咪都被___家人一樣地珍視著。"
          },
          "audioText": "",
          "options": [
            "に",
            "で",
            "ように",
            "から"
          ],
          "answer": 2,
          "explain": {
            "zh": "「〜のように」表示「像〜一樣」。"
          }
        },
        {
          "type": "listening",
          "prompt": {
            "ja": "私は猫を飼っています。",
            "zh": "請聽錄音並選擇正確的翻譯。"
          },
          "audioText": "わたしはねこをかっています。",
          "options": [
            "我養了一隻貓。",
            "我有一隻貓。",
            "我喜歡貓。",
            "我正在尋找貓。"
          ],
          "answer": 0,
          "explain": {
            "zh": "「飼う（かう）」是飼養的意思，所以「猫を飼っています」是「我養了一隻貓」。"
          }
        }
      ],
      "dictation": [
        {
          "ja": "日本にはたくさんのペットがいます。",
          "furigana": "にほんにはたくさんのペットがいます。",
          "accept": [
            "にほんにはたくさんのペットがいます",
            "日本にはたくさんのペットがいます"
          ],
          "hint": "日本有很多寵物。"
        },
        {
          "ja": "猫と犬が人気です。",
          "furigana": "ねこといぬがにんきです。",
          "accept": [
            "ねこといぬがにんきです",
            "猫と犬が人気です"
          ],
          "hint": "貓和狗很受歡迎。"
        }
      ],
      "speaking": [
        {
          "ja": "私は犬が好きです。",
          "furigana": "わたしはいぬがすきです。",
          "zh": "我喜歡狗。",
          "focus": "intonation",
          "linking": ""
        },
        {
          "ja": "猫を飼っていますか。",
          "furigana": "ねこをかっていますか。",
          "zh": "你養貓嗎？",
          "focus": "pacing",
          "linking": ""
        }
      ],
      "id": "daily-2026-09-27-N5",
      "date": "2026-09-27",
      "level": "N5"
    }
  ]
};
