// 七年级上册 · 语法测评题库（Starter 1–3 + Unit 1–7，各单元 15–16 题）
// 结构同 data/grammar/g8a.js；Starter 单元的键为 "s1" "s2" "s3"
window.__registerGrammar('g7a', {
 "s1": {
  "topic": "问候与自我介绍；be 动词 am / is / are；形容词性物主代词 my / your；How 引导的问句",
  "qs": [
   {
    "cat": "choice",
    "q": "—Good morning, Helen!\n—___",
    "options": [
     "Good morning!",
     "Good night!",
     "Goodbye!",
     "Thank you!"
    ],
    "answer": 0,
    "explain": "别人说 Good morning! 时，回答同样用 Good morning!。Good night! 用于晚上道别。"
   },
   {
    "cat": "choice",
    "q": "—Nice to meet you.\n—___",
    "options": [
     "Nice to meet you too.",
     "I'm fine, thank you.",
     "Yes, I am.",
     "Goodbye."
    ],
    "answer": 0,
    "explain": "回答 Nice to meet you. 用 Nice to meet you too.，too 意为“也”。"
   },
   {
    "cat": "choice",
    "q": "—How are you?\n—___",
    "options": [
     "I'm fine, thank you.",
     "I'm Emma.",
     "Nice to meet you.",
     "My name is Emma."
    ],
    "answer": 0,
    "explain": "How are you? 询问对方近况，常用 I'm fine, thank you. 或 I'm great, thanks. 回答。"
   },
   {
    "cat": "choice",
    "q": "—___ do you spell your name?\n—E-M-M-A, Emma.",
    "options": [
     "How",
     "What",
     "Who",
     "Where"
    ],
    "answer": 0,
    "explain": "询问“怎样拼写”用 How do you spell...?"
   },
   {
    "cat": "choice",
    "q": "My name ___ Teng Fei.",
    "options": [
     "is",
     "am",
     "are",
     "be"
    ],
    "answer": 0,
    "explain": "主语 My name 是单数，be 动词用 is。"
   },
   {
    "cat": "choice",
    "q": "I ___ fine, thank you.",
    "options": [
     "am",
     "is",
     "are",
     "be"
    ],
    "answer": 0,
    "explain": "主语是 I，be 动词用 am：I am = I'm。"
   },
   {
    "cat": "choice",
    "q": "—What's ___ name?\n—My name is Emma.",
    "options": [
     "your",
     "you",
     "my",
     "I"
    ],
    "answer": 0,
    "explain": "问对方的名字用形容词性物主代词 your，后接名词 name。"
   },
   {
    "cat": "choice",
    "q": "Let's ___ to class.",
    "options": [
     "go",
     "goes",
     "going",
     "to go"
    ],
    "answer": 0,
    "explain": "Let's + 动词原形，表示“我们……吧”。"
   },
   {
    "cat": "form",
    "stem": "I ___ (be) Wang Yaming.",
    "blanks": [
     [
      "am"
     ]
    ],
    "explain": "主语是 I，be 动词用 am。"
   },
   {
    "cat": "form",
    "stem": "You can call ___ (I) Emma.",
    "blanks": [
     [
      "me"
     ]
    ],
    "explain": "call sb. + 名字，动词 call 后要用宾格 me。"
   },
   {
    "cat": "form",
    "stem": "___ (I) name is Emma Miller.",
    "blanks": [
     [
      "my"
     ]
    ],
    "explain": "修饰名词 name 要用形容词性物主代词 my，意为“我的”。"
   },
   {
    "cat": "form",
    "stem": "—How are you?\n—I'm great, ___ (thank).",
    "blanks": [
     [
      "thanks",
      "thank you"
     ]
    ],
    "explain": "I'm great, thanks. 中 thanks 是 thank you 的口语形式。"
   },
   {
    "cat": "transform",
    "q": "I am fine.（对 fine 提问）",
    "stem": "___ ___ you?",
    "blanks": [
     [
      "how"
     ],
     [
      "are"
     ]
    ],
    "explain": "对身体或近况（fine）提问用 How are you?；I am 变为 you are，提问时 are 放在主语前。"
   },
   {
    "cat": "transform",
    "q": "My name is Emma.（对 Emma 提问）",
    "stem": "___ your name?",
    "blanks": [
     [
      "what's",
      "what is"
     ]
    ],
    "explain": "对名字提问用 What's (What is) your name?；注意 my 要变成 your。"
   },
   {
    "cat": "error",
    "sentence": "[Nice] to [meet] you [to], [Mr] Smith.",
    "answer": 2,
    "fix": "to → too",
    "explain": "表示“也”要用 too，Nice to meet you too.。"
   }
  ]
 },
 "s2": {
  "topic": "What colour is / are...?；it 与 they；方位介词 in / on / under；can't；祈使句与否定祈使句",
  "qs": [
   {
    "cat": "choice",
    "q": "—What colour ___ your cap?\n—It's red.",
    "options": [
     "is",
     "are",
     "am",
     "be"
    ],
    "answer": 0,
    "explain": "主语 your cap 是单数，用 What colour is...?"
   },
   {
    "cat": "choice",
    "q": "—What colour are your new glasses?\n—___ brown.",
    "options": [
     "They're",
     "It's",
     "Its",
     "They"
    ],
    "answer": 0,
    "explain": "glasses 作“眼镜”时是复数，用 they 指代：They're = They are。"
   },
   {
    "cat": "choice",
    "q": "—Is it in your schoolbag?\n—No, it ___.",
    "options": [
     "isn't",
     "is",
     "aren't",
     "doesn't"
    ],
    "answer": 0,
    "explain": "用 Is it...? 提问，否定回答用 No, it isn't.。"
   },
   {
    "cat": "choice",
    "q": "“在……下面”用英语表示是 ___。",
    "options": [
     "under",
     "on",
     "in",
     "behind"
    ],
    "answer": 0,
    "explain": "under 在……下面；on 在……上面；in 在……里面；behind 在……后面。"
   },
   {
    "cat": "choice",
    "q": "___ get up too late!",
    "options": [
     "Don't",
     "Not",
     "No",
     "Doesn't"
    ],
    "answer": 0,
    "explain": "否定祈使句用 Don't + 动词原形。"
   },
   {
    "cat": "choice",
    "q": "I can't ___ my new cap.",
    "options": [
     "find",
     "finds",
     "finding",
     "to find"
    ],
    "answer": 0,
    "explain": "can't (cannot) 后接动词原形。"
   },
   {
    "cat": "choice",
    "q": "—Thank you, Emma!\n—___",
    "options": [
     "You're welcome.",
     "Yes, please.",
     "That's right.",
     "Sorry."
    ],
    "answer": 0,
    "explain": "回答别人的感谢用 You're welcome.（不客气）。"
   },
   {
    "cat": "choice",
    "q": "You need to keep your room ___.",
    "options": [
     "tidy",
     "tidily",
     "tidies",
     "to tidy"
    ],
    "answer": 0,
    "explain": "keep sth. + 形容词，表示“使某物保持……状态”，tidy 是形容词“整洁的”。"
   },
   {
    "cat": "form",
    "stem": "Do you see ___ (they), Emma?",
    "blanks": [
     [
      "them"
     ]
    ],
    "explain": "see 后面作宾语要用宾格，they 的宾格是 them。"
   },
   {
    "cat": "form",
    "stem": "My glasses ___ (be) on the desk.",
    "blanks": [
     [
      "are"
     ]
    ],
    "explain": "glasses 是复数，be 动词用 are。"
   },
   {
    "cat": "form",
    "stem": "We can ___ (fly) my kite.",
    "blanks": [
     [
      "fly"
     ]
    ],
    "explain": "情态动词 can 后接动词原形。"
   },
   {
    "cat": "form",
    "stem": "So ___ (not say) no.",
    "blanks": [
     [
      "don't say",
      "do not say"
     ]
    ],
    "explain": "否定祈使句：Don't + 动词原形。"
   },
   {
    "cat": "transform",
    "q": "It's in the schoolbag.（对 in the schoolbag 提问）",
    "stem": "___ ___ it?",
    "blanks": [
     [
      "where"
     ],
     [
      "is"
     ]
    ],
    "explain": "对地点提问用 Where is...? 意为“……在哪里”。"
   },
   {
    "cat": "transform",
    "q": "The pencil is blue.（对 blue 提问）",
    "stem": "What ___ is the pencil?",
    "blanks": [
     [
      "colour",
      "color"
     ]
    ],
    "explain": "对颜色提问用 What colour is...?"
   },
   {
    "cat": "error",
    "sentence": "[What colour] [is] [your] [glasses]?",
    "answer": 1,
    "fix": "is → are",
    "explain": "glasses 作“眼镜”时是复数，be 动词用 are。"
   }
  ]
 },
 "s3": {
  "topic": "名词复数（规则与不规则）；名词所有格 's；How many + 复数名词；have / has；Let me / Let's",
  "qs": [
   {
    "cat": "choice",
    "q": "—How many ducks ___ your uncle have?\n—Ten.",
    "options": [
     "does",
     "do",
     "is",
     "are"
    ],
    "answer": 0,
    "explain": "主语 your uncle 是第三人称单数，句中有实义动词 have，疑问句借助 does。"
   },
   {
    "cat": "choice",
    "q": "There are many ___ on the farm.",
    "options": [
     "sheep",
     "sheeps",
     "a sheep",
     "sheepes"
    ],
    "answer": 0,
    "explain": "sheep 单复数同形，复数仍是 sheep。"
   },
   {
    "cat": "choice",
    "q": "This is ___ farm.",
    "options": [
     "my uncle's",
     "my uncles",
     "my uncle",
     "my uncles'"
    ],
    "answer": 0,
    "explain": "表示“我叔叔的”用名词所有格 my uncle's。"
   },
   {
    "cat": "choice",
    "q": "Let me ___.",
    "options": [
     "count",
     "counts",
     "counting",
     "to count"
    ],
    "answer": 0,
    "explain": "Let me + 动词原形，表示“让我来……”。"
   },
   {
    "cat": "choice",
    "q": "He has pigs, horses ___ chickens.",
    "options": [
     "and",
     "or",
     "but",
     "so"
    ],
    "answer": 0,
    "explain": "列举几样东西时，最后一项前用 and 连接。"
   },
   {
    "cat": "choice",
    "q": "Another ___ is behind the big tree.",
    "options": [
     "duck",
     "ducks",
     "the duck",
     "a duck"
    ],
    "answer": 0,
    "explain": "another 后接可数名词单数，不能再加冠词。"
   },
   {
    "cat": "choice",
    "q": "—Do you like my uncle's farm?\n—Yes, I ___. It's beautiful.",
    "options": [
     "do",
     "am",
     "like",
     "does"
    ],
    "answer": 0,
    "explain": "用 Do you...? 提问，肯定回答用 Yes, I do.。"
   },
   {
    "cat": "form",
    "stem": "I can see many ___ (horse) and ___ (cow).",
    "blanks": [
     [
      "horses"
     ],
     [
      "cows"
     ]
    ],
    "explain": "many 后接可数名词复数，一般直接加 -s。"
   },
   {
    "cat": "form",
    "stem": "How many ___ (box) do you have?",
    "blanks": [
     [
      "boxes"
     ]
    ],
    "explain": "以 x 结尾的名词，复数加 -es：box → boxes。"
   },
   {
    "cat": "form",
    "stem": "My uncle ___ (have) a big farm.",
    "blanks": [
     [
      "has"
     ]
    ],
    "explain": "主语 My uncle 是第三人称单数，have 要变为 has。"
   },
   {
    "cat": "form",
    "stem": "Look at those ___ (child) on the grass.",
    "blanks": [
     [
      "children"
     ]
    ],
    "explain": "child 的复数是不规则变化 children。"
   },
   {
    "cat": "form",
    "stem": "Let's ___ (go) to the lake.",
    "blanks": [
     [
      "go"
     ]
    ],
    "explain": "Let's + 动词原形。"
   },
   {
    "cat": "transform",
    "q": "I have five pigs.（对 five 提问）",
    "stem": "How ___ pigs ___ you have?",
    "blanks": [
     [
      "many"
     ],
     [
      "do"
     ]
    ],
    "explain": "对可数名词的数量提问用 How many + 复数名词 + do / does + 主语 + 动词原形?"
   },
   {
    "cat": "transform",
    "q": "That is my uncle's house.（改为一般疑问句）",
    "stem": "___ ___ your uncle's house?",
    "blanks": [
     [
      "is"
     ],
     [
      "that"
     ]
    ],
    "explain": "含 be 动词的句子改一般疑问句，把 is 提到句首；my 要改为 your。"
   },
   {
    "cat": "error",
    "sentence": "[How many] [duck] [does] he [have]?",
    "answer": 1,
    "fix": "duck → ducks",
    "explain": "How many 后面要接可数名词复数。"
   }
  ]
 },
 "1": {
  "topic": "be 动词；人称代词与形容词性物主代词；be from；Wh- 疑问句（What / Who / Where / How old）；一般现在时第三人称单数",
  "qs": [
   {
    "cat": "choice",
    "q": "He ___ from the US.",
    "options": [
     "is",
     "am",
     "are",
     "be"
    ],
    "answer": 0,
    "explain": "主语 He 是第三人称单数，be 动词用 is；be from 意为“来自”。"
   },
   {
    "cat": "choice",
    "q": "—What class ___ you in?\n—I'm in Class 1.",
    "options": [
     "are",
     "is",
     "am",
     "do"
    ],
    "answer": 0,
    "explain": "主语 you 后面的 be 动词用 are。"
   },
   {
    "cat": "choice",
    "q": "This is ___ English teacher, Mr Smith.",
    "options": [
     "our",
     "we",
     "us",
     "ours"
    ],
    "answer": 0,
    "explain": "修饰名词 English teacher 要用形容词性物主代词 our。"
   },
   {
    "cat": "choice",
    "q": "Peter is my new friend. ___ is from the UK.",
    "options": [
     "He",
     "His",
     "Him",
     "She"
    ],
    "answer": 0,
    "explain": "Peter 是男生，作主语用主格 He。"
   },
   {
    "cat": "choice",
    "q": "—___ is your class teacher?\n—Ms Gao.",
    "options": [
     "Who",
     "What",
     "Where",
     "How"
    ],
    "answer": 0,
    "explain": "问“是谁”用 Who。"
   },
   {
    "cat": "choice",
    "q": "Coco even ___ some Chinese!",
    "options": [
     "speaks",
     "speak",
     "speaking",
     "to speak"
    ],
    "answer": 0,
    "explain": "主语 Coco 是第三人称单数，一般现在时谓语动词加 -s。"
   },
   {
    "cat": "choice",
    "q": "I often play tennis ___ my friends after school.",
    "options": [
     "with",
     "and",
     "for",
     "to"
    ],
    "answer": 0,
    "explain": "with my friends 意为“和我的朋友们一起”。"
   },
   {
    "cat": "choice",
    "q": "Would you like ___ my friend?",
    "options": [
     "to be",
     "be",
     "being",
     "is"
    ],
    "answer": 0,
    "explain": "Would you like to do sth.? 是礼貌的邀请。"
   },
   {
    "cat": "form",
    "stem": "Hui is ___ (she) first name.",
    "blanks": [
     [
      "her"
     ]
    ],
    "explain": "修饰名词 first name 用形容词性物主代词 her。"
   },
   {
    "cat": "form",
    "stem": "Peter ___ (live) in Beijing with his parents.",
    "blanks": [
     [
      "lives"
     ]
    ],
    "explain": "主语 Peter 是第三人称单数，live 加 -s。"
   },
   {
    "cat": "form",
    "stem": "I'm 13 ___ (year) old.",
    "blanks": [
     [
      "years"
     ]
    ],
    "explain": "13 大于 1，year 要用复数 years。"
   },
   {
    "cat": "form",
    "stem": "Do you want ___ (make) new friends?",
    "blanks": [
     [
      "to make"
     ]
    ],
    "explain": "want to do sth. 意为“想要做某事”。"
   },
   {
    "cat": "form",
    "stem": "It's important ___ (get) people's names right.",
    "blanks": [
     [
      "to get"
     ]
    ],
    "explain": "It's + 形容词 + to do sth.，it 是形式主语。"
   },
   {
    "cat": "transform",
    "q": "I'm from London.（对 London 提问）",
    "stem": "___ ___ you from?",
    "blanks": [
     [
      "where"
     ],
     [
      "are"
     ]
    ],
    "explain": "对来自的地点提问用 Where are you from?"
   },
   {
    "cat": "transform",
    "q": "He is 14 years old.（对 14 years old 提问）",
    "stem": "How ___ ___ he?",
    "blanks": [
     [
      "old"
     ],
     [
      "is"
     ]
    ],
    "explain": "对年龄提问用 How old is / are...?"
   },
   {
    "cat": "error",
    "sentence": "[My] friend [Peter] [come] from [the UK].",
    "answer": 2,
    "fix": "come → comes",
    "explain": "主语 My friend Peter 是第三人称单数，一般现在时谓语用 comes。"
   }
  ]
 },
 "2": {
  "topic": "Whose 问物品归属；名词所有格；this / that / these / those；play the + 乐器、play + 球类；一般现在时第三人称单数",
  "qs": [
   {
    "cat": "choice",
    "q": "—___ are these ping-pong bats?\n—They're my grandpa's.",
    "options": [
     "Whose",
     "Who",
     "What",
     "Where"
    ],
    "answer": 0,
    "explain": "问物品属于谁用 Whose。"
   },
   {
    "cat": "choice",
    "q": "—Whose fishing rod is this?\n—It's ___.",
    "options": [
     "my father's",
     "my fathers",
     "my father",
     "my fathers'"
    ],
    "answer": 0,
    "explain": "表示“我爸爸的”用名词所有格 my father's，后面省略了 fishing rod。"
   },
   {
    "cat": "choice",
    "q": "___ are my grandparents, Jack and Sarah.",
    "options": [
     "These",
     "This",
     "That",
     "It"
    ],
    "answer": 0,
    "explain": "be 动词是 are，后面是复数名词，用 these。"
   },
   {
    "cat": "choice",
    "q": "My mum can play ___ piano really well.",
    "options": [
     "the",
     "a",
     "an",
     "/"
    ],
    "answer": 0,
    "explain": "play + 乐器时，乐器名词前要加 the。"
   },
   {
    "cat": "choice",
    "q": "Dad often plays ___ tennis with me.",
    "options": [
     "/",
     "the",
     "a",
     "an"
    ],
    "answer": 0,
    "explain": "play + 球类运动时，球类名词前不加冠词（“/”表示不填）。"
   },
   {
    "cat": "choice",
    "q": "My grandpa ___ sport.",
    "options": [
     "loves",
     "love",
     "loving",
     "to love"
    ],
    "answer": 0,
    "explain": "主语 My grandpa 是第三人称单数，一般现在时谓语动词加 -s。"
   },
   {
    "cat": "choice",
    "q": "The black bat is mine, and the red ___ is my grandpa's.",
    "options": [
     "one",
     "it",
     "ones",
     "that"
    ],
    "answer": 0,
    "explain": "用 one 代替前面提到的同类单数名词 bat。"
   },
   {
    "cat": "choice",
    "q": "She always reads ___ a story at night.",
    "options": [
     "me",
     "I",
     "my",
     "mine"
    ],
    "answer": 0,
    "explain": "read sb. sth. 双宾语结构，动词后用宾格 me。"
   },
   {
    "cat": "form",
    "stem": "Sam ___ (like) chess very much.",
    "blanks": [
     [
      "likes"
     ]
    ],
    "explain": "主语 Sam 是第三人称单数，like 加 -s。"
   },
   {
    "cat": "form",
    "stem": "He spends a lot of time ___ (fish).",
    "blanks": [
     [
      "fishing"
     ]
    ],
    "explain": "spend time doing sth. 意为“花时间做某事”。"
   },
   {
    "cat": "form",
    "stem": "They're my ___ (dad) parents.",
    "blanks": [
     [
      "dad's"
     ]
    ],
    "explain": "表示“我爸爸的”用名词所有格 dad's。"
   },
   {
    "cat": "form",
    "stem": "Those are ___ (she) books.",
    "blanks": [
     [
      "her"
     ]
    ],
    "explain": "修饰名词 books 用形容词性物主代词 her。"
   },
   {
    "cat": "transform",
    "q": "This is my cousin's photo.（改为复数句）",
    "stem": "___ are my cousin's ___.",
    "blanks": [
     [
      "these"
     ],
     [
      "photos"
     ]
    ],
    "explain": "this 的复数是 these，photo 的复数是 photos，is 变为 are。"
   },
   {
    "cat": "transform",
    "q": "That is Lily's hat.（对 Lily's 提问）",
    "stem": "___ hat is that?",
    "blanks": [
     [
      "whose"
     ]
    ],
    "explain": "对物品主人提问用 Whose。"
   },
   {
    "cat": "error",
    "sentence": "[My] grandparents [has] [a dog] [named] Max.",
    "answer": 1,
    "fix": "has → have",
    "explain": "主语 My grandparents 是复数，谓语用 have。"
   }
  ]
 },
 "3": {
  "topic": "There is / There are；方位介词 in front of / next to / behind / in the middle of；What's... like?；复数名词所有格",
  "qs": [
   {
    "cat": "choice",
    "q": "There ___ 40 desks in our classroom.",
    "options": [
     "are",
     "is",
     "am",
     "be"
    ],
    "answer": 0,
    "explain": "There be 句型中 be 与后面的名词一致，40 desks 是复数，用 are。"
   },
   {
    "cat": "choice",
    "q": "There ___ a smart whiteboard next to the blackboard.",
    "options": [
     "is",
     "are",
     "am",
     "have"
    ],
    "answer": 0,
    "explain": "a smart whiteboard 是单数，用 There is。"
   },
   {
    "cat": "choice",
    "q": "—Are there any lockers in the classroom?\n—No, there ___.",
    "options": [
     "aren't",
     "isn't",
     "don't",
     "are"
    ],
    "answer": 0,
    "explain": "用 Are there...? 提问，否定回答用 No, there aren't.。"
   },
   {
    "cat": "choice",
    "q": "The teacher's desk is ___ the blackboard.",
    "options": [
     "in front of",
     "on front of",
     "front of",
     "in front"
    ],
    "answer": 0,
    "explain": "in front of 是固定短语，意为“在……前面”。"
   },
   {
    "cat": "choice",
    "q": "“在……旁边”用英语表示是 ___。",
    "options": [
     "next to",
     "behind",
     "in front of",
     "in the middle of"
    ],
    "answer": 0,
    "explain": "next to 在……旁边；behind 在……后面；in the middle of 在……中间。"
   },
   {
    "cat": "choice",
    "q": "This is the ___ reading room. All the students can read books here.",
    "options": [
     "students'",
     "student's",
     "students",
     "student"
    ],
    "answer": 0,
    "explain": "这是全体学生的阅览室，用复数名词所有格：以 s 结尾的复数名词只加 '。"
   },
   {
    "cat": "choice",
    "q": "—What's your new classroom ___?\n—It's large and bright.",
    "options": [
     "like",
     "look",
     "about",
     "for"
    ],
    "answer": 0,
    "explain": "What's... like? 用来询问人或事物是什么样子。"
   },
   {
    "cat": "choice",
    "q": "Every Monday we ___ the flag.",
    "options": [
     "raise",
     "raises",
     "raising",
     "to raise"
    ],
    "answer": 0,
    "explain": "主语 we 是复数，一般现在时谓语用动词原形。"
   },
   {
    "cat": "form",
    "stem": "There ___ (be) a lot of books on the shelf.",
    "blanks": [
     [
      "are"
     ]
    ],
    "explain": "a lot of books 是复数，用 are。"
   },
   {
    "cat": "form",
    "stem": "There ___ (not be) any lockers in our classroom.",
    "blanks": [
     [
      "aren't",
      "are not"
     ]
    ],
    "explain": "There be 句型的否定形式是在 be 后加 not。"
   },
   {
    "cat": "form",
    "stem": "Each boat ___ (have) one teacher and one class.",
    "blanks": [
     [
      "has"
     ]
    ],
    "explain": "each + 单数名词作主语，谓语用第三人称单数 has。"
   },
   {
    "cat": "form",
    "stem": "The boat picks ___ (I) up early in the morning.",
    "blanks": [
     [
      "me"
     ]
    ],
    "explain": "pick sb. up 中 sb. 用宾格 me。"
   },
   {
    "cat": "transform",
    "q": "There is a map on the wall.（改为一般疑问句）",
    "stem": "___ ___ a map on the wall?",
    "blanks": [
     [
      "is"
     ],
     [
      "there"
     ]
    ],
    "explain": "There be 句型改一般疑问句，把 is / are 提到 there 前面。"
   },
   {
    "cat": "transform",
    "q": "There are some trees behind the building.（改为否定句）",
    "stem": "There ___ ___ trees behind the building.",
    "blanks": [
     [
      "aren't",
      "are not"
     ],
     [
      "any"
     ]
    ],
    "explain": "否定句在 are 后加 not；some 在否定句中要改为 any。"
   },
   {
    "cat": "error",
    "sentence": "There [is] [two] [computers] [in] our classroom.",
    "answer": 0,
    "fix": "is → are",
    "explain": "two computers 是复数，There be 句型要用 are。"
   }
  ]
 },
 "4": {
  "topic": "一般现在时（like / likes）；Why...? Because...；What's your favourite...?；It's + adj. + to do / for sb.；make / let sb. ...",
  "qs": [
   {
    "cat": "choice",
    "q": "—___ do you like history?\n—Because it's interesting.",
    "options": [
     "Why",
     "What",
     "Who",
     "How"
    ],
    "answer": 0,
    "explain": "答语用 Because 说明原因，问句用 Why 询问原因。"
   },
   {
    "cat": "choice",
    "q": "My favourite subject ___ maths.",
    "options": [
     "is",
     "are",
     "am",
     "be"
    ],
    "answer": 0,
    "explain": "主语 My favourite subject 是单数，be 动词用 is。"
   },
   {
    "cat": "choice",
    "q": "Maths is difficult ___ me.",
    "options": [
     "for",
     "of",
     "at",
     "with"
    ],
    "answer": 0,
    "explain": "be difficult for sb. 意为“对某人来说很难”。"
   },
   {
    "cat": "choice",
    "q": "Can you help me ___ my English?",
    "options": [
     "with",
     "for",
     "to",
     "of"
    ],
    "answer": 0,
    "explain": "help sb. with sth. 意为“在某方面帮助某人”。"
   },
   {
    "cat": "choice",
    "q": "Music always makes me ___.",
    "options": [
     "happy",
     "happily",
     "to happy",
     "happiness"
    ],
    "answer": 0,
    "explain": "make sb. + 形容词，表示“使某人……”。"
   },
   {
    "cat": "choice",
    "q": "Mr Black lets us ___ all kinds of instruments.",
    "options": [
     "play",
     "to play",
     "playing",
     "plays"
    ],
    "answer": 0,
    "explain": "let sb. do sth.，let 后接不带 to 的动词原形。"
   },
   {
    "cat": "choice",
    "q": "It's interesting ___ about the past.",
    "options": [
     "to learn",
     "learn",
     "learning",
     "learns"
    ],
    "answer": 0,
    "explain": "It's + 形容词 + to do sth.，it 是形式主语，真正的主语是不定式。"
   },
   {
    "cat": "choice",
    "q": "I'm good ___ numbers, so I like maths.",
    "options": [
     "with",
     "for",
     "to",
     "in"
    ],
    "answer": 0,
    "explain": "be good with 意为“善于应付……”。"
   },
   {
    "cat": "form",
    "stem": "Lucy ___ (like) English very much.",
    "blanks": [
     [
      "likes"
     ]
    ],
    "explain": "主语 Lucy 是第三人称单数，like 加 -s。"
   },
   {
    "cat": "form",
    "stem": "We learn how ___ (work) out maths problems.",
    "blanks": [
     [
      "to work"
     ]
    ],
    "explain": "how to do sth. 意为“如何做某事”。"
   },
   {
    "cat": "form",
    "stem": "I want ___ (be) a singer in the future.",
    "blanks": [
     [
      "to be"
     ]
    ],
    "explain": "want to be... 意为“想成为……”。"
   },
   {
    "cat": "form",
    "stem": "Yoga helps you ___ (sleep) better.",
    "blanks": [
     [
      "sleep",
      "to sleep"
     ]
    ],
    "explain": "help sb. (to) do sth.，to 可以省略。"
   },
   {
    "cat": "transform",
    "q": "My favourite subject is science.（对 science 提问）",
    "stem": "___ ___ your favourite subject?",
    "blanks": [
     [
      "what"
     ],
     [
      "is"
     ]
    ],
    "explain": "对“最喜欢的科目”提问用 What is your favourite subject?"
   },
   {
    "cat": "transform",
    "q": "Tom likes PE.（改为否定句）",
    "stem": "Tom ___ ___ PE.",
    "blanks": [
     [
      "doesn't",
      "does not"
     ],
     [
      "like"
     ]
    ],
    "explain": "主语是第三人称单数，否定句用 doesn't + 动词原形，likes 还原为 like。"
   },
   {
    "cat": "error",
    "sentence": "[Why] [do] you [likes] [it]?",
    "answer": 2,
    "fix": "likes → like",
    "explain": "助动词 do 后面用动词原形 like。"
   }
  ]
 },
 "5": {
  "topic": "情态动词 can（肯定、否定、疑问及回答）；play the + 乐器；want to do；副词 well 与形容词 good；时间介词 at / on",
  "qs": [
   {
    "cat": "choice",
    "q": "I can ___ the guitar.",
    "options": [
     "play",
     "plays",
     "playing",
     "to play"
    ],
    "answer": 0,
    "explain": "情态动词 can 后接动词原形。"
   },
   {
    "cat": "choice",
    "q": "—Can you sing?\n—Yes, I ___.",
    "options": [
     "can",
     "do",
     "am",
     "sing"
    ],
    "answer": 0,
    "explain": "用 Can you...? 提问，肯定回答用 Yes, I can.。"
   },
   {
    "cat": "choice",
    "q": "Emma can sing very ___.",
    "options": [
     "well",
     "good",
     "nice",
     "fine"
    ],
    "answer": 0,
    "explain": "修饰动词 sing 要用副词 well；good、nice、fine 都是形容词。"
   },
   {
    "cat": "choice",
    "q": "—What club do you want ___?\n—The chess club.",
    "options": [
     "to join",
     "join",
     "joining",
     "joins"
    ],
    "answer": 0,
    "explain": "want to do sth. 意为“想要做某事”。"
   },
   {
    "cat": "choice",
    "q": "I can't play ___ musical instruments.",
    "options": [
     "any",
     "some",
     "a",
     "an"
    ],
    "answer": 0,
    "explain": "否定句中表示“任何”用 any，后接复数名词。"
   },
   {
    "cat": "choice",
    "q": "Join us in Room 303 ___ 4:30 p.m. ___ Wednesdays.",
    "options": [
     "at; on",
     "on; at",
     "in; on",
     "at; in"
    ],
    "answer": 0,
    "explain": "具体钟点前用 at，星期前用 on。"
   },
   {
    "cat": "choice",
    "q": "Books can make you ___.",
    "options": [
     "think",
     "to think",
     "thinking",
     "thinks"
    ],
    "answer": 0,
    "explain": "make sb. do sth.，make 后接不带 to 的动词原形。"
   },
   {
    "cat": "choice",
    "q": "Do you like ___?",
    "options": [
     "reading",
     "read",
     "reads",
     "to reading"
    ],
    "answer": 0,
    "explain": "like doing sth. 意为“喜欢做某事”。"
   },
   {
    "cat": "form",
    "stem": "She can ___ (dance) well.",
    "blanks": [
     [
      "dance"
     ]
    ],
    "explain": "can 后接动词原形，主语是 she 也不加 -s。"
   },
   {
    "cat": "form",
    "stem": "Can you ___ (play) the drums?",
    "blanks": [
     [
      "play"
     ]
    ],
    "explain": "Can you + 动词原形...?"
   },
   {
    "cat": "form",
    "stem": "Now I'm brave enough ___ (talk) in front of many people.",
    "blanks": [
     [
      "to talk"
     ]
    ],
    "explain": "形容词 + enough to do sth. 意为“足够……可以做某事”。"
   },
   {
    "cat": "form",
    "stem": "Come ___ (hike) with us every Sunday!",
    "blanks": [
     [
      "hiking"
     ]
    ],
    "explain": "come hiking 意为“来远足”，go / come + doing 表示去 / 来做某项活动。"
   },
   {
    "cat": "transform",
    "q": "He can play chess.（改为一般疑问句）",
    "stem": "___ he ___ chess?",
    "blanks": [
     [
      "can"
     ],
     [
      "play"
     ]
    ],
    "explain": "含 can 的句子改一般疑问句，把 can 提到主语前面。"
   },
   {
    "cat": "transform",
    "q": "I can play the violin.（改为否定句）",
    "stem": "I ___ ___ the violin.",
    "blanks": [
     [
      "can't",
      "cannot",
      "can not"
     ],
     [
      "play"
     ]
    ],
    "explain": "含 can 的句子改否定句，在 can 后加 not，缩写为 can't。"
   },
   {
    "cat": "error",
    "sentence": "My brother [can] [plays] [the] [piano] well.",
    "answer": 1,
    "fix": "plays → play",
    "explain": "情态动词 can 后接动词原形 play。"
   }
  ]
 },
 "6": {
  "topic": "时间的表达（past / to / half / a quarter）；What time / When 提问；频度副词的位置；一般现在时第三人称单数",
  "qs": [
   {
    "cat": "choice",
    "q": "—What time do you usually get up?\n—___ a quarter to seven.",
    "options": [
     "At",
     "In",
     "On",
     "For"
    ],
    "answer": 0,
    "explain": "具体的钟点前用介词 at。"
   },
   {
    "cat": "choice",
    "q": "“7:30”用英语表达是 ___。",
    "options": [
     "half past seven",
     "half to seven",
     "seven past half",
     "half past eight"
    ],
    "answer": 0,
    "explain": "半点用 half past + 钟点，7:30 = half past seven。"
   },
   {
    "cat": "choice",
    "q": "“6:45”还可以说成 ___。",
    "options": [
     "a quarter to seven",
     "a quarter past six",
     "a quarter to six",
     "half past six"
    ],
    "answer": 0,
    "explain": "6:45 差一刻到七点，用 a quarter to seven。"
   },
   {
    "cat": "choice",
    "q": "“8:10”用英语表达是 ___。",
    "options": [
     "ten past eight",
     "ten to eight",
     "eight past ten",
     "ten to nine"
    ],
    "answer": 0,
    "explain": "分钟数不超过 30 时用“分钟 + past + 钟点”，8:10 = ten past eight。"
   },
   {
    "cat": "choice",
    "q": "He ___ goes to bed at 9:30.",
    "options": [
     "usually",
     "is usually",
     "usual",
     "usually is"
    ],
    "answer": 0,
    "explain": "频度副词 usually 放在实义动词前面，修饰动词用副词，不用形容词 usual。"
   },
   {
    "cat": "choice",
    "q": "—___ do you go home?\n—Around five.",
    "options": [
     "When",
     "Where",
     "Who",
     "Why"
    ],
    "answer": 0,
    "explain": "答语是时间，用 When 提问。"
   },
   {
    "cat": "choice",
    "q": "Lisa ___ her homework after dinner.",
    "options": [
     "does",
     "do",
     "doing",
     "to do"
    ],
    "answer": 0,
    "explain": "主语 Lisa 是第三人称单数，do 变为 does。"
   },
   {
    "cat": "choice",
    "q": "It's time ___ me to go to bed.",
    "options": [
     "for",
     "to",
     "of",
     "with"
    ],
    "answer": 0,
    "explain": "It's time for sb. to do sth. 意为“该某人做某事了”。"
   },
   {
    "cat": "form",
    "stem": "Tom ___ (get) up at 6:30 every day.",
    "blanks": [
     [
      "gets"
     ]
    ],
    "explain": "主语 Tom 是第三人称单数，get 加 -s。"
   },
   {
    "cat": "form",
    "stem": "She ___ (go) to school at ten to eight.",
    "blanks": [
     [
      "goes"
     ]
    ],
    "explain": "以 o 结尾的动词，第三人称单数加 -es：go → goes。"
   },
   {
    "cat": "form",
    "stem": "He ___ (watch) TV after dinner.",
    "blanks": [
     [
      "watches"
     ]
    ],
    "explain": "以 ch 结尾的动词，第三人称单数加 -es：watch → watches。"
   },
   {
    "cat": "form",
    "stem": "My father ___ (not have) breakfast at home.",
    "blanks": [
     [
      "doesn't have",
      "does not have"
     ]
    ],
    "explain": "主语是第三人称单数，否定用 doesn't + 动词原形。"
   },
   {
    "cat": "transform",
    "q": "I go to school at 7:30.（对 at 7:30 提问）",
    "stem": "___ ___ do you go to school?",
    "blanks": [
     [
      "what"
     ],
     [
      "time"
     ]
    ],
    "explain": "对具体钟点提问用 What time。"
   },
   {
    "cat": "transform",
    "q": "She gets up at six.（改为一般疑问句）",
    "stem": "___ she ___ up at six?",
    "blanks": [
     [
      "does"
     ],
     [
      "get"
     ]
    ],
    "explain": "主语是第三人称单数，一般疑问句借助 Does，gets 还原为 get。"
   },
   {
    "cat": "error",
    "sentence": "He [often] [play] basketball [after] [school].",
    "answer": 1,
    "fix": "play → plays",
    "explain": "主语 He 是第三人称单数，一般现在时谓语用 plays。"
   }
  ]
 },
 "7": {
  "topic": "How much 问价格；How many 问数量；序数词与日期（on + 日期）；名词所有格（共有）；would like to do；How about doing?",
  "qs": [
   {
    "cat": "choice",
    "q": "—How much ___ this birthday cake?\n—It's 85 yuan.",
    "options": [
     "is",
     "are",
     "am",
     "be"
    ],
    "answer": 0,
    "explain": "How much is + 单数名词? 询问价格。"
   },
   {
    "cat": "choice",
    "q": "—How much ___ those oranges?\n—Six yuan a kilo.",
    "options": [
     "are",
     "is",
     "am",
     "be"
    ],
    "answer": 0,
    "explain": "How much are + 复数名词? 询问价格。"
   },
   {
    "cat": "choice",
    "q": "My birthday is ___ 13th June.",
    "options": [
     "on",
     "in",
     "at",
     "for"
    ],
    "answer": 0,
    "explain": "具体的某一天前用介词 on。"
   },
   {
    "cat": "choice",
    "q": "It's Ella and ___ birthday soon.",
    "options": [
     "Emma's",
     "Emma",
     "Emmas'",
     "Emma's'"
    ],
    "answer": 0,
    "explain": "两人共同的生日，只在最后一个名字后加 's：Ella and Emma's birthday。"
   },
   {
    "cat": "choice",
    "q": "How about ___ a surprise party?",
    "options": [
     "having",
     "have",
     "to have",
     "has"
    ],
    "answer": 0,
    "explain": "How about + 名词 / 动词 -ing 形式? 用于提建议。"
   },
   {
    "cat": "choice",
    "q": "I'd like ___ a small tree for my birthday.",
    "options": [
     "to plant",
     "plant",
     "planting",
     "plants"
    ],
    "answer": 0,
    "explain": "would like to do sth. 意为“想要做某事”。"
   },
   {
    "cat": "choice",
    "q": "—Can I help you?\n—___",
    "options": [
     "Yes, please. I'd like a cake.",
     "No, I can't.",
     "Yes, I can.",
     "You're welcome."
    ],
    "answer": 0,
    "explain": "店员问 Can I help you? 时，顾客常回答 Yes, please. I'd like...。"
   },
   {
    "cat": "choice",
    "q": "序数词 twenty-eighth 的简写是 ___。",
    "options": [
     "28th",
     "28st",
     "28nd",
     "28rd"
    ],
    "answer": 0,
    "explain": "除了 1st、2nd、3rd（以及 21st、22nd、23rd 等）外，序数词简写一般加 th。"
   },
   {
    "cat": "form",
    "stem": "My birthday is on the ___ (one) of May.",
    "blanks": [
     [
      "first"
     ]
    ],
    "explain": "one 的序数词是 first。"
   },
   {
    "cat": "form",
    "stem": "The ___ (twelve) of October is my mother's birthday.",
    "blanks": [
     [
      "twelfth"
     ]
    ],
    "explain": "twelve 的序数词是 twelfth，要把 ve 改为 f 再加 th。"
   },
   {
    "cat": "form",
    "stem": "How many ___ (bottle) of water do you want?",
    "blanks": [
     [
      "bottles"
     ]
    ],
    "explain": "How many 后接可数名词复数。"
   },
   {
    "cat": "form",
    "stem": "Thank you for ___ (bring) joy to the family.",
    "blanks": [
     [
      "bringing"
     ]
    ],
    "explain": "Thank you for doing sth. 感谢对方做了某事。"
   },
   {
    "cat": "form",
    "stem": "I like ___ (take) photos.",
    "blanks": [
     [
      "taking",
      "to take"
     ]
    ],
    "explain": "like doing sth. / like to do sth. 都表示“喜欢做某事”。"
   },
   {
    "cat": "transform",
    "q": "The T-shirt is 50 yuan.（对 50 yuan 提问）",
    "stem": "___ ___ is the T-shirt?",
    "blanks": [
     [
      "how"
     ],
     [
      "much"
     ]
    ],
    "explain": "对价格提问用 How much。"
   },
   {
    "cat": "transform",
    "q": "My birthday is on 1st May.（对 on 1st May 提问）",
    "stem": "___ is your birthday?",
    "blanks": [
     [
      "when"
     ]
    ],
    "explain": "对日期提问用 When。"
   },
   {
    "cat": "error",
    "sentence": "[How much] [is] [the] [apples]?",
    "answer": 1,
    "fix": "is → are",
    "explain": "apples 是复数，询问价格时 be 动词用 are：How much are the apples?"
   }
  ]
 }
});
