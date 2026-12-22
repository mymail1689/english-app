(function(){
  var UNITS = [
  {
    id: 1,
    title: "Unit 1 Happy Holiday",
    status: "ready",
    writing: {
      patterns: [
        { en: "During the holiday, I went to ___ with my family.", cn: "假期里，我和家人去了___。" },
        { en: "We stayed there for ___ days and had a great time.", cn: "我们在那里待了___天，玩得很开心。" },
        { en: "The most exciting part was ___.", cn: "最令人兴奋的部分是___。" },
        { en: "I was surprised to see ___ there.", cn: "我惊讶地在那里看到了___。" },
        { en: "We also tasted ___, which was delicious.", cn: "我们还尝了___，非常好吃。" },
        { en: "On the last day, we ___ before going home.", cn: "最后一天，我们在回家前___。" },
        { en: "Although I was tired, I felt ___.", cn: "虽然我很累，但我感觉___。" },
        { en: "I will never forget this wonderful holiday.", cn: "我永远不会忘记这个美好的假期。" }
      ],
      groupA: [
        {
          title: "A Trip to Yunnan",
          text: "Last summer, my family and I went to Yunnan for our holiday. We stayed there for seven days and had a great time. On the first day, we visited a beautiful old town with narrow streets and colorful houses. The most exciting part was climbing a small mountain to watch the sunset. I was surprised to see so many different flowers growing along the path. We also tasted some local snacks, which was delicious, especially the rice noodles. In the evening, we sat outside and talked about our day while the stars came out one by one. On the last day, we bought some small gifts for our friends before going home. Although I was tired after the long trip, I felt very happy and relaxed. I will never forget this wonderful holiday, and I hope to visit Yunnan again someday.",
          cn: "去年夏天，我和家人去云南度假。我们在那里待了七天，玩得很开心。第一天，我们参观了一个有着狭窄街道和彩色房屋的美丽古镇。最令人兴奋的部分是爬上一座小山去看日落。我惊讶地看到小路两旁长着这么多不同的花。我们还尝了一些当地小吃，非常好吃，尤其是米线。晚上，我们坐在外面，一边聊着这一天的经历，一边看星星一颗颗出现。最后一天，我们在回家前给朋友们买了一些小礼物。虽然经过长途旅行我很累，但我感觉非常开心和放松。我永远不会忘记这个美好的假期，并希望有一天能再去云南。",
          html: "<p>Last summer, my family and I went to Yunnan for our holiday. We stayed there for seven days and had a great time. On the first day, we visited a beautiful old town with narrow streets and colorful houses. <mark data-n=\"1\">The most exciting part was climbing a small mountain to watch the sunset.</mark> I was surprised to see so many different flowers growing along the path. <mark data-n=\"2\">We also tasted some local snacks, which was delicious, especially the rice noodles.</mark> In the evening, we sat outside and talked about our day while the stars came out one by one. On the last day, we bought some small gifts for our friends before going home. <mark data-n=\"3\">Although I was tired after the long trip, I felt very happy and relaxed.</mark> I will never forget this wonderful holiday, and I hope to visit Yunnan again someday.</p>",
          notes: [
        { n: 1, text: "用“The most exciting part was...”主语+表语结构，把动名词短语作表语，描述最精彩的瞬间，比直接说“I liked...”更正式。" },
        { n: 2, text: "用which引导非限制性定语从句补充说明，让句子信息更丰富、更连贯。" },
        { n: 3, text: "用although引导让步状语从句，形成“虽然……但是……”的转折，使情感表达更有层次。" }
          ]
        },
        {
          title: "My Summer Holiday in the Countryside",
          text: "This summer, I spent two weeks at my grandparents' house in the countryside. Not only did I help them pick vegetables, but I also learned how to feed the chickens. As soon as I woke up every morning, I could hear birds singing outside my window. The most exciting part was going fishing with my grandfather by the river. We caught three fish and cooked them for dinner that night. What's more, I tried making mooncakes with my grandmother, although they didn't look very nice at first. In the evening, we often sat in the yard and watched the stars together. I was surprised to see how different life is in the countryside from the city. On the last day, I felt sad to leave, but I promised to visit again next year. This holiday taught me to appreciate simple and quiet life.",
          cn: "今年夏天，我在乡下的祖父母家住了两周。我不仅帮他们摘蔬菜，还学会了怎么喂鸡。每天早上我一醒来，就能听到窗外小鸟歌唱。最令人兴奋的部分是和爷爷去河边钓鱼。我们钓到了三条鱼，当晚就煮来吃了。此外，我还和奶奶一起尝试做月饼，虽然一开始做得不太好看。晚上，我们常常坐在院子里一起看星星。我惊讶地发现乡下的生活和城市生活多么不同。最后一天，我很舍不得离开，但我答应明年再去。这个假期教会了我珍惜简单而安静的生活。",
          html: "<p>This summer, I spent two weeks at my grandparents' house in the countryside. <mark data-n=\"1\">Not only did I help them pick vegetables, but I also learned how to feed the chickens.</mark> <mark data-n=\"2\">As soon as I woke up every morning, I could hear birds singing outside my window.</mark> The most exciting part was going fishing with my grandfather by the river. We caught three fish and cooked them for dinner that night. <mark data-n=\"3\">What's more, I tried making mooncakes with my grandmother, although they didn't look very nice at first.</mark> In the evening, we often sat in the yard and watched the stars together. I was surprised to see how different life is in the countryside from the city. On the last day, I felt sad to leave, but I promised to visit again next year. This holiday taught me to appreciate simple and quiet life.</p>",
          notes: [
        { n: 1, text: "用“not only...but also...”句型，并且not only放句首时主谓部分倒装（did I help），是典型的加分句式。" },
        { n: 2, text: "用as soon as引导时间状语从句，表示“一……就……”，让动作衔接更紧密。" },
        { n: 3, text: "用what's more承接上文进行补充说明，并嵌套although让步状语从句，句子更有层次。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My National Day Holiday",
          en: "During the National Day holiday, I went to Xi'an with my parents. We stayed there for five days. We visited the Terracotta Warriors, and I was amazed by how huge and real they looked. We also walked on the old city wall and rode bikes there, which was great fun. In the evening, we ate some local noodles, and they tasted really good. On the third day, it rained, so we visited a museum instead and learned a lot about history. I bought a small gift for my best friend before coming home. Although the trip was short, I had a fantastic time and took many photos. I will remember this holiday for a long time.",
          cn: "国庆假期，我和父母去了西安。我们在那里待了五天。我们参观了兵马俑，它们的巨大和逼真让我感到惊叹。我们还在古城墙上骑了自行车，非常好玩。晚上，我们吃了当地的面条，味道真的很棒。第三天下雨了，我们便改去参观了一个博物馆，学到了很多历史知识。我在回家前给我最好的朋友买了一个小礼物。虽然这次旅行很短，但我玩得非常开心，拍了很多照片。我会记住这个假期很长时间。"
        },
        {
          title: "A Rainy but Happy Holiday",
          en: "Last winter holiday, it rained almost every day, so my family decided to stay at home. At first, I felt a little bored, but then we found many fun things to do together. My father taught me how to cook fried rice, and it turned out quite tasty. My mother and I made a photo album of our old family pictures. In the afternoon, we played chess and watched a funny movie. Although we couldn't go outside much, I felt closer to my family than before. On the last day, the sun finally came out, so we took a short walk in the park. This simple holiday showed me that happiness doesn't always need a big trip.",
          cn: "去年寒假几乎天天下雨，所以我们一家决定待在家里。一开始我觉得有点无聊，但后来我们一起找到了很多有趣的事情做。爸爸教我做炒饭，味道还挺不错。妈妈和我把家里的老照片做成了一本相册。下午，我们下棋并看了一部有趣的电影。虽然我们不能经常出门，但我感觉和家人比以前更亲近了。最后一天，太阳终于出来了，我们便去公园散了一小会儿步。这个简单的假期让我明白，幸福不一定需要一次盛大的旅行。"
        }
      ]
    },
    vocab: [
      { word: "holiday", pos: "n.", phonetic: "/ˈhɑːlədeɪ/", meaning: "假期", example: "Adam: How was your holiday?", exampleCn: "你的假期怎么样？" },
      { word: "fantastic", pos: "adj.", phonetic: "/fænˈtæstɪk/", meaning: "极好的；了不起的", example: "Peter: It was fantastic.", exampleCn: "棒极了。" },
      { word: "anywhere", pos: "adv.", phonetic: "/ˈeniwer/", meaning: "在任何地方", example: "Adam: Did you go anywhere interesting?", exampleCn: "你去了什么有趣的地方吗？" },
      { word: "special", pos: "adj.", phonetic: "/ˈspeʃl/", meaning: "特别的；特殊的", example: "Adam: Did you eat anything special?", exampleCn: "你吃了什么特别的东西吗？" },
      { word: "town", pos: "n.", phonetic: "/taʊn/", meaning: "城镇；镇", example: "Peter: Yes, we stayed in the old town for a few days, and we enjoyed it very much.", exampleCn: "去了，我们在古城住了几天，玩得非常开心。" },
      { word: "breath", pos: "n.", phonetic: "/breθ/", meaning: "呼吸；气息", example: "Peter: It is! It just took my breath away. We took a lot of great photos there.", exampleCn: "确实美！它简直让我惊叹得透不过气来。我们在那里拍了很多很棒的照片。" },
      { word: "photo", pos: "n.", phonetic: "/ˈfoʊtoʊ/", meaning: "照片", example: "Peter: It is! It just took my breath away. We took a lot of great photos there.", exampleCn: "确实美！它简直让我惊叹得透不过气来。我们在那里拍了很多很棒的照片。" },
      { word: "steamed", pos: "adj.", phonetic: "/stiːmd/", meaning: "蒸的", example: "Peter: Yes, we did! Everything tasted good, especially the steamed chicken soup. What about you? Someone said you went to Beijing.", exampleCn: "吃了！每一样都很好吃，尤其是汽锅鸡。你呢？有人说你去北京了。" },
      { word: "soup", pos: "n.", phonetic: "/suːp/", meaning: "汤", example: "Peter: Yes, we did! Everything tasted good, especially the steamed chicken soup. What about you? Someone said you went to Beijing.", exampleCn: "吃了！每一样都很好吃，尤其是汽锅鸡。你呢？有人说你去北京了。" },
      { word: "relax", pos: "v.", phonetic: "/rɪˈlæks/", meaning: "放松；休息", example: "Adam: No, not this holiday. I did nothing special. I just stayed at home to read, play games, and relax, but it was still fun.", exampleCn: "没有，这个假期没去。我没做什么特别的事，就待在家里读书、玩游戏、放松，但还是很有趣。" },
      { word: "excited", pos: "adj.", phonetic: "/ɪkˈsaɪtɪd/", meaning: "兴奋的；激动的", example: "The weather was fine and everyone felt excited to visit some famous places in Russia.", exampleCn: "天气很好，每个人都很兴奋，要去参观俄罗斯的一些著名地方。" },
      { word: "famous", pos: "adj.", phonetic: "/ˈfeɪməs/", meaning: "著名的", example: "The weather was fine and everyone felt excited to visit some famous places in Russia.", exampleCn: "天气很好，每个人都很兴奋，要去参观俄罗斯的一些著名地方。" },
      { word: "museum", pos: "n.", phonetic: "/mjuˈziːəm/", meaning: "博物馆", example: "In the morning, we went to the Victory Museum.", exampleCn: "上午，我们去了胜利博物馆。" },
      { word: "guide", pos: "n.", phonetic: "/ɡaɪd/", meaning: "导游；向导", example: "As we walked through the halls, the tour guide told us stories about the war.", exampleCn: "当我们走过展厅时，导游给我们讲战争的故事。" },
      { word: "artwork", pos: "n.", phonetic: "/ˈɑːrtwɜːrk/", meaning: "艺术品", example: "In one hall, I saw an artwork with thousands of glass \"tears\" falling down.", exampleCn: "在一个展厅里，我看到一件艺术品，上面有成千上万颗落下的玻璃“眼泪”。" },
      { word: "peace", pos: "n.", phonetic: "/piːs/", meaning: "和平", example: "It reminds us that war is terrible and peace does not come easily.", exampleCn: "它提醒我们，战争是可怕的，和平来之不易。" },
      { word: "sick", pos: "adj.", phonetic: "/sɪk/", meaning: "生病的；不舒服的", example: "But, during dinner, I didn't feel like eating because I felt sick.", exampleCn: "但是晚饭时我不想吃东西，因为我觉得不舒服。" },
      { word: "fresh", pos: "adj.", phonetic: "/freʃ/", meaning: "新鲜的；清新的", example: "It rained last night, so this morning the air was fresh and cool.", exampleCn: "昨晚下雨了，所以今天早上空气清新凉爽。" },
      { word: "accordion", pos: "n.", phonetic: "/əˈkɔːrdiən/", meaning: "手风琴", example: "Later, someone took out his accordion, and soon everyone got together to sing and dance.", exampleCn: "后来，有人拿出手风琴，很快大家都聚在一起唱歌跳舞。" },
      { word: "experience", pos: "n.", phonetic: "/ɪkˈspɪəriəns/", meaning: "经历；体验", example: "It was such a good experience!", exampleCn: "这真是一次非常好的经历！" },
      { word: "cycling", pos: "n.", phonetic: "/ˈsaɪklɪŋ/", meaning: "骑自行车", example: "That summer, I decided to do something cool: cycling from Wuhan to Beijing with some friends from college.", exampleCn: "那年夏天，我决定做一件很酷的事：和几位大学朋友一起骑车从武汉到北京。" },
      { word: "college", pos: "n.", phonetic: "/ˈkɑːlɪdʒ/", meaning: "大学；学院", example: "That summer, I decided to do something cool: cycling from Wuhan to Beijing with some friends from college.", exampleCn: "那年夏天，我决定做一件很酷的事：和几位大学朋友一起骑车从武汉到北京。" },
      { word: "support", pos: "n.", phonetic: "/səˈpɔːrt/", meaning: "支持", example: "My parents were surprised at my idea, but soon they gave me all their support.", exampleCn: "我父母对我的想法感到惊讶，但很快他们就全力支持我。" },
      { word: "worthwhile", pos: "adj.", phonetic: "/ˌwɜːrθˈwaɪl/", meaning: "值得的", example: "It was tiring but worthwhile.", exampleCn: "很累，但值得。" },
      { word: "difficulty", pos: "n.", phonetic: "/ˈdɪfɪkəlti/", meaning: "困难", example: "But there were also difficulties, and sometimes I just wanted to give up.", exampleCn: "但也有不少困难，有时我只想放弃。" },
      { word: "proud", pos: "adj.", phonetic: "/praʊd/", meaning: "自豪的；骄傲的", example: "However, when I finally arrived at Tian'anmen Square, I was so proud of myself.", exampleCn: "然而，当我终于到达天安门广场时，我为自己感到非常自豪。" },
      { word: "scuba dive", pos: "v.", phonetic: "/ˈskuːbə daɪv/", meaning: "水肺潜水", example: "Amanda: My best holiday experience was when I learnt to scuba dive.", exampleCn: "我最棒的一次假期经历是学习水肺潜水。" },
      { word: "ocean", pos: "n.", phonetic: "/ˈoʊʃn/", meaning: "海洋", example: "My family and I went to a town beside the ocean.", exampleCn: "我和家人去了海边的一个小镇。" },
      { word: "coral", pos: "n.", phonetic: "/ˈkɔːrəl/", meaning: "珊瑚", example: "I saw so many colourful fish, amazing sea animals, and fantastic coral everywhere.", exampleCn: "我看到了那么多色彩缤纷的鱼、奇妙的海洋动物，还有随处可见的美丽珊瑚。" },
    ],
    sentences: [
      { en: "Adam: Hi, Peter. How are you?", cn: "嗨，彼得。你好吗？" },
      { en: "Peter: Hi, Adam. I'm fine, thanks.", cn: "嗨，亚当。我很好，谢谢。" },
      { en: "Adam: How was your holiday?", cn: "你的假期怎么样？" },
      { en: "Peter: It was fantastic.", cn: "棒极了。" },
      { en: "Adam: Did you go anywhere interesting?", cn: "你去了什么有趣的地方吗？" },
      { en: "Peter: Yes, I went to Yunnan with my family.", cn: "去了，我和家人去了云南。" },
      { en: "Adam: Wow! That sounds great. Did you go to Lijiang?", cn: "哇！听起来太棒了。你去丽江了吗？" },
      { en: "Peter: Yes, we stayed in the old town for a few days, and we enjoyed it very much.", cn: "去了，我们在古城住了几天，玩得非常开心。" },
      { en: "Adam: Did you visit Yulong Mountain? Everyone says it's beautiful.", cn: "你去玉龙雪山了吗？大家都说它很美。" },
      { en: "Peter: It is! It just took my breath away. We took a lot of great photos there.", cn: "确实美！它简直让我惊叹得透不过气来。我们在那里拍了很多很棒的照片。" },
      { en: "Adam: Did you eat anything special?", cn: "你吃了什么特别的东西吗？" },
      { en: "Peter: Yes, we did! Everything tasted good, especially the steamed chicken soup. What about you? Someone said you went to Beijing.", cn: "吃了！每一样都很好吃，尤其是汽锅鸡。你呢？有人说你去北京了。" },
      { en: "Adam: No, not this holiday. I did nothing special. I just stayed at home to read, play games, and relax, but it was still fun.", cn: "没有，这个假期没去。我没做什么特别的事，就待在家里读书、玩游戏、放松，但还是很有趣。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Happy Holiday</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Hi, Peter. How are you?</b><br>How are you? 用于问候；Hi 是常用的打招呼用语。</li>
          <li><b>How was your holiday?</b><br>was 是 is 的过去式；How was...? 询问过去的情况。</li>
          <li><b>It was fantastic.</b><br>主系表结构；一般过去时表示过去的状态。</li>
          <li><b>Did you go anywhere interesting?</b><br>Did + 主语 + 动词原形 构成一般过去时的一般疑问句；anywhere 用于疑问句，形容词 interesting 后置修饰。</li>
          <li><b>Yes, I went to Yunnan with my family.</b><br>went 是 go 的过去式；with my family 作伴随状语。</li>
          <li><b>Did you go to Lijiang?</b><br>go to + 地点，表示“去某地”；Lijiang 是云南的旅游城市。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>we stayed in the old town for a few days, and we enjoyed it very much</b><br>for + 一段时间表示持续多久；and 连接两个并列分句。</li>
          <li><b>Did you visit Yulong Mountain?</b><br>visit + 地点表示“参观、游览某地”。</li>
          <li><b>Everyone says it's beautiful.</b><br>everyone 作主语，谓语用第三人称单数 says；it's = it is。</li>
          <li><b>It just took my breath away.</b><br>take sb.'s breath away 表示“让某人惊叹不已”；just 表示“简直”。</li>
          <li><b>We took a lot of great photos there.</b><br>take photos 表示“拍照”；there 作地点状语。</li>
          <li><b>Did you eat anything special?</b><br>anything 用于疑问句；形容词 special 后置修饰不定代词 anything。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Everything tasted good, especially the steamed chicken soup.</b><br>everything 作主语，谓语用单数；taste 作系动词后接形容词 good；especially 表示“尤其”。</li>
          <li><b>Someone said you went to Beijing.</b><br>someone 作主语，谓语用单数 said；said 后接宾语从句，从句用陈述语序。</li>
          <li><b>I did nothing special.</b><br>nothing 是不定代词，形容词 special 后置修饰；did 在此是实义动词 do 的过去式。</li>
          <li><b>Today was our first day to visit Moscow.</b><br>the first day to do sth. 表示“做某事的第一天”；一般过去时。</li>
          <li><b>The weather was fine and everyone felt excited to visit some famous places in Russia.</b><br>and 连接两个并列分句；everyone 作主语时谓语用单数；be excited to do sth.。</li>
          <li><b>In the morning, we went to the Victory Museum.</b><br>in the morning 作时间状语；went 是 go 的过去式。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>The Russian people built this museum to remember their fight against the Nazis during World War II.</b><br>to remember... 作目的状语；fight against 表示“与……作战”。</li>
          <li><b>As we walked through the halls, the tour guide told us stories about the war.</b><br>as 引导时间状语从句；tell sb. sth. 是双宾语结构。</li>
          <li><b>In one hall, I saw an artwork with thousands of glass "tears" falling down.</b><br>with + 名词 + 现在分词构成 with 复合结构，表示伴随状态。</li>
          <li><b>It reminds us that war is terrible and peace does not come easily.</b><br>remind sb. that + 从句 表示“提醒某人某事”。</li>
          <li><b>I liked the ice cream there, so I ate a lot of it.</b><br>so 连接结果；a lot of 修饰不可数名词。</li>
          <li><b>But, during dinner, I didn't feel like eating because I felt sick.</b><br>feel like doing sth. 表示“想要做某事”；because 引导原因状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>So now, I just want to get a good night's sleep.</b><br>want to do sth.；get a good night's sleep 是固定表达。</li>
          <li><b>It rained last night, so this morning the air was fresh and cool.</b><br>rain 作动词用过去式 rained；so 连接结果。</li>
          <li><b>We took the Moscow Metro to travel around.</b><br>to travel around 作目的状语。</li>
          <li><b>Sometimes I felt like I was walking inside a palace.</b><br>feel like + 从句 表示“感觉好像……”；was walking 是过去进行时。</li>
          <li><b>We were so happy that we didn't notice the time.</b><br>so + 形容词 + that 从句 引导结果状语从句。</li>
          <li><b>My best holiday experience was two years ago.</b><br>主系表结构；two years ago 作时间状语，与一般过去时连用。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>My family lives in Wuhan, the biggest city in Central China.</b><br>the biggest city in Central China 作 Wuhan 的同位语。</li>
          <li><b>That summer, I decided to do something cool: cycling from Wuhan to Beijing with some friends from college.</b><br>decide to do sth.；冒号后的动名词短语解释 something cool 的内容。</li>
          <li><b>My parents were surprised at my idea, but soon they gave me all their support.</b><br>be surprised at 表示“对……感到惊讶”；but 连接转折分句。</li>
          <li><b>With their help, I made a cycling plan.</b><br>With their help 是介词短语作状语；make a plan 制订计划。</li>
          <li><b>I also learnt a lot from other people's cycling experiences.</b><br>learn from 表示“从……中学到”；a lot 作宾语。</li>
          <li><b>I packed everything I needed and started the trip.</b><br>everything I needed 是定语从句；and 连接两个并列谓语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>The cycling took us almost a month to complete.</b><br>sth. took sb. + 一段时间 + to do sth. 结构。</li>
          <li><b>It was tiring but worthwhile.</b><br>but 连接两个形容词作并列表语。</li>
          <li><b>I met a lot of nice people, and some of them gave me a lot of help along the way.</b><br>some of them 作主语；along the way 表示“沿途”。</li>
          <li><b>But there were also difficulties, and sometimes I just wanted to give up.</b><br>There be 句型的过去式 there were；want to do sth.。</li>
          <li><b>However, when I finally arrived at Tian'anmen Square, I was so proud of myself.</b><br>when 引导时间状语从句；be proud of 表示“为……感到自豪”。</li>
          <li><b>My best holiday experience was when I learnt to scuba dive.</b><br>when 引导表语从句；learn to do sth. 表示“学习做某事”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>At first, I took some classes to learn how to scuba dive safely.</b><br>to learn how to... 作目的状语；how to do sth. 作 learn 的宾语。</li>
          <li><b>While I was diving, another diver pointed, and I realized there was a baby shark near me.</b><br>while 引导时间状语从句，用过去进行时；realize 后接宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>How are you? 你好吗</li>
          <li>How was your holiday? 你的假期怎么样</li>
          <li>go anywhere interesting 去任何有趣的地方</li>
          <li>go to Yunnan 去云南</li>
          <li>stay in the old town 住在古城里</li>
          <li>for a few days 几天</li>
          <li>enjoy it very much 非常喜欢它</li>
          <li>visit Yulong Mountain 游览玉龙雪山</li>
          <li>take my breath away 让我惊叹不已</li>
          <li>take a lot of great photos 拍很多很棒的照片</li>
          <li>eat anything special 吃任何特别的东西</li>
          <li>steamed chicken soup 汽锅鸡</li>
          <li>What about you? 你呢</li>
          <li>stay at home 待在家里</li>
          <li>World War II 第二次世界大战</li>
          <li>walk through the halls 走过展厅</li>
          <li>thousands of 成千上万的</li>
          <li>fall down 落下</li>
          <li>remind sb. that... 提醒某人……</li>
          <li>come easily 轻易得来</li>
          <li>at noon 在中午</li>
          <li>feel like doing sth. 想要做某事</li>
          <li>get a good night's sleep 睡个好觉</li>
          <li>take the Moscow Metro 乘坐莫斯科地铁</li>
          <li>feel like 感觉好像</li>
          <li>get together 聚在一起</li>
          <li>travel around 游览；四处走动</li>
          <li>such a good experience 如此好的一次经历</li>
          <li>two years ago 两年前</li>
          <li>the biggest city in Central China 华中地区最大的城市</li>
          <li>with some friends from college 和几位大学朋友一起</li>
          <li>be surprised at 对……感到惊讶</li>
          <li>with their help 在他们的帮助下</li>
          <li>make a cycling plan 制订骑行计划</li>
          <li>learn from 从……中学到</li>
          <li>take us almost a month 花了我们将近一个月</li>
          <li>be proud of myself 为我自己感到自豪</li>
          <li>give up 放弃</li>
          <li>learn to scuba dive 学习水肺潜水</li>
          <li>beside the ocean 在海边</li>
          <li>in order to 为了</li>
          <li>go scuba diving 去水肺潜水</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Happy Holiday · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Holiday Talk: Adam and Peter",
          sentences: [
            { en: "Adam: Hi, Peter. How are you?", cn: "嗨，彼得。你好吗？" },
            { en: "Peter: Hi, Adam. I'm fine, thanks.", cn: "嗨，亚当。我很好，谢谢。" },
            { en: "Adam: How was your holiday?", cn: "你的假期怎么样？" },
            { en: "Peter: It was fantastic.", cn: "棒极了。" },
            { en: "Adam: Did you go anywhere interesting?", cn: "你去了什么有趣的地方吗？" },
            { en: "Peter: Yes, I went to Yunnan with my family.", cn: "去了，我和家人去了云南。" },
            { en: "Adam: Wow! That sounds great. Did you go to Lijiang?", cn: "哇！听起来太棒了。你去丽江了吗？" },
            { en: "Peter: Yes, we stayed in the old town for a few days, and we enjoyed it very much.", cn: "去了，我们在古城住了几天，玩得非常开心。" },
            { en: "Adam: Did you visit Yulong Mountain? Everyone says it's beautiful.", cn: "你去玉龙雪山了吗？大家都说它很美。" },
            { en: "Peter: It is! It just took my breath away. We took a lot of great photos there.", cn: "确实美！它简直让我惊叹得透不过气来。我们在那里拍了很多很棒的照片。" },
            { en: "Adam: Did you eat anything special?", cn: "你吃了什么特别的东西吗？" },
            { en: "Peter: Yes, we did! Everything tasted good, especially the steamed chicken soup. What about you? Someone said you went to Beijing.", cn: "吃了！每一样都很好吃，尤其是汽锅鸡。你呢？有人说你去北京了。" },
            { en: "Adam: No, not this holiday. I did nothing special. I just stayed at home to read, play games, and relax, but it was still fun.", cn: "没有，这个假期没去。我没做什么特别的事，就待在家里读书、玩游戏、放松，但还是很有趣。" },
          ]
        },
        {
          heading: "Section B 1b · Vincent's Travel Diaries (17–18 July)",
          sentences: [
            { en: "17 July", cn: "7 月 17 日" },
            { en: "Today was our first day to visit Moscow.", cn: "今天是我们游览莫斯科的第一天。" },
            { en: "The weather was fine and everyone felt excited to visit some famous places in Russia.", cn: "天气很好，每个人都很兴奋，要去参观俄罗斯的一些著名地方。" },
            { en: "In the morning, we went to the Victory Museum.", cn: "上午，我们去了胜利博物馆。" },
            { en: "The Russian people built this museum to remember their fight against the Nazis during World War II.", cn: "俄罗斯人民建造这座博物馆，是为了铭记二战期间抗击纳粹的战斗。" },
            { en: "As we walked through the halls, the tour guide told us stories about the war.", cn: "当我们走过展厅时，导游给我们讲战争的故事。" },
            { en: "In one hall, I saw an artwork with thousands of glass \"tears\" falling down.", cn: "在一个展厅里，我看到一件艺术品，上面有成千上万颗落下的玻璃“眼泪”。" },
            { en: "It reminds us that war is terrible and peace does not come easily.", cn: "它提醒我们，战争是可怕的，和平来之不易。" },
            { en: "We should not forget that.", cn: "我们不应该忘记这一点。" },
            { en: "At noon, we had lunch at a restaurant near the park.", cn: "中午，我们在公园附近的一家餐厅吃午饭。" },
            { en: "I liked the ice cream there, so I ate a lot of it.", cn: "我很喜欢那里的冰淇淋，所以吃了很多。" },
            { en: "But, during dinner, I didn't feel like eating because I felt sick.", cn: "但是晚饭时我不想吃东西，因为我觉得不舒服。" },
            { en: "So now, I just want to get a good night's sleep.", cn: "所以现在，我只想好好睡一觉。" },
            { en: "18 July", cn: "7 月 18 日" },
            { en: "It rained last night, so this morning the air was fresh and cool.", cn: "昨晚下雨了，所以今天早上空气清新凉爽。" },
            { en: "I felt much better today.", cn: "我今天感觉好多了。" },
            { en: "We took the Moscow Metro to travel around.", cn: "我们乘坐莫斯科地铁游览。" },
            { en: "The metro stations are really beautiful.", cn: "地铁站真的很漂亮。" },
            { en: "Sometimes I felt like I was walking inside a palace.", cn: "有时我感觉自己好像正走在一座宫殿里。" },
            { en: "After that, we went to Red Square.", cn: "之后，我们去了红场。" },
            { en: "It was fantastic!", cn: "真是太棒了！" },
            { en: "In the afternoon, we arrived at a school and met a group of Russian students.", cn: "下午，我们到了一所学校，遇见了一群俄罗斯学生。" },
            { en: "We played games and soon became friends.", cn: "我们一起玩游戏，很快就成了朋友。" },
            { en: "Later, someone took out his accordion, and soon everyone got together to sing and dance.", cn: "后来，有人拿出手风琴，很快大家都聚在一起唱歌跳舞。" },
            { en: "We were so happy that we didn't notice the time.", cn: "我们太开心了，都没注意到时间。" },
            { en: "It was such a good experience!", cn: "这真是一次非常好的经历！" },
          ]
        },
        {
          heading: "Reading Plus · Holiday Experiences (Lin Tao & Amanda)",
          sentences: [
            { en: "Lin Tao: My best holiday experience was two years ago.", cn: "我最棒的一次假期经历是在两年前。" },
            { en: "My family lives in Wuhan, the biggest city in Central China.", cn: "我家住在武汉——华中地区最大的城市。" },
            { en: "That summer, I decided to do something cool: cycling from Wuhan to Beijing with some friends from college.", cn: "那年夏天，我决定做一件很酷的事：和几位大学朋友一起骑车从武汉到北京。" },
            { en: "My parents were surprised at my idea, but soon they gave me all their support.", cn: "我父母对我的想法感到惊讶，但很快他们就全力支持我。" },
            { en: "With their help, I made a cycling plan.", cn: "在他们的帮助下，我制订了骑行计划。" },
            { en: "I also learnt a lot from other people's cycling experiences.", cn: "我也从别人的骑行经验中学到了很多。" },
            { en: "I packed everything I needed and started the trip.", cn: "我收拾好需要的一切，开始了旅程。" },
            { en: "The cycling took us almost a month to complete.", cn: "这次骑行花了我们将近一个月才完成。" },
            { en: "It was tiring but worthwhile.", cn: "很累，但值得。" },
            { en: "I saw beautiful mountains, forests, and rivers.", cn: "我看到了美丽的山川、森林和河流。" },
            { en: "I met a lot of nice people, and some of them gave me a lot of help along the way.", cn: "我遇到了很多友善的人，其中一些人在路上给了我很多帮助。" },
            { en: "But there were also difficulties, and sometimes I just wanted to give up.", cn: "但也有不少困难，有时我只想放弃。" },
            { en: "However, when I finally arrived at Tian'anmen Square, I was so proud of myself.", cn: "然而，当我终于到达天安门广场时，我为自己感到非常自豪。" },
            { en: "Amanda: My best holiday experience was when I learnt to scuba dive.", cn: "我最棒的一次假期经历是学习水肺潜水。" },
            { en: "My family and I went to a town beside the ocean.", cn: "我和家人去了海边的一个小镇。" },
            { en: "At first, I took some classes to learn how to scuba dive safely.", cn: "起初，我上了几节课，学习如何安全地水肺潜水。" },
            { en: "I practised in a swimming pool for a few days.", cn: "我在游泳池里练习了几天。" },
            { en: "Then, I lived on a boat for a week in order to do scuba diving in the ocean.", cn: "然后，我在一艘船上住了一周，以便在海洋里潜水。" },
            { en: "Every day, I went scuba diving with a guide.", cn: "每天我都跟着向导去潜水。" },
            { en: "I saw so many colourful fish, amazing sea animals, and fantastic coral everywhere.", cn: "我看到了那么多色彩缤纷的鱼、奇妙的海洋动物，还有随处可见的美丽珊瑚。" },
            { en: "While I was diving, another diver pointed, and I realized there was a baby shark near me.", cn: "当我在潜水时，另一名潜水员指了指，我这才发现我附近有一条小鲨鱼。" },
            { en: "It was a stunning experience, and I will never forget it!", cn: "这是一次令人震撼的经历，我永远不会忘记！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Where did Peter go for his holiday?",
        options: ["To Beijing.", "To Yunnan.", "To Shanghai.", "To Hainan."],
        answer: 1,
        explain: "原文 Peter: Yes, I went to Yunnan with my family. 可知彼得假期去了云南。"
      },
      {
        type: "choice",
        question: "What did Adam do during his holiday?",
        options: ["He visited Yulong Mountain.", "He went to a strawberry festival.", "He went to Yunnan with his family.", "He stayed at home to read, play games and relax."],
        answer: 3,
        explain: "原文 Adam: I just stayed at home to read, play games, and relax, but it was still fun. 可知亚当假期待在家里读书、玩游戏、放松。"
      },
      {
        type: "choice",
        question: "What does Peter think of the food in Yunnan?",
        options: ["Everything tasted good, especially the steamed chicken soup.", "He didn't like the food there.", "He ate nothing special.", "Only the vegetables were good."],
        answer: 0,
        explain: "原文 Peter: Everything tasted good, especially the steamed chicken soup. 可知彼得觉得云南的食物都很好吃，尤其是汽锅鸡。"
      },
      {
        type: "choice",
        question: "What did Vincent do in the morning of 17 July?",
        options: ["He went to Red Square.", "He played games with Russian students.", "He went to the Victory Museum.", "He took the Moscow Metro."],
        answer: 2,
        explain: "原文 In the morning, we went to the Victory Museum. 可知 17 July 上午文森特去了胜利博物馆。"
      },
      {
        type: "choice",
        question: "Why did Vincent not feel like eating during dinner?",
        options: ["Because he ate too much ice cream.", "Because he felt sick.", "Because he didn't like the restaurant.", "Because he was too tired."],
        answer: 1,
        explain: "原文 But, during dinner, I didn't feel like eating because I felt sick. 可知他晚饭时不想吃东西是因为觉得不舒服。"
      },
      {
        type: "choice",
        question: "What happened when Vincent arrived at a school in the afternoon?",
        options: ["He met a group of Russian students and soon became friends with them.", "He had lunch at a restaurant near the park.", "He saw an artwork with glass \"tears\" falling down.", "He bought a ticket for the Moscow Metro."],
        answer: 0,
        explain: "原文 In the afternoon, we arrived at a school and met a group of Russian students. We played games and soon became friends. 可知他在学校认识了一群俄罗斯学生，并很快成为朋友。"
      },
      {
        type: "choice",
        question: "How long did it take Lin Tao to cycle from Wuhan to Beijing?",
        options: ["About a week.", "About two weeks.", "Almost a month.", "About a year."],
        answer: 2,
        explain: "原文 The cycling took us almost a month to complete. 可知林涛从武汉骑到北京花了将近一个月。"
      },
      {
        type: "choice",
        question: "What does Amanda say about her scuba diving experience?",
        options: ["It was boring and she wanted to give up.", "It was tiring but worthwhile, and she arrived at Tian'anmen Square.", "She didn't like the guide, so she stopped diving.", "It was a stunning experience and she will never forget it."],
        answer: 3,
        explain: "原文 It was a stunning experience, and I will never forget it! 可知阿曼达认为这是一次令人震撼的经历，她永远不会忘记。"
      },
    ]
  },
  {
    id: 2,
    title: "Unit 2 Home Sweet Home",
    status: "ready",
    writing: {
      patterns: [
        { en: "I live in a ___ with my family.", cn: "我和家人住在一个___。" },
        { en: "My favourite room in the house is ___, because ___.", cn: "我家里我最喜欢的房间是___，因为___。" },
        { en: "There is a ___ next to my bedroom.", cn: "我卧室旁边有一个___。" },
        { en: "In my ideal home, I would like to have ___.", cn: "在我理想的家里，我想拥有___。" },
        { en: "The best thing about my home is ___.", cn: "我家最好的地方是___。" },
        { en: "If I could change one thing, I would ___.", cn: "如果我能改变一件事，我会___。" },
        { en: "No matter where I go, my home always makes me feel ___.", cn: "无论我去哪里，我的家总让我感到___。" },
        { en: "Home is not just a house, but a place full of ___.", cn: "家不仅仅是一栋房子，而是一个充满___的地方。" }
      ],
      groupA: [
        {
          title: "My Home in the City",
          text: "I live in a small flat on the tenth floor with my parents and my little brother. Although our flat is not very big, it is cosy and full of love. My favourite room is the living room, because it has a large window that lets in plenty of sunlight. There is a small balcony next to the living room, where my mother grows flowers and vegetables. The best thing about my home is that my family always gathers there to have dinner and chat about our day. Whenever I come back from school, the smell of my mother's cooking makes me feel relaxed immediately. If I could change one thing, I would add a bigger bookshelf for my growing collection of books. No matter where I go, my home always makes me feel safe and warm. To me, home is not just a house, but a place full of laughter and care.",
          cn: "我和父母以及弟弟住在十楼的一套小公寓里。虽然我们的公寓不大，但很温馨，充满了爱。我最喜欢的房间是客厅，因为它有一扇能照进充足阳光的大窗户。客厅旁边有一个小阳台，妈妈在那里种花种菜。我家最好的地方是，一家人总会在那里一起吃晚饭，聊聊这一天的事情。每当我放学回家，妈妈做饭的香味总能让我立刻放松下来。如果我能改变一件事，我会为我不断增加的藏书添置一个更大的书架。无论我去哪里，家总能让我感到安全和温暖。对我来说，家不仅仅是一栋房子，而是一个充满欢笑和关爱的地方。",
          html: "<p>I live in a small flat on the tenth floor with my parents and my little brother. <mark data-n=\"1\">Although our flat is not very big, it is cosy and full of love.</mark> My favourite room is the living room, because it has a large window that lets in plenty of sunlight. There is a small balcony next to the living room, where my mother grows flowers and vegetables. The best thing about my home is that my family always gathers there to have dinner and chat about our day. <mark data-n=\"2\">Whenever I come back from school, the smell of my mother's cooking makes me feel relaxed immediately.</mark> If I could change one thing, I would add a bigger bookshelf for my growing collection of books. No matter where I go, my home always makes me feel safe and warm. <mark data-n=\"3\">To me, home is not just a house, but a place full of laughter and care.</mark></p>",
          notes: [
        { n: 1, text: "用although引导让步状语从句，先让步后转折，让描述更客观、更有说服力。" },
        { n: 2, text: "用whenever引导时间状语从句，并用“make sb feel...”结构，表达“每当……就……”的生活细节。" },
        { n: 3, text: "用“not just...but...”句型升华主题，把“家”从物理空间提升到情感层面，是很好的结尾句式。" }
          ]
        },
        {
          title: "My Dream Home in the Future",
          text: "In the future, I hope to have a house near the sea with a garden full of flowers. There will be a big window in my bedroom, so that I can watch the sunrise every morning. My favourite room will be the study, because I plan to fill it with books and plants. There will also be a swimming pool behind the house, where my friends and I can swim in summer. The more comfortable the house is, the happier my family will feel living there. If I could design it myself, I would choose warm colours like yellow and orange for the walls. No matter how busy life becomes, I believe such a home will always bring peace to my heart. For me, a dream home is not about being luxurious, but about being warm and welcoming.",
          cn: "未来，我希望能有一栋靠近大海、花园里开满鲜花的房子。我的卧室会有一扇大窗户，这样我每天早上都能看到日出。我最喜欢的房间会是书房，因为我打算在那里摆满书籍和植物。房子后面还会有一个游泳池，夏天我和朋友们可以在那里游泳。房子越舒适，家人住在那里就会越开心。如果能让我自己设计，我会选择黄色和橙色这样温暖的颜色来装饰墙壁。无论生活变得多忙碌，我相信这样一个家总能给我内心带来平静。对我来说，梦想中的家不在于奢华，而在于温暖和令人感到欢迎。",
          html: "<p>In the future, I hope to have a house near the sea with a garden full of flowers. <mark data-n=\"1\">There will be a big window in my bedroom, so that I can watch the sunrise every morning.</mark> My favourite room will be the study, because I plan to fill it with books and plants. There will also be a swimming pool behind the house, where my friends and I can swim in summer. <mark data-n=\"2\">The more comfortable the house is, the happier my family will feel living there.</mark> If I could design it myself, I would choose warm colours like yellow and orange for the walls. No matter how busy life becomes, I believe such a home will always bring peace to my heart. <mark data-n=\"3\">For me, a dream home is not about being luxurious, but about being warm and welcoming.</mark></p>",
          notes: [
        { n: 1, text: "用so that引导目的状语从句，说明设计背后的用意，使句子逻辑更清晰。" },
        { n: 2, text: "用“the more..., the more...”句型表达“越……越……”的递进关系，是非常典型的加分句式。" },
        { n: 3, text: "用“not about...but about...”结构对比两种理解，结尾升华主题，立意更深刻。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My Grandparents' House",
          en: "My grandparents live in a small house in the countryside. There is a big tree in front of the house, and my grandfather built a wooden chair under it. My favourite room is the kitchen, because it always smells like fresh bread. There is a garden behind the house, where my grandmother grows vegetables every spring. The best thing about this house is the quiet and peaceful feeling it gives me. Whenever I visit, I like sitting under the tree and reading books with my grandfather. I hope this lovely house stays the same for many more years.",
          cn: "我的祖父母住在乡下的一所小房子里。房子前面有一棵大树，爷爷在树下做了一把木椅子。我最喜欢的房间是厨房，因为那里总是飘着新鲜面包的香味。房子后面有一个花园，奶奶每年春天都在那里种蔬菜。这所房子最好的地方是它给我带来的那种安静祥和的感觉。每次去拜访，我都喜欢坐在树下和爷爷一起读书。我希望这所可爱的房子能这样保持很多年。"
        },
        {
          title: "A Comfortable Home for Everyone",
          en: "I live in a two-storey house with my parents, my sister and our dog. My favourite room is my bedroom, because it has a soft bed and a desk by the window. There is a small garden in front of our house, where we often have barbecues in summer. The best thing about my home is that everyone shares housework happily together. If I could change one thing, I would make my bedroom a little bigger. Home is not just a house, but a place where my family laughs and grows together every day.",
          cn: "我和父母、姐姐还有我们的狗住在一栋两层楼的房子里。我最喜欢的房间是我的卧室，因为它有一张柔软的床和一张靠窗的书桌。房子前面有一个小花园，夏天我们常在那里烧烤。我家最好的地方是，每个人都愉快地一起分担家务。如果我能改变一件事，我会把卧室变大一点。家不仅仅是一栋房子，而是一个一家人每天一起欢笑、一起成长的地方。"
        }
      ]
    },
    vocab: [
      { word: "guess", pos: "v.", phonetic: "/ɡɛs/", meaning: "猜；猜测", example: "Dad: Guess what! Grandpa and Grandma are visiting us this weekend!", exampleCn: "猜猜看！爷爷奶奶这个周末要来看我们了！" },
      { word: "visit", pos: "v.", phonetic: "/ˈvɪzɪt/", meaning: "拜访；参观", example: "Dad: Guess what! Grandpa and Grandma are visiting us this weekend!", exampleCn: "猜猜看！爷爷奶奶这个周末要来看我们了！" },
      { word: "weekend", pos: "n.", phonetic: "/wiːˈkɛnd/", meaning: "周末", example: "Dad: Guess what! Grandpa and Grandma are visiting us this weekend!", exampleCn: "猜猜看！爷爷奶奶这个周末要来看我们了！" },
      { word: "arrival", pos: "n.", phonetic: "/əˈɹaɪ.vəl/", meaning: "到来；到达", example: "Mum: Yes, but now we need to get ready for their arrival. Can you help me clean up their room?", exampleCn: "对，但现在我们得为他们的到来做准备。你能帮我打扫他们的房间吗？" },
      { word: "already", pos: "adv.", phonetic: "/ɑlˈɹɛdi/", meaning: "已经", example: "Peter: But their room is already clean!", exampleCn: "可是他们的房间已经很干净了！" },
      { word: "clock", pos: "n.", phonetic: "/klɒk/", meaning: "钟；时钟", example: "Dad: Jim, can you help me put the new clock on the wall? I bought it for Grandpa to see the time.", exampleCn: "吉姆，你能帮我把新钟挂到墙上吗？我买它是为了让爷爷看时间。" },
      { word: "move", pos: "v.", phonetic: "/muːv/", meaning: "搬动；移动", example: "Dad: Helen, can you move this chair to their room? Grandpa likes reading books in front of the window.", exampleCn: "海伦，你能把这张椅子搬到他们的房间吗？爷爷喜欢在窗边看书。" },
      { word: "flower", pos: "n.", phonetic: "/ˈfləʊə/", meaning: "花", example: "Helen: No problem, Dad. Can I put some flowers by the window?", exampleCn: "没问题，爸爸。我能在窗边放些花吗？" },
      { word: "later", pos: "adv.", phonetic: "/ˈleɪtə/", meaning: "以后；稍后", example: "Helen: Mum, could you take me to the flower shop later?", exampleCn: "妈妈，你晚点能带我去花店吗？" },
      { word: "festival", pos: "n.", phonetic: "/ˈfɛstəvəl/", meaning: "节日", example: "It's almost the Spring Festival.", exampleCn: "快到春节了。" },
      { word: "holiday", pos: "n.", phonetic: "/ˈhɒlɪdeɪ/", meaning: "假期", example: "Can we go to Hainan for the holiday, Dad?", exampleCn: "爸爸，我们假期能去海南吗？" },
      { word: "hometown", pos: "n.", phonetic: "/ˈhoʊmtaʊn/", meaning: "家乡", example: "“We're going to your mum's hometown!”", exampleCn: "“我们要去你妈妈的老家！”" },
      { word: "journey", pos: "n.", phonetic: "/ˈd͡ʒɜːni/", meaning: "旅程；行程", example: "The train journey took more than seven hours, and then we changed to a bus to get to my grandparents' village in the evening.", exampleCn: "火车旅程花了七个多小时，然后我们又换乘公交车，傍晚才到爷爷奶奶的村子。" },
      { word: "village", pos: "n.", phonetic: "/ˈvɪlɪd͡ʒ/", meaning: "村庄", example: "The train journey took more than seven hours, and then we changed to a bus to get to my grandparents' village in the evening.", exampleCn: "火车旅程花了七个多小时，然后我们又换乘公交车，傍晚才到爷爷奶奶的村子。" },
      { word: "luggage", pos: "n.", phonetic: "/ˈlʌɡɪd͡ʒ/", meaning: "行李", example: "Grandpa helped us pull the heavy luggage into the house.", exampleCn: "爷爷帮我们把沉重的行李拉进屋里。" },
      { word: "greet", pos: "v.", phonetic: "/ɡɹiːt/", meaning: "问候；迎接", example: "We walked quickly to greet them.", exampleCn: "我们快步走过去问候他们。" },
      { word: "familiar", pos: "adj.", phonetic: "/fəˈmɪl.i.ə/", meaning: "熟悉的", example: "“Mm, the familiar taste of home!” said Mum.", exampleCn: "“嗯，熟悉的家的味道！”妈妈说。" },
      { word: "taste", pos: "n.", phonetic: "/teɪst/", meaning: "味道；滋味", example: "“Mm, the familiar taste of home!” said Mum.", exampleCn: "“嗯，熟悉的家的味道！”妈妈说。" },
      { word: "nod", pos: "v.", phonetic: "/nɔd/", meaning: "点头", example: "Mum nodded, with tears in her eyes.", exampleCn: "妈妈点了点头，眼里含着泪水。" },
      { word: "adopt", pos: "v.", phonetic: "/əˈdɒpt/", meaning: "收养", example: "Anne was adopted by Marilla when she was little.", exampleCn: "安妮小时候被玛丽拉收养。" },
      { word: "university", pos: "n.", phonetic: "/juːnɪˈvɜːsətiː/", meaning: "大学", example: "Now Anne is going to a university out of town, but Marilla gets sick …", exampleCn: "现在安妮要去外地读大学，可玛丽拉却病了……" },
      { word: "sadly", pos: "adv.", phonetic: "/ˈsadli/", meaning: "伤心地", example: "“I saw the doctor,” Marilla said sadly.", exampleCn: "“我看过医生了，”玛丽拉伤心地说。" },
      { word: "softly", pos: "adv.", phonetic: "/ˈsɑftli/", meaning: "轻声地", example: "“Could you tell me what the doctor said?” Anne asked softly as she brought tea to Marilla.", exampleCn: "“你能告诉我医生说了什么吗？”安妮一边给玛丽拉端茶，一边轻声问。" },
      { word: "sewing", pos: "n.", phonetic: "/ˈsəʊɪŋ/", meaning: "缝纫；针线活", example: "“He said I must give up all reading, sewing, and farming, or I will go blind.”", exampleCn: "“他说我必须放弃所有阅读、缝纫和农活，否则我会失明。”" },
      { word: "blind", pos: "adj.", phonetic: "/blaɪnd/", meaning: "失明的；瞎的", example: "“He said I must give up all reading, sewing, and farming, or I will go blind.”", exampleCn: "“他说我必须放弃所有阅读、缝纫和农活，否则我会失明。”" },
      { word: "surprised", pos: "adj.", phonetic: "/səˈpɹaɪzd/", meaning: "惊讶的", example: "Anne was surprised.", exampleCn: "安妮很惊讶。" },
      { word: "neighbour", pos: "n.", phonetic: "/ˈneɪbə/", meaning: "邻居", example: "Mrs Lynde, their neighbour, did not.", exampleCn: "他们的邻居林德太太却不这么认为。" },
      { word: "dusk", pos: "n.", phonetic: "/dʌsk/", meaning: "黄昏；傍晚", example: "They liked sitting there at dusk, when the smell of flowers filled the air.", exampleCn: "她们喜欢黄昏时坐在那里，那时空气中弥漫着花香。" },
      { word: "foolish", pos: "adj.", phonetic: "/ˈfuː.lɪʃ/", meaning: "愚蠢的；傻的", example: "Most people, not knowing about Marilla's eyes, thought Anne was foolish.", exampleCn: "大多数人不知道玛丽拉眼睛的情况，认为安妮很傻。" },
    ],
    sentences: [
      { en: "Dad: Guess what! Grandpa and Grandma are visiting us this weekend!", cn: "猜猜看！爷爷奶奶这个周末要来看我们了！" },
      { en: "Jim: Oh, great!", cn: "哦，太好了！" },
      { en: "Peter: I can't wait to show them our new house!", cn: "我迫不及待想给他们看我们的新房子！" },
      { en: "Mum: Yes, but now we need to get ready for their arrival. Can you help me clean up their room?", cn: "对，但现在我们得为他们的到来做准备。你能帮我打扫他们的房间吗？" },
      { en: "Peter: But their room is already clean!", cn: "可是他们的房间已经很干净了！" },
      { en: "Mum: Well, it's not “grandma clean” yet!", cn: "嗯，还没达到“奶奶级别的干净”呢！" },
      { en: "Peter: Oh, OK.", cn: "哦，好吧。" },
      { en: "Dad: Jim, can you help me put the new clock on the wall? I bought it for Grandpa to see the time.", cn: "吉姆，你能帮我把新钟挂到墙上吗？我买它是为了让爷爷看时间。" },
      { en: "Jim: Sure, Dad.", cn: "好的，爸爸。" },
      { en: "Dad: Helen, can you move this chair to their room? Grandpa likes reading books in front of the window.", cn: "海伦，你能把这张椅子搬到他们的房间吗？爷爷喜欢在窗边看书。" },
      { en: "Helen: No problem, Dad. Can I put some flowers by the window?", cn: "没问题，爸爸。我能在窗边放些花吗？" },
      { en: "Dad: Yes, good idea! Grandma loves flowers.", cn: "可以，好主意！奶奶喜欢花。" },
      { en: "Helen: Mum, could you take me to the flower shop later?", cn: "妈妈，你晚点能带我去花店吗？" },
      { en: "Mum: No problem. Let's go after lunch.", cn: "没问题。我们午饭后去。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Home Sweet Home</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Guess what!</b><br>祈使句，口语中用来引出令人兴奋的消息。</li>
          <li><b>Grandpa and Grandma are visiting us this weekend!</b><br>现在进行时表示即将发生的安排。</li>
          <li><b>I can't wait to show them our new house!</b><br>can't wait to do sth. 表示“迫不及待做某事”。</li>
          <li><b>we need to get ready for their arrival.</b><br>need to do sth.；get ready for + 名词。</li>
          <li><b>Can you help me clean up their room?</b><br>Can you...? 请求帮助；help sb. (to) do sth. 中 to 可省略。</li>
          <li><b>it's not “grandma clean” yet!</b><br>not ... yet 表示“还没有”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>can you help me put the new clock on the wall?</b><br>help sb. do sth.；put sth. on the wall。</li>
          <li><b>I bought it for Grandpa to see the time.</b><br>buy sth. for sb.；不定式 to see 表目的。</li>
          <li><b>can you move this chair to their room?</b><br>move sth. to... 把某物搬到……。</li>
          <li><b>Grandpa likes reading books in front of the window.</b><br>like doing sth. 喜欢做某事；in front of 在……前面。</li>
          <li><b>Can I put some flowers by the window?</b><br>Can I...? 用于请求许可；by the window 在窗边。</li>
          <li><b>could you take me to the flower shop later?</b><br>Could you...? 礼貌请求；take sb. to sp.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Let's go after lunch.</b><br>Let's do sth. 提出建议。</li>
          <li><b>It's almost the Spring Festival.</b><br>It's + 形容词，表示“快到……了”；almost 几乎。</li>
          <li><b>“Not this time,” Dad answered with a smile.</b><br>直接引语后用 answered with a smile 描述说话方式。</li>
          <li><b>We're going to your mum's hometown!</b><br>be going to do sth. 表示计划、打算。</li>
          <li><b>Soon the day of our family trip came.</b><br>一般过去时叙述过去发生的事。</li>
          <li><b>We got up very early in the morning to catch the train.</b><br>不定式 to catch 作目的状语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>The train journey took more than seven hours, and then we changed to a bus</b><br>take 表示“花费（时间）”；change to 转乘；and then 表示顺承。</li>
          <li><b>At the end of the road, I saw Grandpa and my little cousin standing in the cold wind waiting for us.</b><br>see sb. doing sth. 看见某人正在做某事；现在分词短语作宾语补足语。</li>
          <li><b>Grandpa helped us pull the heavy luggage into the house.</b><br>help sb. (to) do sth.；pull... into... 把……拉进……。</li>
          <li><b>“Ah, home again!” said Mum with a smile on her face.</b><br>直接引语后接 said Mum，主语后置。</li>
          <li><b>Grandma, my aunt, and my uncle were busy cooking dinner in the kitchen.</b><br>be busy doing sth. 忙于做某事；并列主语用逗号和 and 连接。</li>
          <li><b>After a little while, my parents went to the kitchen to help.</b><br>after a little while 过了一会儿；不定式 to help 表目的。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>He was happy to hear I was doing well at school.</b><br>be happy to do sth.；hear 后接宾语从句，从句用过去进行时。</li>
          <li><b>“Could you bring Wenwen her favourite snacks?” Grandma asked Grandpa.</b><br>Could you...? 礼貌请求；bring sb. sth. 给某人带某物。</li>
          <li><b>Several days later when we were leaving, Grandma held my hands and asked us</b><br>when 引导时间状语从句；and 连接并列谓语。</li>
          <li><b>Anne was adopted by Marilla when she was little.</b><br>一般过去时的被动语态 was adopted by；when 引导时间状语从句。</li>
          <li><b>They lived happily together on a farm called Green Gables.</b><br>过去分词短语 called... 作后置定语。</li>
          <li><b>Now Anne is going to a university out of town, but Marilla gets sick …</b><br>be going to 表打算；but 表转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Anne came back and found Marilla sitting by the kitchen table.</b><br>find sb. doing sth. 发现某人正在做某事。</li>
          <li><b>“I saw the doctor,” Marilla said sadly.</b><br>直接引语 + said sadly 描述说话时的神态。</li>
          <li><b>But it's no good talking about it, Anne.</b><br>It's no good doing sth. 表示“做某事没有用”。</li>
          <li><b>Could you tell me what the doctor said?</b><br>Could you...? 礼貌请求；what 引导宾语从句，从句用陈述语序。</li>
          <li><b>He said I must give up all reading, sewing, and farming, or I will go blind.</b><br>must 表必须；or 表示“否则”；give up 后接动名词。</li>
          <li><b>I'm afraid I have to sell Green Gables.</b><br>be afraid (that)... 委婉表达担忧；have to 不得不。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>You mustn't sell Green Gables.</b><br>mustn't 表示“禁止、千万不要”。</li>
          <li><b>Nothing is worse than giving up our home.</b><br>比较级 worse than；than 后接动名词。</li>
          <li><b>Most people, not knowing about Marilla's eyes, thought Anne was foolish.</b><br>not knowing... 现在分词短语作原因状语；think sb. + 形容词。</li>
          <li><b>They liked sitting there at dusk, when the smell of flowers filled the air.</b><br>like doing sth.；when 引导非限制性定语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>guess what 猜猜看</li>
          <li>this weekend 这个周末</li>
          <li>can't wait to do sth. 迫不及待做某事</li>
          <li>get ready for 为……做准备</li>
          <li>clean up 打扫干净</li>
          <li>help sb. (to) do sth. 帮助某人做某事</li>
          <li>put sth. on the wall 把某物挂到墙上</li>
          <li>in front of 在……前面</li>
          <li>by the window 在窗边</li>
          <li>take sb. to sp. 带某人去某地</li>
          <li>after lunch 午饭后</li>
          <li>no problem 没问题</li>
          <li>the Spring Festival 春节</li>
          <li>for the holiday 去度假</li>
          <li>with a smile 面带微笑</li>
          <li>get up very early 起得很早</li>
          <li>catch the train 赶火车</li>
          <li>more than seven hours 七个多小时</li>
          <li>at the end of the road 在路的尽头</li>
          <li>in the cold wind 在寒风中</li>
          <li>wait for 等待</li>
          <li>pull the heavy luggage 拉着沉重的行李</li>
          <li>be busy doing sth. 忙于做某事</li>
          <li>be happy to do sth. 做某事很高兴</li>
          <li>have a good laugh 开怀大笑</li>
          <li>with tears in her eyes 眼里含着泪水</li>
          <li>be adopted by 被……收养</li>
          <li>live happily together 幸福地生活在一起</li>
          <li>out of town 城外；外地</li>
          <li>get sick 生病</li>
          <li>a cup of tea 一杯茶</li>
          <li>give up 放弃</li>
          <li>go blind 失明</li>
          <li>be afraid 害怕；恐怕</li>
          <li>sell Green Gables 卖掉绿山墙</li>
          <li>begin to cry 开始哭</li>
          <li>stay healthy 保持健康</li>
          <li>at dusk 黄昏时分</li>
          <li>fill the air 弥漫在空气中</li>
          <li>nothing is worse than 没有什么比……更糟</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Home Sweet Home · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Getting Ready for the Visit",
          sentences: [
            { en: "Dad: Guess what! Grandpa and Grandma are visiting us this weekend!", cn: "猜猜看！爷爷奶奶这个周末要来看我们了！" },
            { en: "Jim: Oh, great!", cn: "哦，太好了！" },
            { en: "Peter: I can't wait to show them our new house!", cn: "我迫不及待想给他们看我们的新房子！" },
            { en: "Mum: Yes, but now we need to get ready for their arrival. Can you help me clean up their room?", cn: "对，但现在我们得为他们的到来做准备。你能帮我打扫他们的房间吗？" },
            { en: "Peter: But their room is already clean!", cn: "可是他们的房间已经很干净了！" },
            { en: "Mum: Well, it's not “grandma clean” yet!", cn: "嗯，还没达到“奶奶级别的干净”呢！" },
            { en: "Peter: Oh, OK.", cn: "哦，好吧。" },
            { en: "Dad: Jim, can you help me put the new clock on the wall? I bought it for Grandpa to see the time.", cn: "吉姆，你能帮我把新钟挂到墙上吗？我买它是为了让爷爷看时间。" },
            { en: "Jim: Sure, Dad.", cn: "好的，爸爸。" },
            { en: "Dad: Helen, can you move this chair to their room? Grandpa likes reading books in front of the window.", cn: "海伦，你能把这张椅子搬到他们的房间吗？爷爷喜欢在窗边看书。" },
            { en: "Helen: No problem, Dad. Can I put some flowers by the window?", cn: "没问题，爸爸。我能在窗边放些花吗？" },
            { en: "Dad: Yes, good idea! Grandma loves flowers.", cn: "可以，好主意！奶奶喜欢花。" },
            { en: "Helen: Mum, could you take me to the flower shop later?", cn: "妈妈，你晚点能带我去花店吗？" },
            { en: "Mum: No problem. Let's go after lunch.", cn: "没问题。我们午饭后去。" },
          ]
        },
        {
          heading: "Section B 1b · Going Home for the Spring Festival",
          sentences: [
            { en: "It's almost the Spring Festival.", cn: "快到春节了。" },
            { en: "Can we go to Hainan for the holiday, Dad?", cn: "爸爸，我们假期能去海南吗？" },
            { en: "“Not this time,” Dad answered with a smile.", cn: "“这次不行，”爸爸微笑着回答。" },
            { en: "“We're going to your mum's hometown!”", cn: "“我们要去你妈妈的老家！”" },
            { en: "Soon the day of our family trip came.", cn: "很快，我们全家出行的日子到了。" },
            { en: "We got up very early in the morning to catch the train.", cn: "我们清早很早就起床去赶火车。" },
            { en: "The train journey took more than seven hours, and then we changed to a bus to get to my grandparents' village in the evening.", cn: "火车旅程花了七个多小时，然后我们又换乘公交车，傍晚才到爷爷奶奶的村子。" },
            { en: "At the end of the road, I saw Grandpa and my little cousin standing in the cold wind waiting for us.", cn: "在路的尽头，我看见爷爷和小表妹站在寒风中等我们。" },
            { en: "We walked quickly to greet them.", cn: "我们快步走过去问候他们。" },
            { en: "Grandpa helped us pull the heavy luggage into the house.", cn: "爷爷帮我们把沉重的行李拉进屋里。" },
            { en: "“Ah, home again!” said Mum with a smile on her face.", cn: "“啊，又到家了！”妈妈脸上带着笑容说。" },
            { en: "Grandma, my aunt, and my uncle were busy cooking dinner in the kitchen.", cn: "奶奶、姑姑和叔叔在厨房里忙着做晚饭。" },
            { en: "They were very happy to see us.", cn: "他们见到我们非常高兴。" },
            { en: "After a little while, my parents went to the kitchen to help.", cn: "过了一会儿，我父母也去厨房帮忙。" },
            { en: "“Could you bring Wenwen her favourite snacks?” Grandma asked Grandpa.", cn: "“你能给雯雯拿她最喜欢的零食吗？”奶奶问爷爷。" },
            { en: "I shared the snacks with my cousin and told Grandpa about school.", cn: "我和表妹分享零食，还给爷爷讲学校的事。" },
            { en: "He was happy to hear I was doing well at school.", cn: "他听说我在学校表现很好，很高兴。" },
            { en: "When dinner was ready, I asked, “Can I help?”", cn: "晚饭做好时，我问：“我能帮忙吗？”" },
            { en: "“You can set the table,” Dad said.", cn: "“你可以摆餐具，”爸爸说。" },
            { en: "We then enjoyed all the delicious food.", cn: "然后我们享用了所有美味的饭菜。" },
            { en: "“Mm, the familiar taste of home!” said Mum.", cn: "“嗯，熟悉的家的味道！”妈妈说。" },
            { en: "During the dinner, my uncle told us some jokes and we had a good laugh.", cn: "吃饭时，叔叔给我们讲了几个笑话，我们开怀大笑。" },
            { en: "Several days later when we were leaving, Grandma held my hands and asked us, “Will you come home more often?”", cn: "几天后我们离开时，奶奶拉着我的手问我们：“你们会常回家看看吗？”" },
            { en: "Mum nodded, with tears in her eyes.", cn: "妈妈点了点头，眼里含着泪水。" },
          ]
        },
        {
          heading: "Reading Plus · Anne's Decision",
          sentences: [
            { en: "Anne was adopted by Marilla when she was little.", cn: "安妮小时候被玛丽拉收养。" },
            { en: "They lived happily together on a farm called Green Gables.", cn: "她们幸福地一起生活在一个叫绿山墙的农庄里。" },
            { en: "Now Anne is going to a university out of town, but Marilla gets sick …", cn: "现在安妮要去外地读大学，可玛丽拉却病了……" },
            { en: "Anne came back and found Marilla sitting by the kitchen table.", cn: "安妮回来，发现玛丽拉坐在厨房的桌旁。" },
            { en: "She looked tired.", cn: "她看起来很疲惫。" },
            { en: "“Are you OK, Marilla?”", cn: "“你还好吗，玛丽拉？”" },
            { en: "“I saw the doctor,” Marilla said sadly.", cn: "“我看过医生了，”玛丽拉伤心地说。" },
            { en: "“But it's no good talking about it, Anne. Can you get me a cup of tea?”", cn: "“可谈这个没有用，安妮。你能给我倒杯茶吗？”" },
            { en: "“Could you tell me what the doctor said?” Anne asked softly as she brought tea to Marilla.", cn: "“你能告诉我医生说了什么吗？”安妮一边给玛丽拉端茶，一边轻声问。" },
            { en: "“He said I must give up all reading, sewing, and farming, or I will go blind.”", cn: "“他说我必须放弃所有阅读、缝纫和农活，否则我会失明。”" },
            { en: "“Marilla, don't think of it,” said Anne. “There is still hope.”", cn: "“玛丽拉，别想它了，”安妮说，“还有希望。”" },
            { en: "“I don't know,” said Marilla. “I'm afraid I have to sell Green Gables.”", cn: "“我不知道，”玛丽拉说，“恐怕我不得不卖掉绿山墙。”" },
            { en: "Anne was surprised.", cn: "安妮很惊讶。" },
            { en: "“Oh, Marilla, you can't! It's our home!”", cn: "“哦，玛丽拉，你不能！这是我们的家！”" },
            { en: "“What else can I do, Anne?”", cn: "“那我还能做什么呢，安妮？”" },
            { en: "“I'm sorry you won't have a home to come to during your university holidays.”", cn: "“很抱歉，你大学放假时就没有家可回了。”" },
            { en: "Marilla began to cry.", cn: "玛丽拉开始哭了起来。" },
            { en: "That night, Anne sat in the darkness, alone with her tears and heavy heart.", cn: "那天晚上，安妮独自坐在黑暗中，伴着泪水，心情沉重。" },
            { en: "But before long, there was a smile on her lips and peace in her heart.", cn: "但没过多久，她嘴角露出了微笑，心里也平静了下来。" },
            { en: "The next day, she spoke with Marilla.", cn: "第二天，她和玛丽拉谈了谈。" },
            { en: "“You mustn't sell Green Gables. I'm going to teach here. I can't leave you alone, Marilla. I'll read to you. We'll be happy together.”", cn: "“你千万别卖掉绿山墙。我要留在这里教书。我不能丢下你一个人，玛丽拉。我会读书给你听。我们会一起幸福地生活。”" },
            { en: "“Oh, Anne, you can't do that for me.”", cn: "“哦，安妮，你不能为我这么做。”" },
            { en: "“But I want to! Nothing is worse than giving up our home.”", cn: "“可我想这么做！没有什么比放弃我们的家更糟了。”" },
            { en: "“But your dreams ...”", cn: "“可你的梦想……”" },
            { en: "“My dreams are the same: to be a good teacher, and to help you stay healthy. Nobody loves Green Gables as we do. We must keep it.”", cn: "“我的梦想没有变：当一名好老师，帮助你保持健康。没有人像我们这样爱绿山墙。我们必须守住它。”" },
            { en: "Most people, not knowing about Marilla's eyes, thought Anne was foolish.", cn: "大多数人不知道玛丽拉眼睛的情况，认为安妮很傻。" },
            { en: "Mrs Lynde, their neighbour, did not.", cn: "他们的邻居林德太太却不这么认为。" },
            { en: "She often found Anne and Marilla sitting outside their home.", cn: "她常常看到安妮和玛丽拉坐在家门外。" },
            { en: "They liked sitting there at dusk, when the smell of flowers filled the air.", cn: "她们喜欢黄昏时坐在那里，那时空气中弥漫着花香。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What are Grandpa and Grandma going to do this weekend?",
        options: ["Move to a new house.", "Visit the family.", "Go to the flower shop.", "Clean the new house."],
        answer: 1,
        explain: "原文：Dad: Grandpa and Grandma are visiting us this weekend! 可知爷爷奶奶这个周末要来看他们。"
      },
      {
        type: "choice",
        question: "What did Dad buy the new clock for?",
        options: ["To help Grandpa see the time.", "To decorate Jim's room.", "To give it to Grandma.", "To sell it."],
        answer: 0,
        explain: "原文：I bought it for Grandpa to see the time. 可知爸爸买钟是为了让爷爷看时间。"
      },
      {
        type: "choice",
        question: "Why does Helen want to go to the flower shop?",
        options: ["To buy a chair.", "To meet her friends.", "To buy some flowers.", "To clean the windows."],
        answer: 2,
        explain: "原文：Helen: Can I put some flowers by the window? / Dad: Grandma loves flowers. 可知海伦想买花放在窗边，因为奶奶喜欢花。"
      },
      {
        type: "choice",
        question: "What does Grandma ask Grandpa to bring?",
        options: ["A cup of tea.", "Some flowers.", "A new clock.", "Wenwen's favourite snacks."],
        answer: 3,
        explain: "原文：“Could you bring Wenwen her favourite snacks?” Grandma asked Grandpa. 可知奶奶让爷爷给雯雯拿她最喜欢的零食。"
      },
      {
        type: "choice",
        question: "How did the family get to the grandparents' village?",
        options: ["By train and then by bus.", "By plane and then by bus.", "By car.", "By train only."],
        answer: 0,
        explain: "原文：The train journey took more than seven hours, and then we changed to a bus to get to my grandparents' village in the evening. 可知一家人先坐火车再换乘公交车。"
      },
      {
        type: "choice",
        question: "What were Grandpa and the little cousin doing at the end of the road?",
        options: ["They were cooking dinner.", "They were cleaning the house.", "They were waiting for the family in the cold wind.", "They were setting the table."],
        answer: 2,
        explain: "原文：I saw Grandpa and my little cousin standing in the cold wind waiting for us. 可知爷爷和小表妹在寒风中等他们。"
      },
      {
        type: "choice",
        question: "Why is Marilla afraid?",
        options: ["Because Anne is leaving for university.", "Because she has to sell Green Gables.", "Because the flowers are gone.", "Because Anne is foolish."],
        answer: 1,
        explain: "原文：“I'm afraid I have to sell Green Gables.” 可知玛丽拉害怕自己不得不卖掉绿山墙。"
      },
      {
        type: "choice",
        question: "What is Anne's decision?",
        options: ["To go to a university out of town.", "To sell Green Gables.", "To travel around the world.", "To teach in her hometown and stay with Marilla."],
        answer: 3,
        explain: "原文：“I'm going to teach here. I can't leave you alone, Marilla. I'll read to you. We'll be happy together.” 可知安妮决定留在家乡教书，陪着玛丽拉。"
      },
    ]
  },
  {
    id: 3,
    title: "Unit 3 Same or Different?",
    status: "ready",
    writing: {
      patterns: [
        { en: "___ is similar to ___ in some ways.", cn: "___在某些方面和___很相似。" },
        { en: "However, there are also some differences between them.", cn: "然而，它们之间也有一些不同之处。" },
        { en: "___ is more ___ than ___.", cn: "___比___更___。" },
        { en: "Of the two, I prefer ___, because ___.", cn: "两者之中，我更喜欢___，因为___。" },
        { en: "Both of them are good at ___.", cn: "它们两个都擅长___。" },
        { en: "Unlike ___, ___ usually ___.", cn: "和___不同，___通常___。" },
        { en: "In my opinion, the biggest difference is ___.", cn: "在我看来，最大的不同是___。" },
        { en: "No matter which one you choose, you can learn something useful.", cn: "无论你选择哪一个，你都能学到有用的东西。" }
      ],
      groupA: [
        {
          title: "My Two Best Friends",
          text: "I have two best friends, Chen Jie and Wang Fang, and they are similar in some ways but also quite different. Chen Jie is more outgoing than Wang Fang, and she loves talking to new people at school. Wang Fang, however, is quieter, and she prefers reading books alone in the library. Both of them are good at English, but Chen Jie is better at speaking while Wang Fang writes more carefully. Unlike Chen Jie, who enjoys sports such as basketball, Wang Fang usually spends her free time painting pictures. The more time I spend with them, the more I realize how differently people can express friendship. Of the two, I don't love one more than the other, because each of them makes my life colorful in her own way. In my opinion, the biggest difference between them is their way of relaxing, but their kindness is exactly the same.",
          cn: "我有两个最好的朋友，陈杰和王芳，她们在某些方面相似，但也有很多不同。陈杰比王芳更外向，她喜欢在学校和新朋友聊天。而王芳则更安静，她更喜欢独自在图书馆看书。她们两个英语都很好，但陈杰更擅长口语，而王芳写作更细心。和喜欢篮球等运动的陈杰不同，王芳通常把空闲时间花在画画上。我和她们相处的时间越多，就越能体会到人们表达友谊的方式有多么不同。两者之中，我并没有更爱哪一个，因为她们每个人都以自己的方式让我的生活变得丰富多彩。在我看来，她们最大的不同是放松方式，但她们的善良是完全一样的。",
          html: "<p>I have two best friends, Chen Jie and Wang Fang, and they are similar in some ways but also quite different. <mark data-n=\"1\">Chen Jie is more outgoing than Wang Fang, and she loves talking to new people at school.</mark> Wang Fang, however, is quieter, and she prefers reading books alone in the library. Both of them are good at English, but Chen Jie is better at speaking while Wang Fang writes more carefully. <mark data-n=\"2\">Unlike Chen Jie, who enjoys sports such as basketball, Wang Fang usually spends her free time painting pictures.</mark> <mark data-n=\"3\">The more time I spend with them, the more I realize how differently people can express friendship.</mark> Of the two, I don't love one more than the other, because each of them makes my life colorful in her own way. In my opinion, the biggest difference between them is their way of relaxing, but their kindness is exactly the same.</p>",
          notes: [
        { n: 1, text: "用形容词比较级more outgoing than进行直接对比，是比较类作文最基础也最实用的句型。" },
        { n: 2, text: "用unlike开头进行对比，并嵌套who引导的非限制性定语从句补充说明，句子信息更紧凑。" },
        { n: 3, text: "用“the more..., the more...”句型表达“越……就越……”，让对比上升为感悟，是很好的加分句。" }
          ]
        },
        {
          title: "City Life or Country Life?",
          text: "City life and country life are different in many ways, although both have their own charm. Life in the city is usually more convenient than life in the countryside, because there are more shops, hospitals and buses. However, the air in the countryside is often fresher, and the pace of life there is much slower. In the city, people are busier and sometimes feel more stressed, while country people seem more relaxed and friendly. Of the two, I prefer living in the city, because I enjoy going to museums and cinemas with my friends. Still, I love visiting the countryside during holidays, since it gives me a chance to rest completely. No matter which place you choose, you can find something to enjoy if you keep an open mind. In my opinion, the biggest difference is not the environment but the speed at which people live their lives.",
          cn: "城市生活和乡村生活在很多方面都不同，尽管两者都有各自的魅力。城市生活通常比乡村生活更方便，因为那里有更多商店、医院和公交车。然而，乡村的空气往往更新鲜，生活节奏也慢得多。在城市里，人们更忙碌，有时压力也更大，而乡下的人似乎更放松、更友好。两者之中，我更喜欢住在城市，因为我喜欢和朋友们一起去博物馆和电影院。不过，我也喜欢假期去乡下，因为那能让我彻底放松。无论你选择哪个地方，只要保持开放的心态，都能找到值得享受的东西。在我看来，最大的不同不是环境，而是人们生活的速度。",
          html: "<p>City life and country life are different in many ways, although both have their own charm. <mark data-n=\"1\">Life in the city is usually more convenient than life in the countryside, because there are more shops, hospitals and buses.</mark> However, the air in the countryside is often fresher, and the pace of life there is much slower. <mark data-n=\"2\">In the city, people are busier and sometimes feel more stressed, while country people seem more relaxed and friendly.</mark> Of the two, I prefer living in the city, because I enjoy going to museums and cinemas with my friends. Still, I love visiting the countryside during holidays, since it gives me a chance to rest completely. No matter which place you choose, you can find something to enjoy if you keep an open mind. <mark data-n=\"3\">In my opinion, the biggest difference is not the environment but the speed at which people live their lives.</mark></p>",
          notes: [
        { n: 1, text: "用比较级more convenient than加because原因状语从句，论证更有说服力。" },
        { n: 2, text: "用while连接两个分句表示对比，“一边……而另一边……”，结构工整。" },
        { n: 3, text: "用“not...but...”强调句式并嵌入at which引导的定语从句，是很高级的结尾句式。" }
          ]
        }
      ],
      groupB: [
        {
          title: "Two Subjects I Study",
          en: "I study many subjects at school, but maths and English are the two I think about most. Maths is more logical than English, and it often has only one correct answer. English, however, is more flexible, because there are many ways to express the same idea. Both subjects need a lot of practice, but I find English homework more interesting than maths homework. Unlike maths, which sometimes makes me feel nervous during tests, English always makes me feel confident and relaxed. In my opinion, the biggest difference is how each subject makes me feel, not how difficult it is. I hope to do well in both subjects in the future.",
          cn: "我在学校学习很多科目，但数学和英语是我想得最多的两科。数学比英语更有逻辑性，通常只有一个正确答案。而英语更灵活，因为同一个意思可以有很多种表达方式。这两科都需要大量练习，但我觉得英语作业比数学作业更有趣。和有时会让我在考试中感到紧张的数学不同，英语总是让我感到自信和放松。在我看来，最大的不同在于每门学科带给我的感受，而不是它们的难度。我希望未来这两科都能学好。"
        },
        {
          title: "My Two Favourite Seasons",
          en: "Spring and autumn are my two favourite seasons, and they are both beautiful but quite different. Spring is warmer than autumn, and flowers start to bloom everywhere in the park. Autumn, however, brings cooler weather and colourful leaves that fall slowly from the trees. Both seasons make me want to go outside and take photos with my family. Of the two, I prefer autumn a little more, because I enjoy the smell of fallen leaves in the air. No matter which season it is, I always find something new and interesting to enjoy outdoors.",
          cn: "春天和秋天是我最喜欢的两个季节，它们都很美，但又各不相同。春天比秋天暖和，公园里到处都开始开花。而秋天带来了更凉爽的天气，树叶也会五彩斑斓地慢慢飘落。这两个季节都让我想出去和家人一起拍照。两者之中，我更喜欢秋天一点，因为我喜欢空气中落叶的味道。无论是哪个季节，我总能在户外找到新鲜有趣的事物去享受。"
        }
      ]
    },
    vocab: [
      { word: "prize", pos: "n.", phonetic: "/pɹaɪz/", meaning: "奖；奖品", example: "Han Lin: Congratulations on winning the prize at the school music festival!", exampleCn: "恭喜你们在学校音乐节上获奖！" },
      { word: "festival", pos: "n.", phonetic: "/ˈfɛstəvəl/", meaning: "节日；音乐节", example: "Han Lin: Congratulations on winning the prize at the school music festival!", exampleCn: "恭喜你们在学校音乐节上获奖！" },
      { word: "attend", pos: "v.", phonetic: "/əˈtɛnd/", meaning: "参加；出席", example: "Han Lin: You attended the festival last year and this year.", exampleCn: "你们去年和今年都参加了音乐节。" },
      { word: "twin", pos: "n.", phonetic: "/twɪn/", meaning: "双胞胎之一", example: "The twins: Thank you!", exampleCn: "谢谢！" },
      { word: "similar", pos: "adj.", phonetic: "/ˈsɪmələ/", meaning: "相似的", example: "Han Lin: As twins, you look very similar.", exampleCn: "作为双胞胎，你们看起来非常像。" },
      { word: "different", pos: "adj.", phonetic: "/ˈdɪf.(ə)ɹ.ənt/", meaning: "不同的", example: "Han Lin: How is this year different?", exampleCn: "今年有什么不同？" },
      { word: "activity", pos: "n.", phonetic: "/ækˈtɪ.və.ti/", meaning: "活动", example: "Ella: There are more students and more activities this year.", exampleCn: "今年有更多学生和更多活动。" },
      { word: "colourful", pos: "adj.", phonetic: "/ˈkʌlərfl/", meaning: "色彩丰富的；丰富多彩的", example: "Ella: I think it is more colourful than last year.", exampleCn: "我觉得它比去年更丰富多彩。" },
      { word: "spare", pos: "adj.", phonetic: "/ˈspɛə(ɹ)/", meaning: "空闲的", example: "Han Lin: Besides singing, how do you both spend your spare time?", exampleCn: "除了唱歌，你们俩的空闲时间都怎么度过？" },
      { word: "quiet", pos: "adj.", phonetic: "/ˈkwaɪ.ət/", meaning: "安静的；文静的", example: "Emma: I'm a little quieter than Ella.", exampleCn: "我比埃拉安静一点。" },
      { word: "mirror", pos: "n.", phonetic: "/ˈmɘ.ɹɘ/", meaning: "镜子", example: "I think a good friend is like a mirror.", exampleCn: "我认为好朋友就像一面镜子。" },
      { word: "alike", pos: "adj.", phonetic: "/əˈlaɪk/", meaning: "相像的；相似的", example: "Some people think that friends should be alike, but some other people think that friends should be different.", exampleCn: "有些人认为朋友应该相似，而另一些人认为朋友应该不同。" },
      { word: "hobby", pos: "n.", phonetic: "/ˈhɒ.bi/", meaning: "爱好", example: "We often hang out together because we have similar hobbies and interests.", exampleCn: "我们经常一起出去玩，因为我们有相似的爱好和兴趣。" },
      { word: "badminton", pos: "n.", phonetic: "/ˈbæd.mɪn.tən/", meaning: "羽毛球", example: "He plays badminton better than I do, so he always wins our matches.", exampleCn: "他羽毛球打得比我好，所以他总是赢我们的比赛。" },
      { word: "practise", pos: "v.", phonetic: "/ˈpɹæktɪs/", meaning: "练习", example: "Because of that, I try harder when I practise, and now I'm getting better at badminton.", exampleCn: "正因如此，我练习时更加努力，现在我的羽毛球水平越来越高。" },
      { word: "serious", pos: "adj.", phonetic: "/ˈsɪə.ɹi.əs/", meaning: "严肃的；认真的", example: "He is as serious as me.", exampleCn: "他和我一样严肃认真。" },
      { word: "respect", pos: "v.", phonetic: "/ɹɪˈspɛkt/", meaning: "尊重", example: "I think we should respect each other's differences and learn from each other.", exampleCn: "我认为我们应该尊重彼此的差异，互相学习。" },
      { word: "outgoing", pos: "adj.", phonetic: "/ˌaʊtˈɡoʊɪŋ/", meaning: "外向的", example: "For example, I am kind of shy, but my best friend, Yuan Lei, is outgoing.", exampleCn: "例如，我有点害羞，但我最好的朋友袁蕾很外向。" },
      { word: "straightforward", pos: "adj.", phonetic: "/ˌstreɪtˈfɔːrwərd/", meaning: "直率的；坦率的", example: "I am less straightforward than he is, but I am glad to have an honest friend.", exampleCn: "我不如他直率，但我很高兴有这样一个诚实的朋友。" },
      { word: "honest", pos: "adj.", phonetic: "/ˈɒnɪst/", meaning: "诚实的", example: "I am less straightforward than he is, but I am glad to have an honest friend.", exampleCn: "我不如他直率，但我很高兴有这样一个诚实的朋友。" },
      { word: "farther", pos: "adv.", phonetic: "/ˈfɑːðə/", meaning: "更远", example: "“I can see farther than anyone,” the first brother said.", exampleCn: "“我能比任何人看得更远，”大哥说。" },
      { word: "nest", pos: "n.", phonetic: "/nɛst/", meaning: "鸟巢", example: "“At the top of that tree, there are five eggs in a nest.”", exampleCn: "“在那棵树的树顶，巢里有五个蛋。”" },
      { word: "notice", pos: "v.", phonetic: "/ˈnəʊtɪs/", meaning: "注意到；察觉", example: "The bird never noticed it.", exampleCn: "那只鸟从来没有察觉到。" },
      { word: "shoot", pos: "v.", phonetic: "/ʃuːt/", meaning: "射击；射中", example: "“I can shoot better than all of you,” said the third.", exampleCn: "“我射得比你们所有人都准，”老三说。" },
      { word: "sew", pos: "v.", phonetic: "/səʊ/", meaning: "缝；缝补", example: "The fourth brother said, “I can sew anything together, even something as soft as that leaf.”", exampleCn: "老四说：“我能把任何东西缝在一起，甚至是像那片叶子一样柔软的东西。”" },
      { word: "soft", pos: "adj.", phonetic: "/sɑft/", meaning: "柔软的", example: "The fourth brother said, “I can sew anything together, even something as soft as that leaf.”", exampleCn: "老四说：“我能把任何东西缝在一起，甚至是像那片叶子一样柔软的东西。”" },
      { word: "dragon", pos: "n.", phonetic: "/ˈdɹæɡən/", meaning: "龙", example: "Not long after, the king's daughter was taken away by a dragon.", exampleCn: "不久之后，国王的女儿被一条龙抓走了。" },
      { word: "princess", pos: "n.", phonetic: "/pɹɪnˈsɛs/", meaning: "公主", example: "The king said whoever brought the princess back could marry her.", exampleCn: "国王说，谁能把公主带回来，谁就能娶她。" },
      { word: "kingdom", pos: "n.", phonetic: "/ˈkɪŋdəm/", meaning: "王国", example: "Finally, the king said, “Each of you is as good as the others, but you are much stronger together. Instead, I give half of my kingdom to you as a reward.”", exampleCn: "最后，国王说：“你们每个人都和其他人一样出色，但你们团结起来会强大得多。作为奖赏，我把半个王国给你们。”" },
      { word: "reward", pos: "n.", phonetic: "/ɹəˈwɔːd/", meaning: "奖赏；报酬", example: "Finally, the king said, “Each of you is as good as the others, but you are much stronger together. Instead, I give half of my kingdom to you as a reward.”", exampleCn: "最后，国王说：“你们每个人都和其他人一样出色，但你们团结起来会强大得多。作为奖赏，我把半个王国给你们。”" },
    ],
    sentences: [
      { en: "Han Lin: Congratulations on winning the prize at the school music festival!", cn: "恭喜你们在学校音乐节上获奖！" },
      { en: "The twins: Thank you!", cn: "谢谢！" },
      { en: "Han Lin: You attended the festival last year and this year.", cn: "你们去年和今年都参加了音乐节。" },
      { en: "Han Lin: How is this year different?", cn: "今年有什么不同？" },
      { en: "Ella: There are more students and more activities this year.", cn: "今年有更多学生和更多活动。" },
      { en: "Ella: I think it is more colourful than last year.", cn: "我觉得它比去年更丰富多彩。" },
      { en: "Han Lin: As twins, you look very similar.", cn: "作为双胞胎，你们看起来非常像。" },
      { en: "Han Lin: How are you different?", cn: "你们有什么不同？" },
      { en: "Emma: I'm a little quieter than Ella.", cn: "我比埃拉安静一点。" },
      { en: "Emma: And she is funnier than me.", cn: "而她比我更滑稽。" },
      { en: "Ella: Emma always gets up earlier than me.", cn: "艾玛总是比我起得早。" },
      { en: "Ella: Many people say I'm lazier than Emma, but that's not true!", cn: "很多人说我比艾玛懒，但那不是真的！" },
      { en: "Ella: I work as hard as her!", cn: "我和她一样努力！" },
      { en: "Han Lin: That's really interesting.", cn: "那真有意思。" },
      { en: "Han Lin: Besides singing, how do you both spend your spare time?", cn: "除了唱歌，你们俩的空闲时间都怎么度过？" },
      { en: "Ella: I love playing sports more than anything.", cn: "我最爱做运动。" },
      { en: "Emma: I like reading.", cn: "我喜欢阅读。" },
      { en: "Emma: You see, we're different in many ways, but together, we make a great team!", cn: "你看，我们在很多方面不同，但在一起我们就是一个很棒的团队！" },
      { en: "Han Lin: Thanks for talking with me.", cn: "谢谢和我谈话。" },
      { en: "The twins: Our pleasure!", cn: "不客气！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Same or Different?</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Congratulations on winning the prize at the school music festival!</b><br>Congratulations on doing sth. 祝贺某人做成某事。</li>
          <li><b>You attended the festival last year and this year.</b><br>一般过去时；and 连接两个并列时间状语。</li>
          <li><b>How is this year different?</b><br>How is ... different? 询问“哪里不同”。</li>
          <li><b>There are more students and more activities this year.</b><br>There be 句型；more + 可数名词复数。</li>
          <li><b>I think it is more colourful than last year.</b><br>宾语从句；多音节形容词比较级 more + adj. + than。</li>
          <li><b>As twins, you look very similar.</b><br>as twins 作状语；look 是系动词，后接形容词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>I'm a little quieter than Ella.</b><br>a little 修饰比较级；quiet → quieter。</li>
          <li><b>And she is funnier than me.</b><br>funny → funnier（变 y 为 i 加 -er）。</li>
          <li><b>Emma always gets up earlier than me.</b><br>early → earlier，副词比较级修饰动词短语。</li>
          <li><b>Many people say I'm lazier than Emma, but that's not true!</b><br>宾语从句；lazy → lazier；but 表转折。</li>
          <li><b>I work as hard as her!</b><br>as + 副词原级 + as，表示“和……一样”。</li>
          <li><b>Besides singing, how do you both spend your spare time?</b><br>besides + 动名词；both 作同位语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>We're different in many ways, but together, we make a great team!</b><br>be different in ...；but 表转折；make a great team。</li>
          <li><b>Some people think that friends should be alike, but some other people think that friends should be different.</b><br>that 引导宾语从句；some ... some other ... 表示“一些……另一些……”。</li>
          <li><b>Should friends be similar or different?</b><br>should + 动词原形，征询意见；or 连接选择。</li>
          <li><b>I think a good friend is like a mirror.</b><br>宾语从句；like 作介词，表示“像”。</li>
          <li><b>You can understand people by knowing their friends.</b><br>by + 动名词，表示方式、手段。</li>
          <li><b>We often hang out together because we have similar hobbies and interests.</b><br>because 引导原因状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>He plays badminton better than I do, so he always wins our matches.</b><br>副词比较级 better；so 表示结果；do 替代前文动词。</li>
          <li><b>Because of that, I try harder when I practise, and now I'm getting better at badminton.</b><br>Because of + 名词短语；harder 修饰 try；get better at 表示“越来越擅长”。</li>
          <li><b>He is as serious as me.</b><br>as + 形容词原级 + as，表示“和……一样……”。</li>
          <li><b>When we aren't playing sports, we enjoy reading together.</b><br>when 引导时间状语从句；enjoy doing sth.。</li>
          <li><b>I read more history books than he does, and he reads a lot of novels.</b><br>more + 名词 + than；does 替代 reads history books。</li>
          <li><b>For me, friends who are different make me better.</b><br>who 引导定语从句；make + 宾语 + 形容词作宾补。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Thanks to her, I am becoming more outgoing.</b><br>Thanks to 表示“多亏”；现在进行时表示逐渐变化。</li>
          <li><b>I am less straightforward than he is, but I am glad to have an honest friend.</b><br>less + 形容词 + than 表示“不如……”；be glad to do sth.。</li>
          <li><b>Once upon a time, there were four brothers.</b><br>there be 句型的一般过去时；童话故事的典型开头。</li>
          <li><b>I can see farther than anyone.</b><br>can + 动词原形；farther 是 far 的比较级。</li>
          <li><b>At the top of that tree, there are five eggs in a nest.</b><br>方位介词短语置于句首；there be 表示存在。</li>
          <li><b>I am faster than all of you.</b><br>形容词比较级 faster + than。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>I move as quickly as a cat.</b><br>as + 副词原级 + as，表示“和……一样……”。</li>
          <li><b>He climbed up, took the eggs quietly, and then put them back.</b><br>三个并列谓语用逗号和 and 连接。</li>
          <li><b>I can sew anything together, even something as soft as that leaf.</b><br>as + 形容词原级 + as；even 加强语气。</li>
          <li><b>In no time, the leaf was as good as new.</b><br>in no time 作时间状语；as good as new 固定表达。</li>
          <li><b>The king's daughter was taken away by a dragon.</b><br>一般过去时的被动语态 was taken away。</li>
          <li><b>The king said whoever brought the princess back could marry her.</b><br>whoever 引导宾语从句并作从句主语；间接引语时态后移。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>He moved as quietly as a mouse and quickly freed the princess.</b><br>as + 副词原级 + as；and 连接并列谓语。</li>
          <li><b>The third brother shot it, but its fall broke their ship.</b><br>but 表转折；its 指龙的。</li>
          <li><b>Each brother believed that he did more than the others.</b><br>that 引导宾语从句；more than 表示比较。</li>
          <li><b>Each of you is as good as the others, but you are much stronger together.</b><br>each of + 复数代词作主语，谓语用单数；much 修饰比较级。</li>
          <li><b>It was much better to share than to fight.</b><br>It 作形式主语，真正的主语是 to share；much 修饰 better。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>congratulations on ... 祝贺……</li>
          <li>win the prize 获奖</li>
          <li>the school music festival 学校音乐节</li>
          <li>last year and this year 去年和今年</li>
          <li>more students and more activities 更多学生和更多活动</li>
          <li>more colourful than last year 比去年更丰富多彩</li>
          <li>look very similar 长得很像</li>
          <li>a little quieter 安静一点</li>
          <li>funnier than me 比我更滑稽</li>
          <li>get up earlier 起得更早</li>
          <li>work as hard as her 和她一样努力</li>
          <li>spend your spare time 度过空闲时间</li>
          <li>play sports 做运动</li>
          <li>make a great team 组成很棒的团队</li>
          <li>be like a mirror 像一面镜子</li>
          <li>know people by knowing their friends 通过认识朋友来了解一个人</li>
          <li>a great example 一个很好的例子</li>
          <li>hang out together 一起出去玩</li>
          <li>have similar hobbies and interests 有相似的爱好和兴趣</li>
          <li>play badminton better than I do 羽毛球打得比我好</li>
          <li>win our matches 赢得我们的比赛</li>
          <li>try harder when I practise 练习时更加努力</li>
          <li>be as serious as me 和我一样严肃认真</li>
          <li>enjoy reading together 喜欢一起读书</li>
          <li>share interesting books with each other 互相分享有趣的书</li>
          <li>respect each other's differences 尊重彼此的差异</li>
          <li>learn from each other 互相学习</li>
          <li>be afraid to give his opinion 不敢发表自己的看法</li>
          <li>once upon a time 从前</li>
          <li>at the top of that tree 在那棵树的树顶</li>
          <li>move as quickly as a cat 像猫一样敏捷地移动</li>
          <li>put them back 把它们放回去</li>
          <li>in no time 立刻；很快</li>
          <li>as good as new 完好如新</li>
          <li>take away 带走；抓走</li>
          <li>leave it to me 交给我吧</li>
          <li>free the princess 解救公主</li>
          <li>begin to chase them 开始追赶他们</li>
          <li>sew the ship together 把船缝补起来</li>
          <li>as good as the others 和其他人一样好</li>
          <li>much stronger together 团结起来强大得多</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Same or Different? · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · An Interview with the Twins",
          sentences: [
            { en: "Han Lin: Congratulations on winning the prize at the school music festival!", cn: "恭喜你们在学校音乐节上获奖！" },
            { en: "The twins: Thank you!", cn: "谢谢！" },
            { en: "Han Lin: You attended the festival last year and this year.", cn: "你们去年和今年都参加了音乐节。" },
            { en: "Han Lin: How is this year different?", cn: "今年有什么不同？" },
            { en: "Ella: There are more students and more activities this year.", cn: "今年有更多学生和更多活动。" },
            { en: "Ella: I think it is more colourful than last year.", cn: "我觉得它比去年更丰富多彩。" },
            { en: "Han Lin: As twins, you look very similar.", cn: "作为双胞胎，你们看起来非常像。" },
            { en: "Han Lin: How are you different?", cn: "你们有什么不同？" },
            { en: "Emma: I'm a little quieter than Ella.", cn: "我比埃拉安静一点。" },
            { en: "Emma: And she is funnier than me.", cn: "而她比我更滑稽。" },
            { en: "Ella: Emma always gets up earlier than me.", cn: "艾玛总是比我起得早。" },
            { en: "Ella: Many people say I'm lazier than Emma, but that's not true!", cn: "很多人说我比艾玛懒，但那不是真的！" },
            { en: "Ella: I work as hard as her!", cn: "我和她一样努力！" },
            { en: "Han Lin: That's really interesting.", cn: "那真有意思。" },
            { en: "Han Lin: Besides singing, how do you both spend your spare time?", cn: "除了唱歌，你们俩的空闲时间都怎么度过？" },
            { en: "Ella: I love playing sports more than anything.", cn: "我最爱做运动。" },
            { en: "Emma: I like reading.", cn: "我喜欢阅读。" },
            { en: "Emma: You see, we're different in many ways, but together, we make a great team!", cn: "你看，我们在很多方面不同，但在一起我们就是一个很棒的团队！" },
            { en: "Han Lin: Thanks for talking with me.", cn: "谢谢和我谈话。" },
            { en: "The twins: Our pleasure!", cn: "不客气！" },
          ]
        },
        {
          heading: "Section B 1b · Forum: Should Friends Be Similar or Different?",
          sentences: [
            { en: "Some people think that friends should be alike, but some other people think that friends should be different.", cn: "有些人认为朋友应该相似，而另一些人认为朋友应该不同。" },
            { en: "What do you think?", cn: "你觉得呢？" },
            { en: "Should friends be similar or different?", cn: "朋友应该相似还是不同？" },
            { en: "I think a good friend is like a mirror.", cn: "我认为好朋友就像一面镜子。" },
            { en: "You can understand people by knowing their friends.", cn: "通过了解一个人交的朋友，你可以了解他。" },
            { en: "My friend, Stephen, is a great example.", cn: "我的朋友斯蒂芬就是一个很好的例子。" },
            { en: "We often hang out together because we have similar hobbies and interests.", cn: "我们经常一起出去玩，因为我们有相似的爱好和兴趣。" },
            { en: "For example, we both love sports.", cn: "例如，我们都热爱运动。" },
            { en: "He plays badminton better than I do, so he always wins our matches.", cn: "他羽毛球打得比我好，所以他总是赢我们的比赛。" },
            { en: "Because of that, I try harder when I practise, and now I'm getting better at badminton.", cn: "正因如此，我练习时更加努力，现在我的羽毛球水平越来越高。" },
            { en: "Stephen and I are similar in other ways.", cn: "斯蒂芬和我在其他方面也很相似。" },
            { en: "He is as serious as me.", cn: "他和我一样严肃认真。" },
            { en: "When we aren't playing sports, we enjoy reading together.", cn: "我们不运动的时候，喜欢一起读书。" },
            { en: "I read more history books than he does, and he reads a lot of novels.", cn: "我读的历史书比他多，而他读很多小说。" },
            { en: "We often share interesting books with each other.", cn: "我们经常互相分享有趣的书。" },
            { en: "I don't agree.", cn: "我不同意。" },
            { en: "For me, friends who are different make me better.", cn: "对我来说，不同的朋友让我变得更好。" },
            { en: "I think we should respect each other's differences and learn from each other.", cn: "我认为我们应该尊重彼此的差异，互相学习。" },
            { en: "For example, I am kind of shy, but my best friend, Yuan Lei, is outgoing.", cn: "例如，我有点害羞，但我最好的朋友袁蕾很外向。" },
            { en: "She has a great sense of humour too.", cn: "她也很有幽默感。" },
            { en: "Thanks to her, I am becoming more outgoing.", cn: "多亏了她，我变得越来越外向。" },
            { en: "Now I think meeting new people is really fun!", cn: "现在我觉得认识新朋友真的很有趣！" },
            { en: "I have another friend, Zhang Yong.", cn: "我还有另一个朋友，张勇。" },
            { en: "He is not afraid to give his opinion, especially when he thinks I am making a mistake.", cn: "他不怕说出自己的看法，尤其是当他觉得我犯错的时候。" },
            { en: "I am less straightforward than he is, but I am glad to have an honest friend.", cn: "我不如他直率，但我很高兴有这样一个诚实的朋友。" },
          ]
        },
        {
          heading: "Reading Plus · Four Brothers",
          sentences: [
            { en: "Once upon a time, there were four brothers.", cn: "从前有四兄弟。" },
            { en: "“I can see farther than anyone,” the first brother said.", cn: "“我能比任何人看得更远，”大哥说。" },
            { en: "“At the top of that tree, there are five eggs in a nest.”", cn: "“在那棵树的树顶，巢里有五个蛋。”" },
            { en: "“I am faster than all of you—I move as quickly as a cat,” said the second brother.", cn: "“我比你们所有人都快——我移动起来像猫一样敏捷，”二哥说。" },
            { en: "He climbed up, took the eggs quietly, and then put them back.", cn: "他爬上去，悄悄地把蛋拿下来，然后又放了回去。" },
            { en: "The bird never noticed it.", cn: "那只鸟从来没有察觉到。" },
            { en: "“I can shoot better than all of you,” said the third.", cn: "“我射得比你们所有人都准，”老三说。" },
            { en: "He then shot a leaf above the nest.", cn: "然后他射中了鸟巢上方的一片叶子。" },
            { en: "The fourth brother said, “I can sew anything together, even something as soft as that leaf.”", cn: "老四说：“我能把任何东西缝在一起，甚至是像那片叶子一样柔软的东西。”" },
            { en: "In no time, the leaf was as good as new.", cn: "转眼间，那片叶子就完好如新了。" },
            { en: "Not long after, the king's daughter was taken away by a dragon.", cn: "不久之后，国王的女儿被一条龙抓走了。" },
            { en: "The king said whoever brought the princess back could marry her.", cn: "国王说，谁能把公主带回来，谁就能娶她。" },
            { en: "The first brother said, “I see her! She is far away, on a rock at sea, with the dragon.”", cn: "大哥说：“我看见她了！她很远，在海上的一块岩石上，和那条龙在一起。”" },
            { en: "So the brothers sailed to the rock.", cn: "于是兄弟们航行到那块岩石那里。" },
            { en: "The third brother said, “I may hurt the princess if I shoot the dragon.”", cn: "老三说：“如果我射那条龙，可能会伤到公主。”" },
            { en: "“Leave it to me,” said the second brother.", cn: "“交给我吧，”二哥说。" },
            { en: "He moved as quietly as a mouse and quickly freed the princess.", cn: "他像老鼠一样悄无声息地移动，迅速解救了公主。" },
            { en: "Suddenly, the dragon began to chase them.", cn: "突然，那条龙开始追赶他们。" },
            { en: "The third brother shot it, but its fall broke their ship.", cn: "老三射中了它，但它坠落时砸坏了他们的船。" },
            { en: "Luckily, the fourth brother took his needle and sewed the ship together.", cn: "幸运的是，老四拿出针，把船缝补好了。" },
            { en: "Then they sailed home safely.", cn: "然后他们平安地航行回家。" },
            { en: "The happy king asked, “Which of you will marry my daughter?”", cn: "高兴的国王问：“你们中谁愿意娶我的女儿？”" },
            { en: "The brothers began to argue.", cn: "兄弟们开始争论起来。" },
            { en: "Each brother believed that he did more than the others.", cn: "每个兄弟都认为自己比别人做得更多。" },
            { en: "Finally, the king said, “Each of you is as good as the others, but you are much stronger together. Instead, I give half of my kingdom to you as a reward.”", cn: "最后，国王说：“你们每个人都和其他人一样出色，但你们团结起来会强大得多。作为奖赏，我把半个王国给你们。”" },
            { en: "The brothers were pleased.", cn: "兄弟们很高兴。" },
            { en: "It was much better to share than to fight.", cn: "分享比争斗好得多。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What did the twins win at the school music festival?",
        options: ["The prize at the school music festival.", "The prize for the school newspaper.", "A free trip to another school.", "A new Chinese flute."],
        answer: 0,
        explain: "原文：Han Lin: Congratulations on winning the prize at the school music festival! The twins: Thank you! 可知双胞胎在学校音乐节上获奖。"
      },
      {
        type: "choice",
        question: "According to Ella, how is this year's music festival different?",
        options: ["There are more teachers.", "There are more students and more activities.", "There are more music clubs.", "There are more prizes."],
        answer: 1,
        explain: "原文：Ella: There are more students and more activities this year. 可知今年学生更多、活动更多。"
      },
      {
        type: "choice",
        question: "How is Emma different from Ella?",
        options: ["She is taller than Ella.", "She is funnier than Ella.", "She is a little quieter than Ella.", "She works harder than Ella."],
        answer: 2,
        explain: "原文：Emma: I'm a little quieter than Ella. And she is funnier than me. 可知艾玛比埃拉安静一点，更滑稽的是埃拉；埃拉还说 I work as hard as her，说明两人一样努力，所以 D 不对。"
      },
      {
        type: "choice",
        question: "Why does Matt think that a good friend is like a mirror?",
        options: ["Because friends always have the same hobbies.", "Because a mirror can make people look better.", "Because friends should be different from each other.", "Because you can understand people by knowing their friends."],
        answer: 3,
        explain: "原文：I think a good friend is like a mirror. You can understand people by knowing their friends. 可知 Matt 认为通过一个人交的朋友可以了解他，所以好朋友像镜子。"
      },
      {
        type: "choice",
        question: "Why is Matt getting better at badminton?",
        options: ["Because he tries harder when he practises.", "Because Stephen teaches him every day.", "Because he is taller than Stephen.", "Because he watches matches on TV."],
        answer: 0,
        explain: "原文：He plays badminton better than I do, so he always wins our matches. Because of that, I try harder when I practise, and now I'm getting better at badminton. 可知 Matt 球技提高是因为练习时更加努力。"
      },
      {
        type: "choice",
        question: "Why is Diana glad to have Zhang Yong as a friend?",
        options: ["Because he is very outgoing.", "Because he is an honest friend who gives his opinion directly.", "Because he has a great sense of humour.", "Because he is kind of shy."],
        answer: 1,
        explain: "原文：He is not afraid to give his opinion, especially when he thinks I am making a mistake. I am less straightforward than he is, but I am glad to have an honest friend. 可知 Diana 高兴是因为张勇诚实、敢于直率地给出看法；外向、有幽默感的是袁蕾。"
      },
      {
        type: "choice",
        question: "Which brother saw the princess far away on a rock at sea?",
        options: ["The second brother.", "The third brother.", "The first brother.", "The fourth brother."],
        answer: 2,
        explain: "原文：The first brother said, \"I see her! She is far away, on a rock at sea, with the dragon.\" 可知是老大看见了远在海中岩石上的公主。"
      },
      {
        type: "choice",
        question: "How did the king settle the brothers' argument?",
        options: ["He asked them to fight for the princess.", "He chose the eldest brother to marry her.", "He told them to go back home.", "He gave them half of his kingdom as a reward."],
        answer: 3,
        explain: "原文：Finally, the king said, \"Each of you is as good as the others, but you are much stronger together. Instead, I give half of my kingdom to you as a reward.\" 可知国王把半个王国赏给四兄弟，解决了争论。"
      },
    ]
  },
  {
    id: 4,
    title: "Unit 4 Amazing Plants and Animals",
    status: "ready",
    writing: {
      patterns: [
        { en: "___ is an amazing animal/plant that lives in ___.", cn: "___是一种生活在___的神奇动物/植物。" },
        { en: "It has ___, which helps it ___.", cn: "它有___，这能帮助它___。" },
        { en: "Unlike most other animals, it can ___.", cn: "和大多数其他动物不同，它能___。" },
        { en: "Scientists have found that it is able to ___.", cn: "科学家们发现它能够___。" },
        { en: "What makes it special is that ___.", cn: "让它与众不同的是___。" },
        { en: "Sadly, this kind of ___ is becoming rarer because of ___.", cn: "遗憾的是，这种___正因为___而变得越来越稀少。" },
        { en: "We should take action to protect ___.", cn: "我们应该采取行动保护___。" },
        { en: "If we don't act now, we may never see ___ again.", cn: "如果我们现在不采取行动，我们可能再也看不到___了。" }
      ],
      groupA: [
        {
          title: "The Amazing Venus Flytrap",
          text: "The Venus flytrap is an amazing plant that lives in wet areas of the southeastern United States. It has special leaves shaped like small traps, which helps it catch insects for food. Unlike most other plants, it can move quickly when something touches the tiny hairs inside its leaves. What makes it special is that it can tell the difference between a raindrop and a real insect, so it only closes when necessary. Scientists have found that it takes about ten days for the plant to fully digest an insect before opening again. Sadly, this kind of plant is becoming rarer in the wild because of habitat loss and over-collection by humans. People sometimes take it from nature to keep as a pet plant, which harms the wild population. We should take action to protect its natural home, such as wetlands and forests. If we don't act now, we may never see this fascinating plant growing freely in nature again.",
          cn: "捕蝇草是一种生长在美国东南部潮湿地区的神奇植物。它有形状像小陷阱一样的特殊叶片，这能帮助它捕捉昆虫作为食物。和大多数其他植物不同，当有东西触碰到叶片内的细小绒毛时，它能迅速合拢。让它与众不同的是，它能分辨出雨滴和真正的昆虫，所以只在必要时才闭合。科学家们发现，这种植物大约需要十天才能完全消化一只昆虫，然后再次打开。遗憾的是，这种植物正因为栖息地丧失和人类的过度采集而在野外变得越来越稀少。人们有时会把它从自然中带走当作宠物植物来养，这伤害了野生种群。我们应该采取行动保护它的自然栖息地，比如湿地和森林。如果我们现在不采取行动，我们可能再也看不到这种迷人的植物在大自然中自由生长了。",
          html: "<p>The Venus flytrap is an amazing plant that lives in wet areas of the southeastern United States. It has special leaves shaped like small traps, which helps it catch insects for food. <mark data-n=\"1\">Unlike most other plants, it can move quickly when something touches the tiny hairs inside its leaves.</mark> <mark data-n=\"2\">What makes it special is that it can tell the difference between a raindrop and a real insect, so it only closes when necessary.</mark> Scientists have found that it takes about ten days for the plant to fully digest an insect before opening again. <mark data-n=\"3\">Sadly, this kind of plant is becoming rarer in the wild because of habitat loss and over-collection by humans.</mark> People sometimes take it from nature to keep as a pet plant, which harms the wild population. We should take action to protect its natural home, such as wetlands and forests. If we don't act now, we may never see this fascinating plant growing freely in nature again.</p>",
          notes: [
        { n: 1, text: "用unlike开头进行对比，并嵌套when引导的时间状语从句，突出该植物的独特反应能力。" },
        { n: 2, text: "用“What makes it special is that...”主语从句句型，是说明文中非常实用的“突出特点”的句式。" },
        { n: 3, text: "用“becoming + 比较级”加because of短语说明原因，是环保类作文表达“越来越……”的典型句式。" }
          ]
        },
        {
          title: "The Clever Octopus",
          text: "The octopus is an amazing animal that lives in oceans all around the world. It has eight arms covered with suckers, which helps it hold onto rocks and catch food easily. Unlike most other sea animals, it can change the colour of its skin within seconds to hide from danger. What makes it special is that it is believed to be one of the most intelligent animals in the sea, able to solve simple puzzles and open jars to find food. Scientists have found that some octopuses can even use tools, such as shells, to protect themselves. Sadly, many octopuses are facing danger because of pollution and the warming of ocean water. If people keep throwing rubbish into the sea, their living environment will become more and more difficult. We should take action to protect the oceans by reducing plastic waste. If we don't act now, we may never understand the full wonder of this clever creature.",
          cn: "章鱼是一种生活在世界各大洋中的神奇动物。它有八条布满吸盘的腕足，这能帮助它抓住岩石并轻松捕食。和大多数其他海洋动物不同，它能在几秒钟内改变皮肤的颜色以躲避危险。让它与众不同的是，人们相信它是海洋中最聪明的动物之一，能够解决简单的谜题并打开罐子找食物。科学家们发现，一些章鱼甚至会使用贝壳等工具来保护自己。遗憾的是，许多章鱼正因为污染和海水变暖而面临危险。如果人们继续往海里扔垃圾，它们的生存环境将变得越来越艰难。我们应该通过减少塑料垃圾来采取行动保护海洋。如果我们现在不采取行动，我们可能永远无法真正了解这种聪明生物的奇妙之处。",
          html: "<p>The octopus is an amazing animal that lives in oceans all around the world. <mark data-n=\"1\">It has eight arms covered with suckers, which helps it hold onto rocks and catch food easily.</mark> Unlike most other sea animals, it can change the colour of its skin within seconds to hide from danger. <mark data-n=\"2\">What makes it special is that it is believed to be one of the most intelligent animals in the sea, able to solve simple puzzles and open jars to find food.</mark> Scientists have found that some octopuses can even use tools, such as shells, to protect themselves. Sadly, many octopuses are facing danger because of pollution and the warming of ocean water. <mark data-n=\"3\">If people keep throwing rubbish into the sea, their living environment will become more and more difficult.</mark> We should take action to protect the oceans by reducing plastic waste. If we don't act now, we may never understand the full wonder of this clever creature.</p>",
          notes: [
        { n: 1, text: "用which引导非限制性定语从句补充说明身体结构的作用，信息更紧凑。" },
        { n: 2, text: "用“is believed to be + 最高级”被动语态结构，表达客观、委婉的看法，是说明文的常用句式。" },
        { n: 3, text: "用if条件状语从句加“more and more + 形容词”，表达环境持续恶化的趋势，呼应环保主题。" }
          ]
        }
      ],
      groupB: [
        {
          title: "The Giant Panda",
          en: "The giant panda is an amazing animal that lives in the mountain forests of China. It has black and white fur, which helps it hide among the rocks and snow. Pandas mainly eat bamboo, and they can eat for almost twelve hours every day. Unlike most other bears, pandas move slowly and spend most of their time resting or eating. Sadly, giant pandas became rare in the past because of the loss of bamboo forests. Luckily, thanks to years of hard work, there are now more pandas living safely in nature reserves. We should keep protecting their forests so that future generations can also see these lovely animals.",
          cn: "大熊猫是一种生活在中国山区森林中的神奇动物。它有黑白相间的皮毛，这能帮助它在岩石和雪地中隐藏自己。熊猫主要吃竹子，它们每天差不多要吃十二个小时。和大多数其他熊不同，熊猫行动缓慢，大部分时间都在休息或进食。遗憾的是，由于竹林的减少，大熊猫过去曾一度变得十分稀少。幸运的是，经过多年的努力，现在有更多熊猫安全地生活在自然保护区里。我们应该继续保护它们的森林，这样未来的人们也能看到这些可爱的动物。"
        },
        {
          title: "The Sunflower",
          en: "The sunflower is an amazing plant that grows in many parts of the world. It has a large yellow head, which turns slowly to follow the sun across the sky every day. This movement helps the flower get enough sunlight to grow strong and healthy. What makes it special is that its seeds can be used for cooking oil and food. Farmers often plant sunflowers because they are useful as well as beautiful. Every summer, fields full of sunflowers attract many visitors who come to take photos. I think this bright, cheerful plant always brings a smile to people's faces.",
          cn: "向日葵是一种在世界许多地方生长的神奇植物。它有一个大大的黄色花盘，每天会缓慢转动以跟随太阳在天空中移动。这种运动能帮助这种花获得足够的阳光，长得健壮又健康。让它与众不同的是，它的种子可以用来榨油和做食物。农民们常常种植向日葵，因为它们既有用又美丽。每年夏天，开满向日葵的田野都会吸引许多游客前来拍照。我觉得这种明亮而充满活力的植物总能给人们带来微笑。"
        }
      ]
    },
    vocab: [
      { word: "fan", pos: "n.", phonetic: "/fæn/", meaning: "扇子", example: "Chen Jie: Thanks. It's a folding fan.", exampleCn: "谢谢。这是一把折扇。" },
      { word: "bamboo", pos: "n.", phonetic: "/bæmˈbu/", meaning: "竹子", example: "Ella: Oh! It has a painting of bamboo on it.", exampleCn: "哦！上面有一幅竹子的画。" },
      { word: "painting", pos: "n.", phonetic: "/ˈpeɪn.tɪŋ/", meaning: "绘画；画作", example: "Ella: Oh! It has a painting of bamboo on it.", exampleCn: "哦！上面有一幅竹子的画。" },
      { word: "subject", pos: "n.", phonetic: "/ˈsʌb.dʒɪkt/", meaning: "主题；题材", example: "Chen Jie: Yeah. Bamboo is one of the most popular subjects in Chinese paintings.", exampleCn: "是啊。竹子是中国画中最受欢迎的主题之一。" },
      { word: "symbol", pos: "n.", phonetic: "/ˈsɪmbəl/", meaning: "象征；标志", example: "Chen Jie: It's a symbol of goodness in Chinese culture.", exampleCn: "它是中国文化中善良的象征。" },
      { word: "goodness", pos: "n.", phonetic: "/ˈɡʊdnəs/", meaning: "善良；美德", example: "Chen Jie: It's a symbol of goodness in Chinese culture.", exampleCn: "它是中国文化中善良的象征。" },
      { word: "culture", pos: "n.", phonetic: "/ˈkʌlt͡ʃə/", meaning: "文化", example: "Chen Jie: It's a symbol of goodness in Chinese culture.", exampleCn: "它是中国文化中善良的象征。" },
      { word: "plant", pos: "n.", phonetic: "/plænt/", meaning: "植物", example: "Chen Jie: Well, bamboo is one of the fastest-growing plants.", exampleCn: "嗯，竹子是生长最快的植物之一。" },
      { word: "metre", pos: "n.", phonetic: "/ˈmiːtə/", meaning: "米（长度单位）", example: "Chen Jie: Some bamboo can grow almost one metre in one day.", exampleCn: "有些竹子一天能长将近一米。" },
      { word: "instrument", pos: "n.", phonetic: "/ˈɪnstɹəmənt/", meaning: "乐器；仪器", example: "Chen Jie: People can use it to build houses and make tools and instruments.", exampleCn: "人们可以用它建造房屋、制作工具和乐器。" },
      { word: "bee", pos: "n.", phonetic: "/ˈbiː/", meaning: "蜜蜂", example: "We need each other to live, and bees are one of the best examples of this connection.", exampleCn: "我们彼此依赖才能生存，而蜜蜂就是这种联系最好的例子之一。" },
      { word: "honey", pos: "n.", phonetic: "/ˈhʌni/", meaning: "蜂蜜", example: "Imagine you go to the supermarket in your area, but there are almost no fruits, vegetables, honey, milk, eggs, or chocolate.", exampleCn: "想象一下，你走进当地的超市，但那里几乎没有水果、蔬菜、蜂蜜、牛奶、鸡蛋和巧克力。" },
      { word: "connect", pos: "v.", phonetic: "/kəˈnɛkt/", meaning: "连接；联系", example: "At this moment you realize people, plants, and animals are all connected.", exampleCn: "这时你会意识到，人、植物和动物都是相互联系的。" },
      { word: "connection", pos: "n.", phonetic: "/kəˈnɛkʃən/", meaning: "联系；关联", example: "We need each other to live, and bees are one of the best examples of this connection.", exampleCn: "我们彼此依赖才能生存，而蜜蜂就是这种联系最好的例子之一。" },
      { word: "hard-working", pos: "adj.", phonetic: "/hɑːd/", meaning: "勤劳的；努力工作的", example: "Bees are very hard-working animals, and their greatest work is pollination.", exampleCn: "蜜蜂是非常勤劳的动物，它们最重要的工作是授粉。" },
      { word: "pollination", pos: "n.", phonetic: "/ˌpɑːləˈneɪʃn/", meaning: "授粉", example: "Bees are very hard-working animals, and their greatest work is pollination.", exampleCn: "蜜蜂是非常勤劳的动物，它们最重要的工作是授粉。" },
      { word: "pollen", pos: "n.", phonetic: "/ˈpɒlən/", meaning: "花粉", example: "As they fly from one flower to another, they take pollen with them.", exampleCn: "当它们从一朵花飞到另一朵花时，身上就带上了花粉。" },
      { word: "scientist", pos: "n.", phonetic: "/ˈsaɪ.ən.tɪst/", meaning: "科学家", example: "For this reason, many scientists believe that bees are the most important animals on this planet.", exampleCn: "因此，许多科学家认为蜜蜂是地球上最重要的动物。" },
      { word: "ecosystem", pos: "n.", phonetic: "/ˈiːkəʊˌsɪstəm/", meaning: "生态系统", example: "Bees play an important part in the ecosystem of our planet.", exampleCn: "蜜蜂在我们星球的生态系统中起着重要作用。" },
      { word: "protect", pos: "v.", phonetic: "/pɹəˈtɛkt/", meaning: "保护", example: "Think about what you can do to protect one of the most amazing animals on earth.", exampleCn: "想一想你能做些什么来保护地球上最神奇的动物之一。" },
      { word: "homing pigeon", pos: "n.", phonetic: "/ˈhəʊmɪŋ/", meaning: "信鸽", example: "Suddenly, the captain remembered the homing pigeons.", exampleCn: "突然，船长想起了信鸽。" },
      { word: "captain", pos: "n.", phonetic: "/ˈkæp.tən/", meaning: "船长", example: "The captain sighed.", exampleCn: "船长叹了口气。" },
      { word: "sigh", pos: "v.", phonetic: "/saɪ/", meaning: "叹气", example: "The captain sighed.", exampleCn: "船长叹了口气。" },
      { word: "fog", pos: "n.", phonetic: "/fɒɡ/", meaning: "雾", example: "This was the thickest fog he had ever seen.", exampleCn: "这是他见过的最浓的雾。" },
      { word: "kilometre", pos: "n.", phonetic: "/kɪˈlɒmɪtə/", meaning: "公里；千米", example: "They were over 330 kilometres from the closest land, so he didn't know where to go.", exampleCn: "他们离最近的陆地有 330 多公里，所以他不知道该往哪儿走。" },
      { word: "engine", pos: "n.", phonetic: "/end͡ʒən/", meaning: "发动机", example: "Just ten hours ago they left New York, but now the engine stopped working.", exampleCn: "就在十小时前他们离开纽约，但现在发动机停止了运转。" },
      { word: "message", pos: "n.", phonetic: "/ˈmɛsɪd͡ʒ/", meaning: "消息；信息", example: "He ran to them quickly, wrote a message for help, and tied it to Big Blue's leg.", exampleCn: "他飞快地跑向它们，写了一封求救信，把它系在大蓝的腿上。" },
      { word: "tie", pos: "v.", phonetic: "/taɪ/", meaning: "系；绑", example: "He ran to them quickly, wrote a message for help, and tied it to Big Blue's leg.", exampleCn: "他飞快地跑向它们，写了一封求救信，把它系在大蓝的腿上。" },
      { word: "wing", pos: "n.", phonetic: "/wɪŋ/", meaning: "翅膀", example: "Almost 340 kilometres away, Billy heard fast-moving wings come into his building and go straight to the water bowl.", exampleCn: "在将近 340 公里外，比利听到快速扇动的翅膀飞进他的鸽舍，直奔水碗。" },
      { word: "company", pos: "n.", phonetic: "/ˈkʌmp(ə)ni/", meaning: "公司", example: "He took the note, running as fast as he could to the company office.", exampleCn: "他拿着纸条，以最快的速度跑向公司办公室。" },
    ],
    sentences: [
      { en: "Ella: Oh, what's that, Chen Jie?", cn: "哦，陈洁，那是什么？" },
      { en: "Ella: It's so beautiful!", cn: "它真漂亮！" },
      { en: "Chen Jie: Thanks. It's a folding fan.", cn: "谢谢。这是一把折扇。" },
      { en: "Chen Jie: I bought it last year.", cn: "这是我去年买的。" },
      { en: "Ella: Oh! It has a painting of bamboo on it.", cn: "哦！上面有一幅竹子的画。" },
      { en: "Chen Jie: Yeah. Bamboo is one of the most popular subjects in Chinese paintings.", cn: "是啊。竹子是中国画中最受欢迎的主题之一。" },
      { en: "Chen Jie: It's a symbol of goodness in Chinese culture.", cn: "它是中国文化中善良的象征。" },
      { en: "Ella: I didn't know that before.", cn: "我以前不知道这一点。" },
      { en: "Ella: So, where did you get that fan?", cn: "那么，你是在哪儿买到那把扇子的？" },
      { en: "Chen Jie: At the Bamboo Sea in Sichuan, the largest and oldest bamboo forest in China.", cn: "在四川的竹海——中国最大、最古老的竹林。" },
      { en: "Chen Jie: I learnt lots of interesting things when I was there.", cn: "我在那里学到了许多有趣的东西。" },
      { en: "Ella: Really? Like what?", cn: "真的吗？比如什么呢？" },
      { en: "Chen Jie: Well, bamboo is one of the fastest-growing plants.", cn: "嗯，竹子是生长最快的植物之一。" },
      { en: "Chen Jie: Some bamboo can grow almost one metre in one day.", cn: "有些竹子一天能长将近一米。" },
      { en: "Chen Jie: Also, it's one of the most useful plants in the world.", cn: "而且，它是世界上最有用的植物之一。" },
      { en: "Chen Jie: People can use it to build houses and make tools and instruments.", cn: "人们可以用它建造房屋、制作工具和乐器。" },
      { en: "Ella: Oh, that's interesting.", cn: "哦，真有意思。" },
      { en: "Ella: I remember pandas love to eat bamboo too, right?", cn: "我记得熊猫也爱吃竹子，对吧？" },
      { en: "Chen Jie: Exactly! Actually we eat bamboo shoots too.", cn: "没错！其实我们也吃竹笋。" },
      { en: "Chen Jie: They're really delicious.", cn: "它们真的很好吃。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Amazing Plants and Animals</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Oh, what's that, Chen Jie?</b><br>what's = what is；特殊疑问句 What's that? 用来询问“那是什么”。</li>
          <li><b>It's so beautiful!</b><br>It's = it is；so + 形容词表示“如此……”。</li>
          <li><b>Thanks. It's a folding fan.</b><br>folding 是现在分词作定语，修饰 fan，表示“可折叠的”。</li>
          <li><b>I bought it last year.</b><br>一般过去时；bought 是 buy 的过去式，last year 是过去时间状语。</li>
          <li><b>It has a painting of bamboo on it.</b><br>have ... on it 表示“上面有……”；a painting of bamboo 意为“一幅竹画”。</li>
          <li><b>Bamboo is one of the most popular subjects in Chinese paintings.</b><br>one of the most + 形容词最高级 + 可数名词复数，表示“最……的……之一”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>It's a symbol of goodness in Chinese culture.</b><br>a symbol of ... 表示“……的象征”；in Chinese culture 作状语。</li>
          <li><b>I didn't know that before.</b><br>didn't + 动词原形构成一般过去时的否定句；that 指代上文的内容。</li>
          <li><b>So, where did you get that fan?</b><br>特殊疑问句：疑问词 + did + 主语 + 动词原形；get 在这里表示“买到”。</li>
          <li><b>At the Bamboo Sea in Sichuan, the largest and oldest bamboo forest in China.</b><br>the largest and oldest bamboo forest in China 作 the Bamboo Sea 的同位语；两个最高级用 and 连接。</li>
          <li><b>I learnt lots of interesting things when I was there.</b><br>when 引导时间状语从句；learnt 是 learn 的过去式。</li>
          <li><b>Well, bamboo is one of the fastest-growing plants.</b><br>one of the + 最高级 + 复数名词；fastest-growing 是复合形容词的最高级形式。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Some bamboo can grow almost one metre in one day.</b><br>in one day 表示“在一天之内”；almost 修饰数量，表示“将近”。</li>
          <li><b>Also, it's one of the most useful plants in the world.</b><br>the most useful 是 useful 的最高级；最高级前要加定冠词 the。</li>
          <li><b>People can use it to build houses and make tools and instruments.</b><br>use sth. to do sth. 表示“用某物做某事”；and 连接 build 和 make 两个并列的动词原形。</li>
          <li><b>Imagine you go to the supermarket in your area, but there are almost no fruits, vegetables, honey, milk, eggs, or chocolate.</b><br>imagine 后接宾语从句，从句用陈述语序；there be 句型的否定形式表示“几乎没有”。</li>
          <li><b>How would you feel?</b><br>would 表示假设条件下的结果；How would you feel? 用来引导读者设身处地地思考。</li>
          <li><b>Disappointed? Angry? Sad?</b><br>形容词单独成句，构成省略问句，表示连续追问，语气强烈。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>At this moment you realize people, plants, and animals are all connected.</b><br>realize 后接宾语从句；be connected 表示“相互联系”，all 加强语气。</li>
          <li><b>We need each other to live, and bees are one of the best examples of this connection.</b><br>need sb./sth. to do sth.；one of the best examples of ... 表示“最好的例子之一”。</li>
          <li><b>Bees are very hard-working animals, and their greatest work is pollination.</b><br>greatest 是 great 的最高级；and 连接两个并列分句。</li>
          <li><b>On one trip, they often visit 50 to 100 flowers.</b><br>on one trip 作时间状语；50 to 100 表示数量范围。</li>
          <li><b>As they fly from one flower to another, they take pollen with them.</b><br>as 引导时间状语从句，表示“当……时”；from one ... to another 表示“从一个……到另一个……”。</li>
          <li><b>This action helps plants grow.</b><br>help sb./sth. (to) do sth. 结构中，grow 前省略了 to。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>In fact, without their work, about 80 per cent of the plants in the world cannot grow.</b><br>without their work 表示假设条件；80 per cent of + 名词作主语时，谓语与 of 后的名词保持一致。</li>
          <li><b>For this reason, many scientists believe that bees are the most important animals on this planet.</b><br>for this reason 表示原因；believe 后接宾语从句；the most important 是最高级。</li>
          <li><b>In order to store honey, they create honeycombs.</b><br>in order to do sth. 引导目的状语，可以放在句首。</li>
          <li><b>Another interesting thing about bees is how they communicate.</b><br>how they communicate 是表语从句，用陈述语序。</li>
          <li><b>When a bee finds new food, it uses a dance to tell the others where and how far away the food is.</b><br>when 引导时间状语从句；tell sb. sth.；where and how far away ... 是宾语从句。</li>
          <li><b>However, the number of bees is dropping, and scientists are worried.</b><br>the number of + 复数名词作主语，谓语用单数；however 表示转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Somewhere in the Atlantic Ocean, 1862.</b><br>故事开头的场景说明，用“地点 + 时间”交代背景；1862 读作 eighteen sixty-two。</li>
          <li><b>The captain sighed.</b><br>一般过去时叙事；sighed 是 sigh 的过去式。</li>
          <li><b>This was the thickest fog he had ever seen.</b><br>the thickest 是最高级；he had ever seen 是定语从句，用过去完成时表示“在此之前见过的”。</li>
          <li><b>They were over 330 kilometres from the closest land, so he didn't know where to go.</b><br>over 表示“超过”；so 连接结果；where to go 是“疑问词 + 不定式”结构。</li>
          <li><b>The ship was on its way to Europe.</b><br>on one's way to + 地点 表示“在去某地的路上”。</li>
          <li><b>Just ten hours ago they left New York, but now the engine stopped working.</b><br>ten hours ago 与一般过去时连用；stop doing sth. 表示“停止做某事”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Suddenly, the captain remembered the homing pigeons.</b><br>suddenly 表示“突然”；homing pigeon 中 homing 作定语。</li>
          <li><b>He ran to them quickly, wrote a message for help, and tied it to Big Blue's leg.</b><br>ran、wrote、tied 三个并列谓语都用一般过去时；tie sth. to ... 表示“把某物系在……上”。</li>
          <li><b>Big Blue flew up and then returned almost right away.</b><br>flew 是 fly 的过去式；right away 表示“立刻”。</li>
          <li><b>The captain became more worried.</b><br>became 是 become 的过去式；more worried 是比较级。</li>
          <li><b>Arny flew around and around, higher and higher.</b><br>“比较级 + and + 比较级”表示“越来越……”；around and around 表示“一圈又一圈”。</li>
          <li><b>Soon, the bird was away from the ship, and the captain couldn't see Arny anymore.</b><br>couldn't 表示过去的能力；not ... anymore 表示“不再”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Billy heard fast-moving wings come into his building and go straight to the water bowl.</b><br>hear sb./sth. do sth. 表示“听见某人/某物做某事”，用动词原形；fast-moving 是复合形容词。</li>
          <li><b>He took the note, running as fast as he could to the company office.</b><br>running ... 是现在分词短语作伴随状语；as fast as one can/could 表示“尽可能快”。</li>
          <li><b>There, he learnt Arny had flown in fog and over the sea, for more than four hours.</b><br>learnt 后接宾语从句，从句用过去完成时 had flown；for + 一段时间表示持续。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>a folding fan 一把折扇</li>
          <li>one of the most popular subjects 最受欢迎的主题之一</li>
          <li>in Chinese paintings 在中国画中</li>
          <li>a symbol of goodness 善良的象征</li>
          <li>in Chinese culture 在中国文化中</li>
          <li>at the Bamboo Sea in Sichuan 在四川竹海</li>
          <li>the largest and oldest bamboo forest 最大、最古老的竹林</li>
          <li>one of the fastest-growing plants 生长最快的植物之一</li>
          <li>almost one metre in one day 一天将近一米</li>
          <li>one of the most useful plants 最有用的植物之一</li>
          <li>use sth. to do sth. 用某物做某事</li>
          <li>build houses 建造房屋</li>
          <li>make tools and instruments 制作工具和乐器</li>
          <li>bamboo shoots 竹笋</li>
          <li>be connected 相互联系</li>
          <li>one of the best examples 最好的例子之一</li>
          <li>hard-working animals 勤劳的动物</li>
          <li>one of the most important animals 最重要的动物之一</li>
          <li>on one trip 一次出行</li>
          <li>take pollen with them 把花粉带在身上</li>
          <li>help plants grow 帮助植物生长</li>
          <li>in fact 事实上</li>
          <li>per cent 百分之……</li>
          <li>for this reason 因此；由于这个原因</li>
          <li>one of the most interesting animals 最有趣的动物之一</li>
          <li>in order to 为了</li>
          <li>play an important part in 在……中起重要作用</li>
          <li>protect one of the most amazing animals 保护最神奇的动物之一</li>
          <li>somewhere in the Atlantic Ocean 在大西洋某处</li>
          <li>on its way to Europe 在前往欧洲的途中</li>
          <li>ten hours ago 十小时前</li>
          <li>stop working 停止运转</li>
          <li>tie a message to ... 把消息系在……上</li>
          <li>right away 立刻；马上</li>
          <li>become more worried 变得更担心</li>
          <li>the smaller and younger of the two 两者中更小、更年轻的那个</li>
          <li>throw ... into the air 把……抛向空中</li>
          <li>around and around 一圈又一圈</li>
          <li>higher and higher 越来越高</li>
          <li>away from the ship 离开船</li>
          <li>as fast as he could 尽可能快地</li>
          <li>thanks to 多亏；由于</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Amazing Plants and Animals · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · A Folding Fan and Bamboo (Ella & Chen Jie)",
          sentences: [
            { en: "Ella: Oh, what's that, Chen Jie?", cn: "哦，陈洁，那是什么？" },
            { en: "Ella: It's so beautiful!", cn: "它真漂亮！" },
            { en: "Chen Jie: Thanks. It's a folding fan.", cn: "谢谢。这是一把折扇。" },
            { en: "Chen Jie: I bought it last year.", cn: "这是我去年买的。" },
            { en: "Ella: Oh! It has a painting of bamboo on it.", cn: "哦！上面有一幅竹子的画。" },
            { en: "Chen Jie: Yeah. Bamboo is one of the most popular subjects in Chinese paintings.", cn: "是啊。竹子是中国画中最受欢迎的主题之一。" },
            { en: "Chen Jie: It's a symbol of goodness in Chinese culture.", cn: "它是中国文化中善良的象征。" },
            { en: "Ella: I didn't know that before.", cn: "我以前不知道这一点。" },
            { en: "Ella: So, where did you get that fan?", cn: "那么，你是在哪儿买到那把扇子的？" },
            { en: "Chen Jie: At the Bamboo Sea in Sichuan, the largest and oldest bamboo forest in China.", cn: "在四川的竹海——中国最大、最古老的竹林。" },
            { en: "Chen Jie: I learnt lots of interesting things when I was there.", cn: "我在那里学到了许多有趣的东西。" },
            { en: "Ella: Really? Like what?", cn: "真的吗？比如什么呢？" },
            { en: "Chen Jie: Well, bamboo is one of the fastest-growing plants.", cn: "嗯，竹子是生长最快的植物之一。" },
            { en: "Chen Jie: Some bamboo can grow almost one metre in one day.", cn: "有些竹子一天能长将近一米。" },
            { en: "Chen Jie: Also, it's one of the most useful plants in the world.", cn: "而且，它是世界上最有用的植物之一。" },
            { en: "Chen Jie: People can use it to build houses and make tools and instruments.", cn: "人们可以用它建造房屋、制作工具和乐器。" },
            { en: "Ella: Oh, that's interesting.", cn: "哦，真有意思。" },
            { en: "Ella: I remember pandas love to eat bamboo too, right?", cn: "我记得熊猫也爱吃竹子，对吧？" },
            { en: "Chen Jie: Exactly! Actually we eat bamboo shoots too.", cn: "没错！其实我们也吃竹笋。" },
            { en: "Chen Jie: They're really delicious.", cn: "它们真的很好吃。" },
          ]
        },
        {
          heading: "Section B 1b · We Can't Live Without Bees",
          sentences: [
            { en: "Imagine you go to the supermarket in your area, but there are almost no fruits, vegetables, honey, milk, eggs, or chocolate.", cn: "想象一下，你走进当地的超市，但那里几乎没有水果、蔬菜、蜂蜜、牛奶、鸡蛋和巧克力。" },
            { en: "How would you feel?", cn: "你会有什么感觉？" },
            { en: "Disappointed? Angry? Sad?", cn: "失望？生气？难过？" },
            { en: "At this moment you realize people, plants, and animals are all connected.", cn: "这时你会意识到，人、植物和动物都是相互联系的。" },
            { en: "We need each other to live, and bees are one of the best examples of this connection.", cn: "我们彼此依赖才能生存，而蜜蜂就是这种联系最好的例子之一。" },
            { en: "Bees are very hard-working animals, and their greatest work is pollination.", cn: "蜜蜂是非常勤劳的动物，它们最重要的工作是授粉。" },
            { en: "On one trip, they often visit 50 to 100 flowers.", cn: "一次外出，它们常常要拜访 50 到 100 朵花。" },
            { en: "As they fly from one flower to another, they take pollen with them.", cn: "当它们从一朵花飞到另一朵花时，身上就带上了花粉。" },
            { en: "This action helps plants grow.", cn: "这一行为帮助植物生长。" },
            { en: "In fact, without their work, about 80 per cent of the plants in the world cannot grow.", cn: "事实上，没有它们的工作，世界上大约 80% 的植物都无法生长。" },
            { en: "For this reason, many scientists believe that bees are the most important animals on this planet.", cn: "因此，许多科学家认为蜜蜂是地球上最重要的动物。" },
            { en: "Bees are also one of the most interesting animals in the world.", cn: "蜜蜂还是世界上最有意思的动物之一。" },
            { en: "For example, they work hard together to make their homes.", cn: "例如，它们一起努力建造自己的家。" },
            { en: "In order to store honey, they create honeycombs.", cn: "为了储存蜂蜜，它们建造蜂巢。" },
            { en: "Another interesting thing about bees is how they communicate.", cn: "关于蜜蜂的另一件有趣的事是它们如何交流。" },
            { en: "When a bee finds new food, it uses a dance to tell the others where and how far away the food is.", cn: "当一只蜜蜂发现新食物时，它会用舞蹈告诉其他蜜蜂食物在哪里、有多远。" },
            { en: "Bees play an important part in the ecosystem of our planet.", cn: "蜜蜂在我们星球的生态系统中起着重要作用。" },
            { en: "However, the number of bees is dropping, and scientists are worried.", cn: "然而，蜜蜂的数量正在下降，科学家们很担心。" },
            { en: "They need our help, and there is a lot we can do.", cn: "它们需要我们的帮助，而我们可以做的还有很多。" },
            { en: "Think about what you can do to protect one of the most amazing animals on earth.", cn: "想一想你能做些什么来保护地球上最神奇的动物之一。" },
          ]
        },
        {
          heading: "Reading Plus · The Brave Homing Pigeon",
          sentences: [
            { en: "Somewhere in the Atlantic Ocean, 1862.", cn: "1862 年，大西洋某处。" },
            { en: "The captain sighed.", cn: "船长叹了口气。" },
            { en: "This was the thickest fog he had ever seen.", cn: "这是他见过的最浓的雾。" },
            { en: "They were over 330 kilometres from the closest land, so he didn't know where to go.", cn: "他们离最近的陆地有 330 多公里，所以他不知道该往哪儿走。" },
            { en: "The ship was on its way to Europe.", cn: "这艘船正在前往欧洲的途中。" },
            { en: "Just ten hours ago they left New York, but now the engine stopped working.", cn: "就在十小时前他们离开纽约，但现在发动机停止了运转。" },
            { en: "Clearly, they needed help!", cn: "显然，他们需要帮助！" },
            { en: "Suddenly, the captain remembered the homing pigeons.", cn: "突然，船长想起了信鸽。" },
            { en: "He ran to them quickly, wrote a message for help, and tied it to Big Blue's leg.", cn: "他飞快地跑向它们，写了一封求救信，把它系在大蓝的腿上。" },
            { en: "Big Blue flew up and then returned almost right away.", cn: "大蓝飞了起来，但几乎马上就回来了。" },
            { en: "The captain became more worried.", cn: "船长更担心了。" },
            { en: "\"You are our last hope, little guy,\" said the captain as he tied a note to Arny, the smaller and younger of the two pigeons.", cn: "“你是我们最后的希望了，小家伙。”船长一边把纸条系到阿尔尼腿上，一边说。阿尔尼是两只鸽子中更小、更年轻的那只。" },
            { en: "The captain threw him into the air.", cn: "船长把他抛向空中。" },
            { en: "Arny flew around and around, higher and higher.", cn: "阿尔尼一圈一圈地盘旋，越飞越高。" },
            { en: "Soon, the bird was away from the ship, and the captain couldn't see Arny anymore.", cn: "很快，这只鸟离开了船，船长再也看不见阿尔尼了。" },
            { en: "\"That's a good sign,\" said the captain with more hope.", cn: "“这是个好兆头。”船长带着更多希望说。" },
            { en: "Almost 340 kilometres away, Billy heard fast-moving wings come into his building and go straight to the water bowl.", cn: "在将近 340 公里外，比利听到快速扇动的翅膀飞进他的鸽舍，直奔水碗。" },
            { en: "\"Hi there, little guy. Well, aren't you the thirstiest bird!\" Billy smiled.", cn: "“嗨，小家伙。哎呀，你真是最渴的鸟了！”比利笑了。" },
            { en: "Then he saw the note.", cn: "然后他看到了那张纸条。" },
            { en: "Billy knew what to do.", cn: "比利知道该怎么做。" },
            { en: "He took the note, running as fast as he could to the company office.", cn: "他拿着纸条，以最快的速度跑向公司办公室。" },
            { en: "There, he learnt Arny had flown in fog and over the sea, for more than four hours.", cn: "在那里，他得知阿尔尼在雾中飞行、飞越海面，飞了四个多小时。" },
            { en: "Thanks to Arny, people sent help to the ship.", cn: "多亏了阿尔尼，人们给那艘船派去了救援。" },
            { en: "The captain later explained, \"Arny really is the most amazing bird!\"", cn: "船长后来解释说：“阿尔尼真的是最了不起的鸟！”" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What did Ella see on Chen Jie's folding fan?",
        options: ["A painting of bamboo.", "A photo of pandas.", "A picture of the Bamboo Sea.", "A map of Sichuan."],
        answer: 0,
        explain: "原文 Ella: Oh! It has a painting of bamboo on it. 可知埃拉在折扇上看到了一幅竹子的画。"
      },
      {
        type: "choice",
        question: "Why is bamboo often seen in Chinese paintings?",
        options: ["Because it is one of the fastest-growing plants.", "Because it is a symbol of goodness and one of the most popular subjects in Chinese culture.", "Because pandas love to eat it.", "Because people can use it to build houses."],
        answer: 1,
        explain: "原文 Chen Jie: Bamboo is one of the most popular subjects in Chinese paintings. It's a symbol of goodness in Chinese culture. 可知竹子是中国画中最受欢迎的主题之一，也是中国文化中善良的象征。"
      },
      {
        type: "choice",
        question: "According to Chen Jie, what can people use bamboo for?",
        options: ["To make paper and clothes.", "To feed pandas and other animals.", "To build houses and make tools and instruments.", "To make folding fans only."],
        answer: 2,
        explain: "原文 People can use it to build houses and make tools and instruments. 可知人们可以用竹子建造房屋、制作工具和乐器。"
      },
      {
        type: "choice",
        question: "What is the bees' greatest work?",
        options: ["Pollination.", "Making honey.", "Visiting flowers.", "Building honeycombs."],
        answer: 0,
        explain: "原文 Bees are very hard-working animals, and their greatest work is pollination. 可知蜜蜂最重要的工作是授粉。"
      },
      {
        type: "choice",
        question: "What would happen without the work of bees?",
        options: ["All the flowers in the world would die.", "The number of bees would go up.", "Scientists would not need to work.", "About 80 per cent of the plants in the world cannot grow."],
        answer: 3,
        explain: "原文 In fact, without their work, about 80 per cent of the plants in the world cannot grow. 可知没有蜜蜂的工作，世界上大约 80% 的植物无法生长。"
      },
      {
        type: "choice",
        question: "How do bees tell other bees where the food is?",
        options: ["By making honeycombs.", "By taking pollen with them.", "By using a dance.", "By flying higher and higher."],
        answer: 2,
        explain: "原文 When a bee finds new food, it uses a dance to tell the others where and how far away the food is. 可知蜜蜂用舞蹈告诉同伴食物在哪里、有多远。"
      },
      {
        type: "choice",
        question: "Why did the captain decide to send Arny with a note?",
        options: ["Because Arny was bigger and stronger than Big Blue.", "Because Big Blue returned right away and the captain became more worried.", "Because Arny had flown across the Atlantic before.", "Because the captain wanted to test both pigeons."],
        answer: 1,
        explain: "原文 Big Blue flew up and then returned almost right away. The captain became more worried. 接着船长才把纸条系在阿尔尼身上，可知是因为大蓝马上返回、船长更担心了。"
      },
      {
        type: "choice",
        question: "How long had Arny flown in fog and over the sea?",
        options: ["For about ten hours.", "For almost a year.", "For 330 kilometres.", "For more than four hours."],
        answer: 3,
        explain: "原文 There, he learnt Arny had flown in fog and over the sea, for more than four hours. 可知阿尔尼在雾中、海上飞了四个多小时。"
      },
    ]
  },
  {
    id: 5,
    title: "Unit 5 What a Delicious Meal!",
    status: "ready",
    writing: {
      patterns: [
        { en: "Last ___, I had a wonderful meal at ___.", cn: "上个___，我在___吃了一顿美妙的饭。" },
        { en: "The restaurant was famous for its ___.", cn: "这家餐厅以其___而闻名。" },
        { en: "As soon as the food arrived, I could smell ___.", cn: "食物一上桌，我就能闻到___。" },
        { en: "The ___ tasted so delicious that I couldn't stop eating.", cn: "___太好吃了，我停不下来。" },
        { en: "It was the best ___ I had ever had.", cn: "这是我吃过最好吃的___。" },
        { en: "Not only was the food delicious, but the service was also ___.", cn: "不仅食物好吃，服务也___。" },
        { en: "We ordered ___ as well, which turned out to be a great choice.", cn: "我们还点了___，结果证明是个很棒的选择。" },
        { en: "I will definitely go back to try more dishes there.", cn: "我一定会再回去尝试更多菜品。" }
      ],
      groupA: [
        {
          title: "A Family Dinner for Grandma's Birthday",
          text: "Last Sunday, I had a wonderful meal at a restaurant near my home to celebrate my grandmother's birthday. The restaurant was famous for its traditional dishes, especially its steamed fish and sweet and sour pork. As soon as the food arrived, I could smell the delicious aroma filling the whole table, and everyone's eyes lit up. The steamed fish tasted so delicious that I couldn't stop eating, even though I was already quite full. Not only was the food delicious, but the service was also warm and friendly, which made the evening even more special. We ordered a birthday cake as well, which turned out to be a perfect ending to the meal. While we were eating, my grandmother told funny stories about her childhood, and we all laughed together. It was the best birthday dinner I had ever attended, full of laughter, love and amazing food. I will definitely go back to that restaurant to celebrate other happy moments with my family.",
          cn: "上周日，我在家附近的一家餐厅吃了一顿美妙的饭，庆祝奶奶的生日。这家餐厅以其传统菜肴而闻名，尤其是清蒸鱼和糖醋里脊。食物一上桌，我就能闻到满桌飘香的味道，每个人的眼睛都亮了起来。清蒸鱼太好吃了，尽管我已经很饱了，还是停不下来。不仅食物好吃，服务也热情友好，这让这个夜晚更加特别。我们还点了一个生日蛋糕，结果证明是这顿饭完美的收尾。吃饭的时候，奶奶讲了她小时候的有趣故事，我们都一起笑了起来。这是我参加过最好的生日晚宴，充满了欢笑、爱意和美味的食物。我一定会再回到那家餐厅，和家人庆祝其他快乐的时刻。",
          html: "<p>Last Sunday, I had a wonderful meal at a restaurant near my home to celebrate my grandmother's birthday. The restaurant was famous for its traditional dishes, especially its steamed fish and sweet and sour pork. <mark data-n=\"1\">As soon as the food arrived, I could smell the delicious aroma filling the whole table, and everyone's eyes lit up.</mark> The steamed fish tasted so delicious that I couldn't stop eating, even though I was already quite full. <mark data-n=\"2\">Not only was the food delicious, but the service was also warm and friendly, which made the evening even more special.</mark> We ordered a birthday cake as well, which turned out to be a perfect ending to the meal. While we were eating, my grandmother told funny stories about her childhood, and we all laughed together. <mark data-n=\"3\">It was the best birthday dinner I had ever attended, full of laughter, love and amazing food.</mark> I will definitely go back to that restaurant to celebrate other happy moments with my family.</p>",
          notes: [
        { n: 1, text: "用as soon as引导时间状语从句，突出动作发生的瞬间，增强现场感。" },
        { n: 2, text: "用“not only...but also...”倒装句型（not only后部分倒装was the food），是书面语中的加分亮点。" },
        { n: 3, text: "用最高级the best加had ever attended（过去完成时），强调这是迄今为止最难忘的经历。" }
          ]
        },
        {
          title: "An Unforgettable Hot Pot Night",
          text: "Last winter, my friends and I had a wonderful meal at a hot pot restaurant downtown. The restaurant was famous for its spicy soup base, which many young people in our city love. As soon as the pot started boiling, I could smell the mix of chili and herbs floating through the air. The beef and mushrooms tasted so delicious that we kept ordering more plates without noticing the time passing. Not only was the food tasty, but the atmosphere was also lively, with laughter and chatting at every table around us. We ordered some iced drinks as well, which helped cool down our mouths after the spicy soup. Although it was freezing outside, the hot pot made us feel warm from head to toe. It was the most enjoyable dinner I had had with my friends in a long time. I will definitely organize another hot pot night before the next winter comes.",
          cn: "去年冬天，我和朋友们在市中心的一家火锅店吃了一顿美妙的饭。这家餐厅以其辣味汤底而闻名，我们城市里很多年轻人都喜欢。锅一开始煮沸，我就能闻到辣椒和香料混合在空气中飘散的味道。牛肉和蘑菇太好吃了，我们不停地加菜，都没注意到时间的流逝。不仅食物好吃，气氛也很热闹，周围每张桌子都充满了笑声和谈话声。我们还点了一些冰饮，这帮助我们在吃完辣汤后降降温。虽然外面天寒地冻，但火锅让我们从头到脚都感到温暖。这是我和朋友们很长时间以来吃过最愉快的一顿饭。我一定会在明年冬天来临之前再组织一次火锅之夜。",
          html: "<p>Last winter, my friends and I had a wonderful meal at a hot pot restaurant downtown. <mark data-n=\"1\">The restaurant was famous for its spicy soup base, which many young people in our city love.</mark> As soon as the pot started boiling, I could smell the mix of chili and herbs floating through the air. The beef and mushrooms tasted so delicious that we kept ordering more plates without noticing the time passing. <mark data-n=\"2\">Not only was the food tasty, but the atmosphere was also lively, with laughter and chatting at every table around us.</mark> We ordered some iced drinks as well, which helped cool down our mouths after the spicy soup. <mark data-n=\"3\">Although it was freezing outside, the hot pot made us feel warm from head to toe.</mark> It was the most enjoyable dinner I had had with my friends in a long time. I will definitely organize another hot pot night before the next winter comes.</p>",
          notes: [
        { n: 1, text: "用which引导非限制性定语从句补充说明，使描述更具体、更有说服力。" },
        { n: 2, text: "再次使用not only...but also...倒装句型，强调食物和氛围两方面都很出色。" },
        { n: 3, text: "用although引导让步状语从句，与后面的温暖形成鲜明对比，情感表达更有张力。" }
          ]
        }
      ],
      groupB: [
        {
          title: "A Delicious Breakfast",
          en: "Last weekend, I had a wonderful meal at a small breakfast shop near my school. The shop was famous for its steamed buns and hot soy milk. As soon as the buns arrived, I could smell the fresh smell of meat and vegetables inside. The soup dumplings tasted so delicious that I ordered a second plate right away. The owner was friendly and even gave me a free boiled egg because it was my birthday. It was the best breakfast I had eaten in weeks, and it made my whole morning feel happier. I will definitely visit that shop again next weekend.",
          cn: "上周末，我在学校附近的一家小早餐店吃了一顿美妙的早餐。这家店以包子和热豆浆而闻名。包子一上桌，我就能闻到里面肉和蔬菜的新鲜香味。灌汤包太好吃了，我立刻又点了一份。老板很友好，因为那天是我的生日，还送了我一个免费的水煮蛋。这是我几周以来吃过最好的早餐，让我整个早上都感到更开心。我一定会下个周末再去那家店。"
        },
        {
          title: "A Picnic Lunch in the Park",
          en: "Last Saturday, my family had a lovely picnic lunch in the park near the lake. My mother made sandwiches and fruit salad, while my father brought some homemade juice. As soon as we spread out the blanket, my little brother started asking for food because it smelled so good. The sandwiches tasted so delicious that we finished them all in just a few minutes. We also brought some cookies, which turned out to be a great choice for dessert. While we were eating, we watched people riding boats on the lake and enjoyed the gentle breeze. It was one of the happiest meals I have had this year, surrounded by nature and family.",
          cn: "上周六，我们一家在湖边公园吃了一顿愉快的野餐午餐。妈妈做了三明治和水果沙拉，爸爸则带了一些自制果汁。我们刚铺好毯子，弟弟就因为食物太香而开始要求吃东西。三明治太好吃了，我们几分钟内就全部吃光了。我们还带了一些饼干，结果证明是餐后甜点的绝佳选择。吃饭的时候，我们看着人们在湖上划船，享受着微风。这是我今年吃过最开心的一顿饭之一，身边有大自然，也有家人。"
        }
      ]
    },
    vocab: [
      { word: "dish", pos: "n.", phonetic: "/dɪʃ/", meaning: "菜肴；一道菜", example: "Peter: Hey Teng Fei, can you teach me how to cook a popular Chinese dish?", exampleCn: "嘿，腾飞，你能教我怎么做一道受欢迎的中国菜吗？" },
      { word: "popular", pos: "adj.", phonetic: "/ˈpɒpjʊlə/", meaning: "受欢迎的；流行的", example: "Peter: Hey Teng Fei, can you teach me how to cook a popular Chinese dish?", exampleCn: "嘿，腾飞，你能教我怎么做一道受欢迎的中国菜吗？" },
      { word: "teach", pos: "v.", phonetic: "/tiːt͡ʃ/", meaning: "教；讲授", example: "Peter: Hey Teng Fei, can you teach me how to cook a popular Chinese dish?", exampleCn: "嘿，腾飞，你能教我怎么做一道受欢迎的中国菜吗？" },
      { word: "salt", pos: "n.", phonetic: "/sɔlt/", meaning: "盐", example: "Teng Fei: We need eggs, tomatoes, salt, and sugar.", exampleCn: "我们需要鸡蛋、西红柿、盐和糖。" },
      { word: "sugar", pos: "n.", phonetic: "/ˈʃʊɡə(ɹ)/", meaning: "糖", example: "Teng Fei: We need eggs, tomatoes, salt, and sugar.", exampleCn: "我们需要鸡蛋、西红柿、盐和糖。" },
      { word: "bowl", pos: "n.", phonetic: "/bəʊɫ/", meaning: "碗", example: "Teng Fei: Next, mix the eggs in a bowl.", exampleCn: "接下来，在碗里把鸡蛋搅匀。" },
      { word: "heat", pos: "v.", phonetic: "/hit/", meaning: "加热；把……加热", example: "Teng Fei: Perfect. Then, heat some oil in a pan and add the eggs to it.", exampleCn: "很好。然后，在平底锅里热一些油，把鸡蛋倒进去。" },
      { word: "oil", pos: "n.", phonetic: "/ɔɪl/", meaning: "油", example: "Teng Fei: Perfect. Then, heat some oil in a pan and add the eggs to it.", exampleCn: "很好。然后，在平底锅里热一些油，把鸡蛋倒进去。" },
      { word: "pan", pos: "n.", phonetic: "/pæn/", meaning: "平底锅", example: "Teng Fei: Perfect. Then, heat some oil in a pan and add the eggs to it.", exampleCn: "很好。然后，在平底锅里热一些油，把鸡蛋倒进去。" },
      { word: "simple", pos: "adj.", phonetic: "/ˈsɪmpəl/", meaning: "简单的；容易的", example: "Peter: Wow, it looks so good! How simple!", exampleCn: "哇，看起来太好了！多简单啊！" },
      { word: "visible", pos: "adj.", phonetic: "/ˈvɪzəb(ə)l/", meaning: "看得见的；明显的", example: "“Cooking is love made visible.” That is what my grandmother always told me.", exampleCn: "“烹饪是看得见的爱。”这是我奶奶总是对我说的话。" },
      { word: "memory", pos: "n.", phonetic: "/ˈmɛm(ə)ɹi/", meaning: "回忆；记忆", example: "Every time I sit at the table, after cooking for my family, we create memories.", exampleCn: "每次我为家人做完饭坐到餐桌旁，我们都在创造回忆。" },
      { word: "pumpkin", pos: "n.", phonetic: "/ˈpʌmpkɪn/", meaning: "南瓜", example: "One of my favourite memories is my grandmother's pumpkin pie.", exampleCn: "我最喜爱的回忆之一是奶奶做的南瓜派。" },
      { word: "pie", pos: "n.", phonetic: "/paɪ/", meaning: "派；馅饼", example: "One of my favourite memories is my grandmother's pumpkin pie.", exampleCn: "我最喜爱的回忆之一是奶奶做的南瓜派。" },
      { word: "cinnamon", pos: "n.", phonetic: "/ˈsɪn.ə.mən/", meaning: "肉桂", example: "I still remember the days when the smell of cinnamon filled the room with sweetness.", exampleCn: "我仍然记得那些日子，肉桂的香味让整个房间充满甜蜜。" },
      { word: "sweetness", pos: "n.", phonetic: "/ˈswiːtnəs/", meaning: "甜蜜；甜味", example: "I still remember the days when the smell of cinnamon filled the room with sweetness.", exampleCn: "我仍然记得那些日子，肉桂的香味让整个房间充满甜蜜。" },
      { word: "college", pos: "n.", phonetic: "/ˈkɒlɪd͡ʒ/", meaning: "大学；学院", example: "When she was a college student in the US, she stayed with a host family.", exampleCn: "当她在美国读大学时，她住在一个寄宿家庭里。" },
      { word: "host family", pos: "n.", phonetic: "/həʊst/", meaning: "寄宿家庭", example: "Every time I sit at the table, after cooking for my family, we create memories.", exampleCn: "每次我为家人做完饭坐到餐桌旁，我们都在创造回忆。" },
      { word: "oven", pos: "n.", phonetic: "/ˈʌ.vn̩/", meaning: "烤箱", example: "After that, place the pie in the oven and cook for 40 to 50 minutes.", exampleCn: "之后，把派放进烤箱烤 40 到 50 分钟。" },
      { word: "recipe", pos: "n.", phonetic: "/ˈɹɛs.ə.pi/", meaning: "食谱；配方", example: "Thanks to my grandmother, I love to try new food and new recipes from other countries and cultures.", exampleCn: "多亏了奶奶，我喜欢尝试来自其他国家和文化的新食物与新食谱。" },
      { word: "billion", pos: "num.", phonetic: "/ˈbɪljən/", meaning: "十亿", example: "In fact, around the world, people eat 5 billion pizzas every year!", exampleCn: "事实上，全世界每年人们要吃掉 50 亿个披萨！" },
      { word: "ancient", pos: "adj.", phonetic: "/ˈeɪn.ʃənt/", meaning: "古代的；古老的", example: "This was the ancient form of “pizza”.", exampleCn: "这就是“披萨”的古老形式。" },
      { word: "ingredient", pos: "n.", phonetic: "/ɪnˈɡɹiːdi.ənt/", meaning: "食材；成分", example: "Ingredients: eggs, sugar, cinnamon, salt, pumpkin, cream, pie crust", exampleCn: "食材：鸡蛋、糖、肉桂、盐、南瓜、奶油、派皮" },
      { word: "topping", pos: "n.", phonetic: "/ˈtɒpɪŋ/", meaning: "配料；浇头", example: "The ingredients depended on the area, but there was one thing in common: Everyone put the toppings on some type of bread.", exampleCn: "食材取决于地区，但有一个共同点：每个人都把配料放在某种面包上。" },
      { word: "modern", pos: "adj.", phonetic: "/ˈmɒd(ə)n/", meaning: "现代的", example: "Our modern pizza goes back to the Romans more than 2,000 years ago.", exampleCn: "我们现代的披萨可以追溯到两千多年前的古罗马人。" },
      { word: "olive oil", pos: "n.", phonetic: "/ˈɒlɪv/", meaning: "橄榄油", example: "Teng Fei: Perfect. Then, heat some oil in a pan and add the eggs to it.", exampleCn: "很好。然后，在平底锅里热一些油，把鸡蛋倒进去。" },
      { word: "record", pos: "n.", phonetic: "/ˈɹɛkɔːd/", meaning: "纪录", example: "There are also all kinds of world records.", exampleCn: "还有各种各样的世界纪录。" },
      { word: "kilometre", pos: "n.", phonetic: "/kɪˈlɒmɪtə/", meaning: "公里；千米", example: "It was over 1.9 kilometres long!", exampleCn: "它长达 1.9 公里多！" },
      { word: "local", pos: "adj.", phonetic: "/ˈləʊkl̩/", meaning: "当地的；本地的", example: "Today, pizza is popular all over the world, and different places have their own local pizzas.", exampleCn: "今天，披萨风靡全世界，各地都有自己的地方风味披萨。" },
    ],
    sentences: [
      { en: "Peter: Hey Teng Fei, can you teach me how to cook a popular Chinese dish?", cn: "嘿，腾飞，你能教我怎么做一道受欢迎的中国菜吗？" },
      { en: "Teng Fei: Sure. How about stir-fried eggs and tomatoes?", cn: "当然可以。西红柿炒鸡蛋怎么样？" },
      { en: "Peter: Great idea. How do we make it?", cn: "好主意。我们怎么做呢？" },
      { en: "Teng Fei: We need eggs, tomatoes, salt, and sugar.", cn: "我们需要鸡蛋、西红柿、盐和糖。" },
      { en: "Peter: OK. How many tomatoes and eggs do we need?", cn: "好的。我们需要多少西红柿和鸡蛋？" },
      { en: "Teng Fei: Four tomatoes and three eggs.", cn: "四个西红柿和三个鸡蛋。" },
      { en: "Peter: OK. What should we do with the tomatoes and eggs?", cn: "好的。我们应该怎么处理西红柿和鸡蛋？" },
      { en: "Teng Fei: First, cut the tomatoes into small pieces.", cn: "首先，把西红柿切成小块。" },
      { en: "Teng Fei: Next, mix the eggs in a bowl.", cn: "接下来，在碗里把鸡蛋搅匀。" },
      { en: "Peter: Like this?", cn: "像这样吗？" },
      { en: "Teng Fei: Perfect. Then, heat some oil in a pan and add the eggs to it.", cn: "很好。然后，在平底锅里热一些油，把鸡蛋倒进去。" },
      { en: "Teng Fei: Stir-fry for one minute. Then take the eggs out of the pan.", cn: "翻炒一分钟。然后把鸡蛋从锅里盛出来。" },
      { en: "Peter: Got it.", cn: "明白了。" },
      { en: "Teng Fei: Next, cook the tomatoes in the pan until they're soft. Then, add some salt and sugar.", cn: "接下来，在锅里炒西红柿，直到它们变软。然后加一些盐和糖。" },
      { en: "Peter: What an amazing smell! What's next?", cn: "多香的味道啊！下一步是什么？" },
      { en: "Teng Fei: Finally, put the eggs back into the pan and mix them with the tomatoes.", cn: "最后，把鸡蛋放回锅里，和西红柿一起翻炒均匀。" },
      { en: "Peter: Wow, it looks so good! How simple!", cn: "哇，看起来太好了！多简单啊！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>What a Delicious Meal!</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>can you teach me how to cook a popular Chinese dish?</b><br>teach sb. how to do sth. 教某人如何做某事；how to cook 是“疑问词 + 不定式”，作 teach 的宾语。</li>
          <li><b>How about stir-fried eggs and tomatoes?</b><br>How about + 名词/动名词？用于提出建议。</li>
          <li><b>How many tomatoes and eggs do we need?</b><br>How many + 可数名词复数 询问数量；特殊疑问句用“疑问词 + 助动词 + 主语 + 动词原形”。</li>
          <li><b>Four tomatoes and three eggs.</b><br>用“数词 + 可数名词复数”回答数量；tomato 的复数加 -es。</li>
          <li><b>What should we do with the tomatoes and eggs?</b><br>What should we do with...? 询问如何处理某物；should + 动词原形。</li>
          <li><b>First, cut the tomatoes into small pieces.</b><br>cut sth. into sth. 把某物切成……；first 是表示顺序的副词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Next, mix the eggs in a bowl.</b><br>next 表示顺序；in a bowl 作地点状语。</li>
          <li><b>Then, heat some oil in a pan and add the eggs to it.</b><br>then 表示顺序；add sth. to sth. 把某物加到某物里；and 连接两个并列祈使句。</li>
          <li><b>Stir-fry for one minute.</b><br>祈使句用动词原形开头；for + 一段时间表示持续多久。</li>
          <li><b>Then take the eggs out of the pan.</b><br>take sth. out of sth. 把某物从某物中取出；then 表示先后顺序。</li>
          <li><b>Next, cook the tomatoes in the pan until they're soft.</b><br>until 引导时间状语从句，表示“直到……”；they're = they are。</li>
          <li><b>What an amazing smell!</b><br>What 引导的感叹句：What + a/an + 形容词 + 可数名词单数 (+ 主语 + 谓语)!。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>What's next?</b><br>What's = What is；next 表示“下一步”。</li>
          <li><b>Finally, put the eggs back into the pan and mix them with the tomatoes.</b><br>finally 表示顺序的最后一步；put sth. back into... 把某物放回……；mix sth. with sth. 把某物与某物混合。</li>
          <li><b>How simple!</b><br>How 引导的感叹句：How + 形容词/副词 (+ 主语 + 谓语)!。</li>
          <li><b>That is what my grandmother always told me.</b><br>what 引导表语从句；tell sb. sth. 是双宾语结构。</li>
          <li><b>It's a great way for me to share my love with others.</b><br>It's a great way for sb. to do sth. 结构；share sth. with sb. 与某人分享某物。</li>
          <li><b>Every time I sit at the table, after cooking for my family, we create memories.</b><br>every time 引导时间状语从句；after + 动名词作时间状语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>The smells and the food's taste, along with our conversations, connect us to each other.</b><br>along with 连接并列成分；connect sb. to sb. 把某人同某人联系起来。</li>
          <li><b>What wonderful memories I have!</b><br>What 引导的感叹句：What + 形容词 + 复数名词 + 主语 + 谓语!。</li>
          <li><b>One of my favourite memories is my grandmother's pumpkin pie.</b><br>one of + 复数名词作主语，谓语用单数 is。</li>
          <li><b>She always made it in autumn, when the weather got colder.</b><br>when 引导定语从句，修饰 autumn；get + 比较级表示“变得……”。</li>
          <li><b>Her friendly kitchen was the perfect place to warm up and enjoy a taste of the changing seasons.</b><br>不定式 to warm up and enjoy... 作定语，修饰 the perfect place。</li>
          <li><b>I still remember the days when the smell of cinnamon filled the room with sweetness.</b><br>when 引导定语从句修饰 the days；fill sth. with sth. 用某物充满某物。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Now, every time I smell cinnamon, I think of my grandmother's pumpkin pie.</b><br>every time 引导时间状语从句；think of 表示“想起”。</li>
          <li><b>When she was a college student in the US, she stayed with a host family.</b><br>when 引导时间状语从句；stay with 表示“与……住在一起”。</li>
          <li><b>One year around Thanksgiving, the hostess taught her how to make a pumpkin pie.</b><br>teach sb. how to do sth. 教某人如何做某事；around 表示“前后”。</li>
          <li><b>First, mix the eggs.</b><br>祈使句用动词原形开头；first 表示做法的第一步。</li>
          <li><b>Finally, let the pie cool for at least an hour before serving.</b><br>let sb./sth. + 动词原形；before serving 是“介词 + 动名词”结构。</li>
          <li><b>Grandmother taught me the secret to cooking: Cook with love.</b><br>the secret to doing sth. 做某事的秘诀；冒号后解释说明 secret 的内容。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Do you know pizza is one of the most popular fast foods in the world?</b><br>know 后接宾语从句，从句用陈述语序；one of the most popular + 复数名词。</li>
          <li><b>In fact, around the world, people eat 5 billion pizzas every year!</b><br>数字 + billion 表示数量；every year 与一般现在时连用表示常态。</li>
          <li><b>But where did pizza come from and what makes it so popular?</b><br>特殊疑问句用“疑问词 + 助动词/be + 主语 + 谓语”；make + 宾语 + 形容词。</li>
          <li><b>Thousands of years ago, the Greeks, Italians, and Persians started putting vegetables, oil, cheese, and other things on flat bread.</b><br>start doing sth. 开始做某事；thousands of 表示概数。</li>
          <li><b>The ingredients depended on the area, but there was one thing in common: Everyone put the toppings on some type of bread.</b><br>depend on 表示“取决于”；There be 句型的过去式 there was；冒号后解释说明。</li>
          <li><b>Our modern pizza goes back to the Romans more than 2,000 years ago.</b><br>go back to 表示“追溯到”；more than 表示“超过”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>In the 1700s, a pizza with tomato sauce and cheese became popular in Naples, Italy.</b><br>in the 1700s 表示“在 18 世纪”；with... 作后置定语修饰 a pizza。</li>
          <li><b>Later, Italians brought the pizza to America.</b><br>bring sth. to sp. 把某物带到某地；later 表示“后来”。</li>
          <li><b>Photographs of movie stars and famous athletes with pizza helped it become more and more popular.</b><br>help sb./sth. (to) do sth.；more and more + 形容词表示“越来越……”。</li>
          <li><b>and that led to competitions.</b><br>lead to 表示“导致”；that 指代前面提到的现象。</li>
          <li><b>There are also all kinds of world records.</b><br>There be 句型；all kinds of 表示“各种各样的”。</li>
          <li><b>For example, in 2017, there was a new record for the world's longest pizza.</b><br>for example 用于举例；there was 是 There be 句型过去式。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>It was over 1.9 kilometres long!</b><br>be + 数词 + 单位 + long 表示“长度是……”。</li>
          <li><b>So do you like eating or cooking pizza?</b><br>like doing sth. 喜欢做某事；or 连接两个动名词表示选择。</li>
          <li><b>What is your favourite pizza style?</b><br>What is your favourite...? 用来询问最喜欢的事物。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>how about... 怎么样（提建议）</li>
          <li>stir-fried eggs and tomatoes 西红柿炒鸡蛋</li>
          <li>how many 多少（用于可数名词）</li>
          <li>cut... into... 把……切成……</li>
          <li>small pieces 小块</li>
          <li>mix the eggs 把鸡蛋搅匀</li>
          <li>in a bowl 在碗里</li>
          <li>heat some oil 热一些油</li>
          <li>add... to... 把……加到……里</li>
          <li>stir-fry for one minute 翻炒一分钟</li>
          <li>take... out of... 把……从……中取出</li>
          <li>until they're soft 直到它们变软</li>
          <li>put... back into... 把……放回……里</li>
          <li>mix... with... 把……与……混合</li>
          <li>love made visible 看得见的爱</li>
          <li>share my love with others 与他人分享我的爱</li>
          <li>at the table 在餐桌旁</li>
          <li>connect us to each other 把我们彼此联系起来</li>
          <li>one of my favourite memories 我最喜爱的回忆之一</li>
          <li>in autumn 在秋天</li>
          <li>warm up 取暖；暖和起来</li>
          <li>a taste of the changing seasons 季节更替的味道</li>
          <li>fill the room with sweetness 让房间充满甜蜜</li>
          <li>think of 想起；想到</li>
          <li>a host family 寄宿家庭</li>
          <li>around Thanksgiving 感恩节前后</li>
          <li>pour... into... 把……倒进……</li>
          <li>for at least an hour 至少一个小时</li>
          <li>one of the most popular fast foods 最受欢迎的快餐之一</li>
          <li>around the world 全世界</li>
          <li>every year 每年</li>
          <li>come from 来自</li>
          <li>read on 继续往下读</li>
          <li>thousands of years ago 几千年前</li>
          <li>flat bread 扁面包</li>
          <li>depend on 取决于</li>
          <li>in common 共同的</li>
          <li>some type of bread 某种面包</li>
          <li>the ancient form of “pizza” 披萨的古老形式</li>
          <li>go back to 追溯到</li>
          <li>tomato sauce 番茄酱</li>
          <li>more and more popular 越来越受欢迎</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "What a Delicious Meal! · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Making Stir-fried Eggs and Tomatoes",
          sentences: [
            { en: "Peter: Hey Teng Fei, can you teach me how to cook a popular Chinese dish?", cn: "嘿，腾飞，你能教我怎么做一道受欢迎的中国菜吗？" },
            { en: "Teng Fei: Sure. How about stir-fried eggs and tomatoes?", cn: "当然可以。西红柿炒鸡蛋怎么样？" },
            { en: "Peter: Great idea. How do we make it?", cn: "好主意。我们怎么做呢？" },
            { en: "Teng Fei: We need eggs, tomatoes, salt, and sugar.", cn: "我们需要鸡蛋、西红柿、盐和糖。" },
            { en: "Peter: OK. How many tomatoes and eggs do we need?", cn: "好的。我们需要多少西红柿和鸡蛋？" },
            { en: "Teng Fei: Four tomatoes and three eggs.", cn: "四个西红柿和三个鸡蛋。" },
            { en: "Peter: OK. What should we do with the tomatoes and eggs?", cn: "好的。我们应该怎么处理西红柿和鸡蛋？" },
            { en: "Teng Fei: First, cut the tomatoes into small pieces.", cn: "首先，把西红柿切成小块。" },
            { en: "Teng Fei: Next, mix the eggs in a bowl.", cn: "接下来，在碗里把鸡蛋搅匀。" },
            { en: "Peter: Like this?", cn: "像这样吗？" },
            { en: "Teng Fei: Perfect. Then, heat some oil in a pan and add the eggs to it.", cn: "很好。然后，在平底锅里热一些油，把鸡蛋倒进去。" },
            { en: "Teng Fei: Stir-fry for one minute. Then take the eggs out of the pan.", cn: "翻炒一分钟。然后把鸡蛋从锅里盛出来。" },
            { en: "Peter: Got it.", cn: "明白了。" },
            { en: "Teng Fei: Next, cook the tomatoes in the pan until they're soft. Then, add some salt and sugar.", cn: "接下来，在锅里炒西红柿，直到它们变软。然后加一些盐和糖。" },
            { en: "Peter: What an amazing smell! What's next?", cn: "多香的味道啊！下一步是什么？" },
            { en: "Teng Fei: Finally, put the eggs back into the pan and mix them with the tomatoes.", cn: "最后，把鸡蛋放回锅里，和西红柿一起翻炒均匀。" },
            { en: "Peter: Wow, it looks so good! How simple!", cn: "哇，看起来太好了！多简单啊！" },
          ]
        },
        {
          heading: "Section B 1b · Food for Thought (with Pumpkin Pie Recipe)",
          sentences: [
            { en: "“Cooking is love made visible.” That is what my grandmother always told me.", cn: "“烹饪是看得见的爱。”这是我奶奶总是对我说的话。" },
            { en: "Thanks to her, I love cooking.", cn: "因为她，我喜欢上了做饭。" },
            { en: "It's a great way for me to share my love with others.", cn: "这对我来说是与他人分享爱的一种很好的方式。" },
            { en: "Every time I sit at the table, after cooking for my family, we create memories.", cn: "每次我为家人做完饭坐到餐桌旁，我们都在创造回忆。" },
            { en: "The smells and the food's taste, along with our conversations, connect us to each other.", cn: "饭菜的香味与味道，连同我们的交谈，把我们彼此联系在一起。" },
            { en: "What wonderful memories I have!", cn: "我拥有多么美好的回忆啊！" },
            { en: "One of my favourite memories is my grandmother's pumpkin pie.", cn: "我最喜爱的回忆之一是奶奶做的南瓜派。" },
            { en: "She always made it in autumn, when the weather got colder.", cn: "她总是在秋天做它，那时天气开始变冷。" },
            { en: "Her friendly kitchen was the perfect place to warm up and enjoy a taste of the changing seasons.", cn: "她那亲切的厨房是温暖身心、品味季节更替味道的绝佳去处。" },
            { en: "I still remember the days when the smell of cinnamon filled the room with sweetness.", cn: "我仍然记得那些日子，肉桂的香味让整个房间充满甜蜜。" },
            { en: "Now, every time I smell cinnamon, I think of my grandmother's pumpkin pie.", cn: "现在，每当我闻到肉桂的味道，就会想起奶奶的南瓜派。" },
            { en: "My grandmother told me about her first pumpkin pie.", cn: "奶奶给我讲了她第一次做南瓜派的事。" },
            { en: "When she was a college student in the US, she stayed with a host family.", cn: "当她在美国读大学时，她住在一个寄宿家庭里。" },
            { en: "One year around Thanksgiving, the hostess taught her how to make a pumpkin pie.", cn: "有一年感恩节前后，女主人教她做南瓜派。" },
            { en: "Many years later, she taught me how to make it too.", cn: "许多年后，她也教了我怎么做。" },
            { en: "Ingredients: eggs, sugar, cinnamon, salt, pumpkin, cream, pie crust", cn: "食材：鸡蛋、糖、肉桂、盐、南瓜、奶油、派皮" },
            { en: "First, mix the eggs.", cn: "首先，把鸡蛋打散。" },
            { en: "Then, add the sugar, cinnamon, salt, pumpkin, and cream.", cn: "然后，加入糖、肉桂、盐、南瓜和奶油。" },
            { en: "Next, pour the mixture into the pie crust.", cn: "接下来，把混合物倒进派皮里。" },
            { en: "After that, place the pie in the oven and cook for 40 to 50 minutes.", cn: "之后，把派放进烤箱烤 40 到 50 分钟。" },
            { en: "Finally, let the pie cool for at least an hour before serving.", cn: "最后，让派冷却至少一个小时再端上桌。" },
            { en: "My grandmother loved learning how to make food from other cultures.", cn: "我奶奶喜欢学习做其他文化中的食物。" },
            { en: "“It's my way of making friends from around the world,” she said.", cn: "“这是我和世界各地的人交朋友的方式，”她说。" },
            { en: "Grandmother taught me the secret to cooking: Cook with love.", cn: "奶奶教了我烹饪的秘诀：用爱去做。" },
            { en: "Thanks to my grandmother, I love to try new food and new recipes from other countries and cultures.", cn: "多亏了奶奶，我喜欢尝试来自其他国家和文化的新食物与新食谱。" },
          ]
        },
        {
          heading: "Reading Plus · The History of Pizza",
          sentences: [
            { en: "Do you know pizza is one of the most popular fast foods in the world?", cn: "你知道披萨是世界上最受欢迎的快餐之一吗？" },
            { en: "In fact, around the world, people eat 5 billion pizzas every year!", cn: "事实上，全世界每年人们要吃掉 50 亿个披萨！" },
            { en: "But where did pizza come from and what makes it so popular?", cn: "但披萨来自哪里，又是什么让它如此受欢迎呢？" },
            { en: "Read on to find out.", cn: "继续往下读就能找到答案。" },
            { en: "Thousands of years ago, the Greeks, Italians, and Persians started putting vegetables, oil, cheese, and other things on flat bread.", cn: "几千年前，希腊人、意大利人和波斯人开始把蔬菜、油、奶酪等东西放在扁面包上。" },
            { en: "The ingredients depended on the area, but there was one thing in common: Everyone put the toppings on some type of bread.", cn: "食材取决于地区，但有一个共同点：每个人都把配料放在某种面包上。" },
            { en: "This was the ancient form of “pizza”.", cn: "这就是“披萨”的古老形式。" },
            { en: "Our modern pizza goes back to the Romans more than 2,000 years ago.", cn: "我们现代的披萨可以追溯到两千多年前的古罗马人。" },
            { en: "They put cheese and olive oil on bread.", cn: "他们把奶酪和橄榄油放在面包上。" },
            { en: "In the 1700s, a pizza with tomato sauce and cheese became popular in Naples, Italy.", cn: "18 世纪时，一种加番茄酱和奶酪的披萨在意大利那不勒斯流行起来。" },
            { en: "Later, Italians brought the pizza to America, and then it became a popular food all over the world, with different pizzas from different places.", cn: "后来，意大利人把披萨带到了美国，随后它成为风靡世界的美食，各地有各自不同风味的披萨。" },
            { en: "Photographs of movie stars and famous athletes with pizza helped it become more and more popular, and that led to competitions.", cn: "电影明星和著名运动员与披萨的合影让它越来越受欢迎，这也催生了各种比赛。" },
            { en: "Today, we have the World Pizza Games.", cn: "今天我们有“世界披萨大赛”。" },
            { en: "There are also all kinds of world records.", cn: "还有各种各样的世界纪录。" },
            { en: "For example, in 2017, there was a new record for the world's longest pizza.", cn: "例如，2017 年诞生了一项新的世界最长披萨纪录。" },
            { en: "It was over 1.9 kilometres long!", cn: "它长达 1.9 公里多！" },
            { en: "Today, pizza is popular all over the world, and different places have their own local pizzas.", cn: "今天，披萨风靡全世界，各地都有自己的地方风味披萨。" },
            { en: "So do you like eating or cooking pizza?", cn: "那么你是喜欢吃披萨还是做披萨？" },
            { en: "What is your favourite pizza style?", cn: "你最喜欢哪种风格的披萨？" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Teng Fei suggest making?",
        options: ["Mashed potatoes.", "Stir-fried eggs and tomatoes.", "A pumpkin pie.", "A pizza."],
        answer: 1,
        explain: "原文 Teng Fei: Sure. How about stir-fried eggs and tomatoes? 可知腾飞建议做西红柿炒鸡蛋。"
      },
      {
        type: "choice",
        question: "How many tomatoes and eggs do they need?",
        options: ["Four tomatoes and three eggs.", "Three tomatoes and four eggs.", "Four tomatoes and four eggs.", "Three tomatoes and three eggs."],
        answer: 0,
        explain: "原文 Teng Fei: Four tomatoes and three eggs. 可知需要四个西红柿和三个鸡蛋。"
      },
      {
        type: "choice",
        question: "What do they do with the tomatoes first?",
        options: ["Heat some oil in a pan.", "Mix the eggs in a bowl.", "Cut the tomatoes into small pieces.", "Take the eggs out of the pan."],
        answer: 2,
        explain: "原文 Teng Fei: First, cut the tomatoes into small pieces. 可知第一步是把西红柿切成小块。"
      },
      {
        type: "choice",
        question: "Which sentence from the conversation is an exclamatory sentence (感叹句)?",
        options: ["Like this?", "Got it.", "What's next?", "What an amazing smell!"],
        answer: 3,
        explain: "原文 Peter: What an amazing smell! 是由 what 引导的感叹句，其余三句是疑问句或简短答语。"
      },
      {
        type: "choice",
        question: "Why does the writer love cooking?",
        options: ["Because it is a great way to share love with others.", "Because her grandmother cooked every day for her.", "Because she wants to become a cook.", "Because cooking is easier than studying."],
        answer: 0,
        explain: "原文 Thanks to her, I love cooking. It's a great way for me to share my love with others. 可知作者爱做饭，是因为这是与他人分享爱的好方式。"
      },
      {
        type: "choice",
        question: "Where did the grandmother learn to make a pumpkin pie?",
        options: ["From the writer's mother.", "From a cookbook at home.", "From her hostess in the US.", "From a bakery in Italy."],
        answer: 2,
        explain: "原文 When she was a college student in the US, she stayed with a host family. ... the hostess taught her how to make a pumpkin pie. 可知奶奶在美国的寄宿家庭里向女主人学做南瓜派。"
      },
      {
        type: "choice",
        question: "How long should the pie cool before serving?",
        options: ["For 40 to 50 minutes.", "For at least an hour.", "For ten minutes.", "For at least a day."],
        answer: 1,
        explain: "原文 Finally, let the pie cool for at least an hour before serving. 可知派要冷却至少一个小时再端上桌。"
      },
      {
        type: "choice",
        question: "What is The History of Pizza mainly about?",
        options: ["How to cook a pizza at home.", "The best pizza restaurants in Naples.", "The world's longest pizza record.", "The history and popularity of pizza around the world."],
        answer: 3,
        explain: "Reading Plus 全文按时间顺序介绍披萨从古到今的发展，并说明它在全世界流行，因此主要内容是披萨的历史与世界范围的流行。"
      },
    ]
  },
  {
    id: 6,
    title: "Unit 6 Plan for Yourself",
    status: "ready",
    writing: {
      patterns: [
        { en: "In the new year, I am going to ___.", cn: "新的一年，我打算___。" },
        { en: "First of all, I plan to ___ in order to ___.", cn: "首先，我计划___以便___。" },
        { en: "I will also try my best to ___.", cn: "我还会尽力___。" },
        { en: "If I keep working hard, I believe I will ___.", cn: "如果我继续努力，我相信我会___。" },
        { en: "By the end of this year, I hope to have ___.", cn: "到今年年底，我希望已经___。" },
        { en: "To make my plan work, I need to ___ every day.", cn: "为了让我的计划奏效，我需要每天___。" },
        { en: "I know it won't be easy, but I am determined to ___.", cn: "我知道这不容易，但我决心___。" },
        { en: "I am looking forward to seeing the new me next year.", cn: "我期待着明年看到一个全新的自己。" }
      ],
      groupA: [
        {
          title: "My Plan for Next Year",
          text: "In the new year, I am going to make several changes to become a better version of myself. First of all, I plan to get up earlier every morning in order to have more time for breakfast and exercise. I will also try my best to read at least two books every month, since reading always helps me learn new things. If I keep working hard on my English, I believe I will be able to speak more confidently by the summer. To make my plan work, I need to practise speaking English for twenty minutes every day without giving up. By the end of this year, I hope to have joined the school basketball team and made more friends there. I know it won't be easy to change my old habits, but I am determined to stick to my plan no matter what happens. Whenever I feel like giving up, I will remember why I started in the first place. I am looking forward to seeing the new me next year.",
          cn: "新的一年，我打算做出一些改变，成为更好的自己。首先，我计划每天早上早起，以便有更多时间吃早餐和锻炼身体。我还会尽力每个月至少读两本书，因为阅读总能帮助我学到新东西。如果我在英语上继续努力，我相信到夏天我能说得更自信。为了让我的计划奏效，我需要每天坚持练习说英语二十分钟，绝不放弃。到今年年底，我希望已经加入了学校篮球队，并在那里交到更多朋友。我知道改变旧习惯并不容易，但我决心无论发生什么都坚持我的计划。每当我想放弃的时候，我都会想起自己当初为什么开始。我期待着明年看到一个全新的自己。",
          html: "<p>In the new year, I am going to make several changes to become a better version of myself. <mark data-n=\"1\">First of all, I plan to get up earlier every morning in order to have more time for breakfast and exercise.</mark> I will also try my best to read at least two books every month, since reading always helps me learn new things. <mark data-n=\"2\">If I keep working hard on my English, I believe I will be able to speak more confidently by the summer.</mark> To make my plan work, I need to practise speaking English for twenty minutes every day without giving up. <mark data-n=\"3\">By the end of this year, I hope to have joined the school basketball team and made more friends there.</mark> I know it won't be easy to change my old habits, but I am determined to stick to my plan no matter what happens. Whenever I feel like giving up, I will remember why I started in the first place. I am looking forward to seeing the new me next year.</p>",
          notes: [
        { n: 1, text: "用in order to引导目的状语，清楚说明计划背后的原因，逻辑更严密。" },
        { n: 2, text: "用if条件状语从句加will构成一般将来时，表达“如果……我相信会……”的自信态度。" },
        { n: 3, text: "用“hope to have done”完成式不定式，表示到未来某个时间点“希望已经完成”的状态，是很地道的高级句式。" }
          ]
        },
        {
          title: "Becoming a Better Student",
          text: "In the new year, I am going to focus more on improving my study habits. First of all, I plan to make a clear study schedule in order to use my time more wisely every week. I will also try my best to ask my teachers questions whenever I don't understand something, instead of staying silent. If I keep reviewing my lessons every night, I believe I will remember what I learn much better than before. To make my plan work, I need to turn off my phone while doing homework every evening. By the end of this year, I hope to have improved my grades in maths and science. I know it won't be easy, but I am determined to work step by step instead of giving up halfway. The more effort I put in now, the more confident I will feel during exams. I am looking forward to seeing the new me next year, full of knowledge and confidence.",
          cn: "新的一年，我打算更专注于改善我的学习习惯。首先，我计划制定一个清晰的学习计划表，以便每周更明智地利用时间。我还会尽力在不懂的时候主动问老师问题，而不是保持沉默。如果我每晚坚持复习功课，我相信我对所学知识的记忆会比以前好得多。为了让我的计划奏效，我需要每天晚上做作业时关掉手机。到今年年底，我希望已经提高了数学和科学的成绩。我知道这不容易，但我决心一步一步地努力，而不是半途而废。我现在付出的努力越多，考试时我就会感到越自信。我期待着明年看到一个充满知识和自信的全新的自己。",
          html: "<p>In the new year, I am going to focus more on improving my study habits. First of all, I plan to make a clear study schedule in order to use my time more wisely every week. <mark data-n=\"1\">I will also try my best to ask my teachers questions whenever I don't understand something, instead of staying silent.</mark> If I keep reviewing my lessons every night, I believe I will remember what I learn much better than before. <mark data-n=\"2\">To make my plan work, I need to turn off my phone while doing homework every evening.</mark> By the end of this year, I hope to have improved my grades in maths and science. I know it won't be easy, but I am determined to work step by step instead of giving up halfway. <mark data-n=\"3\">The more effort I put in now, the more confident I will feel during exams.</mark> I am looking forward to seeing the new me next year, full of knowledge and confidence.</p>",
          notes: [
        { n: 1, text: "用whenever引导时间状语从句，加instead of doing表达“而不是……”的对比，态度更积极主动。" },
        { n: 2, text: "用while doing表示伴随的时间状语，描述计划执行的具体场景，更真实具体。" },
        { n: 3, text: "再次用“the more..., the more...”句型表达努力与自信之间的递进关系，收尾很有力。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My Health Plan",
          en: "In the new year, I am going to take better care of my health. First of all, I plan to go to bed earlier in order to get enough sleep every night. I will also try my best to eat more vegetables and less fast food. If I keep exercising three times a week, I believe I will become stronger and healthier. By the end of this year, I hope to have learned how to swim well. I know it won't be easy to change my habits, but I am determined to keep trying. I am looking forward to becoming a healthier and happier person.",
          cn: "新的一年，我打算更好地照顾自己的健康。首先，我计划早点睡觉，以便每晚获得足够的睡眠。我还会尽力多吃蔬菜、少吃快餐。如果我坚持每周锻炼三次，我相信我会变得更强壮、更健康。到今年年底，我希望已经学会了游泳。我知道改变习惯不容易，但我决心一直坚持下去。我期待着成为一个更健康、更快乐的人。"
        },
        {
          title: "Learning a New Skill",
          en: "In the new year, I am going to learn how to play the guitar. First of all, I plan to practise for thirty minutes every day in order to improve quickly. I will also try my best to learn one new song every month. If I keep practising patiently, I believe I will be able to play for my family by summer. To make my plan work, I need to save some money to buy a better guitar. I know it won't be easy at the beginning, but I am determined to never give up. I am looking forward to seeing how much progress I can make this year.",
          cn: "新的一年，我打算学习弹吉他。首先，我计划每天练习三十分钟，以便能更快地进步。我还会尽力每个月学会一首新歌。如果我坚持耐心练习，我相信到夏天我就能弹给家人听了。为了让我的计划奏效，我需要攒钱买一把更好的吉他。我知道一开始不会容易，但我决心绝不放弃。我期待着看看今年我能取得多大的进步。"
        }
      ]
    },
    vocab: [
      { word: "essay", pos: "n.", phonetic: "/ˈɛˌseɪ/", meaning: "散文；文章", example: "Fu Xing: It's a book of essays by a famous Chinese writer.", exampleCn: "是一本著名中国作家的散文集。" },
      { word: "famous", pos: "adj.", phonetic: "/ˈfeɪməs/", meaning: "著名的", example: "Fu Xing: It's a book of essays by a famous Chinese writer.", exampleCn: "是一本著名中国作家的散文集。" },
      { word: "writer", pos: "n.", phonetic: "/ˈɹaɪ.tə/", meaning: "作家；作者", example: "Fu Xing: It's a book of essays by a famous Chinese writer.", exampleCn: "是一本著名中国作家的散文集。" },
      { word: "classic", pos: "n.", phonetic: "/ˈklæ.sɪk/", meaning: "经典作品；名著", example: "Fu Xing: I'm going to read more classics.", exampleCn: "我打算多读一些经典作品。" },
      { word: "wonderful", pos: "adj.", phonetic: "/ˈwʌn.də.fl/", meaning: "精彩的；极好的", example: "Adam: Your plan sounds wonderful!", exampleCn: "你的计划听起来棒极了！" },
      { word: "parent", pos: "n.", phonetic: "/ˈpɛəɹənt/", meaning: "父亲；母亲（复数指父母）", example: "Adam: My parents want me to be a doctor, but I'm not sure about that.", exampleCn: "我父母想让我当医生，但我对此不太确定。" },
      { word: "doctor", pos: "n.", phonetic: "/ˈdɒktə/", meaning: "医生", example: "Adam: My parents want me to be a doctor, but I'm not sure about that.", exampleCn: "我父母想让我当医生，但我对此不太确定。" },
      { word: "worry", pos: "v.", phonetic: "/ˈwɒɹi/", meaning: "担心；发愁", example: "Fu Xing: Well, don't worry.", exampleCn: "嗯，别担心。" },
      { word: "sure", pos: "adj.", phonetic: "/ʃoː/", meaning: "确定的；有把握的", example: "Adam: My parents want me to be a doctor, but I'm not sure about that.", exampleCn: "我父母想让我当医生，但我对此不太确定。" },
      { word: "anything", pos: "pron.", phonetic: "/ˈɛ.nə.θɪŋ/", meaning: "任何事物", example: "Fu Xing: Then you can do anything you want!", exampleCn: "那样你就能做任何你想做的事了！" },
      { word: "resolution", pos: "n.", phonetic: "/ˌɹɛzəˈluːʃ(ə)n/", meaning: "决心；决定", example: "Do you know what a resolution is?", exampleCn: "你知道决心是什么吗？" },
      { word: "promise", pos: "n.", phonetic: "/ˈpɹɒmɪs/", meaning: "承诺；诺言", example: "A resolution is a promise that you make to yourself.", exampleCn: "决心是你对自己许下的承诺。" },
      { word: "improve", pos: "v.", phonetic: "/ɪmˈpɹuːv/", meaning: "改善；提高", example: "People make resolutions to improve their life.", exampleCn: "人们下决心是为了改善生活。" },
      { word: "common", pos: "adj.", phonetic: "/ˈkɒmən/", meaning: "常见的；普遍的", example: "The most common kind is a New Year's resolution.", exampleCn: "最常见的一种是新年决心。" },
      { word: "physical", pos: "adj.", phonetic: "/ˈfɪzɪkəl/", meaning: "身体的；物质的", example: "Some are about physical health.", exampleCn: "有些是关于身体健康的。" },
      { word: "healthily", pos: "adv.", phonetic: "/ˈhelθɪli/", meaning: "健康地", example: "For example, some people may promise to exercise more or eat more healthily.", exampleCn: "例如，有些人可能会承诺多锻炼、吃得更健康。" },
      { word: "hobby", pos: "n.", phonetic: "/ˈhɒ.bi/", meaning: "爱好", example: "People might decide they are going to take up a hobby, like painting or photography.", exampleCn: "人们可能决定开始培养一项爱好，比如绘画或摄影。" },
      { word: "self-improvement", pos: "n.", phonetic: "/sɛlf/", meaning: "自我提高；自我完善", example: "And some resolutions have to do with self-improvement, like becoming more confident or organized.", exampleCn: "还有些决心与自我提高有关，比如变得更自信、更有条理。" },
      { word: "confident", pos: "adj.", phonetic: "/ˈkɒn.fɪ.dənt/", meaning: "自信的", example: "And some resolutions have to do with self-improvement, like becoming more confident or organized.", exampleCn: "还有些决心与自我提高有关，比如变得更自信、更有条理。" },
      { word: "organized", pos: "adj.", phonetic: "/ˈɔːɡənaɪzd/", meaning: "有条理的；有组织的", example: "And some resolutions have to do with self-improvement, like becoming more confident or organized.", exampleCn: "还有些决心与自我提高有关，比如变得更自信、更有条理。" },
      { word: "grasshopper", pos: "n.", phonetic: "/ɡɹæsˌhɒpə(ɹ)/", meaning: "蚱蜢；蝗虫", example: "The ant and the grasshopper were in the farmer's field.", exampleCn: "蚂蚁和蚱蜢在一块农田里。" },
      { word: "ant", pos: "n.", phonetic: "/ɛnt/", meaning: "蚂蚁", example: "The ant and the grasshopper were in the farmer's field.", exampleCn: "蚂蚁和蚱蜢在一块农田里。" },
      { word: "field", pos: "n.", phonetic: "/fiːld/", meaning: "田地；田野", example: "The ant and the grasshopper were in the farmer's field.", exampleCn: "蚂蚁和蚱蜢在一块农田里。" },
      { word: "collect", pos: "v.", phonetic: "/kəˈlɛkt/", meaning: "收集；采集", example: "She wanted to collect lots of wood.", exampleCn: "她想收集很多木柴。" },
      { word: "relax", pos: "v.", phonetic: "/ɹɪˈlæks/", meaning: "放松；休息", example: "The grasshopper was relaxing in the sun.", exampleCn: "蚱蜢正在阳光下休息。" },
      { word: "violin", pos: "n.", phonetic: "/ˌvɑe.ɘˈlɘn/", meaning: "小提琴", example: "The ant continued to take corn home every day, but the grasshopper just played his violin and danced around.", exampleCn: "蚂蚁每天继续把玉米搬回家，而蚱蜢只是拉小提琴、到处跳舞。" },
      { word: "prepare", pos: "v.", phonetic: "/pɹɪˈpɛə/", meaning: "准备", example: "“I have to take this corn home. I'm preparing for the winter.”", exampleCn: "“我得把这些玉米搬回家。我在为冬天做准备。”" },
      { word: "autumn", pos: "n.", phonetic: "/ˈɔːtəm/", meaning: "秋天", example: "The autumn arrived and the weather became cool and windy.", exampleCn: "秋天到了，天气变得凉爽又多风。" },
      { word: "wind", pos: "n.", phonetic: "/ˈwaɪnd/", meaning: "风", example: "The poor ant had to fight her way through the wind.", exampleCn: "可怜的蚂蚁不得不顶着风艰难前行。" },
      { word: "wood", pos: "n.", phonetic: "/wʊd/", meaning: "木柴；木头", example: "She wanted to collect lots of wood.", exampleCn: "她想收集很多木柴。" },
    ],
    sentences: [
      { en: "Adam: What are you reading, Fu Xing?", cn: "付星，你在读什么？" },
      { en: "Fu Xing: It's a book of essays by a famous Chinese writer.", cn: "是一本著名中国作家的散文集。" },
      { en: "Adam: Wow, now I know why you're so good at writing.", cn: "哇，现在我知道你为什么这么擅长写作了。" },
      { en: "Fu Xing: Thanks!", cn: "谢谢！" },
      { en: "Fu Xing: You know, I want to be a writer when I'm older.", cn: "你知道吗，我长大后想当一名作家。" },
      { en: "Adam: Really?", cn: "真的吗？" },
      { en: "Adam: How do you plan to do that?", cn: "你打算怎样做到呢？" },
      { en: "Fu Xing: I'm going to read more classics.", cn: "我打算多读一些经典作品。" },
      { en: "Fu Xing: And also, I'm going to keep on writing stories and essays.", cn: "而且，我打算继续写故事和散文。" },
      { en: "Adam: Your plan sounds wonderful!", cn: "你的计划听起来棒极了！" },
      { en: "Adam: I think you're going to be a great writer.", cn: "我觉得你会成为一名很棒的作家。" },
      { en: "Fu Xing: I hope so!", cn: "希望如此！" },
      { en: "Fu Xing: What about you, Adam?", cn: "你呢，亚当？" },
      { en: "Fu Xing: What do you want to be when you're older?", cn: "你长大后想做什么？" },
      { en: "Adam: My parents want me to be a doctor, but I'm not sure about that.", cn: "我父母想让我当医生，但我对此不太确定。" },
      { en: "Fu Xing: Well, don't worry.", cn: "嗯，别担心。" },
      { en: "Fu Xing: Not everyone knows what they want to be.", cn: "并不是每个人都知道自己将来想做什么。" },
      { en: "Fu Xing: Just make sure you try your best at school.", cn: "只要确保在学校尽自己最大的努力就行。" },
      { en: "Fu Xing: Then you can do anything you want!", cn: "那样你就能做任何你想做的事了！" },
      { en: "Adam: Yeah, you're right.", cn: "是的，你说得对。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Plan for Yourself</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>What are you reading, Fu Xing?</b><br>现在进行时询问正在做的事。</li>
          <li><b>It's a book of essays by a famous Chinese writer.</b><br>by + 名词表示作者“由……所写”。</li>
          <li><b>Now I know why you're so good at writing.</b><br>why 引导宾语从句；be good at + 动名词。</li>
          <li><b>I want to be a writer when I'm older.</b><br>want to be + 职业；when 引导时间状语从句。</li>
          <li><b>How do you plan to do that?</b><br>plan to do sth. 计划做某事；How 询问方式。</li>
          <li><b>I'm going to read more classics.</b><br>be going to do sth. 表示计划、打算。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>And also, I'm going to keep on writing stories and essays.</b><br>keep on doing sth. 继续做某事。</li>
          <li><b>Your plan sounds wonderful!</b><br>sound 作系动词，后接形容词作表语。</li>
          <li><b>I think you're going to be a great writer.</b><br>宾语从句；be going to be 表示“将会成为”。</li>
          <li><b>What about you, Adam?</b><br>What about ...? 反问对方的情况。</li>
          <li><b>What do you want to be when you're older?</b><br>when 引导时间状语从句；询问理想职业。</li>
          <li><b>My parents want me to be a doctor, but I'm not sure about that.</b><br>want sb. to do sth.；be sure about sth.；but 表转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Not everyone knows what they want to be.</b><br>not everyone 部分否定；what 引导宾语从句。</li>
          <li><b>Just make sure you try your best at school.</b><br>make sure + 从句；try one's best。</li>
          <li><b>Do you know what a resolution is?</b><br>what 引导宾语从句，从句用陈述语序。</li>
          <li><b>A resolution is a promise that you make to yourself.</b><br>that 引导定语从句修饰 promise；make a promise to sb.。</li>
          <li><b>People make resolutions to improve their life.</b><br>动词不定式 to improve 作目的状语。</li>
          <li><b>The most common kind is a New Year's resolution.</b><br>形容词最高级 the most common。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Resolutions can be about anything.</b><br>can + be about，表示“可以是关于……”。</li>
          <li><b>Some are about physical health.</b><br>some 作主语，指代上文的 resolutions。</li>
          <li><b>Some people may promise to exercise more or eat more healthily.</b><br>may 表示可能性；promise to do sth.；副词比较级 more healthily。</li>
          <li><b>Some resolutions have to do with learning new things.</b><br>have to do with + 名词/动名词。</li>
          <li><b>People might decide they are going to take up a hobby, like painting or photography.</b><br>might 表示可能；decide + 宾语从句；take up a hobby。</li>
          <li><b>Although there are differences, most resolutions have one thing in common: people hardly ever keep them!</b><br>although 引导让步状语从句；have ... in common；hardly ever 表否定频率。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>To make your resolutions work, you need to plan them wisely.</b><br>不定式作目的状语；need to do sth.；wisely 修饰 plan。</li>
          <li><b>Always make sure your resolution is possible to achieve.</b><br>make sure + 宾语从句；be possible to do sth.。</li>
          <li><b>Don't set a goal that is too difficult or too much for you.</b><br>祈使句否定式；that 引导定语从句；too ... for sb.。</li>
          <li><b>If you don't want to forget your resolutions, write them down.</b><br>if 引导条件状语从句；write sth. down 代词放中间。</li>
          <li><b>Encourage them to remind you of your goals.</b><br>encourage sb. to do sth.；remind sb. of sth.。</li>
          <li><b>It was summertime.</b><br>一般过去时，交代故事发生的季节。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>The ant was busy collecting corn.</b><br>be busy doing sth. 忙于做某事。</li>
          <li><b>The grasshopper was relaxing in the sun.</b><br>过去进行时，表示过去某时正在进行的动作。</li>
          <li><b>“Hey, Ant, come sit with me,” said the grasshopper.</b><br>直接引语；come sit 是 come and sit 的省略。</li>
          <li><b>I have to take this corn home.</b><br>have to + 动词原形，表示“不得不”。</li>
          <li><b>I'm preparing for the winter.</b><br>现在进行时；prepare for 表示“为……做准备”。</li>
          <li><b>A few weeks later, summer was almost at an end.</b><br>一般过去时；at an end 表示“结束”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>The ant continued to take corn home every day, but the grasshopper just played his violin and danced around.</b><br>continue to do sth.；but 表对比；并列谓语。</li>
          <li><b>I'm going to get more corn.</b><br>be going to do sth. 表示打算。</li>
          <li><b>Why don't you join me?</b><br>Why don't you ...? 提出建议。</li>
          <li><b>You should plan for the winter.</b><br>should + 动词原形，表示建议。</li>
          <li><b>The autumn arrived and the weather became cool and windy.</b><br>and 连接并列句；become 作系动词。</li>
          <li><b>The poor ant had to fight her way through the wind.</b><br>had to 是 have to 的过去式；fight one's way through。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Sorry, Grasshopper, you must learn to look after yourself.</b><br>must + 动词原形；learn to do sth.。</li>
          <li><b>Keep dancing and singing through the winter, and work hard when spring comes!</b><br>祈使句；keep doing sth.；when 引导时间状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>be good at writing 擅长写作</li>
          <li>want to be a writer 想当作家</li>
          <li>when I'm older 当我长大一些</li>
          <li>plan to do sth. 计划做某事</li>
          <li>read more classics 多读经典作品</li>
          <li>keep on writing stories and essays 继续写故事和散文</li>
          <li>sound wonderful 听起来很棒</li>
          <li>be sure about sth. 对某事有把握</li>
          <li>don't worry 别担心</li>
          <li>not everyone 不是每个人</li>
          <li>try one's best 尽某人最大的努力</li>
          <li>at school 在学校</li>
          <li>do anything you want 做任何你想做的事</li>
          <li>make a resolution 下决心；制定计划</li>
          <li>a promise that you make to yourself 你对自己许下的承诺</li>
          <li>improve one's life 改善某人的生活</li>
          <li>the most common kind 最常见的一种</li>
          <li>physical health 身体健康</li>
          <li>eat more healthily 吃得更健康</li>
          <li>take up a hobby 开始培养一项爱好</li>
          <li>have to do with 与……有关</li>
          <li>hardly ever 几乎从不</li>
          <li>keep a resolution 坚持一个决心</li>
          <li>make sure 确保</li>
          <li>set a goal 设定目标</li>
          <li>achieve a resolution 实现一个决心</li>
          <li>too difficult to keep 太难坚持</li>
          <li>be busy doing sth. 忙于做某事</li>
          <li>relax in the sun 在阳光下放松</li>
          <li>take ... home 把……带回家</li>
          <li>prepare for the winter 为冬天做准备</li>
          <li>a few weeks later 几周之后</li>
          <li>at an end 结束</li>
          <li>dance around 到处跳舞</li>
          <li>plan for the winter 为冬天做计划</li>
          <li>be far away 遥远</li>
          <li>for a while 一会儿</li>
          <li>fight one's way through the wind 顶着风艰难前行</li>
          <li>look after oneself 照顾自己</li>
          <li>work hard 努力工作</li>
          <li>knock at the door 敲门声</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Plan for Yourself · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Dream Jobs: A Talk Between Adam and Fu Xing",
          sentences: [
            { en: "Adam: What are you reading, Fu Xing?", cn: "付星，你在读什么？" },
            { en: "Fu Xing: It's a book of essays by a famous Chinese writer.", cn: "是一本著名中国作家的散文集。" },
            { en: "Adam: Wow, now I know why you're so good at writing.", cn: "哇，现在我知道你为什么这么擅长写作了。" },
            { en: "Fu Xing: Thanks!", cn: "谢谢！" },
            { en: "Fu Xing: You know, I want to be a writer when I'm older.", cn: "你知道吗，我长大后想当一名作家。" },
            { en: "Adam: Really?", cn: "真的吗？" },
            { en: "Adam: How do you plan to do that?", cn: "你打算怎样做到呢？" },
            { en: "Fu Xing: I'm going to read more classics.", cn: "我打算多读一些经典作品。" },
            { en: "Fu Xing: And also, I'm going to keep on writing stories and essays.", cn: "而且，我打算继续写故事和散文。" },
            { en: "Adam: Your plan sounds wonderful!", cn: "你的计划听起来棒极了！" },
            { en: "Adam: I think you're going to be a great writer.", cn: "我觉得你会成为一名很棒的作家。" },
            { en: "Fu Xing: I hope so!", cn: "希望如此！" },
            { en: "Fu Xing: What about you, Adam?", cn: "你呢，亚当？" },
            { en: "Fu Xing: What do you want to be when you're older?", cn: "你长大后想做什么？" },
            { en: "Adam: My parents want me to be a doctor, but I'm not sure about that.", cn: "我父母想让我当医生，但我对此不太确定。" },
            { en: "Fu Xing: Well, don't worry.", cn: "嗯，别担心。" },
            { en: "Fu Xing: Not everyone knows what they want to be.", cn: "并不是每个人都知道自己将来想做什么。" },
            { en: "Fu Xing: Just make sure you try your best at school.", cn: "只要确保在学校尽自己最大的努力就行。" },
            { en: "Fu Xing: Then you can do anything you want!", cn: "那样你就能做任何你想做的事了！" },
            { en: "Adam: Yeah, you're right.", cn: "是的，你说得对。" },
          ]
        },
        {
          heading: "Section B 1b · Making Resolutions",
          sentences: [
            { en: "Do you know what a resolution is?", cn: "你知道决心是什么吗？" },
            { en: "A resolution is a promise that you make to yourself.", cn: "决心是你对自己许下的承诺。" },
            { en: "People make resolutions to improve their life.", cn: "人们下决心是为了改善生活。" },
            { en: "The most common kind is a New Year's resolution.", cn: "最常见的一种是新年决心。" },
            { en: "After all, the start of the year is often a perfect time for making resolutions.", cn: "毕竟，一年的开始往往是下决心的好时机。" },
            { en: "Resolutions can be about anything.", cn: "决心可以关于任何事情。" },
            { en: "Some are about physical health.", cn: "有些是关于身体健康的。" },
            { en: "For example, some people may promise to exercise more or eat more healthily.", cn: "例如，有些人可能会承诺多锻炼、吃得更健康。" },
            { en: "Some resolutions have to do with learning new things.", cn: "有些决心与学习新事物有关。" },
            { en: "People might decide they are going to take up a hobby, like painting or photography.", cn: "人们可能决定开始培养一项爱好，比如绘画或摄影。" },
            { en: "And some resolutions have to do with self-improvement, like becoming more confident or organized.", cn: "还有些决心与自我提高有关，比如变得更自信、更有条理。" },
            { en: "For example, a student may decide to start a new study plan.", cn: "例如，一个学生可能决定开始一个新的学习计划。" },
            { en: "Although there are differences, most resolutions have one thing in common: people hardly ever keep them!", cn: "尽管（决心）各有不同，但大多数决心有一个共同点：人们几乎从不坚持它们！" },
            { en: "But there are good reasons for this.", cn: "但这其中有很好的原因。" },
            { en: "Sometimes the resolutions may be too difficult to keep.", cn: "有时决心可能太难坚持。" },
            { en: "And sometimes people just forget about them.", cn: "而有时人们只是把它们忘了。" },
            { en: "To make your resolutions work, you need to plan them wisely.", cn: "要让你的决心奏效，你需要明智地计划它们。" },
            { en: "Always make sure your resolution is possible to achieve.", cn: "一定要确保你的决心是可以实现的。" },
            { en: "Don't set a goal that is too difficult or too much for you.", cn: "不要设定一个对你来说太难或超出能力的目标。" },
            { en: "Try to set mini-goals to help you achieve your resolution.", cn: "尝试设定小目标来帮助你实现决心。" },
            { en: "And if you don't want to forget your resolutions, write them down.", cn: "如果你不想忘记自己的决心，就把它们写下来。" },
            { en: "Also, talk about them with your family and friends.", cn: "另外，和家人朋友谈谈它们。" },
            { en: "Encourage them to remind you of your goals.", cn: "鼓励他们提醒你你的目标。" },
            { en: "So what resolutions are you going to make?", cn: "那么你打算下什么决心呢？" },
            { en: "How are you going to keep them?", cn: "你打算怎样坚持它们呢？" },
          ]
        },
        {
          heading: "Reading Plus · The Ant and the Grasshopper",
          sentences: [
            { en: "It was summertime.", cn: "那是夏天。" },
            { en: "The ant and the grasshopper were in the farmer's field.", cn: "蚂蚁和蚱蜢在一块农田里。" },
            { en: "The ant was busy collecting corn.", cn: "蚂蚁正忙着收集玉米。" },
            { en: "The grasshopper was relaxing in the sun.", cn: "蚱蜢正在阳光下休息。" },
            { en: "“Hey, Ant, come sit with me,” said the grasshopper.", cn: "“嘿，蚂蚁，过来和我坐坐吧，”蚱蜢说。" },
            { en: "“No, thanks,” said the ant.", cn: "“不了，谢谢，”蚂蚁说。" },
            { en: "“I have to take this corn home. I'm preparing for the winter.”", cn: "“我得把这些玉米搬回家。我在为冬天做准备。”" },
            { en: "A few weeks later, summer was almost at an end.", cn: "几周之后，夏天几乎要结束了。" },
            { en: "The ant continued to take corn home every day, but the grasshopper just played his violin and danced around.", cn: "蚂蚁每天继续把玉米搬回家，而蚱蜢只是拉小提琴、到处跳舞。" },
            { en: "“Come on, Ant!” said the grasshopper. “Dance with me!”", cn: "“来吧，蚂蚁！”蚱蜢说，“和我一起跳舞吧！”" },
            { en: "“No,” replied the ant.", cn: "“不，”蚂蚁回答道。" },
            { en: "“I'm going to get more corn. Why don't you join me? You should plan for the winter.”", cn: "“我还要去弄更多玉米。你为什么不和我一起呢？你应该为冬天做计划。”" },
            { en: "“But the winter is so far away! Your work looks so boring! Come with me! Let's have a picnic!”", cn: "“可是冬天还那么远！你的工作看起来好无聊！跟我来吧！我们去野餐！”" },
            { en: "“No, thanks, Grasshopper. I'm going to continue with my boring work.”", cn: "“不了，谢谢，蚱蜢。我要继续做我无聊的工作了。”" },
            { en: "The grasshopper was silent for a while, but then he happily danced away.", cn: "蚱蜢沉默了一会儿，然后就高兴地跳着舞走了。" },
            { en: "The ant looked tired, but she felt happy when she saw all the food in her kitchen.", cn: "蚂蚁看起来很累，但当她看到厨房里所有的食物时，她感到很开心。" },
            { en: "The autumn arrived and the weather became cool and windy.", cn: "秋天到了，天气变得凉爽又多风。" },
            { en: "The grasshopper ran around the farm singing songs.", cn: "蚱蜢在农场里到处跑着唱歌。" },
            { en: "The poor ant had to fight her way through the wind.", cn: "可怜的蚂蚁不得不顶着风艰难前行。" },
            { en: "She wanted to collect lots of wood.", cn: "她想收集很多木柴。" },
            { en: "“Ant, it's too windy to work!” said the grasshopper. “Come and sing with me!”", cn: "“蚂蚁，风太大了，没法干活！”蚱蜢说，“来和我一起唱歌吧！”" },
            { en: "“No, thanks, Grasshopper. There's just a little bit more work for me to do. I want to be warm in the winter.”", cn: "“不了，谢谢，蚱蜢。我还有一些活儿要干。我想在冬天暖和一点。”" },
            { en: "And then the cold winter came.", cn: "然后寒冷的冬天来了。" },
            { en: "The ant sat at home by her fire, enjoying some lovely corn soup.", cn: "蚂蚁坐在家里的火边，享用着美味的玉米汤。" },
            { en: "Then she heard a knock at the door.", cn: "接着她听到有人敲门。" },
            { en: "“Oh, dear Ant,” said the grasshopper, “you must help me! I have no food! And no fire to keep me warm!”", cn: "“哦，亲爱的蚂蚁，”蚱蜢说，“你必须帮帮我！我没有食物了！也没有火取暖！”" },
            { en: "“Sorry, Grasshopper, you must learn to look after yourself. Keep dancing and singing through the winter, and work hard when spring comes!”", cn: "“对不起，蚱蜢，你必须学会照顾自己。冬天就继续跳舞、唱歌吧，等春天来了再努力工作！”" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Fu Xing want to be when she's older?",
        options: ["A writer.", "A teacher.", "A doctor.", "An IT engineer."],
        answer: 0,
        explain: "原文：Fu Xing: You know, I want to be a writer when I'm older. 可知付星长大后想当作家。"
      },
      {
        type: "choice",
        question: "How is Fu Xing going to achieve her dream?",
        options: ["She is going to take art lessons.", "She is going to read more classics and keep on writing stories and essays.", "She is going to work hard at maths.", "She is going to exercise every day."],
        answer: 1,
        explain: "原文：I'm going to read more classics. And also, I'm going to keep on writing stories and essays. 可知她打算多读经典作品，并继续写故事和散文。"
      },
      {
        type: "choice",
        question: "What do Adam's parents want him to be?",
        options: ["A writer.", "A teacher.", "A doctor.", "A fireman."],
        answer: 2,
        explain: "原文：My parents want me to be a doctor, but I'm not sure about that. 可知亚当的父母想让他当医生。"
      },
      {
        type: "choice",
        question: "What is a resolution according to the text?",
        options: ["A plan for a holiday.", "A promise that you make to yourself.", "A goal set by your parents.", "A kind of hobby."],
        answer: 1,
        explain: "原文：A resolution is a promise that you make to yourself. 可知决心就是对自己许下的承诺。"
      },
      {
        type: "choice",
        question: "Why do people hardly ever keep their resolutions?",
        options: ["Because the resolutions may be too difficult or people just forget about them.", "Because they have no time to make plans.", "Because their friends laugh at them.", "Because resolutions are useless."],
        answer: 0,
        explain: "原文：Sometimes the resolutions may be too difficult to keep. And sometimes people just forget about them. 可知原因是有时决心太难坚持，或者人们忘了。"
      },
      {
        type: "choice",
        question: "What advice does the writer give to help you keep your resolutions?",
        options: ["Set a goal that is as difficult as possible.", "Only make New Year's resolutions.", "Write them down and ask your family and friends to remind you.", "Never talk about your resolutions with other people."],
        answer: 2,
        explain: "原文：And if you don't want to forget your resolutions, write them down. Also, talk about them with your family and friends. Encourage them to remind you of your goals. 可知建议把决心写下来，并请家人朋友提醒。"
      },
      {
        type: "choice",
        question: "Which of the following is TRUE according to the story?",
        options: ["The grasshopper worked hard all summer.", "The ant played music all summer.", "The ant had no food in winter.", "The grasshopper had no food or fire in winter."],
        answer: 3,
        explain: "原文：the grasshopper says, \"you must help me! I have no food! And no fire to keep me warm!\" 可知蚱蜢冬天既没有食物也没有火；蚂蚁一直辛勤工作，冬天有满厨房的食物。"
      },
      {
        type: "choice",
        question: "What is the story mainly about?",
        options: ["How to play the violin well.", "Why the grasshopper likes summer.", "How to make corn soup.", "The importance of planning for the future."],
        answer: 3,
        explain: "故事中蚂蚁在夏天、秋天为冬天做准备，蚱蜢只顾玩乐，冬天只好向蚂蚁求助，说明要未雨绸缪、为将来做计划。"
      },
    ]
  },
  {
    id: 7,
    title: "Unit 7 When Tomorrow Comes",
    status: "ready",
    writing: {
      patterns: [
        { en: "In the future, people will probably ___.", cn: "未来，人们可能会___。" },
        { en: "I believe that by 2050, ___ will have changed a lot.", cn: "我相信到2050年，___会发生很大变化。" },
        { en: "There might be more ___ than there are today.", cn: "可能会有比现在更多的___。" },
        { en: "Some people think ___, while others believe ___.", cn: "有些人认为___，而另一些人相信___。" },
        { en: "If technology keeps developing so fast, we may ___.", cn: "如果科技继续发展得这么快，我们可能会___。" },
        { en: "However, not everything will change for the better.", cn: "然而，并不是所有事情都会变得更好。" },
        { en: "We should prepare ourselves for these possible changes.", cn: "我们应该为这些可能的变化做好准备。" },
        { en: "No one knows exactly what tomorrow will bring, but I feel hopeful.", cn: "没有人确切知道明天会带来什么，但我感到充满希望。" }
      ],
      groupA: [
        {
          title: "Life in the Future City",
          text: "In the future, people will probably live in smarter cities full of advanced technology. I believe that by 2050, transportation will have changed a lot, with flying cars and self-driving buses becoming common on the streets. There might be more green parks and solar-powered buildings than there are today, since people will care more about protecting the environment. Some people think robots will do most of the housework, while others believe humans will still prefer doing some tasks themselves. If technology keeps developing so fast, we may even communicate with friends through holograms instead of phones. However, not everything will change for the better, because problems such as pollution and inequality might still exist if we don't work hard to solve them. We should prepare ourselves for these possible changes by learning new skills and staying open-minded. No one knows exactly what tomorrow will bring, but I feel hopeful that the future city will be a cleaner, smarter and more convenient place to live.",
          cn: "未来，人们可能会生活在充满先进科技的智慧城市里。我相信到2050年，交通方式会发生很大变化，飞行汽车和自动驾驶公交车将在街道上变得常见。可能会有比现在更多的绿色公园和太阳能建筑，因为人们会更加关心环境保护。有些人认为机器人会完成大部分家务，而另一些人相信人类仍然更愿意自己做一些事情。如果科技继续发展得这么快，我们甚至可能通过全息影像而不是手机与朋友交流。然而，并不是所有事情都会变得更好，因为如果我们不努力解决，污染和不平等等问题可能仍然存在。我们应该通过学习新技能和保持开放的心态，为这些可能的变化做好准备。没有人确切知道明天会带来什么，但我感到充满希望，相信未来的城市会是一个更干净、更智能、更便利的居住之地。",
          html: "<p>In the future, people will probably live in smarter cities full of advanced technology. <mark data-n=\"1\">I believe that by 2050, transportation will have changed a lot, with flying cars and self-driving buses becoming common on the streets.</mark> There might be more green parks and solar-powered buildings than there are today, since people will care more about protecting the environment. <mark data-n=\"2\">Some people think robots will do most of the housework, while others believe humans will still prefer doing some tasks themselves.</mark> If technology keeps developing so fast, we may even communicate with friends through holograms instead of phones. <mark data-n=\"3\">However, not everything will change for the better, because problems such as pollution and inequality might still exist if we don't work hard to solve them.</mark> We should prepare ourselves for these possible changes by learning new skills and staying open-minded. No one knows exactly what tomorrow will bring, but I feel hopeful that the future city will be a cleaner, smarter and more convenient place to live.</p>",
          notes: [
        { n: 1, text: "用将来完成时will have changed，表示到将来某个时间点之前已经完成的变化，是预测类作文的高级句式。" },
        { n: 2, text: "用“some people think..., while others believe...”对比两种观点，使论述更全面、更客观。" },
        { n: 3, text: "用否定词not everything开头，加because原因状语从句和if条件状语从句，使转折更有深度。" }
          ]
        },
        {
          title: "Will Robots Take Our Jobs?",
          text: "In the future, people will probably work together with robots in many kinds of jobs. I believe that by 2050, factories will have changed a lot, with most heavy work being done by machines instead of humans. There might be more robot helpers in hospitals and schools than there are today, assisting doctors and teachers with simple tasks. Some people think robots will take away many jobs, while others believe new jobs will appear that we cannot even imagine now. If technology keeps developing so fast, we may need to learn completely new skills to stay useful in the workplace. However, not everything will change for the better, since some workers might lose their jobs before they learn new ones. We should prepare ourselves for these possible changes by studying hard and being willing to learn throughout our lives. No one knows exactly what tomorrow will bring, but I feel hopeful that humans and robots can work together peacefully.",
          cn: "未来，人们可能会在许多工作中与机器人一起协作。我相信到2050年，工厂会发生很大变化，大部分繁重的工作将由机器而不是人类来完成。可能会有比现在更多的机器人助手出现在医院和学校里，协助医生和老师完成简单的任务。有些人认为机器人会抢走许多工作岗位，而另一些人相信会出现我们现在甚至无法想象的新工作。如果科技继续发展得这么快，我们可能需要学习全新的技能才能在职场上保持价值。然而，并不是所有事情都会变得更好，因为一些工人可能在学会新技能之前就失去了工作。我们应该通过努力学习、愿意终身学习，为这些可能的变化做好准备。没有人确切知道明天会带来什么，但我感到充满希望，相信人类和机器人能够和平地合作共事。",
          html: "<p>In the future, people will probably work together with robots in many kinds of jobs. I believe that by 2050, factories will have changed a lot, with most heavy work being done by machines instead of humans. <mark data-n=\"1\">There might be more robot helpers in hospitals and schools than there are today, assisting doctors and teachers with simple tasks.</mark> Some people think robots will take away many jobs, while others believe new jobs will appear that we cannot even imagine now. <mark data-n=\"2\">If technology keeps developing so fast, we may need to learn completely new skills to stay useful in the workplace.</mark> However, not everything will change for the better, since some workers might lose their jobs before they learn new ones. <mark data-n=\"3\">We should prepare ourselves for these possible changes by studying hard and being willing to learn throughout our lives.</mark> No one knows exactly what tomorrow will bring, but I feel hopeful that humans and robots can work together peacefully.</p>",
          notes: [
        { n: 1, text: "用比较级more...than there are today加现在分词短语作伴随状语，补充说明机器人的具体作用。" },
        { n: 2, text: "用if条件状语从句加情态动词may，表达对未来需求的合理推测。" },
        { n: 3, text: "用by doing方式状语说明如何应对变化，使建议部分更具体、更可操作。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My Future Home",
          en: "In the future, people will probably live in smarter homes controlled by computers. I believe that by 2040, my house will have changed a lot, with robots helping to clean and cook every day. There might be more solar panels on roofs than there are today, which will help save energy. Some people think smart homes will make life easier, while others worry that we might depend on machines too much. If technology keeps developing so fast, we may even talk to our houses and ask them to do things for us. I feel hopeful that my future home will be comfortable, safe and good for the environment.",
          cn: "未来，人们可能会生活在由电脑控制的智能住宅里。我相信到2040年，我的房子会发生很大变化，机器人会每天帮忙打扫和做饭。可能会有比现在更多的屋顶太阳能板，这将有助于节约能源。有些人认为智能家居会让生活更轻松，而另一些人则担心我们可能会过度依赖机器。如果科技继续发展得这么快，我们甚至可能会对着房子说话，让它帮我们做事。我感到充满希望，相信未来的家会既舒适又安全，并且对环境有益。"
        },
        {
          title: "Future Transportation",
          en: "In the future, people will probably travel in much faster and cleaner ways. I believe that by 2050, cars will have changed a lot, running on electricity or solar power instead of petrol. There might be more high-speed trains connecting cities than there are today, making long trips much shorter. Some people think flying cars will become common, while others believe public transport will remain the most popular choice. If technology keeps developing so fast, we may travel between cities in less than an hour. No one knows exactly what tomorrow will bring, but I feel excited about these possible changes.",
          cn: "未来，人们可能会以更快、更环保的方式出行。我相信到2050年，汽车会发生很大变化，用电力或太阳能而不是汽油驱动。可能会有比现在更多连接城市的高铁，使长途旅行的时间大大缩短。有些人认为飞行汽车会变得普遍，而另一些人相信公共交通仍将是最受欢迎的选择。如果科技继续发展得这么快，我们可能在不到一个小时内就能往返城市之间。没有人确切知道明天会带来什么，但我对这些可能的变化感到十分兴奋。"
        }
      ]
    },
    vocab: [
      { word: "prediction", pos: "n.", phonetic: "/pɹɪˈdɪkʃn/", meaning: "预测；预言", example: "Jennifer: Oh, hi, Helen. I'm watching a video about future predictions.", exampleCn: "哦，嗨，海伦。我在看一个关于未来预测的视频。" },
      { word: "video", pos: "n.", phonetic: "/ˈvɪ.di.əʊ/", meaning: "视频", example: "Jennifer: Oh, hi, Helen. I'm watching a video about future predictions.", exampleCn: "哦，嗨，海伦。我在看一个关于未来预测的视频。" },
      { word: "future", pos: "n.", phonetic: "/ˈfjuːt͡ʃə/", meaning: "未来；将来", example: "Jennifer: Oh, hi, Helen. I'm watching a video about future predictions.", exampleCn: "哦，嗨，海伦。我在看一个关于未来预测的视频。" },
      { word: "transport", pos: "n.", phonetic: "/ˈtrænspɔːrt/", meaning: "交通运输", example: "Jennifer: Well, there will be more people in cities, but the transport system will be more efficient. It means that there will be fewer traffic accidents.", exampleCn: "嗯，城市里会有更多人，但交通系统会更高效。这意味着交通事故会更少。" },
      { word: "efficient", pos: "adj.", phonetic: "/əˈfɪʃənt/", meaning: "高效的", example: "Jennifer: Well, there will be more people in cities, but the transport system will be more efficient. It means that there will be fewer traffic accidents.", exampleCn: "嗯，城市里会有更多人，但交通系统会更高效。这意味着交通事故会更少。" },
      { word: "traffic", pos: "n.", phonetic: "/ˈtɹæfɪk/", meaning: "交通", example: "Jennifer: Well, there will be more people in cities, but the transport system will be more efficient. It means that there will be fewer traffic accidents.", exampleCn: "嗯，城市里会有更多人，但交通系统会更高效。这意味着交通事故会更少。" },
      { word: "accident", pos: "n.", phonetic: "/ˈæk.sə.dənt/", meaning: "事故", example: "Jennifer: Well, there will be more people in cities, but the transport system will be more efficient. It means that there will be fewer traffic accidents.", exampleCn: "嗯，城市里会有更多人，但交通系统会更高效。这意味着交通事故会更少。" },
      { word: "probably", pos: "adv.", phonetic: "/ˈpɹɒbli/", meaning: "很可能；大概", example: "Jennifer: Students probably won't go to a school in the future. They will study at home or any place they want.", exampleCn: "将来学生们可能不会去学校上学。他们会在家或任何他们想待的地方学习。" },
      { word: "technology", pos: "n.", phonetic: "/tɛkˈnɒlədʒi/", meaning: "技术；科技", example: "Jennifer: Because we'll have better health care technology in our homes. Machines will tell us how to solve small health problems before they become bigger.", exampleCn: "因为我们在家里会有更好的医疗保健技术。机器会告诉我们如何在小健康问题变大之前解决它们。" },
      { word: "machine", pos: "n.", phonetic: "/məˈʃin/", meaning: "机器", example: "Jennifer: Because we'll have better health care technology in our homes. Machines will tell us how to solve small health problems before they become bigger.", exampleCn: "因为我们在家里会有更好的医疗保健技术。机器会告诉我们如何在小健康问题变大之前解决它们。" },
      { word: "guest", pos: "n.", phonetic: "/ɡɛst/", meaning: "嘉宾；客人", example: "Host: Good evening, everyone! Our guest today is Dr Pete Roberts, author of the best-selling book Ready for Tomorrow. So welcome to our show, Dr Roberts.", exampleCn: "大家晚上好！今天的嘉宾是皮特·罗伯茨博士，畅销书《为明天做好准备》的作者。欢迎来到我们的节目，罗伯茨博士。" },
      { word: "author", pos: "n.", phonetic: "/ˈɔː.θə/", meaning: "作者", example: "Host: Good evening, everyone! Our guest today is Dr Pete Roberts, author of the best-selling book Ready for Tomorrow. So welcome to our show, Dr Roberts.", exampleCn: "大家晚上好！今天的嘉宾是皮特·罗伯茨博士，畅销书《为明天做好准备》的作者。欢迎来到我们的节目，罗伯茨博士。" },
      { word: "best-selling", pos: "adj.", phonetic: "/ˈbɛst/", meaning: "畅销的", example: "Host: Good evening, everyone! Our guest today is Dr Pete Roberts, author of the best-selling book Ready for Tomorrow. So welcome to our show, Dr Roberts.", exampleCn: "大家晚上好！今天的嘉宾是皮特·罗伯茨博士，畅销书《为明天做好准备》的作者。欢迎来到我们的节目，罗伯茨博士。" },
      { word: "futurist", pos: "n.", phonetic: "/ˈfjuːtʃərɪst/", meaning: "未来学家", example: "Host: Dr Roberts, thank you for joining us. So, as a futurist, can you tell us how life will be different in 50 years?", exampleCn: "罗伯茨博士，感谢您参加我们的节目。那么，作为一名未来学家，您能告诉我们 50 年后生活会有哪些不同吗？" },
      { word: "service", pos: "n.", phonetic: "/ˈsɜːvɪs/", meaning: "服务", example: "Guest: Well, we'll have service robots. They will do almost all our housework. They will also help save lives when disasters and emergencies happen.", exampleCn: "嗯，我们会有服务机器人。它们会做几乎所有的家务。当灾难和紧急情况发生时，它们还会帮助挽救生命。" },
      { word: "housework", pos: "n.", phonetic: "/ˈhaʊswɜːrk/", meaning: "家务劳动", example: "Guest: Well, we'll have service robots. They will do almost all our housework. They will also help save lives when disasters and emergencies happen.", exampleCn: "嗯，我们会有服务机器人。它们会做几乎所有的家务。当灾难和紧急情况发生时，它们还会帮助挽救生命。" },
      { word: "disaster", pos: "n.", phonetic: "/dɪˈzæs.tə/", meaning: "灾难", example: "Guest: Well, we'll have service robots. They will do almost all our housework. They will also help save lives when disasters and emergencies happen.", exampleCn: "嗯，我们会有服务机器人。它们会做几乎所有的家务。当灾难和紧急情况发生时，它们还会帮助挽救生命。" },
      { word: "emergency", pos: "n.", phonetic: "/ɪˈmɝ.dʒən.si/", meaning: "紧急情况", example: "Guest: Well, we'll have service robots. They will do almost all our housework. They will also help save lives when disasters and emergencies happen.", exampleCn: "嗯，我们会有服务机器人。它们会做几乎所有的家务。当灾难和紧急情况发生时，它们还会帮助挽救生命。" },
      { word: "challenging", pos: "adj.", phonetic: "/ˈtʃæləndʒɪŋ/", meaning: "有挑战性的", example: "Guest: Good question! Some jobs today will disappear in the coming years. However, there will be more challenging jobs in the future, such as space pilots and AI experts.", exampleCn: "问得好！现在的一些工作在未来几年会消失。不过，将来会有更多有挑战性的工作，比如太空飞行员和人工智能专家。" },
      { word: "replace", pos: "v.", phonetic: "/ɹɪˈpleɪs/", meaning: "取代；代替", example: "Host: Do you think robots will replace humans one day?", exampleCn: "您认为机器人有一天会取代人类吗？" },
      { word: "science fiction", pos: "n.", phonetic: "/ˈsaɪəns/", meaning: "科幻小说", example: "Today, many young readers are interested in science fiction.", exampleCn: "如今，许多年轻读者对科幻小说感兴趣。" },
      { word: "curious", pos: "adj.", phonetic: "/ˈkjɔː-/", meaning: "好奇的", example: "Are you curious about the future?", exampleCn: "你对未来好奇吗？" },
      { word: "imagine", pos: "v.", phonetic: "/ɪˈmædʒ.ɪn/", meaning: "想象", example: "For one thing, science fiction gives us a chance to imagine what our future will be like.", exampleCn: "一方面，科幻小说给了我们一个想象未来的机会。" },
      { word: "alien", pos: "n.", phonetic: "/ˈeɪ.li.ən/", meaning: "外星人", example: "Others believe we will learn more about strange aliens and other worlds.", exampleCn: "另一些人相信我们会了解更多关于奇怪外星人和其它世界的事情。" },
      { word: "inspire", pos: "v.", phonetic: "/ɪn.ˈspaɪə(ɹ)/", meaning: "激励；启发", example: "Another reason is that sci-fi writers and their work can inspire us to create the future.", exampleCn: "另一个原因是科幻作家及其作品能激励我们创造未来。" },
      { word: "predict", pos: "v.", phonetic: "/pɹɪˈdɪkt/", meaning: "预言；预测", example: "Jennifer: Oh, hi, Helen. I'm watching a video about future predictions.", exampleCn: "哦，嗨，海伦。我在看一个关于未来预测的视频。" },
      { word: "programme", pos: "n.", phonetic: "/ˈpɹəʊɡɹæm/", meaning: "节目", example: "In the article, he predicted the earth of the future would have many TV stations and people would send TV programmes around the world.", exampleCn: "在那篇文章中，他预言未来的地球会有许多电视台，人们会在世界各地发送电视节目。" },
      { word: "internet", pos: "n.", phonetic: "/ˈɪntəˌnɛt/", meaning: "互联网", example: "Amazingly, the short story was actually the inspiration for the internet!", exampleCn: "令人惊叹的是，这篇短篇小说实际上启发了互联网的诞生！" },
      { word: "imaginary", pos: "adj.", phonetic: "/ɪˈmædʒɪn(ə)ɹi/", meaning: "想象中的；虚构的", example: "Although many sci-fi stories are set in imaginary worlds or societies, they can help us better understand the real world.", exampleCn: "虽然许多科幻故事设定在想象中的世界或社会，但它们能帮助我们更好地理解现实世界。" },
      { word: "society", pos: "n.", phonetic: "/səˈsaɪ.ə.ti/", meaning: "社会", example: "Although many sci-fi stories are set in imaginary worlds or societies, they can help us better understand the real world.", exampleCn: "虽然许多科幻故事设定在想象中的世界或社会，但它们能帮助我们更好地理解现实世界。" },
    ],
    sentences: [
      { en: "Helen: Hi, Jennifer. What's up?", cn: "嗨，珍妮弗。怎么了？" },
      { en: "Jennifer: Oh, hi, Helen. I'm watching a video about future predictions.", cn: "哦，嗨，海伦。我在看一个关于未来预测的视频。" },
      { en: "Helen: So, what will the future be like?", cn: "那么，未来会是什么样子？" },
      { en: "Jennifer: Well, there will be more people in cities, but the transport system will be more efficient. It means that there will be fewer traffic accidents.", cn: "嗯，城市里会有更多人，但交通系统会更高效。这意味着交通事故会更少。" },
      { en: "Helen: Sounds great! Any other predictions?", cn: "听起来很棒！还有别的预测吗？" },
      { en: "Jennifer: Students probably won't go to a school in the future. They will study at home or any place they want.", cn: "将来学生们可能不会去学校上学。他们会在家或任何他们想待的地方学习。" },
      { en: "Helen: Oh, but I really like going to school! Anything else?", cn: "哦，但我真的很喜欢去学校！还有别的吗？" },
      { en: "Jennifer: And people will live longer.", cn: "而且人们会活得更久。" },
      { en: "Helen: Really? Why?", cn: "真的吗？为什么？" },
      { en: "Jennifer: Because we'll have better health care technology in our homes. Machines will tell us how to solve small health problems before they become bigger.", cn: "因为我们在家里会有更好的医疗保健技术。机器会告诉我们如何在小健康问题变大之前解决它们。" },
      { en: "Helen: That'll be great. How long will most people live?", cn: "那太好了。大多数人能活多久？" },
      { en: "Jennifer: Well, more people will live to be over 100 years old. Some may even live to be 150.", cn: "嗯，更多人会活到 100 岁以上。有些人甚至可能活到 150 岁。" },
      { en: "Helen: Wow, that sounds wonderful!", cn: "哇，那听起来太棒了！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>When Tomorrow Comes</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Hi, Jennifer. What's up?</b><br>What's up? 是口语问候，表示“怎么了/最近怎样”。</li>
          <li><b>I'm watching a video about future predictions.</b><br>现在进行时表示此刻正在进行的动作；about... 作后置定语。</li>
          <li><b>So, what will the future be like?</b><br>What will...be like? 用于询问将来的状况。</li>
          <li><b>there will be more people in cities</b><br>There will be 是一般将来时的 There be 结构，表示“将会有……”。</li>
          <li><b>the transport system will be more efficient</b><br>will + 动词原形；more + 形容词原级构成比较级。</li>
          <li><b>It means that there will be fewer traffic accidents.</b><br>It means that... 引导宾语从句；fewer 修饰可数名词复数。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Sounds great! Any other predictions?</b><br>Sounds great! 是省略句（It sounds great!）；any other + 可数名词复数。</li>
          <li><b>Students probably won't go to a school in the future.</b><br>won't = will not；probably 表示“很可能”，放在助动词后。</li>
          <li><b>They will study at home or any place they want.</b><br>or 连接两个并列的地点；they want 是定语从句，修饰 any place。</li>
          <li><b>but I really like going to school!</b><br>like doing sth. 表示“喜欢做某事”；but 连接转折分句。</li>
          <li><b>And people will live longer.</b><br>will + 动词原形；longer 是 long 的比较级。</li>
          <li><b>Because we'll have better health care technology in our homes.</b><br>because 引导原因状语从句；we'll = we will。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Machines will tell us how to solve small health problems before they become bigger.</b><br>tell sb. how to do sth.；before 引导时间状语从句。</li>
          <li><b>How long will most people live?</b><br>How long 询问多长时间；most people 作主语，谓语用复数形式。</li>
          <li><b>Some may even live to be 150.</b><br>may 表示可能的推测；live to be... 表示“活到……岁”。</li>
          <li><b>Our guest today is Dr Pete Roberts, author of the best-selling book Ready for Tomorrow.</b><br>author of... 作同位语，补充说明 Dr Pete Roberts 的身份。</li>
          <li><b>it's a pleasure to be here</b><br>It's a pleasure to do sth. 表示“很荣幸做某事”。</li>
          <li><b>can you tell us how life will be different in 50 years?</b><br>tell sb. + 宾语从句；how life will be different 用陈述语序。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>you'll see robots working everywhere</b><br>see sb./sth. doing sth. 表示“看到某人/某物正在做某事”。</li>
          <li><b>Can you give us some examples?</b><br>give sb. sth. 是双宾语结构。</li>
          <li><b>we'll have service robots</b><br>will + 动词原形；we'll = we will。</li>
          <li><b>They will do almost all our housework.</b><br>almost all 表示“几乎所有的”。</li>
          <li><b>They will also help save lives when disasters and emergencies happen.</b><br>help do sth. 中 do 前省略 to；when 引导时间状语从句。</li>
          <li><b>what jobs will humans still do in the future?</b><br>what jobs 作 do 的宾语；still 表示“仍然”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Some jobs today will disappear in the coming years.</b><br>in the coming years 表示“在未来几年”，用于将来时。</li>
          <li><b>there will be more challenging jobs in the future, such as space pilots and AI experts</b><br>There will be 结构；such as 用于举例。</li>
          <li><b>Do you think robots will replace humans one day?</b><br>Do you think + 宾语从句，从句用陈述语序。</li>
          <li><b>Our creativity and emotional intelligence are important for relationships.</b><br>be important for... 表示“对……重要”；emotional intelligence 意为“情商”。</li>
          <li><b>When we are almost out of some food, they will order it for us.</b><br>when 引导时间状语从句，从句用一般现在时表示将来；order sth. for sb.。</li>
          <li><b>Keep learning and working hard.</b><br>祈使句；keep doing sth. 表示“坚持做某事”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Are you curious about the future?</b><br>be curious about... 表示“对……好奇”。</li>
          <li><b>What do you think our life will be like in 50 years or more?</b><br>Do you think + 宾语从句；What will...be like? 询问将来的状况。</li>
          <li><b>To answer this, you can read a sci-fi book.</b><br>To answer this 是不定式短语作目的状语。</li>
          <li><b>Today, many young readers are interested in science fiction.</b><br>be interested in 表示“对……感兴趣”。</li>
          <li><b>But what makes it so popular?</b><br>make + 宾语 + 形容词作宾补；what 作从句主语。</li>
          <li><b>science fiction gives us a chance to imagine what our future will be like</b><br>give sb. a chance to do sth.；what our future will be like 是宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Some people think there will be flying cars and robot servants.</b><br>think 后接宾语从句；there will be 表示“将会有”。</li>
          <li><b>Others believe we will learn more about strange aliens and other worlds.</b><br>Others 作主语，谓语用复数；believe 后接宾语从句。</li>
          <li><b>Another reason is that sci-fi writers and their work can inspire us to create the future.</b><br>that 引导表语从句；inspire sb. to do sth.。</li>
          <li><b>In 1945, a sci-fi author named Arthur C. Clarke wrote about a system of space stations.</b><br>named... 是过去分词短语作后置定语；in 1945 作时间状语。</li>
          <li><b>he predicted the earth of the future would have many TV stations and people would send TV programmes around the world</b><br>predicted 后接宾语从句，从句用过去将来时 would have / would send。</li>
          <li><b>However, this was before TV was a common item at home!</b><br>before 引导时间状语从句；however 表示转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Although many sci-fi stories are set in imaginary worlds or societies, they can help us better understand the real world.</b><br>although 引导让步状语从句；be set in 表示“以……为背景”；help sb. do sth.。</li>
          <li><b>They can also make us excited when we feel like we are living in a boring world.</b><br>make sb. + 形容词作宾补；feel like + 从句。</li>
          <li><b>Sci-fi inspires us and helps us to understand what it could be like.</b><br>and 连接两个并列谓语；what it could be like 作宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>What's up? 怎么了/最近怎样</li>
          <li>a video about future predictions 一个关于未来预测的视频</li>
          <li>what will the future be like 未来会是什么样子</li>
          <li>more people in cities 城市里更多人</li>
          <li>the transport system 交通系统</li>
          <li>traffic accidents 交通事故</li>
          <li>sounds great 听起来很棒</li>
          <li>any other predictions 还有别的预测吗</li>
          <li>go to school 去上学</li>
          <li>study at home 在家学习</li>
          <li>live longer 活得更久</li>
          <li>health care technology 医疗保健技术</li>
          <li>solve health problems 解决健康问题</li>
          <li>over 100 years old 100 多岁</li>
          <li>good evening 晚上好</li>
          <li>author of... ……的作者</li>
          <li>it's a pleasure to be here 很高兴来到这里</li>
          <li>as a futurist 作为一名未来学家</li>
          <li>in 50 years 50 年后</li>
          <li>give us some examples 给我们举些例子</li>
          <li>service robots 服务机器人</li>
          <li>do housework 做家务</li>
          <li>save lives 挽救生命</li>
          <li>in the coming years 在未来几年</li>
          <li>such as 例如</li>
          <li>smart refrigerators 智能冰箱</li>
          <li>prepare for the future 为未来做准备</li>
          <li>accept change 接受变化</li>
          <li>be curious about 对……好奇</li>
          <li>in 50 years or more 50 年或更久以后</li>
          <li>be interested in 对……感兴趣</li>
          <li>science fiction 科幻小说</li>
          <li>for one thing 一方面</li>
          <li>give us a chance 给我们一个机会</li>
          <li>dream big 大胆梦想</li>
          <li>flying cars 飞行汽车</li>
          <li>a system of space stations 一个太空站系统</li>
          <li>around the world 世界各地</li>
          <li>the inspiration for the internet 互联网的灵感来源</li>
          <li>in new ways 以新的方式</li>
          <li>be set in 以……为背景</li>
          <li>the real world 现实世界</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "When Tomorrow Comes · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · What Will the Future Be Like?",
          sentences: [
            { en: "Helen: Hi, Jennifer. What's up?", cn: "嗨，珍妮弗。怎么了？" },
            { en: "Jennifer: Oh, hi, Helen. I'm watching a video about future predictions.", cn: "哦，嗨，海伦。我在看一个关于未来预测的视频。" },
            { en: "Helen: So, what will the future be like?", cn: "那么，未来会是什么样子？" },
            { en: "Jennifer: Well, there will be more people in cities, but the transport system will be more efficient. It means that there will be fewer traffic accidents.", cn: "嗯，城市里会有更多人，但交通系统会更高效。这意味着交通事故会更少。" },
            { en: "Helen: Sounds great! Any other predictions?", cn: "听起来很棒！还有别的预测吗？" },
            { en: "Jennifer: Students probably won't go to a school in the future. They will study at home or any place they want.", cn: "将来学生们可能不会去学校上学。他们会在家或任何他们想待的地方学习。" },
            { en: "Helen: Oh, but I really like going to school! Anything else?", cn: "哦，但我真的很喜欢去学校！还有别的吗？" },
            { en: "Jennifer: And people will live longer.", cn: "而且人们会活得更久。" },
            { en: "Helen: Really? Why?", cn: "真的吗？为什么？" },
            { en: "Jennifer: Because we'll have better health care technology in our homes. Machines will tell us how to solve small health problems before they become bigger.", cn: "因为我们在家里会有更好的医疗保健技术。机器会告诉我们如何在小健康问题变大之前解决它们。" },
            { en: "Helen: That'll be great. How long will most people live?", cn: "那太好了。大多数人能活多久？" },
            { en: "Jennifer: Well, more people will live to be over 100 years old. Some may even live to be 150.", cn: "嗯，更多人会活到 100 岁以上。有些人甚至可能活到 150 岁。" },
            { en: "Helen: Wow, that sounds wonderful!", cn: "哇，那听起来太棒了！" },
          ]
        },
        {
          heading: "Section B 1b · Interview: Ready for Tomorrow?",
          sentences: [
            { en: "Ready for Tomorrow?", cn: "为明天做好准备？" },
            { en: "Host: Good evening, everyone! Our guest today is Dr Pete Roberts, author of the best-selling book Ready for Tomorrow. So welcome to our show, Dr Roberts.", cn: "大家晚上好！今天的嘉宾是皮特·罗伯茨博士，畅销书《为明天做好准备》的作者。欢迎来到我们的节目，罗伯茨博士。" },
            { en: "Guest: Good evening. Thank you, it's a pleasure to be here.", cn: "晚上好。谢谢，很高兴来到这里。" },
            { en: "Host: Dr Roberts, thank you for joining us. So, as a futurist, can you tell us how life will be different in 50 years?", cn: "罗伯茨博士，感谢您参加我们的节目。那么，作为一名未来学家，您能告诉我们 50 年后生活会有哪些不同吗？" },
            { en: "Guest: Well, you'll see robots working everywhere.", cn: "嗯，你会看到机器人到处工作。" },
            { en: "Host: Can you give us some examples?", cn: "您能给我们举些例子吗？" },
            { en: "Guest: Well, we'll have service robots. They will do almost all our housework. They will also help save lives when disasters and emergencies happen.", cn: "嗯，我们会有服务机器人。它们会做几乎所有的家务。当灾难和紧急情况发生时，它们还会帮助挽救生命。" },
            { en: "Host: So, what jobs will humans still do in the future?", cn: "那么，将来人类还会从事哪些工作？" },
            { en: "Guest: Good question! Some jobs today will disappear in the coming years. However, there will be more challenging jobs in the future, such as space pilots and AI experts.", cn: "问得好！现在的一些工作在未来几年会消失。不过，将来会有更多有挑战性的工作，比如太空飞行员和人工智能专家。" },
            { en: "Host: Do you think robots will replace humans one day?", cn: "您认为机器人有一天会取代人类吗？" },
            { en: "Guest: No, I don't. Our creativity and emotional intelligence are important for relationships. AI will not replace humans for these things.", cn: "不，我不这么认为。我们的创造力和情商对人际关系很重要。人工智能不会在这些方面取代人类。" },
            { en: "Host: You mentioned AI. How will AI change our world?", cn: "您提到了人工智能。人工智能将如何改变我们的世界？" },
            { en: "Guest: It will change the world in many ways. For example, we won't need to go to the supermarket. Smart refrigerators will understand our needs. When we are almost out of some food, they will order it for us.", cn: "它会在很多方面改变世界。例如，我们将不需要去超市。智能冰箱会了解我们的需求。当我们某种食物快吃完时，它们会替我们订购。" },
            { en: "Host: Wow, that'll save us a lot of time! Now, my last question: How can we prepare for the future?", cn: "哇，那会为我们节省很多时间！现在，我的最后一个问题：我们怎样才能为未来做好准备？" },
            { en: "Guest: It's simple. Just accept change. Keep learning and working hard. Today's choices will influence your future.", cn: "很简单。接受变化。坚持学习和努力工作。今天的选择会影响你的未来。" },
            { en: "Host: Thank you for your time, Dr Roberts.", cn: "感谢您抽出时间，罗伯茨博士。" },
          ]
        },
        {
          heading: "Reading Plus · Looking into the Future",
          sentences: [
            { en: "Looking into the Future", cn: "展望未来" },
            { en: "Are you curious about the future?", cn: "你对未来好奇吗？" },
            { en: "What do you think our life will be like in 50 years or more?", cn: "你认为 50 年或更久以后我们的生活会是怎样的？" },
            { en: "To answer this, you can read a sci-fi book.", cn: "为了回答这个问题，你可以读一本科幻小说。" },
            { en: "Perhaps you will have some ideas then.", cn: "也许那时你会有些想法。" },
            { en: "Today, many young readers are interested in science fiction.", cn: "如今，许多年轻读者对科幻小说感兴趣。" },
            { en: "But what makes it so popular?", cn: "但它为什么如此受欢迎呢？" },
            { en: "For one thing, science fiction gives us a chance to imagine what our future will be like.", cn: "一方面，科幻小说给了我们一个想象未来的机会。" },
            { en: "Anything is possible.", cn: "一切皆有可能。" },
            { en: "We can dream big.", cn: "我们可以大胆梦想。" },
            { en: "Some people think there will be flying cars and robot servants.", cn: "有些人认为会有飞行汽车和机器人仆人。" },
            { en: "Others believe we will learn more about strange aliens and other worlds.", cn: "另一些人相信我们会了解更多关于奇怪外星人和其它世界的事情。" },
            { en: "Another reason is that sci-fi writers and their work can inspire us to create the future.", cn: "另一个原因是科幻作家及其作品能激励我们创造未来。" },
            { en: "In 1945, a sci-fi author named Arthur C. Clarke wrote about a system of space stations.", cn: "1945 年，一位名叫阿瑟·C·克拉克的科幻作家写到了一个太空站系统。" },
            { en: "In the article, he predicted the earth of the future would have many TV stations and people would send TV programmes around the world.", cn: "在那篇文章中，他预言未来的地球会有许多电视台，人们会在世界各地发送电视节目。" },
            { en: "However, this was before TV was a common item at home!", cn: "然而，那时电视还没有成为家庭中的常见物品！" },
            { en: "In a short story by Clarke, he suggested people in the future would use a system to talk with others around the world.", cn: "在克拉克的一篇短篇小说中，他提出未来的人们会使用一种系统与世界各地的人交谈。" },
            { en: "Amazingly, the short story was actually the inspiration for the internet!", cn: "令人惊叹的是，这篇短篇小说实际上启发了互联网的诞生！" },
            { en: "Science fiction is also popular because it can make us think about our world in new ways.", cn: "科幻小说受欢迎还因为它能让我们以新的方式思考我们的世界。" },
            { en: "Although many sci-fi stories are set in imaginary worlds or societies, they can help us better understand the real world.", cn: "虽然许多科幻故事设定在想象中的世界或社会，但它们能帮助我们更好地理解现实世界。" },
            { en: "They can also make us excited when we feel like we are living in a boring world.", cn: "当我们觉得自己生活在一个无聊的世界里时，它们也能让我们兴奋起来。" },
            { en: "What will the future be like?", cn: "未来会是什么样子？" },
            { en: "Sci-fi inspires us and helps us to understand what it could be like.", cn: "科幻小说激励我们，并帮助我们理解未来可能是什么样子。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What will the transport system be like in the future according to Jennifer?",
        options: ["There will be fewer people in cities.", "It will be more efficient.", "It will be more expensive.", "There will be no transport system."],
        answer: 1,
        explain: "原文 Jennifer: … but the transport system will be more efficient. 可知未来交通系统会更高效。"
      },
      {
        type: "choice",
        question: "Why will people live longer in the future?",
        options: ["Because there will be more people in cities.", "Because students will study at home.", "Because there will be fewer traffic accidents.", "Because we'll have better health care technology in our homes, and machines will help solve small health problems."],
        answer: 3,
        explain: "原文 Because we'll have better health care technology in our homes. Machines will tell us how to solve small health problems before they become bigger. 可知人们会更长寿是因为家里有更好的医疗保健技术。"
      },
      {
        type: "choice",
        question: "What is Jennifer watching at the beginning of the conversation?",
        options: ["A video about future predictions.", "A sci-fi film.", "A video about schools.", "A health care programme."],
        answer: 0,
        explain: "原文 Jennifer: I'm watching a video about future predictions. 可知珍妮弗在看一个关于未来预测的视频。"
      },
      {
        type: "choice",
        question: "What is Dr Pete Roberts' job?",
        options: ["A science teacher.", "A robot engineer.", "A futurist.", "A TV host."],
        answer: 2,
        explain: "原文 Host: … as a futurist, can you tell us how life will be different in 50 years? 可知罗伯茨博士是一名未来学家。"
      },
      {
        type: "choice",
        question: "Why does Dr Roberts think robots will not replace humans?",
        options: ["Because robots are too expensive.", "Because our creativity and emotional intelligence are important for relationships.", "Because robots cannot do housework.", "Because humans will not need robots."],
        answer: 1,
        explain: "原文 Guest: Our creativity and emotional intelligence are important for relationships. AI will not replace humans for these things. 可知他认为机器人不会取代人类，因为创造力和情商对人际关系很重要。"
      },
      {
        type: "choice",
        question: "How will smart refrigerators help us according to Dr Roberts?",
        options: ["They will order food for us when we are almost out of it.", "They will cook meals for us.", "They will go to the supermarket for us.", "They will tell us what to buy at the supermarket."],
        answer: 0,
        explain: "原文 When we are almost out of some food, they will order it for us. 可知智能冰箱会在食物快吃完时替我们订购。"
      },
      {
        type: "choice",
        question: "Which of the following makes science fiction popular?",
        options: ["It tells people exactly what will happen.", "It teaches people how to write stories.", "It gives us a chance to imagine what our future will be like.", "It helps people live longer."],
        answer: 2,
        explain: "原文 For one thing, science fiction gives us a chance to imagine what our future will be like. 可知科幻小说受欢迎的原因之一是它给了我们想象未来的机会。"
      },
      {
        type: "choice",
        question: "According to the text, what was the short story by Arthur C. Clarke actually the inspiration for?",
        options: ["The space station.", "The flying car.", "The robot servant.", "The internet."],
        answer: 3,
        explain: "原文 Amazingly, the short story was actually the inspiration for the internet! 可知克拉克的短篇小说实际上启发了互联网的诞生。"
      },
    ]
  },
  {
    id: 8,
    title: "Unit 8 Let's Communicate!",
    status: "ready",
    writing: {
      patterns: [
        { en: "There are many ways to communicate with others, such as ___.", cn: "有很多方式可以和别人交流，比如___。" },
        { en: "I prefer ___ because it allows me to ___.", cn: "我更喜欢___，因为它能让我___。" },
        { en: "Compared with ___, ___ is quicker and more convenient.", cn: "和___相比，___更快更方便。" },
        { en: "However, talking face to face makes people feel ___.", cn: "然而，面对面交谈能让人感到___。" },
        { en: "Whenever I have something important to say, I usually ___.", cn: "每当我有重要的事情要说时，我通常会___。" },
        { en: "Good communication helps us ___ and avoid misunderstandings.", cn: "良好的沟通能帮助我们___并避免误解。" },
        { en: "Although technology makes communication easier, we should still ___.", cn: "虽然科技让沟通变得更容易，但我们仍然应该___。" },
        { en: "In my opinion, the best way to communicate depends on ___.", cn: "在我看来，最好的沟通方式取决于___。" }
      ],
      groupA: [
        {
          title: "How I Communicate with My Friends",
          text: "There are many ways to communicate with others, such as calling, texting and chatting face to face. I prefer sending messages because it allows me to think carefully before I say something, especially when I feel nervous. Compared with writing letters, texting is quicker and more convenient, since my friends can reply within seconds. However, talking face to face makes people feel closer and warmer, because they can see each other's smiles and expressions. Whenever I have something important to say, I usually choose to talk to my friend in person instead of sending a long message. Good communication helps us understand each other better and avoid misunderstandings that might hurt a friendship. Although technology makes communication easier, we should still spend time talking with family and friends without looking at our phones. In my opinion, the best way to communicate depends on the situation, but nothing can truly replace a warm smile and a listening ear.",
          cn: "有很多方式可以和别人交流，比如打电话、发短信和面对面聊天。我更喜欢发消息，因为它能让我在说话之前仔细思考，尤其是当我感到紧张的时候。和写信相比，发短信更快更方便，因为我的朋友能在几秒钟内回复。然而，面对面交谈能让人感到更亲近、更温暖，因为他们能看到彼此的笑容和表情。每当我有重要的事情要说时，我通常会选择当面和朋友谈，而不是发一条长消息。良好的沟通能帮助我们更好地理解彼此，并避免可能伤害友谊的误解。虽然科技让沟通变得更容易，但我们仍然应该花时间和家人朋友交谈，而不是只盯着手机。在我看来，最好的沟通方式取决于具体情况，但没有什么能真正代替一个温暖的微笑和一双倾听的耳朵。",
          html: "<p>There are many ways to communicate with others, such as calling, texting and chatting face to face. <mark data-n=\"1\">I prefer sending messages because it allows me to think carefully before I say something, especially when I feel nervous.</mark> Compared with writing letters, texting is quicker and more convenient, since my friends can reply within seconds. <mark data-n=\"2\">However, talking face to face makes people feel closer and warmer, because they can see each other's smiles and expressions.</mark> Whenever I have something important to say, I usually choose to talk to my friend in person instead of sending a long message. Good communication helps us understand each other better and avoid misunderstandings that might hurt a friendship. <mark data-n=\"3\">Although technology makes communication easier, we should still spend time talking with family and friends without looking at our phones.</mark> In my opinion, the best way to communicate depends on the situation, but nothing can truly replace a warm smile and a listening ear.</p>",
          notes: [
        { n: 1, text: "用“allow sb to do sth”结构说明原因，比直接说“I like...”更具体、更有逻辑。" },
        { n: 2, text: "用使役动词make加宾语补足语（make people feel...），并用because补充原因，描述感受更自然。" },
        { n: 3, text: "用although引导让步状语从句，加without doing表伴随状语，强调在科技便利下仍要坚持的价值。" }
          ]
        },
        {
          title: "The Power of a Simple Conversation",
          text: "There are many ways to communicate with others, but I believe a simple face-to-face conversation can be more powerful than any message. I prefer talking directly to my classmates because it allows me to notice their feelings through their tone and expression. Compared with a quick text, a real conversation is slower, but it often helps us understand each other more deeply. However, talking on the phone makes people feel connected even when they live far apart from each other. Whenever my grandmother calls me, I usually stop whatever I am doing to listen carefully to her stories. Good communication helps us build trust and avoid misunderstandings that silence or short messages sometimes cause. Although technology makes communication easier than ever before, we should still learn to listen patiently instead of just replying quickly. In my opinion, the best way to communicate depends on who we are talking to, but kindness always matters the most.",
          cn: "有很多方式可以和别人交流，但我相信一次简单的面对面谈话可能比任何消息都更有力量。我更喜欢直接和同学交谈，因为这能让我通过语气和表情察觉他们的感受。和快速发短信相比，真正的交谈更慢，但它往往能帮助我们更深入地理解彼此。然而，打电话能让人即使相隔很远也感到彼此的联系。每当奶奶给我打电话，我通常会放下手头正在做的一切，认真听她讲故事。良好的沟通能帮助我们建立信任，并避免有时沉默或简短消息造成的误解。虽然科技让沟通比以往任何时候都更容易，但我们仍然应该学会耐心倾听，而不是只是匆匆回复。在我看来，最好的沟通方式取决于我们在和谁交流，但善意永远是最重要的。",
          html: "<p>There are many ways to communicate with others, but I believe a simple face-to-face conversation can be more powerful than any message. I prefer talking directly to my classmates because it allows me to notice their feelings through their tone and expression. <mark data-n=\"1\">Compared with a quick text, a real conversation is slower, but it often helps us understand each other more deeply.</mark> However, talking on the phone makes people feel connected even when they live far apart from each other. <mark data-n=\"2\">Whenever my grandmother calls me, I usually stop whatever I am doing to listen carefully to her stories.</mark> Good communication helps us build trust and avoid misunderstandings that silence or short messages sometimes cause. <mark data-n=\"3\">Although technology makes communication easier than ever before, we should still learn to listen patiently instead of just replying quickly.</mark> In my opinion, the best way to communicate depends on who we are talking to, but kindness always matters the most.</p>",
          notes: [
        { n: 1, text: "用“compared with...”进行对比开头，是比较类句子常用且地道的表达方式。" },
        { n: 2, text: "用whenever和whatever两个从句叠加使用，句子结构紧凑而丰富，是很高级的加分句式。" },
        { n: 3, text: "用than ever before强调程度加深，并用instead of doing对比两种做法，结尾很有说服力。" }
          ]
        }
      ],
      groupB: [
        {
          title: "Letters versus Phone Calls",
          en: "There are many ways to communicate with others, such as writing letters and making phone calls. I prefer writing letters sometimes because it allows me to express my feelings more carefully and slowly. Compared with letters, phone calls are quicker and more convenient, especially when I need an answer right away. However, talking on the phone makes people feel closer, since they can hear each other's voice and tone. Whenever my cousin moves to a new city, we usually keep in touch through video calls every weekend. Good communication helps us stay close to our family even when we are far apart. In my opinion, the best way to communicate depends on how much time we have and how important the message is.",
          cn: "有很多方式可以和别人交流，比如写信和打电话。我有时更喜欢写信，因为它能让我更细心、更缓慢地表达自己的感受。和写信相比，打电话更快更方便，尤其是当我需要立刻得到答案时。然而，打电话能让人感到更亲近，因为他们能听到彼此的声音和语气。每当表哥搬到一个新城市，我们通常每个周末都通过视频通话保持联系。良好的沟通能帮助我们即使相隔很远也能和家人保持亲密。在我看来，最好的沟通方式取决于我们有多少时间以及消息有多重要。"
        },
        {
          title: "Communicating Through Social Media",
          en: "There are many ways to communicate with others nowadays, and social media has become one of the most popular choices. I prefer using social media because it allows me to share photos and news with many friends at the same time. Compared with phone calls, social media is quicker when I only need to share small updates. However, talking face to face still makes people feel more sincere and warm than any online chat. Whenever I meet my friends after school, we usually talk in person instead of just sending messages. Although technology makes communication easier, we should still remember to spend real time with the people we care about.",
          cn: "如今有很多方式可以和别人交流，社交媒体已经成为最受欢迎的方式之一。我更喜欢使用社交媒体，因为它能让我同时和很多朋友分享照片和消息。和打电话相比，当我只需要分享一些小更新时，社交媒体更快捷。然而，面对面交谈仍然比任何网上聊天都更能让人感到真诚和温暖。每当放学后见到朋友，我们通常会当面交谈，而不是只发消息。虽然科技让沟通变得更容易，但我们仍然应该记得花真正的时间陪伴我们在乎的人。"
        }
      ]
    },
    vocab: [
      { word: "professor", pos: "n.", phonetic: "/pɹəˈfɛsə/", meaning: "教授", example: "Jason: Professor, thanks for the helpful speech on communication. I have a question. Sometimes my friends and I argue but don't know how to make up. What's the best way to communicate in this situation?", exampleCn: "教授，谢谢您关于沟通的有益演讲。我有个问题。有时我和朋友们会争吵，却不知道怎么和好。在这种情况下，最好的沟通方式是什么？" },
      { word: "speech", pos: "n.", phonetic: "/ˈspiːtʃ/", meaning: "演讲；讲话", example: "Jason: Professor, thanks for the helpful speech on communication. I have a question. Sometimes my friends and I argue but don't know how to make up. What's the best way to communicate in this situation?", exampleCn: "教授，谢谢您关于沟通的有益演讲。我有个问题。有时我和朋友们会争吵，却不知道怎么和好。在这种情况下，最好的沟通方式是什么？" },
      { word: "communication", pos: "n.", phonetic: "/kəˌmjuːnɪˈkeɪʃən/", meaning: "交流；沟通", example: "Jason: Professor, thanks for the helpful speech on communication. I have a question. Sometimes my friends and I argue but don't know how to make up. What's the best way to communicate in this situation?", exampleCn: "教授，谢谢您关于沟通的有益演讲。我有个问题。有时我和朋友们会争吵，却不知道怎么和好。在这种情况下，最好的沟通方式是什么？" },
      { word: "argue", pos: "v.", phonetic: "/ˈɑː.ɡjuː/", meaning: "争吵；争论", example: "Jason: Professor, thanks for the helpful speech on communication. I have a question. Sometimes my friends and I argue but don't know how to make up. What's the best way to communicate in this situation?", exampleCn: "教授，谢谢您关于沟通的有益演讲。我有个问题。有时我和朋友们会争吵，却不知道怎么和好。在这种情况下，最好的沟通方式是什么？" },
      { word: "solve", pos: "v.", phonetic: "/sɒlv/", meaning: "解决", example: "Professor: If you want to solve the problem, a face-to-face talk usually works the best.", exampleCn: "如果你想解决问题，面对面的交谈通常效果最好。" },
      { word: "situation", pos: "n.", phonetic: "/sɪtjuːˈeɪʃən/", meaning: "情况；情形", example: "Jason: Professor, thanks for the helpful speech on communication. I have a question. Sometimes my friends and I argue but don't know how to make up. What's the best way to communicate in this situation?", exampleCn: "教授，谢谢您关于沟通的有益演讲。我有个问题。有时我和朋友们会争吵，却不知道怎么和好。在这种情况下，最好的沟通方式是什么？" },
      { word: "calm", pos: "adj.", phonetic: "/kam/", meaning: "冷静的；平静的", example: "Professor: If you stay calm and say sorry, it will help. If it is still hard to talk, take a break. Meet when you're both ready.", exampleCn: "如果你保持冷静并道歉，会有帮助。如果还是很难开口，就先休息一下。等你们双方都准备好再见面。" },
      { word: "advice", pos: "n.", phonetic: "/ədˈvaɪs/", meaning: "建议；忠告", example: "Jason: I'll call and try to meet. Because friendship is important. Thanks for the advice!", exampleCn: "我会打电话试着见面。因为友谊很重要。谢谢您的建议！" },
      { word: "friendship", pos: "n.", phonetic: "/ˈfɹɛndʃɪp/", meaning: "友谊", example: "Jason: I'll call and try to meet. Because friendship is important. Thanks for the advice!", exampleCn: "我会打电话试着见面。因为友谊很重要。谢谢您的建议！" },
      { word: "texting", pos: "n.", phonetic: "/ˈtekstɪŋ/", meaning: "发短信", example: "Professor: If you can't meet, just call your friend. Some of you may prefer texting, but it takes longer and can make things worse if you're not careful with your words.", exampleCn: "如果你们没法见面，就给你的朋友打个电话吧。你们中有些人可能更喜欢发短信，但发短信更费时间，而且如果不注意措辞，可能会让事情变得更糟。" },
      { word: "nervous", pos: "adj.", phonetic: "/ˈnɜːvəs/", meaning: "紧张的", example: "Do you get nervous when you talk to someone?", exampleCn: "你和别人说话时会紧张吗？" },
      { word: "conversation", pos: "n.", phonetic: "/ˌkɒn.vəˈseɪ.ʃən/", meaning: "交谈；对话", example: "Do you find it hard to have a conversation with a stranger?", exampleCn: "你觉得和陌生人交谈很难吗？" },
      { word: "stranger", pos: "n.", phonetic: "/ˈstɹeɪndʒə/", meaning: "陌生人", example: "Do you find it hard to have a conversation with a stranger?", exampleCn: "你觉得和陌生人交谈很难吗？" },
      { word: "skill", pos: "n.", phonetic: "/skɪl/", meaning: "技能；技巧", example: "If you have such worries, it is time for you to learn some more conversation skills.", exampleCn: "如果你有这样的担忧，是时候学一些更多交谈技巧了。" },
      { word: "tip", pos: "n.", phonetic: "/tɪp/", meaning: "建议；提示", example: "Here are some tips for making better conversations.", exampleCn: "下面是一些让交谈更愉快的建议。" },
      { word: "interest", pos: "n.", phonetic: "/ˈɪntəɹɪst/", meaning: "兴趣", example: "Listen carefully and show interest in others.", exampleCn: "认真倾听，并对他人表现出兴趣。" },
      { word: "topic", pos: "n.", phonetic: "/ˈtɒpɪk/", meaning: "话题", example: "Choose the right topic.", exampleCn: "选择合适的话题。" },
      { word: "impolite", pos: "adj.", phonetic: "/ɪmpəˈlaɪt/", meaning: "不礼貌的", example: "However, it is impolite to ask someone's age, weight, or other personal information.", exampleCn: "然而，询问别人的年龄、体重或其他个人信息是不礼貌的。" },
      { word: "personal", pos: "adj.", phonetic: "/ˈpɜː.sən.əl/", meaning: "个人的", example: "However, it is impolite to ask someone's age, weight, or other personal information.", exampleCn: "然而，询问别人的年龄、体重或其他个人信息是不礼貌的。" },
      { word: "sincere", pos: "adj.", phonetic: "/sɪnˈsɪə(ɹ)/", meaning: "真诚的", example: "Be honest and sincere.", exampleCn: "要诚实、真诚。" },
      { word: "teenager", pos: "n.", phonetic: "/ˈtiːnˌeɪ.dʒə(ɹ)/", meaning: "青少年", example: "No matter whether you like it or not, social media is becoming a big part of many teenagers' lives.", exampleCn: "无论你是否喜欢，社交媒体正成为许多青少年生活的重要组成部分。" },
      { word: "survey", pos: "n.", phonetic: "/ˈsɜːrveɪ/", meaning: "调查", example: "According to a survey by the Central Committee of the Communist Youth League, over 90 per cent of all Chinese minors use the internet and 50 per cent of these young people have made new friends online.", exampleCn: "根据共青团中央的一项调查，超过 90% 的中国未成年人使用互联网，其中 50% 的年轻人在网上交了新朋友。" },
      { word: "minor", pos: "n.", phonetic: "/ˈmaɪnɚ/", meaning: "未成年人", example: "According to a survey by the Central Committee of the Communist Youth League, over 90 per cent of all Chinese minors use the internet and 50 per cent of these young people have made new friends online.", exampleCn: "根据共青团中央的一项调查，超过 90% 的中国未成年人使用互联网，其中 50% 的年轻人在网上交了新朋友。" },
      { word: "connect", pos: "v.", phonetic: "/kəˈnɛkt/", meaning: "联系；连接", example: "Social media allows people to connect with friends, share experiences, and stay on trend.", exampleCn: "社交媒体让人们能够联系朋友、分享经历、跟上潮流。" },
      { word: "experience", pos: "n.", phonetic: "/ɪkˈspɪə.ɹɪəns/", meaning: "经历；体验", example: "Social media allows people to connect with friends, share experiences, and stay on trend.", exampleCn: "社交媒体让人们能够联系朋友、分享经历、跟上潮流。" },
      { word: "risk", pos: "n.", phonetic: "/ɹɪsk/", meaning: "风险；危险", example: "However, the internet also has risks.", exampleCn: "然而，互联网也有风险。" },
      { word: "account", pos: "n.", phonetic: "/ə.ˈkaʊnt/", meaning: "账户", example: "First, if you have accounts on different apps, make sure you use strong passwords.", exampleCn: "第一，如果你在不同的应用上都有账户，一定要使用强密码。" },
      { word: "password", pos: "n.", phonetic: "/ˈpæswɜːd/", meaning: "密码", example: "First, if you have accounts on different apps, make sure you use strong passwords.", exampleCn: "第一，如果你在不同的应用上都有账户，一定要使用强密码。" },
      { word: "profile", pos: "n.", phonetic: "/ˈpɹəʊfaɪl/", meaning: "个人资料；主页", example: "Lastly, keep your social media profiles private so only real friends can see your posts and information.", exampleCn: "最后，把你的社交媒体主页设为私密，这样只有真正的朋友才能看到你发布的内容和信息。" },
      { word: "private", pos: "adj.", phonetic: "/ˈpɹaɪvət/", meaning: "私密的；隐私的", example: "Lastly, keep your social media profiles private so only real friends can see your posts and information.", exampleCn: "最后，把你的社交媒体主页设为私密，这样只有真正的朋友才能看到你发布的内容和信息。" },
    ],
    sentences: [
      { en: "Jason: Professor, thanks for the helpful speech on communication. I have a question. Sometimes my friends and I argue but don't know how to make up. What's the best way to communicate in this situation?", cn: "教授，谢谢您关于沟通的有益演讲。我有个问题。有时我和朋友们会争吵，却不知道怎么和好。在这种情况下，最好的沟通方式是什么？" },
      { en: "Professor: If you want to solve the problem, a face-to-face talk usually works the best.", cn: "如果你想解决问题，面对面的交谈通常效果最好。" },
      { en: "Jason: I understand, but meeting in person is not always easy.", cn: "我明白，但当面见面并不总是容易做到。" },
      { en: "Professor: If you can't meet, just call your friend. Some of you may prefer texting, but it takes longer and can make things worse if you're not careful with your words.", cn: "如果你们没法见面，就给你的朋友打个电话吧。你们中有些人可能更喜欢发短信，但发短信更费时间，而且如果不注意措辞，可能会让事情变得更糟。" },
      { en: "Jason: But what if we argue more over the phone?", cn: "但如果我们打电话时吵得更厉害怎么办？" },
      { en: "Professor: If you stay calm and say sorry, it will help. If it is still hard to talk, take a break. Meet when you're both ready.", cn: "如果你保持冷静并道歉，会有帮助。如果还是很难开口，就先休息一下。等你们双方都准备好再见面。" },
      { en: "Jason: I'll call and try to meet. Because friendship is important. Thanks for the advice!", cn: "我会打电话试着见面。因为友谊很重要。谢谢您的建议！" },
      { en: "Professor: You're welcome.", cn: "不客气。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Let's Communicate!</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>What's the best way to communicate in this situation?</b><br>What's the best way to do sth.? 询问做某事最好的方式。</li>
          <li><b>Sometimes my friends and I argue but don't know how to make up.</b><br>but 连接并列谓语；how to make up 是“疑问词 + 不定式”，作 know 的宾语。</li>
          <li><b>If you want to solve the problem, a face-to-face talk usually works the best.</b><br>if 引导条件状语从句，从句用一般现在时，主句陈述一般规律。</li>
          <li><b>If you can't meet, just call your friend.</b><br>if 条件句 + 祈使句主句。</li>
          <li><b>Some of you may prefer texting, but it takes longer and can make things worse if you're not careful with your words.</b><br>may 表可能；but 表转折；if 从句用一般现在时。</li>
          <li><b>If you stay calm and say sorry, it will help.</b><br>if 从句用一般现在时表将来，主句用 will（主将从现）。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>If it is still hard to talk, take a break.</b><br>if + 祈使句，表示建议。</li>
          <li><b>Meet when you're both ready.</b><br>when 引导时间状语从句；主句是祈使句。</li>
          <li><b>I'll call and try to meet.</b><br>will 表将来；and 连接两个并列动词。</li>
          <li><b>Because friendship is important.</b><br>because 引导原因状语从句。</li>
          <li><b>What if we argue more over the phone?</b><br>What if...? 表示“如果……怎么办”。</li>
          <li><b>I understand, but meeting in person is not always easy.</b><br>动名词短语 meeting in person 作主语；but 表转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>I have a question.</b><br>一般现在时；have a question 表示“有问题要问”。</li>
          <li><b>some of you may prefer texting</b><br>prefer doing sth. 更喜欢做某事。</li>
          <li><b>Do you get nervous when you talk to someone?</b><br>when 引导时间状语从句；一般疑问句。</li>
          <li><b>Do you find it hard to have a conversation with a stranger?</b><br>find it + 形容词 + to do sth.，it 是形式宾语。</li>
          <li><b>If you have such worries, it is time for you to learn some more conversation skills.</b><br>it is time for sb. to do sth.；if 条件句。</li>
          <li><b>Here are some tips for making better conversations.</b><br>Here are... 完全倒装；for + 动名词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>One of the most important things is to listen to the person you speak to.</b><br>one of + 最高级 + 复数名词；不定式作表语。</li>
          <li><b>If you are a good listener, you will find some good points to ask questions about.</b><br>if 从句用一般现在时，主句用 will；不定式作后置定语。</li>
          <li><b>For example, if someone tells you their hobby and you can ask questions about it, they will surely be happy to continue the conversation.</b><br>and 连接两个并列条件从句；be happy to do sth.。</li>
          <li><b>it is impolite to ask someone's age, weight, or other personal information.</b><br>It is + 形容词 + to do sth.，it 是形式主语。</li>
          <li><b>Also, if you don't agree with others, don't argue with them.</b><br>if + 否定祈使句。</li>
          <li><b>If you have no idea of a subject, just say “I don't know much about it.”</b><br>if + 祈使句；直接引语作宾语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>If you want to make the other person happy, mention his or her strong points.</b><br>make sb. + 形容词；if + 祈使句。</li>
          <li><b>But don't just pretend to be nice, because people can find out you are not telling the truth.</b><br>pretend to be；because 引导原因状语从句。</li>
          <li><b>Sometimes it is just as important as your words.</b><br>as + 形容词 + as 同级比较。</li>
          <li><b>Stand up straight, smile, and be yourself—you have a lot to offer.</b><br>三个祈使句并列；破折号后补充说明。</li>
          <li><b>If you really work at it, you will find having conversations much easier.</b><br>find + 宾语 + 形容词作宾补；动名词 having 作宾语。</li>
          <li><b>No matter whether you like it or not, social media is becoming a big part of many teenagers' lives.</b><br>no matter whether... or not 引导让步状语从句；现在进行时表变化。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>The internet is popular among youth people in China.</b><br>be popular among 表示“在……中受欢迎”；一般现在时。</li>
          <li><b>over 90 per cent of all Chinese minors use the internet and 50 per cent of these young people have made new friends online</b><br>according to 作状语；and 连接并列分句；现在完成时 have made。</li>
          <li><b>Social media allows people to connect with friends, share experiences, and stay on trend.</b><br>allow sb. to do sth.；and 连接三个并列的不定式。</li>
          <li><b>However, the internet also has risks.</b><br>however 表转折；also 表示“也”。</li>
          <li><b>It is important to stay safe while having fun online.</b><br>It is + 形容词 + to do sth.；while + 动名词作时间状语。</li>
          <li><b>First, if you have accounts on different apps, make sure you use strong passwords.</b><br>if + 祈使句；make sure 后接宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Avoid using easy-to-guess information, like your birthday or your pet's name.</b><br>avoid doing sth.；like 作介词举例。</li>
          <li><b>Second, be careful when you talk to strangers online.</b><br>be careful 系表结构；when 引导时间状语从句。</li>
          <li><b>Not every person online is friendly or telling the truth about themselves.</b><br>not every 表部分否定；or 连接并列成分。</li>
          <li><b>Don't share personal details, like your address, school name, or phone number.</b><br>否定祈使句；like 举例。</li>
          <li><b>Third, if you want to post anything online, think it over.</b><br>if + 祈使句；think it over 中 it 作宾语。</li>
          <li><b>Once it is out there, it is hard to know who sees it.</b><br>once 引导时间状语从句；it is hard to do sth.；who 引导宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Lastly, keep your social media profiles private so only real friends can see your posts and information.</b><br>keep + 宾语 + 形容词作宾补；so 引导目的状语从句。</li>
          <li><b>Remember, by following these tips, you can stay safe on social media and the internet.</b><br>祈使句 Remember；by + 动名词表示方式。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>thanks for 感谢……</li>
          <li>a speech on communication 关于沟通的演讲</li>
          <li>make up 和好；言归于好</li>
          <li>the best way to do sth. 做某事最好的方式</li>
          <li>solve the problem 解决问题</li>
          <li>in person 亲自；当面</li>
          <li>prefer texting 更喜欢发短信</li>
          <li>take longer 花费更长时间</li>
          <li>make things worse 把事情弄得更糟</li>
          <li>be careful with 小心处理……</li>
          <li>stay calm 保持冷静</li>
          <li>say sorry 道歉</li>
          <li>take a break 休息一下</li>
          <li>over the phone 在电话里</li>
          <li>get nervous 紧张</li>
          <li>have a conversation with sb. 与某人交谈</li>
          <li>it is time for sb. to do sth. 是某人做某事的时候了</li>
          <li>show interest in 对……表现出兴趣</li>
          <li>ask questions about 询问关于……的问题</li>
          <li>for example 例如</li>
          <li>the right topic 合适的话题</li>
          <li>personal information 个人信息</li>
          <li>move on to another topic 换到另一个话题</li>
          <li>have no idea of 对……不了解</li>
          <li>strong points 优点；长处</li>
          <li>tell the truth 说实话</li>
          <li>body language 肢体语言</li>
          <li>be yourself 做你自己</li>
          <li>no matter whether ... or not 无论是否……</li>
          <li>a big part of ……的重要组成部分</li>
          <li>according to 根据</li>
          <li>over 90 per cent 超过 90%</li>
          <li>make new friends 交新朋友</li>
          <li>connect with 与……联系</li>
          <li>stay on trend 跟上潮流</li>
          <li>stay safe 保持安全</li>
          <li>make sure 确保</li>
          <li>easy-to-guess information 容易猜到的信息</li>
          <li>personal details 个人信息</li>
          <li>think it over 仔细考虑</li>
          <li>keep ... private 使……保持私密</li>
          <li>be aware of 意识到</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Let's Communicate! · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Asking for Advice on Communication",
          sentences: [
            { en: "Jason: Professor, thanks for the helpful speech on communication. I have a question. Sometimes my friends and I argue but don't know how to make up. What's the best way to communicate in this situation?", cn: "教授，谢谢您关于沟通的有益演讲。我有个问题。有时我和朋友们会争吵，却不知道怎么和好。在这种情况下，最好的沟通方式是什么？" },
            { en: "Professor: If you want to solve the problem, a face-to-face talk usually works the best.", cn: "如果你想解决问题，面对面的交谈通常效果最好。" },
            { en: "Jason: I understand, but meeting in person is not always easy.", cn: "我明白，但当面见面并不总是容易做到。" },
            { en: "Professor: If you can't meet, just call your friend. Some of you may prefer texting, but it takes longer and can make things worse if you're not careful with your words.", cn: "如果你们没法见面，就给你的朋友打个电话吧。你们中有些人可能更喜欢发短信，但发短信更费时间，而且如果不注意措辞，可能会让事情变得更糟。" },
            { en: "Jason: But what if we argue more over the phone?", cn: "但如果我们打电话时吵得更厉害怎么办？" },
            { en: "Professor: If you stay calm and say sorry, it will help. If it is still hard to talk, take a break. Meet when you're both ready.", cn: "如果你保持冷静并道歉，会有帮助。如果还是很难开口，就先休息一下。等你们双方都准备好再见面。" },
            { en: "Jason: I'll call and try to meet. Because friendship is important. Thanks for the advice!", cn: "我会打电话试着见面。因为友谊很重要。谢谢您的建议！" },
            { en: "Professor: You're welcome.", cn: "不客气。" },
          ]
        },
        {
          heading: "Section B 1b · How to Make a Better Conversation",
          sentences: [
            { en: "Do you get nervous when you talk to someone?", cn: "你和别人说话时会紧张吗？" },
            { en: "Do you find it hard to have a conversation with a stranger?", cn: "你觉得和陌生人交谈很难吗？" },
            { en: "If you have such worries, it is time for you to learn some more conversation skills.", cn: "如果你有这样的担忧，是时候学一些更多交谈技巧了。" },
            { en: "Here are some tips for making better conversations.", cn: "下面是一些让交谈更愉快的建议。" },
            { en: "Listen carefully and show interest in others.", cn: "认真倾听，并对他人表现出兴趣。" },
            { en: "One of the most important things is to listen to the person you speak to.", cn: "最重要的事情之一，就是倾听和你说话的人。" },
            { en: "If you are a good listener, you will find some good points to ask questions about.", cn: "如果你善于倾听，你就会找到一些可以提问的好话题。" },
            { en: "For example, if someone tells you their hobby and you can ask questions about it, they will surely be happy to continue the conversation.", cn: "例如，如果某人告诉你他的爱好，而你能就此提问，他们一定会乐于继续交谈。" },
            { en: "Choose the right topic.", cn: "选择合适的话题。" },
            { en: "Some of the best topics might be the weather, sports, music, films, food, or travel.", cn: "最好的话题可能是天气、运动、音乐、电影、食物或旅行。" },
            { en: "However, it is impolite to ask someone's age, weight, or other personal information.", cn: "然而，询问别人的年龄、体重或其他个人信息是不礼貌的。" },
            { en: "Also, if you don't agree with others, don't argue with them.", cn: "另外，如果你不同意别人的看法，也不要和他们争吵。" },
            { en: "Just move on to another topic.", cn: "换到另一个话题就好。" },
            { en: "Be honest and sincere.", cn: "要诚实、真诚。" },
            { en: "If you have no idea of a subject, just say “I don't know much about it.”", cn: "如果你对某个话题不了解，就直接说“我对此了解不多”。" },
            { en: "If you want to make the other person happy, mention his or her strong points.", cn: "如果你想让对方高兴，就提一提他或她的优点。" },
            { en: "But don't just pretend to be nice, because people can find out you are not telling the truth.", cn: "但不要只是假装友善，因为人们会发现你并没有说实话。" },
            { en: "Pay attention to your body language.", cn: "注意你的肢体语言。" },
            { en: "Sometimes it is just as important as your words.", cn: "有时候它和你的话语一样重要。" },
            { en: "Don't be nervous.", cn: "不要紧张。" },
            { en: "Stand up straight, smile, and be yourself—you have a lot to offer.", cn: "站直、微笑、做你自己——你能给予的有很多。" },
            { en: "If you really work at it, you will find having conversations much easier.", cn: "如果你真的下功夫练习，你会发现交谈容易得多。" },
          ]
        },
        {
          heading: "Reading Plus · How to Stay Safe Online",
          sentences: [
            { en: "No matter whether you like it or not, social media is becoming a big part of many teenagers' lives.", cn: "无论你是否喜欢，社交媒体正成为许多青少年生活的重要组成部分。" },
            { en: "The internet is popular among youth people in China.", cn: "互联网在中国年轻人中很受欢迎。" },
            { en: "According to a survey by the Central Committee of the Communist Youth League, over 90 per cent of all Chinese minors use the internet and 50 per cent of these young people have made new friends online.", cn: "根据共青团中央的一项调查，超过 90% 的中国未成年人使用互联网，其中 50% 的年轻人在网上交了新朋友。" },
            { en: "Social media allows people to connect with friends, share experiences, and stay on trend.", cn: "社交媒体让人们能够联系朋友、分享经历、跟上潮流。" },
            { en: "However, the internet also has risks.", cn: "然而，互联网也有风险。" },
            { en: "It is important to stay safe while having fun online.", cn: "在网上娱乐的同时保持安全很重要。" },
            { en: "Here are some simple tips.", cn: "下面是一些简单的建议。" },
            { en: "First, if you have accounts on different apps, make sure you use strong passwords.", cn: "第一，如果你在不同的应用上都有账户，一定要使用强密码。" },
            { en: "Avoid using easy-to-guess information, like your birthday or your pet's name.", cn: "避免使用容易被猜到的信息，比如你的生日或宠物的名字。" },
            { en: "Second, be careful when you talk to strangers online.", cn: "第二，在网上和陌生人交谈时要小心。" },
            { en: "Not every person online is friendly or telling the truth about themselves.", cn: "并不是每个网上的人都是友善的，或者都在说关于自己的实话。" },
            { en: "Don't share personal details, like your address, school name, or phone number.", cn: "不要分享个人信息，比如你的地址、学校名称或电话号码。" },
            { en: "Third, if you want to post anything online, think it over.", cn: "第三，如果你想在网上发布任何内容，要仔细考虑。" },
            { en: "Once it is out there, it is hard", cn: "一旦它发布出去，就很难……（本句跨 P91–P92 两页）" },
            { en: "to know who sees it.", cn: "……知道谁会看到它。" },
            { en: "Don't talk about things you may regret.", cn: "不要谈论你可能会后悔的事情。" },
            { en: "Lastly, keep your social media profiles private so only real friends can see your posts and information.", cn: "最后，把你的社交媒体主页设为私密，这样只有真正的朋友才能看到你发布的内容和信息。" },
            { en: "Remember, by following these tips, you can stay safe on social media and the internet.", cn: "记住，遵循这些建议，你就能在社交媒体和互联网上保持安全。" },
            { en: "Your parents and teachers want the best for you.", cn: "你的父母和老师希望把最好的给你。" },
            { en: "Be aware of the risks and protect yourself.", cn: "要意识到风险并保护自己。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What is Jason's problem?",
        options: ["He can't find a good topic.", "He often argues with his friends and doesn't know how to make up.", "He doesn't like the professor's speech.", "He can't understand his homework."],
        answer: 1,
        explain: "原文：Sometimes my friends and I argue but don't know how to make up. 可知 Jason 的问题是常和朋友争吵却不知如何和好。"
      },
      {
        type: "choice",
        question: "According to the professor, what is the best way to solve the problem?",
        options: ["A face-to-face talk.", "Sending text messages.", "Making a phone call.", "Asking parents for help."],
        answer: 0,
        explain: "原文：If you want to solve the problem, a face-to-face talk usually works the best. 可知教授认为当面交谈效果最好。"
      },
      {
        type: "choice",
        question: "What is the problem with texting according to the professor?",
        options: ["It is too expensive.", "It takes longer and can make things worse.", "It is not allowed at school.", "It is hard to learn."],
        answer: 1,
        explain: "原文：Some of you may prefer texting, but it takes longer and can make things worse if you're not careful with your words. 可知发短信更费时间，措辞不当会让事情更糟。"
      },
      {
        type: "choice",
        question: "What will you find if you are a good listener?",
        options: ["You will talk more about yourself.", "You will change the topic often.", "You will find some good points to ask questions about.", "You will become nervous."],
        answer: 2,
        explain: "原文：If you are a good listener, you will find some good points to ask questions about. 可知善于倾听就能找到可以提问的好话题。"
      },
      {
        type: "choice",
        question: "Which is NOT a good topic for a conversation according to the text?",
        options: ["The weather.", "Sports and music.", "Films and food.", "Someone's age and weight."],
        answer: 3,
        explain: "原文：However, it is impolite to ask someone's age, weight, or other personal information. 可知询问年龄、体重等个人信息是不合适的。"
      },
      {
        type: "choice",
        question: "What should you do if you don't agree with others?",
        options: ["Don't argue with them and move on to another topic.", "Argue with them until they agree.", "Stop talking to them at once.", "Pretend to be nice."],
        answer: 0,
        explain: "原文：Also, if you don't agree with others, don't argue with them. Just move on to another topic. 可知不同意时不要争吵，换个话题。"
      },
      {
        type: "choice",
        question: "According to the Reading Plus text, what kinds of information should you avoid using in your passwords?",
        options: ["Long sentences.", "Numbers and letters.", "Easy-to-guess information like your birthday or pet's name.", "Words from a dictionary."],
        answer: 2,
        explain: "原文：Avoid using easy-to-guess information, like your birthday or your pet's name. 可知密码要避免生日、宠物名等容易猜到的信息。"
      },
      {
        type: "choice",
        question: "What should you do before you post anything online?",
        options: ["Share your address with others.", "Talk to strangers about it.", "Tell everyone your phone number.", "Think it over and keep your profiles private."],
        answer: 3,
        explain: "原文：Third, if you want to post anything online, think it over. / Lastly, keep your social media profiles private... 可知发布前要仔细考虑，并保持主页私密。"
      },
    ]
  },
  ];
  window.__registerBook('g8a', UNITS);
})();
