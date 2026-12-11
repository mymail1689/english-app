// 八年级上册 · 语法测评题库（各单元 13–15 题，题型：单项选择 / 词形填空 / 句型转换 / 改错）
// 结构：{ 单元id: { topic, qs: [ ... ] } }
//   choice   : { q, options, answer(正确项下标), explain }   —— 显示时选项会打乱
//   form     : { stem(用 ___ 表示空), blanks: [[可接受答案...], ...], explain }
//   transform: { q(原句+要求), stem, blanks, explain }
//   error    : { sentence(用 [ ] 标出 4 处), answer(错误处下标), fix, explain }
window.__registerGrammar('g8a', {
 "1": {
  "topic": "一般过去时；不定代词 something / anything / nothing / everyone",
  "qs": [
   {
    "cat": "choice",
    "q": "—___ you go anywhere interesting last summer?\n—Yes, I went to Yunnan with my family.",
    "options": [
     "Did",
     "Do",
     "Were",
     "Are"
    ],
    "answer": 0,
    "explain": "last summer 表示过去，句中有实义动词 go，一般过去时的一般疑问句用“Did + 主语 + 动词原形”。"
   },
   {
    "cat": "choice",
    "q": "Did you eat ___ in Lijiang?",
    "options": [
     "anything special",
     "special anything",
     "special something",
     "specially anything"
    ],
    "answer": 0,
    "explain": "形容词修饰 something / anything / nothing 等不定代词时要后置；疑问句中一般用 anything。"
   },
   {
    "cat": "choice",
    "q": "Everyone in my class ___ excited about the school trip yesterday.",
    "options": [
     "was",
     "were",
     "is",
     "are"
    ],
    "answer": 0,
    "explain": "everyone 作主语，谓语动词用单数；yesterday 表示过去，所以用 was。"
   },
   {
    "cat": "choice",
    "q": "—How ___ your holiday?\n—It was fantastic!",
    "options": [
     "was",
     "is",
     "were",
     "did"
    ],
    "answer": 0,
    "explain": "询问过去的情况用 How was...?；主语 your holiday 是单数，be 动词用 was。"
   },
   {
    "cat": "choice",
    "q": "I ___ nothing special last weekend. I just stayed at home.",
    "options": [
     "did",
     "do",
     "does",
     "done"
    ],
    "answer": 0,
    "explain": "last weekend 表示过去，do 的过去式是 did（这里 did 是实义动词“做”）。"
   },
   {
    "cat": "choice",
    "q": "It rained all day, so ___ wanted to go out.",
    "options": [
     "nobody",
     "everybody",
     "somebody",
     "anybody"
    ],
    "answer": 0,
    "explain": "下雨了，所以“没有人”想出去，用 nobody。anybody 一般用于否定句或疑问句，不单独表示“没有人”。"
   },
   {
    "cat": "form",
    "stem": "We ___ (stay) in the old town for three days.",
    "blanks": [
     [
      "stayed"
     ]
    ],
    "explain": "一般过去时，规则动词 stay 直接加 -ed，变为 stayed。"
   },
   {
    "cat": "form",
    "stem": "My father ___ (take) a lot of photos on the trip.",
    "blanks": [
     [
      "took"
     ]
    ],
    "explain": "take 是不规则动词，过去式为 took；take photos 意为“拍照”。"
   },
   {
    "cat": "form",
    "stem": "___ (be) there many people in the museum yesterday?",
    "blanks": [
     [
      "were"
     ]
    ],
    "explain": "There be 句型的一般过去时；people 是复数，所以用 Were there...?"
   },
   {
    "cat": "form",
    "stem": "I ___ (not feel) like eating because I felt sick.",
    "blanks": [
     [
      "didn't feel",
      "did not feel"
     ]
    ],
    "explain": "一般过去时的否定句用“didn't + 动词原形”；feel like doing sth. 意为“想要做某事”。"
   },
   {
    "cat": "form",
    "stem": "While I ___ (swim), I saw a baby shark near me.",
    "blanks": [
     [
      "was swimming"
     ]
    ],
    "explain": "while 引导的时间状语从句常用过去进行时，表示过去某一时刻正在进行的动作；swim 要双写 m 再加 -ing。"
   },
   {
    "cat": "transform",
    "q": "He went to Beijing last summer.（改为一般疑问句）",
    "stem": "___ he ___ to Beijing last summer?",
    "blanks": [
     [
      "did"
     ],
     [
      "go"
     ]
    ],
    "explain": "含实义动词的一般过去时句子，改一般疑问句时借助 Did，句中动词还原为原形 go。"
   },
   {
    "cat": "transform",
    "q": "They visited the Great Wall yesterday.（对 the Great Wall 提问）",
    "stem": "___ ___ they visit yesterday?",
    "blanks": [
     [
      "what"
     ],
     [
      "did"
     ]
    ],
    "explain": "对地点名称（物）提问用 What，再接“did + 主语 + 动词原形”。"
   },
   {
    "cat": "error",
    "sentence": "I [go] to [the beach] [with my family] [last weekend].",
    "answer": 0,
    "fix": "go → went",
    "explain": "last weekend 表示过去，谓语动词要用过去式 went。"
   }
  ]
 },
 "2": {
  "topic": "礼貌地提出请求与征求许可（Can / Could you...? Can / Could I...?）及应答",
  "qs": [
   {
    "cat": "choice",
    "q": "___ you please help me clean the room?\n—Sure, no problem.",
    "options": [
     "Could",
     "Must",
     "Should",
     "Need"
    ],
    "answer": 0,
    "explain": "Could you please...? 用于礼貌地请求别人做某事，比 Can you...? 更委婉。"
   },
   {
    "cat": "choice",
    "q": "—Could you take out the rubbish, Tom?\n—___ I'm doing my homework now.",
    "options": [
     "Sorry, I can't.",
     "Yes, I could.",
     "No, I couldn't.",
     "Yes, please."
    ],
    "answer": 0,
    "explain": "这里的 could 表示委婉语气，不表示过去，回答时用 can / can't。后句说明了拒绝的原因，所以选 Sorry, I can't."
   },
   {
    "cat": "choice",
    "q": "—Could I use your computer for a while?\n—___",
    "options": [
     "Sure, go ahead.",
     "Yes, you could.",
     "No, you couldn't.",
     "You're welcome."
    ],
    "answer": 0,
    "explain": "Could I...? 用于礼貌地征求许可，肯定回答常用 Sure. / Of course. / Yes, you can.，不用 could 回答。"
   },
   {
    "cat": "choice",
    "q": "Can you help me ___ the chair to the bedroom?",
    "options": [
     "move",
     "moving",
     "moved",
     "moves"
    ],
    "answer": 0,
    "explain": "help sb. (to) do sth. 意为“帮助某人做某事”，to 可以省略，所以用动词原形 move。"
   },
   {
    "cat": "choice",
    "q": "Grandpa and Grandma ___ us this weekend. I can't wait!",
    "options": [
     "are visiting",
     "visit",
     "visited",
     "visits"
    ],
    "answer": 0,
    "explain": "现在进行时可以表示按计划、安排即将发生的动作，this weekend 是将来时间。"
   },
   {
    "cat": "choice",
    "q": "I can't wait ___ my grandparents our new house.",
    "options": [
     "to show",
     "show",
     "showing",
     "shows"
    ],
    "answer": 0,
    "explain": "can't wait to do sth. 意为“迫不及待地做某事”。"
   },
   {
    "cat": "form",
    "stem": "Could you please ___ (not play) loud music? It's very late.",
    "blanks": [
     [
      "not play"
     ]
    ],
    "explain": "Could you please (not) do sth.? 结构中，否定词 not 直接放在动词原形前。"
   },
   {
    "cat": "form",
    "stem": "Mum is busy ___ (cook) dinner in the kitchen.",
    "blanks": [
     [
      "cooking"
     ]
    ],
    "explain": "be busy doing sth. 意为“忙于做某事”。"
   },
   {
    "cat": "form",
    "stem": "—Could you lend me your bike?\n—Sorry, I ___ (can). I need it now.",
    "blanks": [
     [
      "can't",
      "cannot",
      "can not"
     ]
    ],
    "explain": "拒绝别人的请求时用 Sorry, I can't.，后面通常说明原因。"
   },
   {
    "cat": "form",
    "stem": "Thank you for ___ (help) me with the housework.",
    "blanks": [
     [
      "helping"
     ]
    ],
    "explain": "介词 for 后接动词时用 -ing 形式；Thanks / Thank you for doing sth. 表示感谢对方做了某事。"
   },
   {
    "cat": "form",
    "stem": "At the end of the road, I saw Grandpa ___ (stand) in the cold wind.",
    "blanks": [
     [
      "standing"
     ]
    ],
    "explain": "see sb. doing sth. 表示“看见某人正在做某事”，强调动作正在进行。"
   },
   {
    "cat": "transform",
    "q": "Sweep the floor, please.（改为礼貌的请求）",
    "stem": "___ you please ___ the floor?",
    "blanks": [
     [
      "could",
      "can"
     ],
     [
      "sweep"
     ]
    ],
    "explain": "把祈使句改为礼貌请求，用 Could / Can you please + 动词原形...?"
   },
   {
    "cat": "transform",
    "q": "I want to use your phone.（用 could 礼貌地征求许可）",
    "stem": "___ I ___ your phone?",
    "blanks": [
     [
      "could"
     ],
     [
      "use"
     ]
    ],
    "explain": "征求对方许可用 Could I + 动词原形...?，比 Can I...? 更礼貌。"
   },
   {
    "cat": "error",
    "sentence": "[Could you] [to help] me [with] [my English]?",
    "answer": 1,
    "fix": "to help → help",
    "explain": "Could you 后面直接接动词原形，不能加 to：Could you help me with my English?"
   }
  ]
 },
 "3": {
  "topic": "形容词和副词的比较级；as...as 同级比较；less...than",
  "qs": [
   {
    "cat": "choice",
    "q": "Tom is ___ than his twin brother.",
    "options": [
     "taller",
     "tall",
     "tallest",
     "more tall"
    ],
    "answer": 0,
    "explain": "句中有 than，用比较级；tall 是单音节词，比较级直接加 -er。"
   },
   {
    "cat": "choice",
    "q": "This year's music festival is ___ than last year's.",
    "options": [
     "more colourful",
     "colourful",
     "most colourful",
     "colourfuler"
    ],
    "answer": 0,
    "explain": "colourful 是多音节词，比较级在前面加 more。"
   },
   {
    "cat": "choice",
    "q": "My sister sings ___ than me.",
    "options": [
     "better",
     "good",
     "well",
     "best"
    ],
    "answer": 0,
    "explain": "修饰动词 sings 要用副词，well 的比较级是不规则的 better。"
   },
   {
    "cat": "choice",
    "q": "Lucy is as ___ as her mother now.",
    "options": [
     "tall",
     "taller",
     "tallest",
     "more tall"
    ],
    "answer": 0,
    "explain": "as + 形容词 / 副词原级 + as 表示“和……一样”，中间用原级。"
   },
   {
    "cat": "choice",
    "q": "The new phone is ___ more expensive than the old one.",
    "options": [
     "much",
     "very",
     "too",
     "so"
    ],
    "answer": 0,
    "explain": "修饰比较级可用 much、a little、even、far 等，不能用 very、too、so。"
   },
   {
    "cat": "choice",
    "q": "I'm ___ outgoing than my sister. She talks to everyone, but I don't.",
    "options": [
     "less",
     "more",
     "much",
     "as"
    ],
    "answer": 0,
    "explain": "妹妹和谁都聊，我却不会，说明我“没那么外向”，less + 原级 + than 表示“不如……”。"
   },
   {
    "cat": "form",
    "stem": "Emma always gets up ___ (early) than me.",
    "blanks": [
     [
      "earlier"
     ]
    ],
    "explain": "以辅音字母加 y 结尾的词，变 y 为 i 再加 -er：early → earlier。"
   },
   {
    "cat": "form",
    "stem": "Ella is ___ (funny) than her sister.",
    "blanks": [
     [
      "funnier"
     ]
    ],
    "explain": "funny 以辅音字母加 y 结尾，变 y 为 i 再加 -er：funnier。"
   },
   {
    "cat": "form",
    "stem": "Which is ___ (big), the sun or the moon?",
    "blanks": [
     [
      "bigger"
     ]
    ],
    "explain": "两者比较用比较级；big 是重读闭音节词，要双写 g 再加 -er。"
   },
   {
    "cat": "form",
    "stem": "My cold is getting ___ (bad). I need to see a doctor.",
    "blanks": [
     [
      "worse"
     ]
    ],
    "explain": "bad 的比较级是不规则变化 worse；get + 比较级表示“变得更……”。"
   },
   {
    "cat": "form",
    "stem": "I work as ___ (hard) as her!",
    "blanks": [
     [
      "hard"
     ]
    ],
    "explain": "as...as 中间用原级，hard 在这里是副词，修饰动词 work。"
   },
   {
    "cat": "transform",
    "q": "Tom is 15 years old. Jim is 15 years old, too.（合并为一句）",
    "stem": "Tom is ___ ___ ___ Jim.",
    "blanks": [
     [
      "as"
     ],
     [
      "old"
     ],
     [
      "as"
     ]
    ],
    "explain": "两人年龄相同，用 as + 原级 + as 表示“和……一样大”。"
   },
   {
    "cat": "transform",
    "q": "My bag is not as heavy as yours.（改为同义句）",
    "stem": "Your bag is ___ ___ mine.",
    "blanks": [
     [
      "heavier"
     ],
     [
      "than"
     ]
    ],
    "explain": "not as...as 表示“不如……”，换个角度说就是“你的包比我的重”，heavy 变 y 为 i 加 -er。"
   },
   {
    "cat": "error",
    "sentence": "Peter [is] [more taller] [than] [his brother].",
    "answer": 1,
    "fix": "more taller → taller",
    "explain": "tall 的比较级是 taller，不能再加 more，二者不能同时使用。"
   }
  ]
 },
 "4": {
  "topic": "形容词和副词的最高级；one of the + 最高级 + 复数名词",
  "qs": [
   {
    "cat": "choice",
    "q": "Bamboo is one of the ___ plants in the world.",
    "options": [
     "fastest-growing",
     "fast-growing",
     "faster-growing",
     "most fast-growing"
    ],
    "answer": 0,
    "explain": "one of the + 最高级 + 名词复数，表示“最……的……之一”；fast-growing 的最高级是 fastest-growing。"
   },
   {
    "cat": "choice",
    "q": "The Yangtze River is the ___ river in China.",
    "options": [
     "longest",
     "long",
     "longer",
     "most long"
    ],
    "answer": 0,
    "explain": "在某一范围内（in China）比较，用最高级；long 是单音节词，最高级加 -est。"
   },
   {
    "cat": "choice",
    "q": "Bees are one of the most important ___ on our planet.",
    "options": [
     "animals",
     "animal",
     "an animal",
     "the animal"
    ],
    "answer": 0,
    "explain": "one of the + 最高级 + 可数名词复数，所以用 animals。"
   },
   {
    "cat": "choice",
    "q": "This is the ___ film that I have ever seen.",
    "options": [
     "best",
     "good",
     "better",
     "well"
    ],
    "answer": 0,
    "explain": "“我看过的最好的电影”用最高级；good 的最高级是不规则的 best。"
   },
   {
    "cat": "choice",
    "q": "Of all the students in our class, Jim runs ___.",
    "options": [
     "the fastest",
     "fast",
     "faster",
     "more fast"
    ],
    "answer": 0,
    "explain": "三者及以上比较（of all the students）用最高级；fast 的最高级是 fastest。"
   },
   {
    "cat": "choice",
    "q": "The number of bees in the world ___ dropping.",
    "options": [
     "is",
     "are",
     "am",
     "be"
    ],
    "answer": 0,
    "explain": "the number of + 复数名词作主语时，中心词是 number，谓语动词用单数。"
   },
   {
    "cat": "form",
    "stem": "Mount Qomolangma is the ___ (high) mountain in the world.",
    "blanks": [
     [
      "highest"
     ]
    ],
    "explain": "in the world 表示范围，用最高级；high 直接加 -est。"
   },
   {
    "cat": "form",
    "stem": "This was the ___ (thick) fog the captain had ever seen.",
    "blanks": [
     [
      "thickest"
     ]
    ],
    "explain": "“见过的最浓的雾”，用最高级 thickest。"
   },
   {
    "cat": "form",
    "stem": "Bamboo is one of the ___ (useful) plants in the world.",
    "blanks": [
     [
      "most useful"
     ]
    ],
    "explain": "useful 是多音节词，最高级在前面加 most。"
   },
   {
    "cat": "form",
    "stem": "Which animal is the ___ (heavy) of the three?",
    "blanks": [
     [
      "heaviest"
     ]
    ],
    "explain": "三者比较用最高级；heavy 以辅音字母加 y 结尾，变 y 为 i 再加 -est。"
   },
   {
    "cat": "form",
    "stem": "The bird flew higher and ___ (high).",
    "blanks": [
     [
      "higher"
     ]
    ],
    "explain": "“比较级 + and + 比较级”表示“越来越……”。"
   },
   {
    "cat": "transform",
    "q": "No other river in China is as long as the Yangtze River.（改为同义句）",
    "stem": "The Yangtze River is ___ ___ river in China.",
    "blanks": [
     [
      "the"
     ],
     [
      "longest"
     ]
    ],
    "explain": "“没有别的河和长江一样长”，就是“长江是中国最长的河”，最高级前要加 the。"
   },
   {
    "cat": "transform",
    "q": "Tom is taller than any other student in his class.（改为同义句）",
    "stem": "Tom is ___ ___ student in his class.",
    "blanks": [
     [
      "the"
     ],
     [
      "tallest"
     ]
    ],
    "explain": "比较级 + than any other + 单数名词，表达的就是最高级的意思。"
   },
   {
    "cat": "error",
    "sentence": "Bees are [one of] [the most] [important] [animal] on Earth.",
    "answer": 3,
    "fix": "animal → animals",
    "explain": "one of the + 最高级后面要接可数名词复数，所以 animal 改为 animals。"
   }
  ]
 },
 "5": {
  "topic": "祈使句与做事步骤；可数 / 不可数名词（How many / How much）；感叹句",
  "qs": [
   {
    "cat": "choice",
    "q": "—___ eggs do we need?\n—Three.",
    "options": [
     "How many",
     "How much",
     "How long",
     "How often"
    ],
    "answer": 0,
    "explain": "egg 是可数名词，问数量用 How many + 可数名词复数。"
   },
   {
    "cat": "choice",
    "q": "—___ milk do we need?\n—Two cups.",
    "options": [
     "How much",
     "How many",
     "How long",
     "How often"
    ],
    "answer": 0,
    "explain": "milk 是不可数名词，问数量用 How much。"
   },
   {
    "cat": "choice",
    "q": "___ amazing smell!",
    "options": [
     "What an",
     "What a",
     "What",
     "How"
    ],
    "answer": 0,
    "explain": "What + a / an + 形容词 + 可数名词单数！amazing 以元音音素开头，所以用 an。"
   },
   {
    "cat": "choice",
    "q": "___ simple the recipe is!",
    "options": [
     "How",
     "What",
     "What a",
     "How a"
    ],
    "answer": 0,
    "explain": "How + 形容词 / 副词 (+ 主语 + 谓语)！感叹的中心词是形容词 simple，所以用 How。"
   },
   {
    "cat": "choice",
    "q": "First, ___ the tomatoes into small pieces.",
    "options": [
     "cut",
     "cuts",
     "cutting",
     "to cut"
    ],
    "answer": 0,
    "explain": "描述做菜步骤常用祈使句，祈使句以动词原形开头。"
   },
   {
    "cat": "choice",
    "q": "We need two ___ for the soup.",
    "options": [
     "tomatoes",
     "tomato",
     "tomatos",
     "tomatoe"
    ],
    "answer": 0,
    "explain": "tomato 的复数形式是加 -es，变为 tomatoes。"
   },
   {
    "cat": "choice",
    "q": "Let the pie ___ for at least an hour before serving.",
    "options": [
     "cool",
     "to cool",
     "cooling",
     "cools"
    ],
    "answer": 0,
    "explain": "let sb. / sth. do sth.，let 后面接不带 to 的动词原形。"
   },
   {
    "cat": "form",
    "stem": "___ (not put) too much salt in the soup.",
    "blanks": [
     [
      "don't put",
      "do not put"
     ]
    ],
    "explain": "祈使句的否定形式是在动词原形前加 Don't。"
   },
   {
    "cat": "form",
    "stem": "We need some ___ (potato) and two cups of ___ (water).",
    "blanks": [
     [
      "potatoes"
     ],
     [
      "water"
     ]
    ],
    "explain": "potato 是可数名词，复数加 -es；water 是不可数名词，没有复数形式，用 two cups of 表示数量。"
   },
   {
    "cat": "form",
    "stem": "How many ___ (strawberry) do we need for the salad?",
    "blanks": [
     [
      "strawberries"
     ]
    ],
    "explain": "How many 后接可数名词复数；以辅音字母加 y 结尾的名词，变 y 为 i 再加 -es。"
   },
   {
    "cat": "form",
    "stem": "Thank you for ___ (teach) me how to cook.",
    "blanks": [
     [
      "teaching"
     ]
    ],
    "explain": "介词 for 后接动词 -ing 形式；teach sb. how to do sth. 意为“教某人如何做某事”。"
   },
   {
    "cat": "transform",
    "q": "The dish is very delicious.（改为感叹句）",
    "stem": "___ ___ the dish is!",
    "blanks": [
     [
      "how"
     ],
     [
      "delicious"
     ]
    ],
    "explain": "感叹中心是形容词 delicious，用 How + 形容词 + 主语 + 谓语！"
   },
   {
    "cat": "transform",
    "q": "It is a very interesting story.（改为感叹句）",
    "stem": "___ ___ interesting story it is!",
    "blanks": [
     [
      "what"
     ],
     [
      "an"
     ]
    ],
    "explain": "感叹中心是名词短语 interesting story，用 What + an + 形容词 + 名词单数！interesting 以元音音素开头，用 an。"
   },
   {
    "cat": "transform",
    "q": "We need three apples.（对 three 提问）",
    "stem": "___ ___ apples do we need?",
    "blanks": [
     [
      "how"
     ],
     [
      "many"
     ]
    ],
    "explain": "对可数名词的数量提问用 How many。"
   },
   {
    "cat": "error",
    "sentence": "[How many] [bread] [do we] [need]?",
    "answer": 0,
    "fix": "How many → How much",
    "explain": "bread 是不可数名词，问数量用 How much。"
   }
  ]
 },
 "6": {
  "topic": "be going to 表示计划和打算；want (sb.) to be；提建议",
  "qs": [
   {
    "cat": "choice",
    "q": "I ___ going to read more classics this year.",
    "options": [
     "am",
     "is",
     "are",
     "be"
    ],
    "answer": 0,
    "explain": "be going to do sth. 中，be 要和主语一致，I 后面用 am。"
   },
   {
    "cat": "choice",
    "q": "—What ___ you going to do this weekend?\n—I'm going to visit my grandparents.",
    "options": [
     "are",
     "do",
     "is",
     "will"
    ],
    "answer": 0,
    "explain": "be going to 的特殊疑问句：疑问词 + be + 主语 + going to do...？主语是 you，所以用 are。"
   },
   {
    "cat": "choice",
    "q": "My parents want me ___ a doctor in the future.",
    "options": [
     "to be",
     "be",
     "being",
     "am"
    ],
    "answer": 0,
    "explain": "want sb. to do sth. 意为“想要某人做某事”。"
   },
   {
    "cat": "choice",
    "q": "She's going to keep on ___ stories and essays.",
    "options": [
     "writing",
     "write",
     "to write",
     "writes"
    ],
    "answer": 0,
    "explain": "keep on doing sth. 意为“继续做某事”。"
   },
   {
    "cat": "choice",
    "q": "—Is your brother going to take up a new hobby?\n—___ He's going to learn photography.",
    "options": [
     "Yes, he is.",
     "Yes, he does.",
     "No, he doesn't.",
     "Yes, he will."
    ],
    "answer": 0,
    "explain": "用 Is... going to...? 提问，回答也用 be 动词：Yes, he is. / No, he isn't."
   },
   {
    "cat": "choice",
    "q": "Don't set a goal that is too difficult ___ you.",
    "options": [
     "for",
     "to",
     "of",
     "with"
    ],
    "answer": 0,
    "explain": "too + 形容词 + for sb. 表示“对某人来说太……”。"
   },
   {
    "cat": "form",
    "stem": "Look at those dark clouds! It ___ (rain) soon.",
    "blanks": [
     [
      "is going to rain",
      "'s going to rain"
     ]
    ],
    "explain": "根据眼前的迹象推断即将发生的事，用 be going to do。"
   },
   {
    "cat": "form",
    "stem": "We ___ (not go) to the park tomorrow because of the bad weather.",
    "blanks": [
     [
      "are not going to go",
      "aren't going to go",
      "are not going",
      "aren't going"
     ]
    ],
    "explain": "be going to 的否定形式是在 be 后加 not。"
   },
   {
    "cat": "form",
    "stem": "People make resolutions ___ (improve) their lives.",
    "blanks": [
     [
      "to improve"
     ]
    ],
    "explain": "动词不定式 to improve 作目的状语，表示“为了改善”。"
   },
   {
    "cat": "form",
    "stem": "The ant was busy ___ (collect) corn.",
    "blanks": [
     [
      "collecting"
     ]
    ],
    "explain": "be busy doing sth. 意为“忙于做某事”。"
   },
   {
    "cat": "transform",
    "q": "I will learn to play the piano next year.（用 be going to 改写）",
    "stem": "I ___ ___ ___ learn to play the piano next year.",
    "blanks": [
     [
      "am"
     ],
     [
      "going"
     ],
     [
      "to"
     ]
    ],
    "explain": "be going to 和 will 都可以表示将来，主语是 I，用 am going to。"
   },
   {
    "cat": "transform",
    "q": "She is going to be a teacher.（对 a teacher 提问）",
    "stem": "___ is she going to ___?",
    "blanks": [
     [
      "what"
     ],
     [
      "be"
     ]
    ],
    "explain": "对职业提问用 What is sb. going to be?"
   },
   {
    "cat": "error",
    "sentence": "He [is going to] [studies] [hard] [next term].",
    "answer": 1,
    "fix": "studies → study",
    "explain": "be going to 后面接动词原形，所以 studies 改为 study。"
   }
  ]
 },
 "7": {
  "topic": "一般将来时 will；There will be；more / less / fewer 表示数量变化",
  "qs": [
   {
    "cat": "choice",
    "q": "There ___ more people living in cities in the future.",
    "options": [
     "will be",
     "will have",
     "is going to have",
     "has"
    ],
    "answer": 0,
    "explain": "There be 句型的一般将来时是 There will be，不能和 have 混用。"
   },
   {
    "cat": "choice",
    "q": "Robots will do the housework, so people will have ___ free time.",
    "options": [
     "more",
     "fewer",
     "many",
     "a few"
    ],
    "answer": 0,
    "explain": "free time 是不可数名词，不能用 fewer / many / a few；机器人做家务，人们空闲时间会“更多”。"
   },
   {
    "cat": "choice",
    "q": "Thanks to driverless cars, there will be ___ traffic accidents.",
    "options": [
     "fewer",
     "less",
     "much",
     "little"
    ],
    "answer": 0,
    "explain": "accidents 是可数名词复数，表示“更少”用 fewer；less 修饰不可数名词。"
   },
   {
    "cat": "choice",
    "q": "—Will people use paper money in 100 years?\n—___ They'll pay with their phones.",
    "options": [
     "No, they won't.",
     "Yes, they will.",
     "No, they don't.",
     "Yes, they do."
    ],
    "answer": 0,
    "explain": "用 Will...? 提问，回答用 will / won't；后句说用手机付款，所以是否定回答。"
   },
   {
    "cat": "choice",
    "q": "Students probably ___ go to school in the future. They'll study at home.",
    "options": [
     "won't",
     "don't",
     "aren't",
     "didn't"
    ],
    "answer": 0,
    "explain": "in the future 表示将来，一般将来时的否定用 won't (will not) + 动词原形。"
   },
   {
    "cat": "choice",
    "q": "When we ___ out of food, the robot will order it for us.",
    "options": [
     "are",
     "will be",
     "were",
     "be"
    ],
    "answer": 0,
    "explain": "when 引导的时间状语从句中，用一般现在时表示将来（主将从现）。"
   },
   {
    "cat": "form",
    "stem": "Robots ___ (help) people do housework in the future.",
    "blanks": [
     [
      "will help"
     ]
    ],
    "explain": "in the future 表示将来，用 will + 动词原形。"
   },
   {
    "cat": "form",
    "stem": "What ___ the future ___ (be) like?",
    "blanks": [
     [
      "will"
     ],
     [
      "be"
     ]
    ],
    "explain": "What will... be like? 用来询问将来会是什么样子。"
   },
   {
    "cat": "form",
    "stem": "Some people may even live ___ (be) 150 years old.",
    "blanks": [
     [
      "to be"
     ]
    ],
    "explain": "live to be + 年龄，意为“活到……岁”。"
   },
   {
    "cat": "form",
    "stem": "I think there ___ (be) flying cars in 50 years.",
    "blanks": [
     [
      "will be"
     ]
    ],
    "explain": "in 50 years 表示“50 年后”，用一般将来时 there will be。"
   },
   {
    "cat": "transform",
    "q": "There will be more trees in the city.（改为否定句）",
    "stem": "There ___ ___ more trees in the city.",
    "blanks": [
     [
      "won't",
      "will not"
     ],
     [
      "be"
     ]
    ],
    "explain": "There will be 的否定形式是 There won't (will not) be。"
   },
   {
    "cat": "transform",
    "q": "People will live longer.（改为一般疑问句）",
    "stem": "___ people ___ longer?",
    "blanks": [
     [
      "will"
     ],
     [
      "live"
     ]
    ],
    "explain": "含 will 的句子改一般疑问句，把 will 提到主语前，动词仍用原形。"
   },
   {
    "cat": "error",
    "sentence": "There [will] [have] [more robots] [in the future].",
    "answer": 1,
    "fix": "have → be",
    "explain": "表示“将会有”用 There will be，不能用 There will have。"
   }
  ]
 },
 "8": {
  "topic": "if 引导的条件状语从句（主将从现）；if + 祈使句；It is + adj. + to do",
  "qs": [
   {
    "cat": "choice",
    "q": "If it ___ tomorrow, we will stay at home.",
    "options": [
     "rains",
     "will rain",
     "rained",
     "rain"
    ],
    "answer": 0,
    "explain": "if 条件状语从句中用一般现在时表示将来，主句用 will（主将从现）；主语 it 是第三人称单数，所以用 rains。"
   },
   {
    "cat": "choice",
    "q": "If you study hard, you ___ the exam next week.",
    "options": [
     "will pass",
     "pass",
     "passed",
     "passing"
    ],
    "answer": 0,
    "explain": "条件句中从句用一般现在时，主句用一般将来时 will + 动词原形。"
   },
   {
    "cat": "choice",
    "q": "___ you can't meet your friend, just give him a call.",
    "options": [
     "If",
     "Because",
     "So",
     "But"
    ],
    "answer": 0,
    "explain": "“如果你不能见到朋友，就打个电话”，表示条件用 if。"
   },
   {
    "cat": "choice",
    "q": "Do you find ___ hard to talk with strangers?",
    "options": [
     "it",
     "this",
     "that",
     "its"
    ],
    "answer": 0,
    "explain": "find it + 形容词 + to do sth.，it 是形式宾语，真正的宾语是后面的不定式。"
   },
   {
    "cat": "choice",
    "q": "It is impolite ___ someone's age or weight.",
    "options": [
     "to ask",
     "ask",
     "asking",
     "asked"
    ],
    "answer": 0,
    "explain": "It is + 形容词 + to do sth.，it 是形式主语，真正的主语是不定式 to ask...。"
   },
   {
    "cat": "choice",
    "q": "Avoid ___ easy-to-guess passwords like your birthday.",
    "options": [
     "using",
     "use",
     "to use",
     "used"
    ],
    "answer": 0,
    "explain": "avoid doing sth. 意为“避免做某事”。"
   },
   {
    "cat": "choice",
    "q": "I'll call you if I ___ time this evening.",
    "options": [
     "have",
     "will have",
     "had",
     "having"
    ],
    "answer": 0,
    "explain": "if 引导的条件状语从句用一般现在时表示将来。"
   },
   {
    "cat": "form",
    "stem": "If you ___ (be) a good listener, people will enjoy talking with you.",
    "blanks": [
     [
      "are"
     ]
    ],
    "explain": "if 从句用一般现在时，主语是 you，be 动词用 are。"
   },
   {
    "cat": "form",
    "stem": "If he ___ (not come), we will start without him.",
    "blanks": [
     [
      "doesn't come",
      "does not come"
     ]
    ],
    "explain": "if 从句用一般现在时，主语 he 是第三人称单数，否定用 doesn't + 动词原形。"
   },
   {
    "cat": "form",
    "stem": "If you practise more, you ___ (find) it much easier.",
    "blanks": [
     [
      "will find",
      "'ll find"
     ]
    ],
    "explain": "主句用一般将来时 will + 动词原形（主将从现）。"
   },
   {
    "cat": "form",
    "stem": "Some of you may prefer ___ (text) to calling.",
    "blanks": [
     [
      "texting"
     ]
    ],
    "explain": "prefer doing A to doing B 表示“比起做 B 更喜欢做 A”。"
   },
   {
    "cat": "transform",
    "q": "Study hard, and you will get good grades.（改为 if 条件句）",
    "stem": "___ you study hard, you ___ get good grades.",
    "blanks": [
     [
      "if"
     ],
     [
      "will"
     ]
    ],
    "explain": "“祈使句 + and + 主将”可改为 if 条件句，从句用一般现在时，主句用 will。"
   },
   {
    "cat": "transform",
    "q": "If you don't hurry, you will be late.（改为同义句）",
    "stem": "Hurry up, ___ you will be late.",
    "blanks": [
     [
      "or"
     ]
    ],
    "explain": "“祈使句 + or + 句子”表示“……否则……”，相当于 if... not...。"
   },
   {
    "cat": "error",
    "sentence": "If it [will be] [sunny] tomorrow, we [will go] [hiking].",
    "answer": 0,
    "fix": "will be → is",
    "explain": "if 条件状语从句用一般现在时表示将来，所以 will be 改为 is。"
   }
  ]
 }
});
