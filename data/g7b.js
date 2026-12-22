(function(){
  var UNITS = [
  {
    id: 1,
    title: "Unit 1 Animal Friends",
    status: "ready",
    writing: {
          patterns: [
        { en: "My favourite animal is the ___.", cn: "我最喜欢的动物是___。" },
        { en: "It lives in ___ and usually eats ___.", cn: "它生活在___，通常吃___。" },
        { en: "It has a ___ body and ___ legs.", cn: "它有一个___的身体和___的腿。" },
        { en: "What makes it special is that it can ___.", cn: "它特别之处在于它能够___。" },
        { en: "Unlike other animals, it ___.", cn: "和其他动物不同，它___。" },
        { en: "Sadly, these animals are in danger because ___.", cn: "遗憾的是，这些动物正处于危险之中，因为___。" },
        { en: "I think we should ___ to protect them.", cn: "我认为我们应该___来保护它们。" },
        { en: "I love this animal because it teaches me ___.", cn: "我喜欢这种动物，因为它教会了我___。" }
          ],
          groupA: [
        {
          title: "My Favourite Animal — The Panda",
          text: "My favourite animal is the giant panda. It lives in the forests of Sichuan and usually eats bamboo all day long. It has a round black-and-white body and short strong legs, which make it look clever and lovely at the same time. What makes it special is that it can climb trees easily even though it looks heavy. Unlike other animals, a panda spends most of its time eating instead of hunting for food. Sadly, these animals were once in danger because people cut down too many forests and left them with little space to live. Now, thanks to the hard work of scientists and the government, pandas have more land to live in and their number is growing again. I think we should keep protecting their forests and never stop caring about wild animals. I love this animal because it teaches me that patience and gentleness can also be a kind of strength.",
          cn: "我最喜欢的动物是大熊猫。它生活在四川的森林里，整天几乎都在吃竹子。它有一个圆滚滚的黑白相间的身体和短而有力的腿，这让它看起来既聪明又可爱。它特别之处在于，尽管看起来很笨重，它却能轻松地爬树。和其他动物不同，大熊猫大部分时间都在吃东西，而不是捕猎食物。遗憾的是，这些动物曾经一度处于危险之中，因为人们砍伐了太多森林，使它们的生存空间越来越小。如今，多亏了科学家和政府的努力，大熊猫有了更多的栖息地，数量也在重新增长。我认为我们应该继续保护它们的森林，永远不要停止关爱野生动物。我喜欢这种动物，因为它教会了我耐心和温和也可以是一种力量。",
          html: "<p>My favourite animal is the giant panda. It lives in the forests of Sichuan and usually eats bamboo all day long. <mark data-n=\"1\">It has a round black-and-white body and short strong legs, which make it look clever and lovely at the same time.</mark> <mark data-n=\"2\">What makes it special is that it can climb trees easily even though it looks heavy.</mark> Unlike other animals, a panda spends most of its time eating instead of hunting for food. Sadly, these animals were once in danger because people cut down too many forests and left them with little space to live. <mark data-n=\"3\">Now, thanks to the hard work of scientists and the government, pandas have more land to live in and their number is growing again.</mark> I think we should keep protecting their forests and never stop caring about wild animals. I love this animal because it teaches me that patience and gentleness can also be a kind of strength.</p>",
          notes: [
            { n: 1, text: "用which引导非限制性定语从句，对前面整句内容进行补充说明，使描写更细腻连贯。" },
            { n: 2, text: "What引导主语从句作主语，谓语is，表语是that引导的表语从句，句式层层嵌套；even though引导让步状语从句，形成转折，体现较高的写作水平。" },
            { n: 3, text: "用thanks to+名词短语作原因状语放在句首，比直接用because更正式、更书面化。" }
          ]
        },
        {
          title: "The Amazing Owl",
          text: "Among all the animals in the world, the owl is my favourite because it is both mysterious and clever. Owls usually sleep during the day and go hunting at night, which is quite different from most birds around us. They have large round eyes that can see clearly in the dark, and their soft feathers allow them to fly without making any sound. What impresses me most is that an owl can turn its head almost all the way around to look behind it. Although owls look calm and quiet, they are actually excellent hunters that catch mice and insects to help farmers protect their crops. In many old stories, owls are seen as a symbol of wisdom, and that is exactly how I see them too. I hope more people will learn about these amazing night birds and stop disturbing the forests where they live, so that owls can continue to fly freely under the stars.",
          cn: "在世界上所有的动物中，猫头鹰是我最喜欢的，因为它既神秘又聪明。猫头鹰通常白天睡觉，夜晚出去捕猎，这和我们身边大多数鸟类都很不一样。它们有一双能在黑暗中看清事物的大圆眼睛，柔软的羽毛让它们飞行时不会发出任何声音。最让我印象深刻的是，猫头鹰能把头几乎转一整圈来看身后的东西。尽管猫头鹰看起来安静又沉稳，它们其实是出色的猎手，会捕食老鼠和昆虫来帮助农民保护庄稼。在许多古老的故事里，猫头鹰被视为智慧的象征，而我也正是这样看待它们的。我希望更多人能了解这些神奇的夜行鸟类，不再打扰它们栖息的森林，这样猫头鹰就能继续在星空下自由飞翔。",
          html: "<p>Among all the animals in the world, the owl is my favourite because it is both mysterious and clever. <mark data-n=\"1\">Owls usually sleep during the day and go hunting at night, which is quite different from most birds around us.</mark> They have large round eyes that can see clearly in the dark, and their soft feathers allow them to fly without making any sound. <mark data-n=\"2\">What impresses me most is that an owl can turn its head almost all the way around to look behind it.</mark> <mark data-n=\"3\">Although owls look calm and quiet, they are actually excellent hunters that catch mice and insects to help farmers protect their crops.</mark> In many old stories, owls are seen as a symbol of wisdom, and that is exactly how I see them too. I hope more people will learn about these amazing night birds and stop disturbing the forests where they live, so that owls can continue to fly freely under the stars.</p>",
          notes: [
            { n: 1, text: "用which引导非限制性定语从句，对前一分句整体进行补充说明，让描写自然过渡。" },
            { n: 2, text: "What引导主语从句，谓语后接that引导的表语从句，句式层层嵌套，比简单句更有层次感。" },
            { n: 3, text: "although引导让步状语从句，形成\"尽管……其实……\"的转折；that引导定语从句修饰hunters。" }
          ]
        }
          ],
          groupB: [
        {
          title: "My Pet Dog",
          en: "I have a lovely dog called Lucky. He is small and white, with two big brown eyes and a short tail that never stops wagging. Lucky usually eats dog food, but sometimes I give him a little chicken as a treat. Every morning, he waits for me at the door and jumps happily when he sees me coming home from school. He likes playing with a ball in the yard, and he always brings it back to me when I throw it. At night, Lucky sleeps next to my bed and makes me feel safe. Although he cannot talk, I always feel that he understands my feelings. Lucky is not just a pet to me; he is also my best friend. I will take good care of him for his whole life.",
          cn: "我有一只可爱的狗，名叫Lucky。它个子小小的，全身白色，有一双棕色的大眼睛和一条从不停止摇摆的短尾巴。Lucky平时吃狗粮，但我有时会给它一点鸡肉作为奖励。每天早上，它都在门口等我，看到我放学回家就高兴地跳起来。它喜欢在院子里玩球，每次我扔球它都会把球叼回来给我。晚上，Lucky睡在我床边，让我感到很安心。虽然它不会说话，但我总觉得它能理解我的心情。对我来说，Lucky不仅仅是一只宠物，更是我最好的朋友。我会一辈子好好照顾它。"
        },
        {
          title: "A Visit to the Zoo",
          en: "Last Sunday, I went to the zoo with my classmates. We saw many interesting animals there, such as monkeys, tigers and giraffes. The monkeys were the most active animals in the zoo. They jumped from tree to tree and sometimes even stole food from each other. The tigers looked strong and lazy at the same time, sleeping under the trees most of the time. What surprised me the most was the giraffe, because its neck was much longer than I had expected. Our teacher told us that giraffes use their long necks to eat leaves from tall trees. We also learned that many wild animals are losing their homes because of pollution and hunting. After this trip, I decided to learn more about animal protection and tell my friends to love and respect all living things.",
          cn: "上周日，我和同学们一起去了动物园。我们在那里看到了许多有趣的动物，比如猴子、老虎和长颈鹿。猴子是动物园里最活跃的动物，它们在树与树之间跳来跳去，有时甚至互相抢对方的食物。老虎看起来又强壮又懒散，大部分时间都在树下睡觉。最让我惊讶的是长颈鹿，因为它的脖子比我想象的长得多。老师告诉我们，长颈鹿用长长的脖子来吃高大树上的叶子。我们还了解到，由于污染和捕猎，许多野生动物正在失去它们的家园。这次旅行之后，我决定更多地去了解动物保护，并告诉我的朋友们要热爱和尊重所有的生命。"
        }
          ]
    },
    vocab: [
      { word: "penguin", pos: "n.", phonetic: "/ˈpɛŋɡwɪn/", meaning: "企鹅", example: "Peter: The penguin is my favourite animal.", exampleCn: "企鹅是我最喜欢的动物。" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "最喜欢的", example: "Peter: The penguin is my favourite animal.", exampleCn: "企鹅是我最喜欢的动物。" },
      { word: "cute", pos: "adj.", phonetic: "/kjuːt/", meaning: "可爱的", example: "Peter: Because they're very cute / cool!", exampleCn: "因为它们非常可爱 / 酷！" },
      { word: "cool", pos: "adj.", phonetic: "/kuːl/", meaning: "酷的", example: "Peter: Because they're very cute / cool!", exampleCn: "因为它们非常可爱 / 酷！" },
      { word: "lovely", pos: "adj.", phonetic: "/ˈlʌvli/", meaning: "可爱的；令人愉快的", example: "Teng Fei: Yes, they look lovely / amazing.", exampleCn: "是的，它们看起来很可爱 / 令人惊叹。" },
      { word: "amazing", pos: "adj.", phonetic: "/əˈmeɪzɪŋ/", meaning: "令人惊叹的", example: "Teng Fei: Yes, they look lovely / amazing.", exampleCn: "是的，它们看起来很可爱 / 令人惊叹。" },
      { word: "clever", pos: "adj.", phonetic: "/ˈklɛvɚ/", meaning: "聪明的", example: "Peter: They're so clever / smart.", exampleCn: "它们真聪明 / 机灵。" },
      { word: "smart", pos: "adj.", phonetic: "/smɑːt/", meaning: "机灵的；聪明的", example: "Peter: They're so clever / smart.", exampleCn: "它们真聪明 / 机灵。" },
      { word: "sandwich", pos: "n.", phonetic: "/ˈsæmwɪd͡ʒ/", meaning: "三明治", example: "Fu Xing: I have a fish sandwich.", exampleCn: "我有一份鱼肉三明治。" },
      { word: "sea animal", pos: "n.", phonetic: "/siː/", meaning: "海洋动物", example: "Peter: The penguin is my favourite animal.", exampleCn: "企鹅是我最喜欢的动物。" },
      { word: "elephant", pos: "n.", phonetic: "/ˈɛləfənt/", meaning: "大象", example: "The elephant is my favourite animal.", exampleCn: "大象是我最喜欢的动物。" },
      { word: "symbol", pos: "n.", phonetic: "/ˈsɪmbəl/", meaning: "象征", example: "They are also a symbol of good luck here.", exampleCn: "在这里它们也是好运的象征。" },
      { word: "luck", pos: "n.", phonetic: "/lʊk/", meaning: "运气；好运", example: "They are also a symbol of good luck here.", exampleCn: "在这里它们也是好运的象征。" },
      { word: "national", pos: "adj.", phonetic: "/ˈnæʃ(ə)nəl/", meaning: "国家的；国宝的", example: "The elephant is our national animal.", exampleCn: "大象是我们的国宝动物。" },
      { word: "celebrate", pos: "v.", phonetic: "/ˈsɛl.ə.bɹeɪt/", meaning: "庆祝", example: "On 13 March, we celebrate Thai Elephant Day.", exampleCn: "3 月 13 日，我们庆祝泰国大象节。" },
      { word: "huge", pos: "adj.", phonetic: "/hjuːd͡ʒ/", meaning: "巨大的", example: "They are huge.", exampleCn: "它们很庞大。" },
      { word: "trunk", pos: "n.", phonetic: "/tɹʌŋk/", meaning: "象鼻", example: "They have large ears and long trunks.", exampleCn: "它们有大耳朵和长鼻子。" },
      { word: "forest", pos: "n.", phonetic: "/ˈfɒɹɪst/", meaning: "森林", example: "They live in forests, but people cut down too many trees.", exampleCn: "它们生活在森林里，但人们砍伐了太多树木。" },
      { word: "ivory", pos: "n.", phonetic: "/ˈaɪvəɹi/", meaning: "象牙", example: "People also kill elephants for their ivory.", exampleCn: "人们还为了象牙而猎杀大象。" },
      { word: "danger", pos: "n.", phonetic: "/ˈdeɪn.dʒə(ɹ)/", meaning: "危险", example: "However, they are in danger.", exampleCn: "然而，它们正处于危险之中。" },
      { word: "octopus", pos: "n.", phonetic: "/ˈɒk.tə.pəs/", meaning: "章鱼", example: "Among the many amazing animals in the world, few are as strange and unusual as the octopus.", exampleCn: "世界上许多神奇的动物中，很少有像章鱼这样奇特又不寻常的。" },
      { word: "unusual", pos: "adj.", phonetic: "/ʌnˈjuːʒuəl/", meaning: "不寻常的", example: "Among the many amazing animals in the world, few are as strange and unusual as the octopus.", exampleCn: "世界上许多神奇的动物中，很少有像章鱼这样奇特又不寻常的。" },
      { word: "size", pos: "n.", phonetic: "/saɪz/", meaning: "大小；尺寸", example: "There are around 300 different kinds of octopuses, and they come in all sizes!", exampleCn: "章鱼大约有 300 种，大小不一！" },
      { word: "centimetre", pos: "n.", phonetic: "/ˈsɛn.tɪ.miː.tə/", meaning: "厘米", example: "The smallest is only around 2.5 centimetres long, but some octopuses can grow up to more than five metres long.", exampleCn: "最小的只有约 2.5 厘米长，但有些章鱼能长到 5 米多长。" },
      { word: "metre", pos: "n.", phonetic: "/ˈmiːtə/", meaning: "米", example: "The smallest is only around 2.5 centimetres long, but some octopuses can grow up to more than five metres long.", exampleCn: "最小的只有约 2.5 厘米长，但有些章鱼能长到 5 米多长。" },
      { word: "brain", pos: "n.", phonetic: "/bɹeɪn/", meaning: "大脑", example: "Their brain is not just in their head, but also in their arms!", exampleCn: "它们的大脑不只在头部，也在腕里！" },
      { word: "bone", pos: "n.", phonetic: "/bəʉn/", meaning: "骨头", example: "Octopuses can also fit into small places because they do not have any bones!", exampleCn: "章鱼还能钻进狭小的地方，因为它们没有骨头！" },
      { word: "heart", pos: "n.", phonetic: "/hɑːt/", meaning: "心脏", example: "And did you know that octopuses have three hearts?", exampleCn: "而且你知道章鱼有三颗心脏吗？" },
      { word: "ink", pos: "n.", phonetic: "/ɪŋk/", meaning: "墨汁", example: "Octopuses can also make ink.", exampleCn: "章鱼还能制造墨汁。" },
      { word: "protect", pos: "v.", phonetic: "/pɹəˈtɛkt/", meaning: "保护", example: "But they also show us how wonderful nature is and why it is important to protect it!", exampleCn: "但它们也向我们展示了大自然是多么奇妙，以及为什么保护大自然很重要！" },
    ],
    sentences: [
      { en: "Peter: The penguin is my favourite animal.", cn: "企鹅是我最喜欢的动物。" },
      { en: "Peter: What's your favourite, Fu Xing?", cn: "你最喜欢什么，Fu Xing？" },
      { en: "Fu Xing: I like penguins too.", cn: "我也喜欢企鹅。" },
      { en: "Fu Xing: Why do you like them so much?", cn: "你为什么这么喜欢它们？" },
      { en: "Peter: Because they're very cute / cool!", cn: "因为它们非常可爱 / 酷！" },
      { en: "Teng Fei: Yes, they look lovely / amazing.", cn: "是的，它们看起来很可爱 / 令人惊叹。" },
      { en: "Teng Fei: Let's go and see them.", cn: "我们去看看它们吧。" },
      { en: "Peter: Oh, there they are!", cn: "哦，它们在那儿！" },
      { en: "Peter: They can't fly like other birds, but they can swim fast.", cn: "它们不能像其他鸟一样飞，但能游得很快。" },
      { en: "Peter: I like how they walk.", cn: "我喜欢它们走路的样子。" },
      { en: "Peter: It's funny / interesting!", cn: "这真有趣 / 有意思！" },
      { en: "Teng Fei: Yes, it is!", cn: "是的，确实如此！" },
      { en: "Teng Fei: Where are they from?", cn: "它们来自哪里？" },
      { en: "Fu Xing: Look here!", cn: "看这里！" },
      { en: "Fu Xing: It says they're from Antarctica.", cn: "上面说它们来自南极洲。" },
      { en: "Fu Xing: It's very cold there, so they often stand close together.", cn: "那里非常冷，所以它们经常紧挨着站在一起。" },
      { en: "Fu Xing: It helps them keep warm.", cn: "这能帮助它们保暖。" },
      { en: "Peter: They're so clever / smart.", cn: "它们真聪明 / 机灵。" },
      { en: "Peter: What do they eat?", cn: "它们吃什么？" },
      { en: "Teng Fei: Fish and small sea animals, I think.", cn: "我想是鱼和小型海洋动物。" },
      { en: "Fu Xing: I have a fish sandwich.", cn: "我有一份鱼肉三明治。" },
      { en: "Teng Fei: Don't give them your sandwich!", cn: "别把你的三明治给它们！" },
      { en: "Teng Fei: It's not good for them.", cn: "这对它们不好。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Animal Friends</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>The penguin is my favourite animal.</b><br>favourite 作形容词修饰名词；主语 + be + 形容词性物主代词 + 名词。</li>
          <li><b>What's your favourite, Fu Xing?</b><br>What's your favourite? 询问对方最喜欢的事物，favourite 后省略了 animal。</li>
          <li><b>I like penguins too.</b><br>too 表示“也”，常用于肯定句末。</li>
          <li><b>Why do you like them so much?</b><br>Why + do + you + 动词原形? 询问原因；like ... so much 表示“非常喜欢”。</li>
          <li><b>Because they're very cute / cool!</b><br>because 引导原因状语从句；斜杠前后为教材两个选项。</li>
          <li><b>Yes, they look lovely / amazing.</b><br>look 是系动词，后接形容词作表语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Let's go and see them.</b><br>Let's + 动词原形，表示建议；go and see 表示“去看看”。</li>
          <li><b>They can't fly like other birds, but they can swim fast.</b><br>can't + 动词原形表示不能；like 是介词，表示“像”。</li>
          <li><b>Where are they from?</b><br>Where + be + 主语 + from? 询问来源；be from 表示“来自”。</li>
          <li><b>It says they're from Antarctica.</b><br>It says... 表示“上面写着/说明”；they're = they are。</li>
          <li><b>It's very cold there, so they often stand close together.</b><br>so 连接结果；stand close together 表示“紧挨着站”。</li>
          <li><b>It helps them keep warm.</b><br>help sb. do sth. 帮助某人做某事；keep + 形容词表示“保持……”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Don't give them your sandwich!</b><br>否定祈使句：Don't + 动词原形；give sb. sth. 给某人某物。</li>
          <li><b>It's not good for them.</b><br>be good for 表示“对……有好处”，否定形式为 be not good for。</li>
          <li><b>Hi, I'm Malee and I live in Thailand!</b><br>and 连接两个并列句；live in + 地点表示居住地。</li>
          <li><b>The elephant is my favourite animal.</b><br>favourite 作形容词修饰 animal。</li>
          <li><b>I love elephants because they are strong and clever.</b><br>because 引导原因状语从句。</li>
          <li><b>They are also a symbol of good luck here.</b><br>a symbol of... 表示“……的象征”；also 放在 be 动词后。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>On 13 March, we celebrate Thai Elephant Day.</b><br>on + 具体日期；专有名词首字母大写。</li>
          <li><b>Elephants look very different from other animals.</b><br>look + 形容词；be different from 表示“与……不同”。</li>
          <li><b>They have large ears and long trunks.</b><br>have + 名词表示“有”；and 连接两个并列宾语。</li>
          <li><b>They can pick up and carry heavy things with their trunks.</b><br>can + 动词原形；with their trunks 表示“用鼻子”。</li>
          <li><b>Elephants are like us in some ways.</b><br>be like 表示“像”；in some ways 表示“在某些方面”。</li>
          <li><b>They are very playful and love to play in the water.</b><br>love to do sth. 喜欢做某事；and 连接两个谓语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>For example, they can remember one another and places with food and water after many years.</b><br>for example 引出例子；one another 表示“彼此”。</li>
          <li><b>They look after other elephants when they don't feel well.</b><br>when 引导时间状语从句；look after 表示“照顾”。</li>
          <li><b>The big elephants also help the baby ones.</b><br>ones 代替前面提到的复数名词 elephants，避免重复。</li>
          <li><b>Elephants are an important part of Thai life and culture.</b><br>an important part of... 表示“……的重要部分”。</li>
          <li><b>Let's save the forests and not buy things made of ivory.</b><br>Let's + 动词原形；made of ivory 是过去分词短语作后置定语。</li>
          <li><b>Among the many amazing animals in the world, few are as strange and unusual as the octopus.</b><br>among 表示“在……之中”；as + 形容词 + as 表示“和……一样”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>There are around 300 different kinds of octopuses, and they come in all sizes!</b><br>There are + 复数名词；come in all sizes 表示“大小不一”。</li>
          <li><b>The smallest is only around 2.5 centimetres long, but some octopuses can grow up to more than five metres long.</b><br>the + 形容词最高级表示“最……的”；but 表转折。</li>
          <li><b>The octopus's body is very interesting.</b><br>名词所有格：octopus's 表示“章鱼的”。</li>
          <li><b>All octopuses have eight arms.</b><br>have + 名词表示“有”；eight 后接复数名词 arms。</li>
          <li><b>Their brain is not just in their head, but also in their arms!</b><br>not just ... but also ... 表示“不仅……而且……”。</li>
          <li><b>This helps them to think about and do more than one thing at once.</b><br>help sb. to do sth.；at once 表示“同时”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Octopuses can also fit into small places because they do not have any bones!</b><br>because 引导原因状语从句；fit into 表示“钻进；塞进”。</li>
          <li><b>And did you know that octopuses have three hearts?</b><br>did you know that ...? 表示“你知道吗……”，后接宾语从句。</li>
          <li><b>They can change their colour and shape to look like plants or other sea animals.</b><br>to do 作目的状语；look like 表示“看起来像”。</li>
          <li><b>They keep it inside very small bags in their body.</b><br>keep + 宾语 + 介词短语，表示“把……保存在……”。</li>
          <li><b>When they produce ink, the ink makes it hard for other animals to see them.</b><br>when 引导时间状语从句；make it hard for sb. to do sth. 表示“使某人难以做某事”。</li>
          <li><b>What's more, when an octopus loses an arm, it can grow it back!</b><br>What's more 表示“而且”；grow back 表示“重新长出”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Studying amazing animals like the octopus is important because we can learn a lot from them.</b><br>动名词短语作主语；learn from 表示“向……学习”。</li>
          <li><b>But they also show us how wonderful nature is and why it is important to protect it!</b><br>how/why 引导宾语从句；it is important to do sth. 表示“做某事很重要”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>my favourite animal 我最喜欢的动物</li>
          <li>What's your favourite? 你最喜欢什么</li>
          <li>like ... too 也喜欢……</li>
          <li>so much 如此……；非常</li>
          <li>look lovely / amazing 看起来可爱 / 令人惊叹</li>
          <li>go and see 去看看</li>
          <li>there they are 它们在那儿</li>
          <li>swim fast 游得快</li>
          <li>be from 来自</li>
          <li>close together 紧靠在一起</li>
          <li>keep warm 保暖</li>
          <li>be good for 对……有好处</li>
          <li>live in Thailand 住在泰国</li>
          <li>a symbol of good luck 好运的象征</li>
          <li>national animal 国宝动物</li>
          <li>Thai Elephant Day 泰国大象节</li>
          <li>be different from 与……不同</li>
          <li>pick up 捡起</li>
          <li>in some ways 在某些方面</li>
          <li>for example 例如</li>
          <li>look after 照顾</li>
          <li>feel well 感觉良好</li>
          <li>be in danger 处于危险之中</li>
          <li>cut down 砍倒</li>
          <li>made of ivory 象牙制成的</li>
          <li>every elephant counts 每一头大象都很重要</li>
          <li>in the world 在世界上</li>
          <li>come in all sizes 大小不一</li>
          <li>grow up 长大</li>
          <li>at once 同时</li>
          <li>fit into 钻进；塞进</li>
          <li>change colour 改变颜色</li>
          <li>look like 看起来像</li>
          <li>make ink 制造墨汁</li>
          <li>get away 逃走</li>
          <li>grow back 重新长出</li>
          <li>learn from 向……学习</li>
          <li>protect nature 保护大自然</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Animal Friends · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Our Favourite Animals",
          sentences: [
            { en: "Peter: The penguin is my favourite animal.", cn: "企鹅是我最喜欢的动物。" },
            { en: "Peter: What's your favourite, Fu Xing?", cn: "你最喜欢什么，Fu Xing？" },
            { en: "Fu Xing: I like penguins too.", cn: "我也喜欢企鹅。" },
            { en: "Fu Xing: Why do you like them so much?", cn: "你为什么这么喜欢它们？" },
            { en: "Peter: Because they're very cute / cool!", cn: "因为它们非常可爱 / 酷！" },
            { en: "Teng Fei: Yes, they look lovely / amazing.", cn: "是的，它们看起来很可爱 / 令人惊叹。" },
            { en: "Teng Fei: Let's go and see them.", cn: "我们去看看它们吧。" },
            { en: "Peter: Oh, there they are!", cn: "哦，它们在那儿！" },
            { en: "Peter: They can't fly like other birds, but they can swim fast.", cn: "它们不能像其他鸟一样飞，但能游得很快。" },
            { en: "Peter: I like how they walk.", cn: "我喜欢它们走路的样子。" },
            { en: "Peter: It's funny / interesting!", cn: "这真有趣 / 有意思！" },
            { en: "Teng Fei: Yes, it is!", cn: "是的，确实如此！" },
            { en: "Teng Fei: Where are they from?", cn: "它们来自哪里？" },
            { en: "Fu Xing: Look here!", cn: "看这里！" },
            { en: "Fu Xing: It says they're from Antarctica.", cn: "上面说它们来自南极洲。" },
            { en: "Fu Xing: It's very cold there, so they often stand close together.", cn: "那里非常冷，所以它们经常紧挨着站在一起。" },
            { en: "Fu Xing: It helps them keep warm.", cn: "这能帮助它们保暖。" },
            { en: "Peter: They're so clever / smart.", cn: "它们真聪明 / 机灵。" },
            { en: "Peter: What do they eat?", cn: "它们吃什么？" },
            { en: "Teng Fei: Fish and small sea animals, I think.", cn: "我想是鱼和小型海洋动物。" },
            { en: "Fu Xing: I have a fish sandwich.", cn: "我有一份鱼肉三明治。" },
            { en: "Teng Fei: Don't give them your sandwich!", cn: "别把你的三明治给它们！" },
            { en: "Teng Fei: It's not good for them.", cn: "这对它们不好。" },
          ]
        },
        {
          heading: "Section B 1b · Malee's Post",
          sentences: [
            { en: "Hi, I'm Malee and I live in Thailand!", cn: "嗨，我是 Malee，我住在泰国！" },
            { en: "The elephant is my favourite animal.", cn: "大象是我最喜欢的动物。" },
            { en: "I love elephants because they are strong and clever.", cn: "我喜欢大象，因为它们强壮又聪明。" },
            { en: "They are also a symbol of good luck here.", cn: "在这里它们也是好运的象征。" },
            { en: "The elephant is our national animal.", cn: "大象是我们的国宝动物。" },
            { en: "On 13 March, we celebrate Thai Elephant Day.", cn: "3 月 13 日，我们庆祝泰国大象节。" },
            { en: "Elephants look very different from other animals.", cn: "大象看起来与其他动物很不一样。" },
            { en: "They are huge.", cn: "它们很庞大。" },
            { en: "They have large ears and long trunks.", cn: "它们有大耳朵和长鼻子。" },
            { en: "They can pick up and carry heavy things with their trunks.", cn: "它们能用鼻子捡起并搬运重物。" },
            { en: "Elephants are like us in some ways.", cn: "在某些方面，大象和我们很像。" },
            { en: "They are very playful and love to play in the water.", cn: "它们非常爱玩，喜欢在水里玩耍。" },
            { en: "They are great swimmers.", cn: "它们是游泳好手。" },
            { en: "They are also clever.", cn: "它们也很聪明。" },
            { en: "For example, they can remember one another and places with food and water after many years.", cn: "例如，多年之后它们还能记住彼此以及有食物和水的地方。" },
            { en: "Elephants are very kind too.", cn: "大象也非常善良。" },
            { en: "They look after other elephants when they don't feel well.", cn: "当其他大象不舒服时，它们会照顾它们。" },
            { en: "The big elephants also help the baby ones.", cn: "成年大象也会帮助小象。" },
            { en: "Elephants are an important part of Thai life and culture.", cn: "大象是泰国生活和文化的重要组成部分。" },
            { en: "However, they are in danger.", cn: "然而，它们正处于危险之中。" },
            { en: "They live in forests, but people cut down too many trees.", cn: "它们生活在森林里，但人们砍伐了太多树木。" },
            { en: "People also kill elephants for their ivory.", cn: "人们还为了象牙而猎杀大象。" },
            { en: "Let's save the forests and not buy things made of ivory.", cn: "让我们保护森林，不买象牙制品吧。" },
            { en: "Every elephant counts.", cn: "每一头大象都很重要。" },
          ]
        },
        {
          heading: "Reading Plus · The Amazing Octopus",
          sentences: [
            { en: "Among the many amazing animals in the world, few are as strange and unusual as the octopus.", cn: "世界上许多神奇的动物中，很少有像章鱼这样奇特又不寻常的。" },
            { en: "There are around 300 different kinds of octopuses, and they come in all sizes!", cn: "章鱼大约有 300 种，大小不一！" },
            { en: "The smallest is only around 2.5 centimetres long, but some octopuses can grow up to more than five metres long.", cn: "最小的只有约 2.5 厘米长，但有些章鱼能长到 5 米多长。" },
            { en: "There was even an octopus over nine metres long!", cn: "甚至还有超过 9 米长的章鱼！" },
            { en: "The octopus's body is very interesting.", cn: "章鱼的身体非常有趣。" },
            { en: "All octopuses have eight arms.", cn: "所有的章鱼都有八条腕。" },
            { en: "Their brain is not just in their head, but also in their arms!", cn: "它们的大脑不只在头部，也在腕里！" },
            { en: "This helps them to think about and do more than one thing at once.", cn: "这帮助它们同时思考和做不止一件事。" },
            { en: "Octopuses can also fit into small places because they do not have any bones!", cn: "章鱼还能钻进狭小的地方，因为它们没有骨头！" },
            { en: "And did you know that octopuses have three hearts?", cn: "而且你知道章鱼有三颗心脏吗？" },
            { en: "These hearts work with different parts of the body.", cn: "这些心脏与身体的不同部位协同工作。" },
            { en: "Octopuses can also do many amazing things.", cn: "章鱼还能做许多神奇的事。" },
            { en: "They can change how they look.", cn: "它们能改变自己的外表。" },
            { en: "They can change their colour and shape to look like plants or other sea animals.", cn: "它们能改变颜色和形状，看起来像植物或其他海洋动物。" },
            { en: "Octopuses can also make ink.", cn: "章鱼还能制造墨汁。" },
            { en: "They keep it inside very small bags in their body.", cn: "它们把墨汁储存在体内很小的囊中。" },
            { en: "When they produce ink, the ink makes it hard for other animals to see them.", cn: "当它们分泌墨汁时，墨汁使其他动物很难看清它们。" },
            { en: "This helps octopuses to get away fast.", cn: "这帮助章鱼快速逃走。" },
            { en: "What's more, when an octopus loses an arm, it can grow it back!", cn: "而且，章鱼失去一条腕后还能重新长出来！" },
            { en: "Studying amazing animals like the octopus is important because we can learn a lot from them.", cn: "研究像章鱼这样的神奇动物很重要，因为我们可以从它们身上学到很多。" },
            { en: "But they also show us how wonderful nature is and why it is important to protect it!", cn: "但它们也向我们展示了大自然是多么奇妙，以及为什么保护大自然很重要！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What is Peter's favourite animal?",
        options: ["The penguin.", "The elephant.", "The octopus.", "The wolf."],
        answer: 0,
        explain: "原文：Peter: The penguin is my favourite animal. 可知 Peter 最喜欢的动物是企鹅。"
      },
      {
        type: "choice",
        question: "What can't penguins do?",
        options: ["Swim fast.", "Walk in a funny way.", "Stand close together.", "Fly like other birds."],
        answer: 3,
        explain: "原文：They can't fly like other birds, but they can swim fast. 可知企鹅不会像其他鸟一样飞。"
      },
      {
        type: "choice",
        question: "What does Teng Fei think penguins eat?",
        options: ["Sandwiches.", "Fish and small sea animals.", "Plants.", "Small birds."],
        answer: 1,
        explain: "原文：Teng Fei: Fish and small sea animals, I think. 可知 Teng Fei 认为企鹅吃鱼和小型海洋动物。"
      },
      {
        type: "choice",
        question: "Why do penguins often stand close together?",
        options: ["Because they are shy.", "Because they are playing a game.", "Because it is very cold there.", "Because they are sleeping."],
        answer: 2,
        explain: "原文：It's very cold there, so they often stand close together. It helps them keep warm. 可知因为南极洲很冷，企鹅靠在一起取暖。"
      },
      {
        type: "choice",
        question: "Where does Malee live?",
        options: ["In China.", "In Antarctica.", "In the UK.", "In Thailand."],
        answer: 3,
        explain: "原文：Hi, I'm Malee and I live in Thailand! 可知 Malee 住在泰国。"
      },
      {
        type: "choice",
        question: "What do Thai people celebrate on 13 March?",
        options: ["Thai Elephant Day.", "National Animal Day.", "Thai Culture Day.", "Good Luck Day."],
        answer: 0,
        explain: "原文：On 13 March, we celebrate Thai Elephant Day. 可知 3 月 13 日是泰国大象节。"
      },
      {
        type: "choice",
        question: "How many hearts do octopuses have?",
        options: ["One.", "Two.", "Three.", "Four."],
        answer: 2,
        explain: "原文：And did you know that octopuses have three hearts? 可知章鱼有三颗心脏。"
      },
      {
        type: "choice",
        question: "What can octopuses do when they lose an arm?",
        options: ["They can make ink.", "They can grow it back.", "They can change colour.", "They can fit into small places."],
        answer: 1,
        explain: "原文：What's more, when an octopus loses an arm, it can grow it back! 可知章鱼失去一条腕后能重新长出来。"
      },
    ]
  },
  {
    id: 2,
    title: "Unit 2 No Rules, No Order",
    status: "ready",
    writing: {
          patterns: [
        { en: "There are many rules in my school, such as ___.", cn: "我的学校里有很多规则，比如___。" },
        { en: "We must ___ before ___.", cn: "我们必须在___之前___。" },
        { en: "We are not allowed to ___ in class.", cn: "我们在课堂上不允许___。" },
        { en: "Some students think the rule about ___ is too strict.", cn: "一些学生认为关于___的规定太严格了。" },
        { en: "However, I believe this rule is necessary because ___.", cn: "然而，我认为这条规则是必要的，因为___。" },
        { en: "If everyone broke the rules, ___.", cn: "如果每个人都违反规则，___。" },
        { en: "Rules not only keep order but also ___.", cn: "规则不仅能维持秩序，还能___。" },
        { en: "I will always try my best to follow the rules at ___.", cn: "我会一直努力在___遵守规则。" }
          ],
          groupA: [
        {
          title: "Rules in My School",
          text: "There are many rules in my school, such as wearing a uniform, being quiet in the library and not using mobile phones in class. We must arrive at school before eight o'clock every morning and hand in our homework on time. We are not allowed to eat snacks in class, which helps us stay focused on learning instead of getting distracted. Some students think the rule about wearing a uniform every day is too strict, because they want to show their own style. However, I believe this rule is necessary, for it builds a strong sense of school spirit and makes everyone feel equal. If everyone broke the rules whenever they wanted, our classroom would soon become noisy and disorganized, and no one could study well. Rules not only keep order in our school life but also teach us how to respect others and manage our own time. I will always try my best to follow the rules at school, because I know they are made to help us grow, not to limit us.",
          cn: "我的学校里有很多规则，比如要穿校服、在图书馆要保持安静，以及上课不能使用手机。我们必须每天早上八点前到校，并按时交作业。我们在课堂上不允许吃零食，这能帮助我们保持专注，而不是分心。一些学生认为每天都要穿校服这条规定太严格了，因为他们想展示自己的风格。然而，我认为这条规则是必要的，因为它能培养强烈的集体荣誉感，让每个人都感到平等。如果每个人都随心所欲地违反规则，我们的教室很快就会变得吵闹无序，没有人能好好学习。规则不仅能维持我们校园生活的秩序，还能教会我们如何尊重他人、管理自己的时间。我会一直努力在学校遵守规则，因为我知道这些规则是为了帮助我们成长，而不是限制我们。",
          html: "<p>There are many rules in my school, such as wearing a uniform, being quiet in the library and not using mobile phones in class. We must arrive at school before eight o'clock every morning and hand in our homework on time. <mark data-n=\"1\">We are not allowed to eat snacks in class, which helps us stay focused on learning instead of getting distracted.</mark> Some students think the rule about wearing a uniform every day is too strict, because they want to show their own style. <mark data-n=\"2\">However, I believe this rule is necessary, for it builds a strong sense of school spirit and makes everyone feel equal.</mark> <mark data-n=\"3\">If everyone broke the rules whenever they wanted, our classroom would soon become noisy and disorganized, and no one could study well.</mark> Rules not only keep order in our school life but also teach us how to respect others and manage our own time. I will always try my best to follow the rules at school, because I know they are made to help us grow, not to limit us.</p>",
          notes: [
            { n: 1, text: "用which引导非限制性定语从句，补充说明前面整个分句带来的好处。" },
            { n: 2, text: "for在此作连词，引导原因状语从句，比because更书面正式，常用于较正式的写作。" },
            { n: 3, text: "if引导虚拟条件句，whenever引导时间状语从句嵌套其中，描述假设的后果。" }
          ]
        },
        {
          title: "Why Rules Matter",
          text: "No rules, no order — this old saying is still true today. Imagine a classroom where students can talk, eat or leave at any time they like; such a place would quickly turn into chaos. That is why every school sets rules about uniforms, punctuality and good manners. Although some rules, like practising the piano every evening, may seem boring to children, they actually help build good habits that last a lifetime. Without traffic rules, cars and bicycles on the road would crash into each other within minutes. It is the same with school rules: they protect everyone's safety and give students a fair environment to learn in. Of course, rules should be reasonable and explained clearly, so that students understand why they exist instead of just obeying blindly. Once we truly understand the reasons behind the rules, we will follow them naturally and happily, not out of fear but out of respect.",
          cn: "没有规矩，不成方圆——这句古老的谚语在今天依然适用。想象一下，如果一个教室里学生可以随心所欲地说话、吃东西或者离开，这样的地方很快就会变得一片混乱。这就是为什么每所学校都会制定关于校服、守时和礼貌的规则。虽然有些规则，比如每天晚上练钢琴，对孩子们来说可能显得枯燥，但它们其实有助于培养受益终生的好习惯。没有交通规则，道路上的汽车和自行车几分钟内就会相撞。校规也是一样：它们保护每个人的安全，为学生提供公平的学习环境。当然，规则应该合理，并被清楚地解释，这样学生才能理解它们存在的原因，而不是盲目服从。一旦我们真正理解了规则背后的原因，我们就会自然而愉快地遵守它们，这不是出于恐惧，而是出于尊重。",
          html: "<p>No rules, no order — this old saying is still true today. <mark data-n=\"1\">Imagine a classroom where students can talk, eat or leave at any time they like; such a place would quickly turn into chaos.</mark> That is why every school sets rules about uniforms, punctuality and good manners. <mark data-n=\"2\">Although some rules, like practising the piano every evening, may seem boring to children, they actually help build good habits that last a lifetime.</mark> Without traffic rules, cars and bicycles on the road would crash into each other within minutes. It is the same with school rules: they protect everyone's safety and give students a fair environment to learn in. Of course, rules should be reasonable and explained clearly, so that students understand why they exist instead of just obeying blindly. <mark data-n=\"3\">Once we truly understand the reasons behind the rules, we will follow them naturally and happily, not out of fear but out of respect.</mark></p>",
          notes: [
            { n: 1, text: "where引导定语从句修饰classroom，并用虚拟语气would描述假设的结果，增强说理效果。" },
            { n: 2, text: "although引导让步状语从句，that引导定语从句修饰habits，形成\"虽然……但其实……\"的转折结构。" },
            { n: 3, text: "once引导时间状语从句，句末用not...but...并列结构强调对比，使论述更有力。" }
          ]
        }
          ],
          groupB: [
        {
          title: "A Rule I Don't Like",
          en: "In my family, there is a rule that I have to finish my homework before watching TV. At first, I did not like this rule at all, because I always wanted to relax right after school. My parents explained that if I watched TV first, I would feel too tired to study later. After following the rule for several months, I found that I could finish my homework faster and still have enough time to watch my favourite shows. Now I understand that this rule is not meant to control me, but to help me manage my time better. I have slowly learned to accept it and even feel thankful for it.",
          cn: "在我家，有一条规定是必须先完成作业才能看电视。起初，我一点也不喜欢这条规定，因为我总想放学后立刻放松一下。父母向我解释说，如果我先看电视，之后就会太累而无法专心学习。遵守这条规则几个月后，我发现自己能更快地完成作业，还有足够的时间看喜欢的节目。现在我明白了，这条规则不是为了控制我，而是为了帮助我更好地管理时间。我已经慢慢学会接受它，甚至还很感激它。"
        },
        {
          title: "Rules at the Museum",
          en: "Last month, our class visited a history museum. Before we went in, our teacher told us about some important rules there. We could not use flash photography near the exhibits, because the bright light might damage the old paintings. We also had to keep quiet and could not run or push other visitors. At first, I thought these rules were a little annoying, but soon I realized that they kept the museum peaceful and protected the precious objects inside. Everyone followed the rules happily, and we had a wonderful and meaningful afternoon learning about history together.",
          cn: "上个月，我们班参观了一座历史博物馆。进去之前，老师告诉了我们那里一些重要的规定。我们不能在展品附近使用闪光灯拍照，因为强光可能会损坏那些古老的画作。我们还必须保持安静，不能奔跑或推挤其他参观者。起初，我觉得这些规定有点烦人，但很快我就意识到，它们能让博物馆保持安宁，并保护里面珍贵的展品。大家都愉快地遵守了规定，我们度过了一个愉快而有意义的下午，一起学习历史知识。"
        }
          ]
    },
    vocab: [
      { word: "name", pos: "n.", phonetic: "/neɪm/", meaning: "名字", example: "Anne: What's your name?", exampleCn: "你叫什么名字？" },
      { word: "meet", pos: "v.", phonetic: "/miːt/", meaning: "遇见；认识", example: "Anne: It's nice to meet you, Tom!", exampleCn: "很高兴认识你，汤姆！" },
      { word: "everything", pos: "pron.", phonetic: "/ˈɛvɹiθɪŋ/", meaning: "一切；所有事物", example: "Anne: Is everything OK?", exampleCn: "一切都好吗？" },
      { word: "pencil box", pos: "n.", phonetic: "/ˈpɛnsɪl/", meaning: "铅笔盒", example: "Tom: Well, I can't find my pencil box / pen.", exampleCn: "嗯，我找不到我的铅笔盒 / 笔了。" },
      { word: "pen", pos: "n.", phonetic: "/pɛn/", meaning: "钢笔；笔", example: "Tom: Well, I can't find my pencil box / pen.", exampleCn: "嗯，我找不到我的铅笔盒 / 笔了。" },
      { word: "locker", pos: "n.", phonetic: "/ˈlɑːkər/", meaning: "储物柜", example: "Tom: I think it's in my locker / at home.", exampleCn: "我想它是在我的储物柜里 / 在家里。" },
      { word: "lend", pos: "v.", phonetic: "/lɛnd/", meaning: "借出", example: "Anne: Here, I can lend you my pen.", exampleCn: "给，我可以把我的笔借给你。" },
      { word: "sweet", pos: "n.", phonetic: "/swiːt/", meaning: "糖果", example: "Tom: Would you like a sweet?", exampleCn: "你想吃颗糖吗？" },
      { word: "snack", pos: "n.", phonetic: "/snæk/", meaning: "零食；点心", example: "Anne: We can't eat snacks in class.", exampleCn: "我们不能在课堂上吃零食。" },
      { word: "mobile phone", pos: "n.", phonetic: "/ˈməʊbaɪl/", meaning: "手机", example: "Tom: I'm sorry I have to answer my phone.", exampleCn: "抱歉，我得接个电话。" },
      { word: "rule", pos: "n.", phonetic: "/ɹuːl/", meaning: "规则；规定", example: "Anne: That's another rule.", exampleCn: "那是另一条规则。" },
      { word: "life", pos: "n.", phonetic: "/laɪf/", meaning: "生活；生命", example: "There are too many rules in my life!", exampleCn: "我的生活中有太多规则了！" },
      { word: "make my bed", pos: "phr.", phonetic: "/meɪk/", meaning: "整理床铺", example: "Tom: It's my first day here.", exampleCn: "这是我在这里的第一天。" },
      { word: "hurry", pos: "v.", phonetic: "/ˈhʌ.ɹi/", meaning: "匆忙；赶快", example: "I have to hurry to school because I can't be late for school.", exampleCn: "我得赶快去学校，因为我不能上学迟到。" },
      { word: "late", pos: "adj.", phonetic: "/leɪt/", meaning: "迟到的", example: "I have to hurry to school because I can't be late for school.", exampleCn: "我得赶快去学校，因为我不能上学迟到。" },
      { word: "uniform", pos: "n.", phonetic: "/ˈjuːnɪfɔːm/", meaning: "校服；制服", example: "And I have to wear the uniform.", exampleCn: "而且我还得穿校服。" },
      { word: "practise", pos: "v.", phonetic: "/ˈpɹæktɪs/", meaning: "练习", example: "I can only play basketball after I practise the piano.", exampleCn: "我只有在练完钢琴后才能打篮球。" },
      { word: "weekday", pos: "n.", phonetic: "/ˈwiːkdeɪ/", meaning: "工作日（周一至周五）", example: "I can't hang out with my friends on weekdays.", exampleCn: "工作日我不能和朋友们出去玩。" },
      { word: "awful", pos: "adj.", phonetic: "/ˈɔːfəl/", meaning: "糟糕的；令人不快的", example: "I know some rules are important, but this is awful!", exampleCn: "我知道有些规则很重要，但这太糟糕了！" },
      { word: "hang out", pos: "phr.", phonetic: "/hæŋ aʊt/", meaning: "闲逛；出去玩", example: "I can't hang out with my friends on weekdays.", exampleCn: "工作日我不能和朋友们出去玩。" },
      { word: "become", pos: "v.", phonetic: "/bəˈkʊm/", meaning: "成为；变得", example: "But they can help you to become a better person.", exampleCn: "但它们能帮助你成为一个更好的人。" },
      { word: "better", pos: "adj.", phonetic: "/ˈbetər/", meaning: "更好的", example: "But they can help you to become a better person.", exampleCn: "但它们能帮助你成为一个更好的人。" },
      { word: "respect", pos: "n.", phonetic: "/ɹɪˈspɛkt/", meaning: "尊敬；尊重", example: "That shows respect for your class and teacher.", exampleCn: "这体现了对你班级和老师的尊重。" },
      { word: "focus", pos: "v.", phonetic: "/ˈfəʊ.kəs/", meaning: "集中（注意力）", example: "You can't use your phone in class because you need to focus on learning.", exampleCn: "你不能在课堂上用手机，因为你需要专注于学习。" },
      { word: "learning", pos: "n.", phonetic: "/ˈlɜːnɪŋ/", meaning: "学习", example: "You can't use your phone in class because you need to focus on learning.", exampleCn: "你不能在课堂上用手机，因为你需要专注于学习。" },
      { word: "build", pos: "v.", phonetic: "/bɪld/", meaning: "建立；培养", example: "You have to wear a uniform because it builds school spirit.", exampleCn: "你必须穿校服，因为校服能培养校园精神。" },
      { word: "school spirit", pos: "n.", phonetic: "/skuːl/", meaning: "学校精神；校园凝聚力", example: "I have to hurry to school because I can't be late for school.", exampleCn: "我得赶快去学校，因为我不能上学迟到。" },
      { word: "relax", pos: "v.", phonetic: "/ɹɪˈlæks/", meaning: "放松", example: "You can relax after you finish your homework.", exampleCn: "完成作业后你可以放松一下。" },
      { word: "weekend", pos: "n.", phonetic: "/wiːˈkɛnd/", meaning: "周末", example: "And you can hang out with friends at weekends!", exampleCn: "而且周末你可以和朋友出去玩！" },
      { word: "order", pos: "n.", phonetic: "/ˈɔːdə/", meaning: "秩序；顺序", example: "Remember: No rules, no order!", exampleCn: "记住：没有规则就没有秩序！" },
      { word: "flash", pos: "n.", phonetic: "/flæʃ/", meaning: "闪光灯", example: "No flash photography.", exampleCn: "禁止使用闪光灯拍照。" },
      { word: "photography", pos: "n.", phonetic: "/fəˈtɒɡɹəfi/", meaning: "摄影", example: "No flash photography.", exampleCn: "禁止使用闪光灯拍照。" },
      { word: "exhibit", pos: "n.", phonetic: "/ɛɡ-/", meaning: "展品", example: "Do not bring food or drink near exhibits.", exampleCn: "禁止在展品附近携带食物或饮料。" },
      { word: "crowd", pos: "n.", phonetic: "/kɹaʊd/", meaning: "人群", example: "Do not push others to get to the front of the crowd.", exampleCn: "禁止推挤他人以挤到人群前面。" },
      { word: "litter", pos: "v.", phonetic: "/ˈlɪtə(ɹ)/", meaning: "乱扔垃圾", example: "Do not litter.", exampleCn: "禁止乱扔垃圾。" },
      { word: "disturb", pos: "v.", phonetic: "/dɪsˈtɜːb/", meaning: "打扰；干扰", example: "Do not disturb the animals.", exampleCn: "禁止打扰动物。" },
      { word: "fence", pos: "n.", phonetic: "/fɛns/", meaning: "围栏；栅栏", example: "Do not climb over or put your hands or arms through fences.", exampleCn: "禁止翻越围栏，或把手、手臂伸进围栏。" },
      { word: "instruction", pos: "n.", phonetic: "/ɪnˈstɹʌkʃən/", meaning: "指示；说明", example: "Follow instructions when you take part in activities.", exampleCn: "参加活动时请听从指示。" },
      { word: "performance", pos: "n.", phonetic: "/pərˈfɔːrməns/", meaning: "演出；表演", example: "Do not talk during the performance.", exampleCn: "演出期间请勿交谈。" },
      { word: "aisle", pos: "n.", phonetic: "/aɪ̯l/", meaning: "（座位间的）过道", example: "Take your seats quickly and do not block the aisles.", exampleCn: "请迅速就座，不要堵塞过道。" },
    ],
    sentences: [
      { en: "Anne: Hi, I'm Anne.", cn: "嗨，我是安妮。" },
      { en: "Anne: What's your name?", cn: "你叫什么名字？" },
      { en: "Tom: Hello!", cn: "你好！" },
      { en: "Tom: I'm Tom.", cn: "我是汤姆。" },
      { en: "Tom: It's my first day here.", cn: "这是我在这里的第一天。" },
      { en: "Anne: It's nice to meet you, Tom!", cn: "很高兴认识你，汤姆！" },
      { en: "Anne: Is everything OK?", cn: "一切都好吗？" },
      { en: "Tom: Well, I can't find my pencil box / pen.", cn: "嗯，我找不到我的铅笔盒 / 笔了。" },
      { en: "Tom: I think it's in my locker / at home.", cn: "我想它是在我的储物柜里 / 在家里。" },
      { en: "Anne: Here, I can lend you my pen.", cn: "给，我可以把我的笔借给你。" },
      { en: "Tom: Thanks!", cn: "谢谢！" },
      { en: "Tom: Would you like a sweet?", cn: "你想吃颗糖吗？" },
      { en: "Anne: No, thank you.", cn: "不用了，谢谢你。" },
      { en: "Anne: We can't eat snacks in class.", cn: "我们不能在课堂上吃零食。" },
      { en: "Tom: Can we eat fruit / drink water?", cn: "我们可以吃水果 / 喝水吗？" },
      { en: "Anne: Yes, of course.", cn: "可以，当然可以。" },
      { en: "Tom: OK, thanks ...", cn: "好的，谢谢……" },
      { en: "Tom: Oh!", cn: "哦！" },
      { en: "Tom: I'm sorry I have to answer my phone.", cn: "抱歉，我得接个电话。" },
      { en: "Anne: Oh, but we can't / mustn't bring our mobile phones to class.", cn: "哦，可是我们不能把手机带到课堂上。" },
      { en: "Anne: We have to turn them off and put / keep them in our lockers.", cn: "我们得把它们关机，放进 / 收进储物柜里。" },
      { en: "Anne: That's another rule.", cn: "那是另一条规则。" },
      { en: "Tom: OK! Thanks for telling me, Anne.", cn: "好的！谢谢你告诉我，安妮。" },
      { en: "Anne: You're welcome, Tom.", cn: "不客气，汤姆。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>No Rules, No Order</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Hi, I'm Anne.</b><br>I'm = I am；自我介绍用“I'm + 名字”。</li>
          <li><b>What's your name?</b><br>What's = What is；特殊疑问句询问姓名。</li>
          <li><b>Hello! I'm Tom.</b><br>问候语 Hello! 与自我介绍 I'm Tom. 连用；姓名首字母大写。</li>
          <li><b>It's my first day here.</b><br>It's = It is；my first day 作表语，here 是地点状语。</li>
          <li><b>It's nice to meet you, Tom!</b><br>It's + 形容词 + to do sth. 句型；nice to meet you 是初识用语。</li>
          <li><b>Is everything OK?</b><br>Is + 主语 + 形容词? 一般疑问句，询问情况。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Well, I can't find my pencil box / pen.</b><br>can't = cannot；find 后接宾语；斜杠表示两个可选答案。</li>
          <li><b>I think it's in my locker / at home.</b><br>I think 后接宾语从句；in / at 表示地点。</li>
          <li><b>Here, I can lend you my pen.</b><br>lend sb. sth. 把某物借给某人；can 后接动词原形。</li>
          <li><b>Thanks! Would you like a sweet?</b><br>Would you like...? 礼貌地询问对方想要什么。</li>
          <li><b>We can't eat snacks in class.</b><br>can't + 动词原形表示“不能、不允许”；in class 作地点状语。</li>
          <li><b>Can we eat fruit / drink water?</b><br>Can we...? 请求允许；斜杠前后是两个可选动作。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Oh, but we can't / mustn't bring our mobile phones to class.</b><br>can't / mustn't 都表示“不允许”；bring sth. to + 地点。</li>
          <li><b>We have to turn them off and put / keep them in our lockers.</b><br>have to + 动词原形表示“不得不”；them 指代手机；turn off 是“关掉”。</li>
          <li><b>OK! Thanks for telling me, Anne.</b><br>Thanks for + 动名词，表示“因……而感谢”。</li>
          <li><b>Dear Dr Know,</b><br>英文信件的称呼语，后面用逗号。</li>
          <li><b>Help!</b><br>感叹句，用感叹号表达强烈情绪。</li>
          <li><b>There are too many rules in my life!</b><br>There are + 复数名词；too many 表示“太多”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Every morning, I have to make my bed before breakfast.</b><br>have to + 动词原形表示“不得不”；Every morning 作时间状语。</li>
          <li><b>I have to hurry to school because I can't be late for school.</b><br>because 引导原因状语从句；be late for 表示“迟到”。</li>
          <li><b>When I'm at school, I mustn't use my phone in class either.</b><br>when 引导时间状语从句；mustn't 表示“禁止”；either 用于否定句末尾。</li>
          <li><b>And I have to wear the uniform.</b><br>wear + 衣物表示“穿着”；the uniform 特指校服。</li>
          <li><b>After school, there are even more rules!</b><br>after school 作时间状语；even more 表示“更多”。</li>
          <li><b>I have to finish my homework first.</b><br>finish + 名词表示“完成”；first 表示“首先”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>I can only play basketball after I practise the piano.</b><br>only 放在情态动词后、实义动词前；after 引导时间状语从句。</li>
          <li><b>I can't hang out with my friends on weekdays.</b><br>hang out with sb. 表示“和某人出去玩”；on weekdays 表示“在工作日”。</li>
          <li><b>I know some rules are important, but this is awful!</b><br>I know 后接宾语从句；but 表转折。</li>
          <li><b>What can I do?</b><br>特殊疑问句，表达困惑、寻求建议。</li>
          <li><b>Yours,</b><br>英文信件的结尾，后面另起一行署名。</li>
          <li><b>Alice</b><br>署名，首字母大写。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Dear Alice,</b><br>回信的称呼语，后面用逗号。</li>
          <li><b>Yes, there are many rules in life!</b><br>Yes 先回应对方；there are + 复数名词。</li>
          <li><b>But they can help you to become a better person.</b><br>help sb. (to) do sth. 帮助某人做某事；better 是 good 的比较级。</li>
          <li><b>You mustn't be late for class.</b><br>mustn't + 动词原形表示“禁止”；be late for 表示“迟到”。</li>
          <li><b>That shows respect for your class and teacher.</b><br>show respect for sb. 表示“对某人表示尊重”；That 指代上句的行为。</li>
          <li><b>You can't use your phone in class because you need to focus on learning.</b><br>because 引导原因状语从句；need to do sth. 表示“需要做某事”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>You have to wear a uniform because it builds school spirit.</b><br>have to 表示“必须”；it 指代穿校服这件事。</li>
          <li><b>You can also think about the things you can do!</b><br>also 表示“也”；think about 表示“考虑”。</li>
          <li><b>You can use your phone at home.</b><br>can + 动词原形表示“可以”；at home 是地点状语。</li>
          <li><b>You can relax after you finish your homework.</b><br>after 引导时间状语从句，表示“在……之后”。</li>
          <li><b>And you can hang out with friends at weekends!</b><br>hang out with sb. 和某人出去玩；at weekends 表示“在周末”。</li>
          <li><b>I know it's hard, but rules can help to make the world better.</b><br>I know 后接宾语从句；but 表转折；help to do sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Remember: No rules, no order!</b><br>祈使句 Remember 提醒对方；No rules, no order! 是全文主旨句。</li>
          <li><b>Best,</b><br>英文回信的结尾语，与署名分行书写。</li>
          <li><b>Dr Know</b><br>署名；Dr 是 Doctor 的缩写，首字母大写。</li>
          <li><b>No flash photography.</b><br>No + 名词/动名词表示“禁止”。</li>
          <li><b>Do not bring food or drink near exhibits.</b><br>否定祈使句 Do not + 动词原形；or 连接并列宾语。</li>
          <li><b>Do not touch exhibits.</b><br>Do not + 动词原形，表示“禁止触摸”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>No smoking.</b><br>No + 动名词，常用于告示牌表示禁止。</li>
          <li><b>Turn off or silence your phones.</b><br>肯定祈使句；or 连接两个并列动作。</li>
          <li><b>Do not push others to get to the front of the crowd.</b><br>不定式 to get 作目的状语，说明推挤的目的。</li>
          <li><b>Watch your step around exhibits.</b><br>祈使句 Watch + 宾语；around 表示“在……周围”。</li>
          <li><b>Do not feed the animals.</b><br>Do not + 动词原形；feed + 宾语表示“喂养”。</li>
          <li><b>Do not litter.</b><br>litter 作动词，表示“乱扔垃圾”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 10</h3>
        <ul>
          <li><b>Do not climb over or put your hands or arms through fences.</b><br>or 连接两个并列的动词短语；through 表示“穿过”。</li>
          <li><b>Follow instructions when you take part in activities.</b><br>when 引导时间状语从句；take part in 表示“参加”。</li>
          <li><b>Arrive early or on time.</b><br>or 表示选择；on time 表示“准时”。</li>
          <li><b>Take your seats quickly and do not block the aisles.</b><br>and 连接一个肯定祈使句和一个否定祈使句。</li>
          <li><b>Clap only at the end of the performance.</b><br>only 强调“只”；at the end of 表示“在……结束时”。</li>
          <li><b>Children and swimming learners must always be with a good swimmer.</b><br>must + 动词原形表示“必须”；always 放在 be 动词之后。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>what's your name 你叫什么名字</li>
          <li>nice to meet you 很高兴认识你</li>
          <li>first day 第一天</li>
          <li>pencil box 铅笔盒</li>
          <li>at home 在家</li>
          <li>lend you my pen 把我的笔借给你</li>
          <li>would you like ...? 你想要……吗</li>
          <li>eat snacks 吃零食</li>
          <li>in class 在课堂上</li>
          <li>of course 当然</li>
          <li>answer my phone 接电话</li>
          <li>turn off 关掉</li>
          <li>put ... in our lockers 把……放进储物柜</li>
          <li>another rule 另一条规则</li>
          <li>too many rules 太多规则</li>
          <li>in my life 在我的生活中</li>
          <li>make my bed 整理床铺</li>
          <li>before breakfast 早饭前</li>
          <li>hurry to school 匆忙去学校</li>
          <li>be late for school 上学迟到</li>
          <li>use my phone 用我的手机</li>
          <li>in class 在课堂上</li>
          <li>wear the uniform 穿校服</li>
          <li>after school 放学后</li>
          <li>finish my homework 完成作业</li>
          <li>practise the piano 练习钢琴</li>
          <li>hang out with my friends 和朋友们出去玩</li>
          <li>on weekdays 在工作日</li>
          <li>many rules in life 生活中的许多规则</li>
          <li>help you to become 帮助你成为</li>
          <li>a better person 一个更好的人</li>
          <li>be late for class 上课迟到</li>
          <li>show respect for 对……表示尊重</li>
          <li>focus on learning 专注于学习</li>
          <li>wear a uniform 穿校服</li>
          <li>build school spirit 培养校园精神</li>
          <li>think about 考虑</li>
          <li>use your phone at home 在家使用手机</li>
          <li>after you finish your homework 在你完成作业后</li>
          <li>at weekends 在周末</li>
          <li>make the world better 让世界更美好</li>
          <li>no rules, no order 没有规则就没有秩序</li>
          <li>flash photography 闪光灯摄影</li>
          <li>near exhibits 在展品附近</li>
          <li>turn off 关闭</li>
          <li>at the front of the crowd 在人群前面</li>
          <li>watch your step 注意脚下</li>
          <li>feed the animals 给动物喂食</li>
          <li>make loud noises 制造噪音</li>
          <li>climb over fences 翻越围栏</li>
          <li>take part in activities 参加活动</li>
          <li>arrive on time 准时到达</li>
          <li>block the aisles 堵塞过道</li>
          <li>at the end of the performance 演出结束时</li>
          <li>in the pool area 在泳池区域</li>
          <li>change clothes 换衣服</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "No Rules, No Order · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Anne and Tom's Conversation",
          sentences: [
            { en: "Anne: Hi, I'm Anne.", cn: "嗨，我是安妮。" },
            { en: "Anne: What's your name?", cn: "你叫什么名字？" },
            { en: "Tom: Hello!", cn: "你好！" },
            { en: "Tom: I'm Tom.", cn: "我是汤姆。" },
            { en: "Tom: It's my first day here.", cn: "这是我在这里的第一天。" },
            { en: "Anne: It's nice to meet you, Tom!", cn: "很高兴认识你，汤姆！" },
            { en: "Anne: Is everything OK?", cn: "一切都好吗？" },
            { en: "Tom: Well, I can't find my pencil box / pen.", cn: "嗯，我找不到我的铅笔盒 / 笔了。" },
            { en: "Tom: I think it's in my locker / at home.", cn: "我想它是在我的储物柜里 / 在家里。" },
            { en: "Anne: Here, I can lend you my pen.", cn: "给，我可以把我的笔借给你。" },
            { en: "Tom: Thanks!", cn: "谢谢！" },
            { en: "Tom: Would you like a sweet?", cn: "你想吃颗糖吗？" },
            { en: "Anne: No, thank you.", cn: "不用了，谢谢你。" },
            { en: "Anne: We can't eat snacks in class.", cn: "我们不能在课堂上吃零食。" },
            { en: "Tom: Can we eat fruit / drink water?", cn: "我们可以吃水果 / 喝水吗？" },
            { en: "Anne: Yes, of course.", cn: "可以，当然可以。" },
            { en: "Tom: OK, thanks ...", cn: "好的，谢谢……" },
            { en: "Tom: Oh!", cn: "哦！" },
            { en: "Tom: I'm sorry I have to answer my phone.", cn: "抱歉，我得接个电话。" },
            { en: "Anne: Oh, but we can't / mustn't bring our mobile phones to class.", cn: "哦，可是我们不能把手机带到课堂上。" },
            { en: "Anne: We have to turn them off and put / keep them in our lockers.", cn: "我们得把它们关机，放进 / 收进储物柜里。" },
            { en: "Anne: That's another rule.", cn: "那是另一条规则。" },
            { en: "Tom: OK! Thanks for telling me, Anne.", cn: "好的！谢谢你告诉我，安妮。" },
            { en: "Anne: You're welcome, Tom.", cn: "不客气，汤姆。" },
          ]
        },
        {
          heading: "Section B 1b · Alice's Letter to Dr Know",
          sentences: [
            { en: "Dear Dr Know,", cn: "亲爱的知心博士：" },
            { en: "Help!", cn: "救命啊！" },
            { en: "There are too many rules in my life!", cn: "我的生活中有太多规则了！" },
            { en: "Every morning, I have to make my bed before breakfast.", cn: "每天早上，我必须在早饭前整理床铺。" },
            { en: "I have to hurry to school because I can't be late for school.", cn: "我得赶快去学校，因为我不能上学迟到。" },
            { en: "When I'm at school, I mustn't use my phone in class either.", cn: "在学校时，我也不能在课堂上用手机。" },
            { en: "And I have to wear the uniform.", cn: "而且我还得穿校服。" },
            { en: "After school, there are even more rules!", cn: "放学后，还有更多的规则！" },
            { en: "I have to finish my homework first.", cn: "我必须先完成作业。" },
            { en: "I can only play basketball after I practise the piano.", cn: "我只有在练完钢琴后才能打篮球。" },
            { en: "I can't hang out with my friends on weekdays.", cn: "工作日我不能和朋友们出去玩。" },
            { en: "I know some rules are important, but this is awful!", cn: "我知道有些规则很重要，但这太糟糕了！" },
            { en: "What can I do?", cn: "我该怎么办？" },
            { en: "Yours,", cn: "你的（写信人落款）：" },
            { en: "Alice", cn: "爱丽丝" },
          ]
        },
        {
          heading: "Section B 1b · Dr Know's Reply",
          sentences: [
            { en: "Dear Alice,", cn: "亲爱的爱丽丝：" },
            { en: "Yes, there are many rules in life!", cn: "是的，生活中有很多规则！" },
            { en: "But they can help you to become a better person.", cn: "但它们能帮助你成为一个更好的人。" },
            { en: "You mustn't be late for class.", cn: "你上课不能迟到。" },
            { en: "That shows respect for your class and teacher.", cn: "这体现了对你班级和老师的尊重。" },
            { en: "You can't use your phone in class because you need to focus on learning.", cn: "你不能在课堂上用手机，因为你需要专注于学习。" },
            { en: "You have to wear a uniform because it builds school spirit.", cn: "你必须穿校服，因为校服能培养校园精神。" },
            { en: "You can also think about the things you can do!", cn: "你也可以想想自己能做的事情！" },
            { en: "You can use your phone at home.", cn: "你可以在家里用手机。" },
            { en: "You can relax after you finish your homework.", cn: "完成作业后你可以放松一下。" },
            { en: "And you can hang out with friends at weekends!", cn: "而且周末你可以和朋友出去玩！" },
            { en: "I know it's hard, but rules can help to make the world better.", cn: "我知道这很难，但规则能帮助让世界更美好。" },
            { en: "Remember: No rules, no order!", cn: "记住：没有规则就没有秩序！" },
            { en: "Best,", cn: "祝好！" },
            { en: "Dr Know", cn: "知心博士" },
          ]
        },
        {
          heading: "Reading Plus · Rules around Us",
          sentences: [
            { en: "No flash photography.", cn: "禁止使用闪光灯拍照。" },
            { en: "Do not bring food or drink near exhibits.", cn: "禁止在展品附近携带食物或饮料。" },
            { en: "Do not touch exhibits.", cn: "禁止触摸展品。" },
            { en: "No smoking.", cn: "禁止吸烟。" },
            { en: "Turn off or silence your phones.", cn: "请关闭手机或调成静音。" },
            { en: "Do not push others to get to the front of the crowd.", cn: "禁止推挤他人以挤到人群前面。" },
            { en: "Watch your step around exhibits.", cn: "在展品周围请注意脚下。" },
            { en: "Do not shout or make loud noises.", cn: "禁止大声喊叫或制造噪音。" },
            { en: "Do not feed the animals.", cn: "禁止给动物喂食。" },
            { en: "Do not litter.", cn: "禁止乱扔垃圾。" },
            { en: "Do not shout or make loud noises.", cn: "禁止大声喊叫或制造噪音。" },
            { en: "Do not disturb the animals.", cn: "禁止打扰动物。" },
            { en: "Do not climb over or put your hands or arms through fences.", cn: "禁止翻越围栏，或把手、手臂伸进围栏。" },
            { en: "No flash photography.", cn: "禁止使用闪光灯拍照。" },
            { en: "No smoking.", cn: "禁止吸烟。" },
            { en: "Follow instructions when you take part in activities.", cn: "参加活动时请听从指示。" },
            { en: "Arrive early or on time.", cn: "请早到或准时到达。" },
            { en: "Wear formal clothes.", cn: "请穿正式服装。" },
            { en: "Take your seats quickly and do not block the aisles.", cn: "请迅速就座，不要堵塞过道。" },
            { en: "No filming or photography.", cn: "禁止摄像或拍照。" },
            { en: "Turn off your phones.", cn: "请关闭手机。" },
            { en: "Do not talk during the performance.", cn: "演出期间请勿交谈。" },
            { en: "Clap only at the end of the performance.", cn: "只在演出结束时鼓掌。" },
            { en: "Do not run in the pool area.", cn: "禁止在泳池区域奔跑。" },
            { en: "Do not dive or jump in the pool.", cn: "禁止在泳池里跳水或跳跃。" },
            { en: "Children and swimming learners must always be with a good swimmer.", cn: "儿童和学游泳者必须始终与游泳好手在一起。" },
            { en: "Do not bring food or drink to the pool area.", cn: "禁止把食物或饮料带入泳池区域。" },
            { en: "Wear swimming suits in the pool.", cn: "在泳池中请穿泳衣。" },
            { en: "Only change clothes in the correct areas.", cn: "只能在规定的区域换衣服。" },
            { en: "No pets allowed.", cn: "禁止携带宠物。" },
            { en: "Shower before entering the pool.", cn: "入池前请先淋浴。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What is Tom looking for?",
        options: ["His pencil box / pen.", "His schoolbag.", "His mobile phone.", "His new cap."],
        answer: 0,
        explain: "原文：Well, I can't find my pencil box / pen. 可知汤姆在找自己的铅笔盒 / 笔。"
      },
      {
        type: "choice",
        question: "What does Anne lend Tom?",
        options: ["A sweet.", "A pen.", "A phone.", "A locker."],
        answer: 1,
        explain: "原文：Here, I can lend you my pen. 可知安妮把自己的笔借给汤姆。"
      },
      {
        type: "choice",
        question: "Why is Alice unhappy?",
        options: ["She is late for school.", "She can't find her phone.", "She thinks there are too many rules.", "She doesn't like her uniform."],
        answer: 2,
        explain: "原文：Help! There are too many rules in my life! ... but this is awful! 可知爱丽丝因为规则太多而烦恼。"
      },
      {
        type: "choice",
        question: "What can Alice do only after she practises the piano?",
        options: ["Make her bed.", "Finish her homework.", "Wear the uniform.", "Play basketball."],
        answer: 3,
        explain: "原文：I can only play basketball after I practise the piano. 可知她练完钢琴后才能打篮球。"
      },
      {
        type: "choice",
        question: "What does Dr Know think rules can do?",
        options: ["Help us become better people.", "Make us unhappy.", "Stop us from learning.", "Change our schools."],
        answer: 0,
        explain: "原文：But they can help you to become a better person. 可知知心博士认为规则能帮助人变得更好。"
      },
      {
        type: "choice",
        question: "Why can't students use their phones in class?",
        options: ["Because phones are expensive.", "Because they need to focus on learning.", "Because the teacher doesn't like phones.", "Because they can use them at home."],
        answer: 1,
        explain: "原文：You can't use your phone in class because you need to focus on learning. 可知原因是需要专注于学习。"
      },
      {
        type: "choice",
        question: "Which place do the rules \"Do not feed the animals\" belong to?",
        options: ["The museum.", "The concert hall.", "The zoo.", "The swimming pool."],
        answer: 2,
        explain: "原文：Do not feed the animals. 以及 Do not disturb the animals. 可知这些是动物园的告示。"
      },
      {
        type: "choice",
        question: "What should children and swimming learners always do?",
        options: ["Run in the pool area.", "Dive in the pool.", "Change clothes anywhere.", "Be with a good swimmer."],
        answer: 3,
        explain: "原文：Children and swimming learners must always be with a good swimmer. 可知儿童和学游泳者必须始终与游泳好手在一起。"
      },
    ]
  },
  {
    id: 3,
    title: "Unit 3 Keep Fit",
    status: "ready",
    writing: {
          patterns: [
        { en: "To keep fit, I usually ___ every day.", cn: "为了保持健康，我每天通常___。" },
        { en: "I try to eat more ___ and less ___.", cn: "我尽量多吃___，少吃___。" },
        { en: "Exercise such as ___ can make us stronger and healthier.", cn: "像___这样的运动能让我们更强壮、更健康。" },
        { en: "It is important to get enough ___ every night.", cn: "每晚获得足够的___很重要。" },
        { en: "Without regular exercise, people may ___.", cn: "没有规律的运动，人们可能会___。" },
        { en: "I also try to avoid ___ because it is bad for my health.", cn: "我也尽量避免___，因为它对健康不好。" },
        { en: "Keeping fit not only makes my body strong but also ___.", cn: "保持健康不仅让我的身体强壮，还能___。" },
        { en: "From now on, I will ___ to live a healthier life.", cn: "从现在起，我会___以过上更健康的生活。" }
          ],
          groupA: [
        {
          title: "How I Keep Fit",
          text: "To keep fit, I usually do thirty minutes of exercise every day, such as running, skipping rope or playing basketball with my friends. I try to eat more vegetables and fruit and less fried food, because healthy food gives my body the energy it needs to grow. Exercise such as swimming and cycling can make us stronger and healthier, as it helps our heart and lungs work better. It is also important to get enough sleep every night, for our body repairs itself while we are sleeping. Without regular exercise, people may easily become tired, overweight or even get sick more often. I also try to avoid staying up late or sitting in front of a screen for too long, because it is bad for both my eyes and my mind. Keeping fit not only makes my body strong but also helps me concentrate better in class and feel happier every day. From now on, I will keep this healthy lifestyle so that I can grow up strong and full of energy.",
          cn: "为了保持健康，我每天通常会锻炼三十分钟，比如跑步、跳绳或和朋友一起打篮球。我尽量多吃蔬菜和水果，少吃油炸食品，因为健康的食物能给我的身体提供成长所需的能量。像游泳和骑自行车这样的运动能让我们更强壮、更健康，因为它能帮助我们的心脏和肺功能更好地工作。每晚获得足够的睡眠也很重要，因为我们的身体会在睡眠时自我修复。没有规律的运动，人们可能很容易感到疲惫、变得超重，甚至更容易生病。我也尽量避免熬夜或长时间盯着屏幕，因为这对我的眼睛和精神都不好。保持健康不仅让我的身体强壮，还能帮助我在课堂上更专注，每天更开心。从现在起，我会坚持这种健康的生活方式，这样我就能健康茁壮、充满活力地成长。",
          html: "<p>To keep fit, I usually do thirty minutes of exercise every day, such as running, skipping rope or playing basketball with my friends. I try to eat more vegetables and fruit and less fried food, because healthy food gives my body the energy it needs to grow. <mark data-n=\"1\">Exercise such as swimming and cycling can make us stronger and healthier, as it helps our heart and lungs work better.</mark> It is also important to get enough sleep every night, for our body repairs itself while we are sleeping. <mark data-n=\"2\">Without regular exercise, people may easily become tired, overweight or even get sick more often.</mark> I also try to avoid staying up late or sitting in front of a screen for too long, because it is bad for both my eyes and my mind. <mark data-n=\"3\">Keeping fit not only makes my body strong but also helps me concentrate better in class and feel happier every day.</mark> From now on, I will keep this healthy lifestyle so that I can grow up strong and full of energy.</p>",
          notes: [
            { n: 1, text: "as在此引导原因状语从句，说明游泳和骑自行车有益健康的原因，使说理更充分。" },
            { n: 2, text: "用without+名词短语代替if条件句，表达更加简洁、书面化。" },
            { n: 3, text: "not only...but also...连接两个并列谓语，使句子内容更丰富，逻辑更紧密。" }
          ]
        },
        {
          title: "The Secret to Staying Healthy",
          text: "Many people wonder what the secret to staying healthy really is, but in fact, it is quite simple: eat well, move often and rest enough. A balanced diet full of vegetables, fruit, grains and protein gives our bodies all the nutrients they need every day. Besides eating well, doing some kind of exercise, whether it is jogging, dancing or playing football, keeps our muscles and bones strong. What many students forget is that getting enough sleep is just as important as eating and exercising, because tired bodies cannot learn or grow properly. Some of my classmates stay up late playing video games, which makes them feel sleepy and unfocused the next day. If we want to keep fit for a long time, we must build these good habits step by step instead of trying to change everything at once. In the end, a healthy body gives us the energy to study hard and enjoy every part of our lives.",
          cn: "许多人想知道保持健康的秘诀究竟是什么，但事实上非常简单：好好吃饭、常常运动、充分休息。富含蔬菜、水果、谷物和蛋白质的均衡饮食，能为我们的身体提供每天所需的全部营养。除了好好吃饭之外，进行一些运动——无论是慢跑、跳舞还是踢足球——都能让我们的肌肉和骨骼保持强健。许多学生忘记的是，获得充足的睡眠和吃饭、运动一样重要，因为疲惫的身体无法正常学习或成长。我的一些同学熬夜打电子游戏，这使他们第二天感到困倦、难以集中注意力。如果我们想长期保持健康，就必须一步一步地养成这些好习惯，而不是试图一下子改变一切。最终，健康的身体会给我们带来努力学习、享受生活每一部分的能量。",
          html: "<p><mark data-n=\"1\">Many people wonder what the secret to staying healthy really is, but in fact, it is quite simple: eat well, move often and rest enough.</mark> A balanced diet full of vegetables, fruit, grains and protein gives our bodies all the nutrients they need every day. Besides eating well, doing some kind of exercise, whether it is jogging, dancing or playing football, keeps our muscles and bones strong. <mark data-n=\"2\">What many students forget is that getting enough sleep is just as important as eating and exercising, because tired bodies cannot learn or grow properly.</mark> <mark data-n=\"3\">Some of my classmates stay up late playing video games, which makes them feel sleepy and unfocused the next day.</mark> If we want to keep fit for a long time, we must build these good habits step by step instead of trying to change everything at once. In the end, a healthy body gives us the energy to study hard and enjoy every part of our lives.</p>",
          notes: [
            { n: 1, text: "what引导宾语从句作wonder的宾语，使句子信息更自然地展开，避免直接提问显得生硬。" },
            { n: 2, text: "what引导主语从句，that引导表语从句，并用as...as同级比较，结构紧凑且有逻辑性。" },
            { n: 3, text: "which引导非限制性定语从句，对前面整个分句的结果加以补充说明。" }
          ]
        }
          ],
          groupB: [
        {
          title: "My Exercise Plan",
          en: "Every morning before breakfast, I go for a short run around the park near my home. After school, I like to play badminton with my brother for about half an hour. On weekends, I often go swimming with my family, which I enjoy the most. I also drink plenty of water during the day and try not to eat too much junk food. Since I started this plan three months ago, I have felt much more energetic and I can concentrate better during lessons. My mother says I look healthier and happier than before. I plan to keep this exercise plan for a long time because it really makes a big difference in my life.",
          cn: "每天早餐前，我都会绕着家附近的公园慢跑一会儿。放学后，我喜欢和弟弟打大约半个小时的羽毛球。周末，我常常和家人一起去游泳，这是我最喜欢的活动。我白天也会喝足够的水，尽量不吃太多垃圾食品。自从三个月前开始这个计划，我感觉精力充沛多了，上课时也能更专注。妈妈说我看起来比以前更健康、更开心了。我打算长期坚持这个锻炼计划，因为它真的给我的生活带来了很大的改变。"
        },
        {
          title: "A Healthy Weekend",
          en: "Last weekend, my family and I decided to spend some time keeping fit together. On Saturday morning, we rode our bikes along the river and enjoyed the fresh air. In the afternoon, we played badminton in the park for almost an hour. On Sunday, we cooked a healthy lunch together, using lots of vegetables and fish instead of fried meat. After lunch, we went for a long walk and talked about our week. By the end of the weekend, I felt relaxed and full of energy. I think spending time exercising with family is one of the best ways to keep fit and stay close to each other.",
          cn: "上周末，我和家人决定一起花些时间保持健康。周六早上，我们沿着河边骑自行车，享受新鲜的空气。下午，我们在公园里打了将近一个小时的羽毛球。周日，我们一起做了一顿健康的午餐，用了很多蔬菜和鱼，而不是油炸肉类。午饭后，我们去散了很长时间的步，聊了聊这一周的事情。周末结束时，我感到既放松又充满活力。我认为和家人一起锻炼是保持健康、增进彼此感情的最好方式之一。"
        }
          ]
    },
    vocab: [
      { word: "skateboarding", pos: "n.", phonetic: "/ˈskeɪtbɔːrdɪŋ/", meaning: "滑板运动", example: "I like skateboarding very much.", exampleCn: "我非常喜欢滑板运动。" },
      { word: "practise", pos: "v.", phonetic: "/ˈpɹæktɪs/", meaning: "练习", example: "My friends and I practise at a special park twice a week.", exampleCn: "我和朋友们每周在一个特别的公园练习两次。" },
      { word: "encourage", pos: "v.", phonetic: "/ɪnˈkʌɹɪdʒ/", meaning: "鼓励", example: "We encourage one another to do tricks.", exampleCn: "我们互相鼓励做技巧动作。" },
      { word: "trick", pos: "n.", phonetic: "/tɹɪk/", meaning: "技巧动作；把戏", example: "We encourage one another to do tricks.", exampleCn: "我们互相鼓励做技巧动作。" },
      { word: "succeed", pos: "v.", phonetic: "/səkˈsiːd/", meaning: "成功", example: "Some tricks are difficult, but once you succeed, you feel great!", exampleCn: "有些动作很难，但一旦你成功，你会感觉特别棒！" },
      { word: "goal", pos: "n.", phonetic: "/ɡɒʊl/", meaning: "目标", example: "This year, my goal is to be really fit.", exampleCn: "今年，我的目标是变得非常健康。" },
      { word: "exercise", pos: "n.", phonetic: "/ˈɛk.sə.saɪz/", meaning: "锻炼；练习", example: "But my favourite way of keeping fit is to use an exercise app to work out.", exampleCn: "但我最喜欢的健身方式是使用一款运动 App 来锻炼。" },
      { word: "progress", pos: "n.", phonetic: "/ˈpɹɒɡɹɛs/", meaning: "进步", example: "It can show my progress.", exampleCn: "它能显示我的进步。" },
      { word: "baseball", pos: "n.", phonetic: "/ˈbeɪs.bɔːl/", meaning: "棒球", example: "I'm in my school's baseball club, so I play baseball quite often.", exampleCn: "我参加了学校的棒球俱乐部，所以我经常打棒球。" },
      { word: "team spirit", pos: "n.", phonetic: "/tiːm/", meaning: "团队精神", example: "Baseball also builds team spirit.", exampleCn: "棒球还能培养团队精神。" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "最喜欢的", example: "But my favourite way of keeping fit is to use an exercise app to work out.", exampleCn: "但我最喜欢的健身方式是使用一款运动 App 来锻炼。" },
      { word: "swimming", pos: "n.", phonetic: "/ˈswɪmɪŋ/", meaning: "游泳", example: "My favourite sport is swimming.", exampleCn: "我最喜欢的运动是游泳。" },
      { word: "fun", pos: "adj.", phonetic: "/fʊn/", meaning: "有趣的；乐趣", example: "We have fun when we keep fit together!", exampleCn: "我们一起健身时很开心！" },
      { word: "water", pos: "n.", phonetic: "/ˈwoːtə/", meaning: "水", example: "It's fun to swim and play with my friends in the water.", exampleCn: "在水里游泳、和朋友们一起玩很有趣。" },
      { word: "cool", pos: "adj.", phonetic: "/kuːl/", meaning: "凉爽的", example: "My skateboard is really cool, and so are theirs.", exampleCn: "我的滑板很酷，他们的也一样。" },
      { word: "healthy", pos: "adj.", phonetic: "/ˈhɛl.θi/", meaning: "健康的", example: "Swimming is good for me because it keeps me healthy.", exampleCn: "游泳对我有益，因为它让我保持健康。" },
      { word: "body", pos: "n.", phonetic: "/ˈbɒdi/", meaning: "身体", example: "It is good exercise for my body.", exampleCn: "这是对我的身体很好的锻炼。" },
      { word: "everyone", pos: "pron.", phonetic: "/ˈɛv.ɹi.wʌn/", meaning: "每个人", example: "I think everyone should try it!", exampleCn: "我觉得每个人都应该试一试！" },
      { word: "try", pos: "v.", phonetic: "/tɹaɪ/", meaning: "尝试", example: "I think everyone should try it!", exampleCn: "我觉得每个人都应该试一试！" },
      { word: "important", pos: "adj.", phonetic: "/ɪmˈpɔːtənt/", meaning: "重要的", example: "We all know exercise is important, yet we don't always want to do it!", exampleCn: "我们都知道锻炼很重要，但我们并不总是想锻炼！" },
      { word: "lazy", pos: "adj.", phonetic: "/ˈleɪzi/", meaning: "懒惰的", example: "Often we are too busy or feel lazy.", exampleCn: "我们常常太忙，或者觉得懒。" },
      { word: "muscle", pos: "n.", phonetic: "/ˈmʌs.əl/", meaning: "肌肉", example: "Exercise develops our muscles and makes us stronger.", exampleCn: "锻炼发展我们的肌肉，使我们更强壮。" },
      { word: "stronger", pos: "adj.", phonetic: "/ˈstɹɑŋɡɚ/", meaning: "更强壮的（strong 的比较级）", example: "Exercise develops our muscles and makes us stronger.", exampleCn: "锻炼发展我们的肌肉，使我们更强壮。" },
      { word: "energy", pos: "n.", phonetic: "/ˈɛnəd͡ʒi/", meaning: "能量", example: "When we exercise, we use energy.", exampleCn: "当我们锻炼时，我们会消耗能量。" },
      { word: "weight", pos: "n.", phonetic: "/weɪt/", meaning: "体重；重量", example: "This keeps our weight down.", exampleCn: "这能让我们的体重降下来。" },
      { word: "brain", pos: "n.", phonetic: "/bɹeɪn/", meaning: "大脑", example: "Exercise is also great for our brain.", exampleCn: "锻炼对我们的头脑也很有好处。" },
      { word: "oxygen", pos: "n.", phonetic: "/ˈɒksɪdʒən/", meaning: "氧气", example: "Our brain gets more oxygen because of this, and that helps our memory improve.", exampleCn: "因为这个，我们的大脑获得更多氧气，这有助于提高我们的记忆力。" },
      { word: "memory", pos: "n.", phonetic: "/ˈmɛm(ə)ɹi/", meaning: "记忆", example: "Our brain gets more oxygen because of this, and that helps our memory improve.", exampleCn: "因为这个，我们的大脑获得更多氧气，这有助于提高我们的记忆力。" },
      { word: "confident", pos: "adj.", phonetic: "/ˈkɒn.fɪ.dənt/", meaning: "自信的", example: "Feeling fit can also make us feel better and more confident about ourselves.", exampleCn: "身体健壮也能让我们感觉更好、对自己更有信心。" },
    ],
    sentences: [
      { en: "Xia Tian", cn: "夏恬" },
      { en: "I like skateboarding very much.", cn: "我非常喜欢滑板运动。" },
      { en: "My friends and I practise at a special park twice a week.", cn: "我和朋友们每周在一个特别的公园练习两次。" },
      { en: "My skateboard is really cool, and so are theirs.", cn: "我的滑板很酷，他们的也一样。" },
      { en: "We encourage one another to do tricks.", cn: "我们互相鼓励做技巧动作。" },
      { en: "Some tricks are difficult, but once you succeed, you feel great!", cn: "有些动作很难，但一旦你成功，你会感觉特别棒！" },
      { en: "I like skateboarding because it keeps me fit.", cn: "我喜欢滑板，因为它让我保持健康。" },
      { en: "Jenny", cn: "珍妮" },
      { en: "This year, my goal is to be really fit.", cn: "今年，我的目标是变得非常健康。" },
      { en: "I jog, swim, and do sit-ups.", cn: "我慢跑、游泳、做仰卧起坐。" },
      { en: "But my favourite way of keeping fit is to use an exercise app to work out.", cn: "但我最喜欢的健身方式是使用一款运动 App 来锻炼。" },
      { en: "The app gives me exercises to do every day.", cn: "这款 App 每天给我安排要做的练习。" },
      { en: "It can show my progress.", cn: "它能显示我的进步。" },
      { en: "My friends use the app too.", cn: "我的朋友们也使用这款 App。" },
      { en: "We have fun when we keep fit together!", cn: "我们一起健身时很开心！" },
      { en: "Steve", cn: "史蒂夫" },
      { en: "I'm in my school's baseball club, so I play baseball quite often.", cn: "我参加了学校的棒球俱乐部，所以我经常打棒球。" },
      { en: "It's my favourite sport.", cn: "这是我最喜欢的运动。" },
      { en: "We play many matches.", cn: "我们打很多场比赛。" },
      { en: "The other teams are great, but I think ours is the best!", cn: "其他队伍很棒，但我认为我们的队伍最棒！" },
      { en: "We usually practise three times a week after school.", cn: "我们通常每周放学后练习三次。" },
      { en: "We also exercise a lot because it keeps us fit and helps us play better.", cn: "我们也大量锻炼，因为它让我们保持健康，还能帮助我们打得更好。" },
      { en: "Baseball also builds team spirit.", cn: "棒球还能培养团队精神。" },
      { en: "All of us are good friends, both on and off the field.", cn: "我们都是好朋友，无论场上还是场下。" },
      { en: "We work as a team, and we win or lose as a team.", cn: "我们作为一个团队合作，也作为一个团队同输赢。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Keep Fit</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>I like skateboarding very much.</b><br>like + 动名词表示“喜欢做某事”；very much 放句末表示程度。</li>
          <li><b>My friends and I practise at a special park twice a week.</b><br>My friends and I 是并列主语，谓语用 practise；twice a week 作频率状语。</li>
          <li><b>My skateboard is really cool, and so are theirs.</b><br>so + be 动词 + 主语 的倒装结构，表示“……也一样”；theirs 是名词性物主代词。</li>
          <li><b>We encourage one another to do tricks.</b><br>encourage sb. to do sth. 鼓励某人做某事；one another 表示“互相”。</li>
          <li><b>Some tricks are difficult, but once you succeed, you feel great!</b><br>but 连接两个并列分句；once 引导时间状语从句，表示“一旦”。</li>
          <li><b>I like skateboarding because it keeps me fit.</b><br>because 引导原因状语从句；keep + 宾语 + 形容词，表示“使……保持某种状态”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>This year, my goal is to be really fit.</b><br>my goal is to do sth. 句型，不定式 to be 作表语。</li>
          <li><b>I jog, swim, and do sit-ups.</b><br>三个并列谓语；do sit-ups 是固定搭配，意为“做仰卧起坐”。</li>
          <li><b>But my favourite way of keeping fit is to use an exercise app to work out.</b><br>way of doing sth. 做某事的方式；不定式 to use ... 作表语；use sth. to do sth. 用某物做某事。</li>
          <li><b>The app gives me exercises to do every day.</b><br>give sb. sth. 双宾语；不定式 to do every day 作后置定语修饰 exercises。</li>
          <li><b>The other teams are great, but I think ours is the best!</b><br>I think + 宾语从句；ours 是名词性物主代词，相当于 our team。</li>
          <li><b>We also exercise a lot because it keeps us fit and helps us play better.</b><br>because 引导原因状语从句；help sb. (to) do sth. 帮助某人做某事。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>My favourite sport is swimming.</b><br>动名词 swimming 作表语；favourite 前用形容词性物主代词 my。</li>
          <li><b>It's fun to swim and play with my friends in the water.</b><br>It's + 形容词 + to do sth. 句型；and 连接两个并列动作。</li>
          <li><b>Also, I like swimming because the cool water feels great when it's hot.</b><br>because 引导原因状语从句；when 引导时间状语从句，it 指天气；feel 是系动词。</li>
          <li><b>I go swimming two or three times a week.</b><br>go + 动名词表示“去做某事”；two or three times a week 表示频率。</li>
          <li><b>Swimming is good for me because it keeps me healthy.</b><br>be good for sb. 对某人有益；keep + 宾语 + 形容词。</li>
          <li><b>It is good exercise for my body.</b><br>It 指代 swimming；exercise 在此作不可数名词，表示“锻炼”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>I think everyone should try it!</b><br>I think + 宾语从句；should + 动词原形表示建议；everyone 作主语视为单数。</li>
          <li><b>when it's hot</b><br>when 引导时间状语从句，用一般现在时表示一般情况；it 指天气。</li>
          <li><b>two or three times a week</b><br>表示频率的短语，回答 How often 的提问；类似结构还有 once a week、every day。</li>
          <li><b>Also, I like swimming</b><br>also 是副词，表示“而且、也”，用来补充信息；like doing sth. 表示“喜欢做某事”。</li>
          <li><b>because it keeps me healthy</b><br>because 引导原因状语从句，说明原因；keep me healthy 是“keep + 宾语 + 形容词”结构。</li>
          <li><b>How teenagers keep fit</b><br>标题中 keep fit 是固定搭配，意为“保持健康”；teenagers 用复数泛指青少年。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>We all know exercise is important, yet we don't always want to do it!</b><br>yet 表示转折，连接两个分句；do it 中 it 指代 exercise。</li>
          <li><b>We should try our best to exercise every day.</b><br>should + 动词原形表示建议；try one's best to do sth. 尽最大努力做某事。</li>
          <li><b>Exercise is good for our body.</b><br>be good for + 名词，表示“对……有益”。</li>
          <li><b>When we exercise, our body changes.</b><br>when 引导时间状语从句；主句谓语 changes 用第三人称单数。</li>
          <li><b>Exercise develops our muscles and makes us stronger.</b><br>and 连接两个并列谓语；make + 宾语 + 形容词（比较级 stronger）。</li>
          <li><b>This keeps our weight down.</b><br>keep + 宾语 + 副词，表示“使……保持在较低水平”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Being overweight puts stress on our body.</b><br>动名词短语 Being overweight 作主语，谓语用第三人称单数 puts。</li>
          <li><b>It can cause pain in our back and knees, and even cause more serious problems such as heart disease later in life.</b><br>can + 动词原形；and 连接两个并列谓语 cause；such as 用于列举。</li>
          <li><b>Exercise is also great for our brain.</b><br>be great for + 名词，表示“对……很有好处”。</li>
          <li><b>Our brain gets more oxygen because of this, and that helps our memory improve.</b><br>because of + 名词短语表示原因；that 指代前面提到的事；help sth. improve 帮助……提高。</li>
          <li><b>So, when you have trouble with your homework, do some exercise, then try again!</b><br>when 引导时间状语从句；have trouble with sth. 在……上有困难；主句用祈使句。</li>
          <li><b>The more you exercise, the healthier you become.</b><br>“the + 比较级, the + 比较级”是固定句型，表示“越……，就越……”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Try to make exercise a part of your life.</b><br>try to do sth. 尽力做某事；make ... a part of ... 使……成为……的一部分。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>keep fit 保持健康</li>
          <li>twice a week 每周两次</li>
          <li>so are theirs 他们的也一样</li>
          <li>encourage one another 互相鼓励</li>
          <li>do tricks 做技巧动作</li>
          <li>once you succeed 一旦你成功</li>
          <li>keep me fit 让我保持健康</li>
          <li>my goal is to ... 我的目标是……</li>
          <li>use an exercise app 使用运动 App</li>
          <li>work out 锻炼</li>
          <li>play baseball 打棒球</li>
          <li>three times a week 每周三次</li>
          <li>my favourite sport is swimming 我最喜欢的运动是游泳</li>
          <li>in the water 在水里</li>
          <li>feel great 感觉棒极了</li>
          <li>go swimming 去游泳</li>
          <li>two or three times a week 每周两三次</li>
          <li>be good for me 对我有益</li>
          <li>keep me healthy 让我保持健康</li>
          <li>good exercise for my body 对身体很好的锻炼</li>
          <li>everyone should try it 每个人都应该试一试</li>
          <li>how teenagers keep fit 青少年如何保持健康</li>
          <li>try our best 尽我们最大努力</li>
          <li>be good for our body 对我们的身体有益</li>
          <li>develop our muscles 锻炼我们的肌肉</li>
          <li>make us stronger 使我们更强壮</li>
          <li>use energy 消耗能量</li>
          <li>keep our weight down 让我们的体重降下来</li>
          <li>put stress on our body 给我们的身体带来压力</li>
          <li>heart disease 心脏病</li>
          <li>later in life 在以后的生活中</li>
          <li>get more oxygen 获得更多氧气</li>
          <li>help our memory improve 帮助提高我们的记忆力</li>
          <li>calm our mind 使我们的内心平静</li>
          <li>feel more confident about ourselves 对自己更有信心</li>
          <li>make exercise a part of your life 让锻炼成为你生活的一部分</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Keep Fit · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section B 1b · Three Ways to Keep Fit",
          sentences: [
            { en: "Xia Tian", cn: "夏恬" },
            { en: "I like skateboarding very much.", cn: "我非常喜欢滑板运动。" },
            { en: "My friends and I practise at a special park twice a week.", cn: "我和朋友们每周在一个特别的公园练习两次。" },
            { en: "My skateboard is really cool, and so are theirs.", cn: "我的滑板很酷，他们的也一样。" },
            { en: "We encourage one another to do tricks.", cn: "我们互相鼓励做技巧动作。" },
            { en: "Some tricks are difficult, but once you succeed, you feel great!", cn: "有些动作很难，但一旦你成功，你会感觉特别棒！" },
            { en: "I like skateboarding because it keeps me fit.", cn: "我喜欢滑板，因为它让我保持健康。" },
            { en: "Jenny", cn: "珍妮" },
            { en: "This year, my goal is to be really fit.", cn: "今年，我的目标是变得非常健康。" },
            { en: "I jog, swim, and do sit-ups.", cn: "我慢跑、游泳、做仰卧起坐。" },
            { en: "But my favourite way of keeping fit is to use an exercise app to work out.", cn: "但我最喜欢的健身方式是使用一款运动 App 来锻炼。" },
            { en: "The app gives me exercises to do every day.", cn: "这款 App 每天给我安排要做的练习。" },
            { en: "It can show my progress.", cn: "它能显示我的进步。" },
            { en: "My friends use the app too.", cn: "我的朋友们也使用这款 App。" },
            { en: "We have fun when we keep fit together!", cn: "我们一起健身时很开心！" },
            { en: "Steve", cn: "史蒂夫" },
            { en: "I'm in my school's baseball club, so I play baseball quite often.", cn: "我参加了学校的棒球俱乐部，所以我经常打棒球。" },
            { en: "It's my favourite sport.", cn: "这是我最喜欢的运动。" },
            { en: "We play many matches.", cn: "我们打很多场比赛。" },
            { en: "The other teams are great, but I think ours is the best!", cn: "其他队伍很棒，但我认为我们的队伍最棒！" },
            { en: "We usually practise three times a week after school.", cn: "我们通常每周放学后练习三次。" },
            { en: "We also exercise a lot because it keeps us fit and helps us play better.", cn: "我们也大量锻炼，因为它让我们保持健康，还能帮助我们打得更好。" },
            { en: "Baseball also builds team spirit.", cn: "棒球还能培养团队精神。" },
            { en: "All of us are good friends, both on and off the field.", cn: "我们都是好朋友，无论场上还是场下。" },
            { en: "We work as a team, and we win or lose as a team.", cn: "我们作为一个团队合作，也作为一个团队同输赢。" },
          ]
        },
        {
          heading: "Section B 2a · Kate's Post: How Teenagers Keep Fit",
          sentences: [
            { en: "How teenagers keep fit", cn: "青少年如何保持健康" },
            { en: "Kate", cn: "凯特" },
            { en: "My favourite sport is swimming.", cn: "我最喜欢的运动是游泳。" },
            { en: "It's fun to swim and play with my friends in the water.", cn: "在水里游泳、和朋友们一起玩很有趣。" },
            { en: "Also, I like swimming because the cool water feels great when it's hot.", cn: "而且，我喜欢游泳，因为天热时凉爽的水让人感觉很棒。" },
            { en: "I go swimming two or three times a week.", cn: "我每周去游泳两三次。" },
            { en: "Swimming is good for me because it keeps me healthy.", cn: "游泳对我有益，因为它让我保持健康。" },
            { en: "It is good exercise for my body.", cn: "这是对我的身体很好的锻炼。" },
            { en: "I think everyone should try it!", cn: "我觉得每个人都应该试一试！" },
          ]
        },
        {
          heading: "Reading Plus · Healthy Body, Healthy Mind",
          sentences: [
            { en: "Healthy Body, Healthy Mind", cn: "健康的身体，健康的心灵" },
            { en: "We all know exercise is important, yet we don't always want to do it!", cn: "我们都知道锻炼很重要，但我们并不总是想锻炼！" },
            { en: "Often we are too busy or feel lazy.", cn: "我们常常太忙，或者觉得懒。" },
            { en: "We should try our best to exercise every day.", cn: "我们应该尽最大努力每天锻炼。" },
            { en: "Exercise is good for our body.", cn: "锻炼对我们的身体有益。" },
            { en: "When we exercise, our body changes.", cn: "当我们锻炼时，我们的身体会发生变化。" },
            { en: "Exercise develops our muscles and makes us stronger.", cn: "锻炼发展我们的肌肉，使我们更强壮。" },
            { en: "When we exercise, we use energy.", cn: "当我们锻炼时，我们会消耗能量。" },
            { en: "This keeps our weight down.", cn: "这能让我们的体重降下来。" },
            { en: "Being overweight puts stress on our body.", cn: "超重会给我们的身体带来压力。" },
            { en: "It can cause pain in our back and knees, and even cause more serious problems such as heart disease later in life.", cn: "它可能导致我们的背部和膝盖疼痛，甚至引发心脏病等更严重的问题。" },
            { en: "Exercise is also great for our brain.", cn: "锻炼对我们的头脑也很有好处。" },
            { en: "During exercise, our heart beats faster and we breathe harder.", cn: "锻炼时，我们的心跳加快，呼吸也更深。" },
            { en: "Our brain gets more oxygen because of this, and that helps our memory improve.", cn: "因为这个，我们的大脑获得更多氧气，这有助于提高我们的记忆力。" },
            { en: "Scientists also tell us the body makes more of certain chemicals after exercise.", cn: "科学家还告诉我们，锻炼后身体会产生更多某些化学物质。" },
            { en: "This helps us to learn and think well.", cn: "这有助于我们更好地学习和思考。" },
            { en: "So, when you have trouble with your homework, do some exercise, then try again!", cn: "所以，当你做作业遇到困难时，去做点运动，然后再试一次！" },
            { en: "Exercise also helps us to feel happier.", cn: "锻炼还能帮助我们感觉更快乐。" },
            { en: "When we exercise, our brain makes special chemicals.", cn: "当我们锻炼时，我们的大脑会产生特殊的化学物质。" },
            { en: "These chemicals can relax our body and calm our mind.", cn: "这些化学物质能放松我们的身体，使我们的内心平静。" },
            { en: "Feeling fit can also make us feel better and more confident about ourselves.", cn: "身体健壮也能让我们感觉更好、对自己更有信心。" },
            { en: "When we play a sport with others, we can even make new friends.", cn: "当我们和别人一起做运动时，甚至可以交到新朋友。" },
            { en: "Remember: Health is wealth.", cn: "记住：健康就是财富。" },
            { en: "The more you exercise, the healthier you become.", cn: "你锻炼得越多，就越健康。" },
            { en: "Try to make exercise a part of your life.", cn: "努力让锻炼成为你生活的一部分。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Xia Tian like doing very much?",
        options: ["Skateboarding.", "Swimming.", "Playing baseball.", "Jogging."],
        answer: 0,
        explain: "原文：I like skateboarding very much. 可知夏恬非常喜欢滑板。"
      },
      {
        type: "choice",
        question: "How often does Xia Tian practise at the special park?",
        options: ["Once a week.", "Twice a week.", "Three times a week.", "Every day."],
        answer: 1,
        explain: "原文：My friends and I practise at a special park twice a week. 可知她每周练习两次。"
      },
      {
        type: "choice",
        question: "What is Jenny's favourite way of keeping fit?",
        options: ["Jogging.", "Swimming.", "Using an exercise app.", "Playing baseball."],
        answer: 2,
        explain: "原文：But my favourite way of keeping fit is to use an exercise app to work out. 可知珍妮最喜欢用运动 App 锻炼。"
      },
      {
        type: "choice",
        question: "How often does Steve practise baseball after school?",
        options: ["Once a week.", "Twice a week.", "Every day.", "Three times a week."],
        answer: 3,
        explain: "原文：We usually practise three times a week after school. 可知史蒂夫每周放学后练习三次。"
      },
      {
        type: "choice",
        question: "What is Kate's favourite sport?",
        options: ["Swimming.", "Running.", "Ball games.", "Yoga."],
        answer: 0,
        explain: "原文：My favourite sport is swimming. 可知凯特最喜欢的运动是游泳。"
      },
      {
        type: "choice",
        question: "How often does Kate go swimming?",
        options: ["Every day.", "Two or three times a week.", "Once a month.", "Three times a year."],
        answer: 1,
        explain: "原文：I go swimming two or three times a week. 可知凯特每周游泳两三次。"
      },
      {
        type: "choice",
        question: "According to the text, what does exercise do for our brain?",
        options: ["It makes our heart beat slower.", "It helps us sleep longer.", "It gets our brain more oxygen and helps our memory improve.", "It makes our bones stronger."],
        answer: 2,
        explain: "原文：Our brain gets more oxygen because of this, and that helps our memory improve. 可知锻炼让大脑获得更多氧气，有助于提高记忆力。"
      },
      {
        type: "choice",
        question: "What does \"Health is wealth\" mean in the text?",
        options: ["Money is the most important thing.", "Only rich people can stay healthy.", "Wealth comes from eating well.", "A healthy body and mind are true wealth."],
        answer: 3,
        explain: "原文：Remember: Health is wealth. The more you exercise, the healthier you become. 作者把健康看作真正的财富，鼓励我们坚持锻炼。"
      },
    ]
  },
  {
    id: 4,
    title: "Unit 4 Eat Well",
    status: "ready",
    writing: {
          patterns: [
        { en: "A healthy diet should include enough ___.", cn: "健康饮食应该包含足够的___。" },
        { en: "I usually have ___ for breakfast because it gives me energy.", cn: "我早餐通常吃___，因为它能给我提供能量。" },
        { en: "Too much ___ can be bad for our health.", cn: "过多的___对我们的健康有害。" },
        { en: "We should eat ___ instead of ___.", cn: "我们应该吃___而不是___。" },
        { en: "Eating too fast can make it harder for us to ___.", cn: "吃得太快会让我们更难___。" },
        { en: "Skipping breakfast may cause ___.", cn: "不吃早餐可能会导致___。" },
        { en: "It is also important to eat ___ at regular times every day.", cn: "每天按时吃___也很重要。" },
        { en: "By eating well, I feel more ___ and ___.", cn: "通过健康饮食，我感觉更___和___。" }
          ],
          groupA: [
        {
          title: "Eating Well, Living Well",
          text: "A healthy diet should include enough fruit, vegetables, grains and protein, so that our bodies can get all the nutrients they need. I usually have eggs, milk and whole-grain bread for breakfast, because it gives me enough energy to focus in the morning classes. Too much sugar and fried food can be bad for our health, as they may lead to weight problems and even heart disease later in life. We should eat more fresh vegetables instead of fast food, no matter how convenient the fast food seems. Skipping breakfast may cause us to feel tired and unable to concentrate, which is why many doctors say breakfast is the most important meal of the day. It is also important to eat our meals at regular times every day, since an irregular diet can hurt our stomach over time. By eating well, I feel more active and cheerful, and I rarely get sick compared to before. I believe that good eating habits are the foundation of a healthy and happy life.",
          cn: "健康饮食应该包含足够的水果、蔬菜、谷物和蛋白质，这样我们的身体才能获得所需的全部营养。我早餐通常吃鸡蛋、牛奶和全麦面包，因为这能给我提供足够的能量，让我在上午的课堂上保持专注。过多的糖分和油炸食品对我们的健康有害，因为它们可能导致体重问题，甚至在以后的生活中引发心脏病。无论快餐看起来多么方便，我们都应该多吃新鲜蔬菜，而不是吃快餐。不吃早餐可能会让我们感到疲惫、无法集中注意力，这就是为什么许多医生说早餐是一天中最重要的一餐。每天按时吃饭也很重要，因为不规律的饮食会随着时间推移损害我们的胃。通过健康饮食，我感觉更有活力、更开心，也比以前更少生病。我相信良好的饮食习惯是健康快乐生活的基础。",
          html: "<p>A healthy diet should include enough fruit, vegetables, grains and protein, so that our bodies can get all the nutrients they need. I usually have eggs, milk and whole-grain bread for breakfast, because it gives me enough energy to focus in the morning classes. <mark data-n=\"1\">Too much sugar and fried food can be bad for our health, as they may lead to weight problems and even heart disease later in life.</mark> <mark data-n=\"2\">We should eat more fresh vegetables instead of fast food, no matter how convenient the fast food seems.</mark> <mark data-n=\"3\">Skipping breakfast may cause us to feel tired and unable to concentrate, which is why many doctors say breakfast is the most important meal of the day.</mark> It is also important to eat our meals at regular times every day, since an irregular diet can hurt our stomach over time. By eating well, I feel more active and cheerful, and I rarely get sick compared to before. I believe that good eating habits are the foundation of a healthy and happy life.</p>",
          notes: [
            { n: 1, text: "as引导原因状语从句，说明糖分和油炸食品有害健康的原因，比简单because更书面。" },
            { n: 2, text: "no matter how引导让步状语从句，表示\"无论……多么\"，加强说理的说服力。" },
            { n: 3, text: "which引导非限制性定语从句，并嵌套why表语从句，使句子信息更丰富、更连贯。" }
          ]
        },
        {
          title: "The Importance of a Balanced Diet",
          text: "Nowadays, many students love eating hamburgers, fried chicken and sweet drinks, but few of them realize how unhealthy these foods can be if eaten too often. A balanced diet means eating a variety of foods in the right amount, rather than choosing only what tastes delicious. For example, vegetables and fruit provide vitamins that keep our skin and eyes healthy, while protein from eggs, fish and beans helps our muscles grow strong. What surprises many people is that drinking too much sugary juice can be just as harmful as eating candy, because both contain a large amount of sugar. Besides choosing the right food, we should also avoid eating too quickly, since eating too fast can make it harder for us to feel full and may lead to overeating. Once we form the habit of eating well, we will naturally become more energetic, both in our studies and in our daily life. Good eating habits, after all, are a gift we give to our future selves.",
          cn: "如今，许多学生喜欢吃汉堡包、炸鸡和甜饮料，但很少有人意识到如果经常吃这些食物会多么不健康。均衡饮食意味着适量地吃各种各样的食物，而不是只挑选味道好吃的食物。例如，蔬菜和水果提供维生素，有助于保持皮肤和眼睛健康，而鸡蛋、鱼和豆类中的蛋白质则能帮助肌肉变得强壮。令很多人感到惊讶的是，喝太多含糖果汁可能和吃糖果一样有害，因为两者都含有大量的糖分。除了选择合适的食物外，我们还应该避免吃得太快，因为吃得太快会让我们更难感到饱，还可能导致吃得过多。一旦我们养成了健康饮食的习惯，我们在学习和日常生活中都会自然而然地变得更有活力。良好的饮食习惯，归根结底，是我们送给未来自己的一份礼物。",
          html: "<p>Nowadays, many students love eating hamburgers, fried chicken and sweet drinks, but few of them realize how unhealthy these foods can be if eaten too often. <mark data-n=\"1\">A balanced diet means eating a variety of foods in the right amount, rather than choosing only what tastes delicious.</mark> For example, vegetables and fruit provide vitamins that keep our skin and eyes healthy, while protein from eggs, fish and beans helps our muscles grow strong. <mark data-n=\"2\">What surprises many people is that drinking too much sugary juice can be just as harmful as eating candy, because both contain a large amount of sugar.</mark> Besides choosing the right food, we should also avoid eating too quickly, since eating too fast can make it harder for us to feel full and may lead to overeating. <mark data-n=\"3\">Once we form the habit of eating well, we will naturally become more energetic, both in our studies and in our daily life.</mark> Good eating habits, after all, are a gift we give to our future selves.</p>",
          notes: [
            { n: 1, text: "rather than后接动名词短语，表示对比和选择，比simply not更加正式、有书面感。" },
            { n: 2, text: "what引导主语从句，that引导表语从句，并用as...as同级比较结构，论证更有力。" },
            { n: 3, text: "once引导时间状语从句，句末用both...and...强调并列范围，增强表达效果。" }
          ]
        }
          ],
          groupB: [
        {
          title: "My Favourite Healthy Meal",
          en: "My favourite healthy meal is a bowl of rice with grilled fish, steamed broccoli and a boiled egg. I like this meal because it is not only delicious but also full of nutrients that my body needs. My mother often cooks it for dinner, and I always feel full of energy after eating it. Compared with fried food, this kind of meal is lighter and easier for my stomach to digest. Since I started eating this way more often, I have noticed that I get tired less easily during sports class. I hope more of my classmates can try eating healthier meals like this one instead of always choosing fast food.",
          cn: "我最喜欢的健康餐是一碗米饭配烤鱼、清蒸西兰花和一个水煮蛋。我喜欢这顿饭，因为它不仅美味，还富含我身体所需的营养。妈妈经常在晚餐时做这道菜，每次吃完我都感觉精力充沛。和油炸食品相比，这种餐食更清淡，也更容易被我的肠胃消化。自从我开始更常这样吃以后，我发现自己在体育课上不容易感到疲劳。我希望更多的同学能尝试吃这样更健康的食物，而不是总是选择快餐。"
        },
        {
          title: "Why I Stopped Drinking Sugary Drinks",
          en: "I used to drink a can of soda almost every day after school, because I thought it tasted refreshing and sweet. However, my teacher once told our class that too much sugar could harm our teeth and make us gain weight easily. At first, I did not really believe her, but after reading more about it, I decided to try drinking water or milk instead. In the beginning, it was hard to give up the sweet taste, but after a few weeks, I got used to it and even felt healthier. Now I drink water most of the time and only have sugary drinks on special occasions. This small change has made a big difference to my health.",
          cn: "我以前几乎每天放学后都要喝一罐汽水，因为我觉得它喝起来既清爽又甜美。然而，老师有一次告诉我们全班，太多的糖分会损害我们的牙齿，还容易使我们发胖。起初我并不太相信她，但在阅读了更多相关资料后，我决定尝试改喝水或牛奶。刚开始放弃甜味很难，但几周之后，我就习惯了，甚至感觉更健康了。现在我大部分时间都喝水，只有在特殊场合才喝含糖饮料。这个小小的改变给我的健康带来了很大的不同。"
        }
          ]
    },
    vocab: [
      { word: "waiter", pos: "n.", phonetic: "/ˈweɪtə/", meaning: "服务员", example: "Waiter: Hello! What would you like to order?", exampleCn: "你好！你想点什么？" },
      { word: "order", pos: "v.", phonetic: "/ˈɔːdə/", meaning: "点餐；订购", example: "Waiter: Hello! What would you like to order?", exampleCn: "你好！你想点什么？" },
      { word: "taste", pos: "v.", phonetic: "/teɪst/", meaning: "尝起来；品尝", example: "Tom: We often have it in America, but it may taste different here.", exampleCn: "我们在美国经常吃这道菜，但这里的味道可能不一样。" },
      { word: "different", pos: "adj.", phonetic: "/ˈdɪf.(ə)ɹ.ənt/", meaning: "不同的", example: "Tom: We often have it in America, but it may taste different here.", exampleCn: "我们在美国经常吃这道菜，但这里的味道可能不一样。" },
      { word: "try", pos: "v.", phonetic: "/tɹaɪ/", meaning: "尝试", example: "Tom: I'd like to try it.", exampleCn: "我想尝尝。" },
      { word: "tofu", pos: "n.", phonetic: "/ˈtəʊfuː/", meaning: "豆腐", example: "Mum: Do you have anything with tofu?", exampleCn: "你们有什么带豆腐的菜吗？" },
      { word: "dish", pos: "n.", phonetic: "/dɪʃ/", meaning: "菜肴；盘子", example: "Waiter: Would you like a hot tofu dish or a cold one?", exampleCn: "你想要热豆腐还是凉豆腐？" },
      { word: "salad", pos: "n.", phonetic: "/ˈsæləd/", meaning: "沙拉", example: "Mum: We should also order some vegetables / a salad.", exampleCn: "我们还应该点些蔬菜 / 一份沙拉。" },
      { word: "soup", pos: "n.", phonetic: "/suːp/", meaning: "汤", example: "Tom: Can we order / get soup too?", exampleCn: "我们还能点 / 要汤吗？" },
      { word: "noodle", pos: "n.", phonetic: "/nuːdl̩/", meaning: "面条", example: "Dad: Now, would you like rice or dumplings / noodles?", exampleCn: "现在，你想吃米饭还是饺子 / 面条？" },
      { word: "habit", pos: "n.", phonetic: "/ˈhæbət/", meaning: "习惯", example: "Healthy eating means eating healthy food and having good eating habits.", exampleCn: "健康饮食意味着吃健康的食物、养成良好的饮食习惯。" },
      { word: "healthy", pos: "adj.", phonetic: "/ˈhɛl.θi/", meaning: "健康的", example: "Healthy eating is important for a healthy body and mind.", exampleCn: "健康饮食对健康的身体和头脑很重要。" },
      { word: "fast food", pos: "n.", phonetic: "/fɑːst/", meaning: "快餐", example: "For example, some people have fast food every week.", exampleCn: "例如，有些人每周都吃快餐。" },
      { word: "salt", pos: "n.", phonetic: "/sɔlt/", meaning: "盐", example: "But it often has lots of salt, fat, and sugar.", exampleCn: "但它往往含有很多盐、脂肪和糖。" },
      { word: "fat", pos: "n.", phonetic: "/fæt/", meaning: "脂肪", example: "But it often has lots of salt, fat, and sugar.", exampleCn: "但它往往含有很多盐、脂肪和糖。" },
      { word: "sugar", pos: "n.", phonetic: "/ˈʃʊɡə(ɹ)/", meaning: "糖", example: "But it often has lots of salt, fat, and sugar.", exampleCn: "但它往往含有很多盐、脂肪和糖。" },
      { word: "weight", pos: "n.", phonetic: "/weɪt/", meaning: "体重", example: "That makes us put on weight.", exampleCn: "那会让我们发胖。" },
      { word: "energy", pos: "n.", phonetic: "/ˈɛnəd͡ʒi/", meaning: "能量", example: "But food gives us energy.", exampleCn: "但食物给我们能量。" },
      { word: "focus", pos: "v.", phonetic: "/ˈfəʊ.kəs/", meaning: "集中（注意力）", example: "It is easy to feel sleepy and find it hard to focus on our work or studies if we don't eat breakfast.", exampleCn: "如果不吃早饭，我们很容易感到困倦，也很难集中精力学习或工作。" },
      { word: "snack", pos: "n.", phonetic: "/snæk/", meaning: "零食；小吃", example: "When you want a snack, why don't you have some fruit instead?", exampleCn: "当你想吃零食时，为什么不改吃点水果呢？" },
      { word: "on time", pos: "adv.", phonetic: "/ɒn/", meaning: "准时；按时", example: "That makes us put on weight.", exampleCn: "那会让我们发胖。" },
      { word: "vegetable", pos: "n.", phonetic: "/ˈvɛd͡ʒtəbəl/", meaning: "蔬菜", example: "Mum: We should also order some vegetables / a salad.", exampleCn: "我们还应该点些蔬菜 / 一份沙拉。" },
      { word: "carrot", pos: "n.", phonetic: "/ˈkæɹ.ət/", meaning: "胡萝卜", example: "Some of my friends don't like carrots or other vegetables, and they don't eat them, but I eat all kinds of vegetables.", exampleCn: "我的一些朋友不喜欢胡萝卜或其他蔬菜，也不吃它们，但我各种蔬菜都吃。" },
      { word: "soft drink", pos: "n.", phonetic: "/sɑft/", meaning: "软饮料", example: "First, I drink too many soft drinks.", exampleCn: "第一，我喝太多软饮料。" },
      { word: "thirsty", pos: "adj.", phonetic: "/ˈθɜː(ɹ)st.i/", meaning: "口渴的", example: "I drink water when I am thirsty, but it's better to drink before I get thirsty.", exampleCn: "我渴了才喝水，但最好在渴之前就喝。" },
      { word: "future", pos: "n.", phonetic: "/ˈfjuːt͡ʃə/", meaning: "将来", example: "In future, I should drink more water.", exampleCn: "今后，我应该多喝水。" },
      { word: "enough", pos: "adj.", phonetic: "/iˈnʌf/", meaning: "足够的", example: "Second, I don't drink enough water.", exampleCn: "第二，我喝水不够。" },
      { word: "myth", pos: "n.", phonetic: "/mɪθ/", meaning: "误区；神话", example: "", exampleCn: "" },
      { word: "human", pos: "adj.", phonetic: "/ˈhjuː.mən/", meaning: "人的；人类的", example: "The human body needs to eat many different types of food to stay healthy.", exampleCn: "人体需要吃许多不同种类的食物来保持健康。" },
      { word: "type", pos: "n.", phonetic: "/taɪp/", meaning: "类型", example: "The human body needs to eat many different types of food to stay healthy.", exampleCn: "人体需要吃许多不同种类的食物来保持健康。" },
      { word: "pagoda", pos: "n.", phonetic: "/pəˈɡoʊ.də/", meaning: "塔；宝塔", example: "The Chinese Food Guide Pagoda shows us what food we should eat.", exampleCn: "中国居民平衡膳食宝塔告诉我们应该吃哪些食物。" },
      { word: "nutrient", pos: "n.", phonetic: "/ˈnjuː.tɹi.ənt/", meaning: "营养物", example: "Milk, for example, contains many nutrients and is good for our bones.", exampleCn: "例如，牛奶含有许多营养，对我们的骨骼有好处。" },
      { word: "bone", pos: "n.", phonetic: "/bəʉn/", meaning: "骨头", example: "Milk, for example, contains many nutrients and is good for our bones.", exampleCn: "例如，牛奶含有许多营养，对我们的骨骼有好处。" },
      { word: "dairy", pos: "adj.", phonetic: "/ˈdɛəɹi/", meaning: "奶制的", example: "We should include milk or dairy products among the things we eat.", exampleCn: "我们应该把牛奶或奶制品列入日常饮食中。" },
      { word: "balanced", pos: "adj.", phonetic: "/ˈbælənst/", meaning: "均衡的", example: "If you cook your own meals instead, you can make healthy balanced meals.", exampleCn: "如果你改为自己做饭，就能做出健康均衡的饭菜。" },
      { word: "necessary", pos: "adj.", phonetic: "/ˈnɛsəsɹɪ/", meaning: "必要的", example: "It is necessary to include some, but not too much fat in our food to help our body work well.", exampleCn: "我们的食物中需要有一些脂肪，但不能太多，这样才能让身体正常运转。" },
    ],
    sentences: [
      { en: "Waiter: Hello! What would you like to order?", cn: "你好！你想点什么？" },
      { en: "Tom: What about Gongbao chicken?", cn: "宫保鸡丁怎么样？" },
      { en: "Tom: We often have it in America, but it may taste different here.", cn: "我们在美国经常吃这道菜，但这里的味道可能不一样。" },
      { en: "Tom: I'd like to try it.", cn: "我想尝尝。" },
      { en: "Dad: Good idea!", cn: "好主意！" },
      { en: "Mum: Do you have anything with tofu?", cn: "你们有什么带豆腐的菜吗？" },
      { en: "Waiter: Yes.", cn: "有的。" },
      { en: "Waiter: Would you like a hot tofu dish or a cold one?", cn: "你想要热豆腐还是凉豆腐？" },
      { en: "Mum: A hot tofu dish, please.", cn: "请来一份热豆腐。" },
      { en: "Waiter: We have Mapo tofu.", cn: "我们有麻婆豆腐。" },
      { en: "Waiter: Would you like that?", cn: "你想要那个吗？" },
      { en: "Mum: Yes, please.", cn: "好的，请来一份。" },
      { en: "Mum: We should also order some vegetables / a salad.", cn: "我们还应该点些蔬菜 / 一份沙拉。" },
      { en: "Dad: How about a chicken and cabbage salad?", cn: "鸡肉卷心菜沙拉怎么样？" },
      { en: "Tom: That sounds good.", cn: "听起来不错。" },
      { en: "Tom: Can we order / get soup too?", cn: "我们还能点 / 要汤吗？" },
      { en: "Dad: OK.", cn: "好的。" },
      { en: "Dad: Let's see ...", cn: "让我看看……" },
      { en: "Dad: Which soup would you like, chicken or fish?", cn: "你想喝哪种汤，鸡汤还是鱼汤？" },
      { en: "Mum: Fish, please!", cn: "请来鱼汤！" },
      { en: "Dad: Sure.", cn: "好的。" },
      { en: "Dad: Now, would you like rice or dumplings / noodles?", cn: "现在，你想吃米饭还是饺子 / 面条？" },
      { en: "Tom: Rice, please.", cn: "请来米饭。" },
      { en: "Mum: OK. Let's get that.", cn: "好的。我们就点这些吧。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Eat Well</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Hello! What would you like to order?</b><br>would like to do sth. 表示“想要做某事”，比 want 更礼貌。</li>
          <li><b>What about Gongbao chicken?</b><br>What about ...? 用于提出建议。</li>
          <li><b>We often have it in America, but it may taste different here.</b><br>may + 动词原形表示“可能”；but 表转折。</li>
          <li><b>I'd like to try it.</b><br>I'd = I would；I'd like to do sth. 表示“我想要做某事”。</li>
          <li><b>Do you have anything with tofu?</b><br>anything 用于疑问句；with tofu 是介词短语作后置定语。</li>
          <li><b>Would you like a hot tofu dish or a cold one?</b><br>Would you like ...? 礼貌地询问意愿；one 代替 dish。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>A hot tofu dish, please.</b><br>点餐常用省略句，完整意思是 I'd like a hot tofu dish.。</li>
          <li><b>We should also order some vegetables / a salad.</b><br>should + 动词原形表示建议；斜杠前后为教材两个选项。</li>
          <li><b>How about a chicken and cabbage salad?</b><br>How about ...? 与 What about ...? 同义，用于提出建议。</li>
          <li><b>Can we order / get soup too?</b><br>Can we ...? 询问能否做某事；too 表示“也”。</li>
          <li><b>Which soup would you like, chicken or fish?</b><br>Which + 名词 + would you like ...? 提供选项让对方选择。</li>
          <li><b>Would you like rice or dumplings / noodles?</b><br>would like 后接名词，用 or 连接两个选项。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>OK. Let's get that.</b><br>Let's + 动词原形，表示决定或建议。</li>
          <li><b>Healthy eating is important for a healthy body and mind.</b><br>动名词短语 healthy eating 作主语，谓语用单数 is。</li>
          <li><b>Both what we eat and how we eat are important!</b><br>both ... and ... 连接两个主语从句，谓语用复数 are。</li>
          <li><b>For example, some people have fast food every week.</b><br>for example 用于举例；every week 表示频率。</li>
          <li><b>It is easy and delicious!</b><br>It 指代上文提到的 fast food。</li>
          <li><b>But it often has lots of salt, fat, and sugar.</b><br>lots of + 不可数名词；but 表转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>That makes us put on weight.</b><br>make sb. do sth. 使某人做某事；put on weight 表示“发胖”。</li>
          <li><b>Eating fast food like pizza and hamburgers too often may cause heart problems later.</b><br>动名词短语作主语；may + 动词原形表示可能。</li>
          <li><b>If you cook your own meals instead, you can make healthy balanced meals.</b><br>if 引导条件状语从句；instead 表示“代替、而”。</li>
          <li><b>Eating three meals a day is important.</b><br>动名词短语作主语；three meals a day 表示“一日三餐”。</li>
          <li><b>Maybe they don't feel hungry in the morning, or they are too busy to eat anything.</b><br>or 连接两个并列原因；too ... to ... 表示“太……而不能……”。</li>
          <li><b>It is easy to feel sleepy and find it hard to focus on our work or studies if we don't eat breakfast.</b><br>It is + 形容词 + to do sth. 句型；find it hard to do sth. 中 it 是形式宾语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Ice cream, sweets, and chocolate are delicious, but they usually have lots of sugar.</b><br>but 表转折；usually 是频率副词。</li>
          <li><b>When you want a snack, why don't you have some fruit instead?</b><br>why don't you ...? 用于提出建议。</li>
          <li><b>After all, an apple a day keeps the doctor away.</b><br>这是英语谚语，意为“一天一苹果，医生远离我”；after all 表示“毕竟”。</li>
          <li><b>Healthy eating means eating healthy food and having good eating habits.</b><br>mean doing sth. 表示“意味着做某事”；and 连接两个动名词。</li>
          <li><b>I have some good eating habits.</b><br>some + 可数名词复数，表示“一些”。</li>
          <li><b>I eat three meals a day and I have them on time.</b><br>and 连接两个并列句；have them on time 表示“按时吃饭”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>I eat a lot of vegetables too.</b><br>a lot of + 可数名词复数；too 放句末表示“也”。</li>
          <li><b>Some of my friends don't like carrots or other vegetables, and they don't eat them, but I eat all kinds of vegetables.</b><br>some of + 名词复数；否定句中用 or；but 表转折。</li>
          <li><b>However, I have some bad eating habits too.</b><br>however 表示转折，常放句首并用逗号隔开。</li>
          <li><b>First, I drink too many soft drinks.</b><br>first 用于列举；too many + 可数名词复数。</li>
          <li><b>I love soft drinks because they taste so good!</b><br>because 引导原因状语从句；taste 是系动词，后接形容词。</li>
          <li><b>But soft drinks usually have a lot of sugar.</b><br>a lot of + 不可数名词；usually 是频率副词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>They're bad for me.</b><br>be bad for 表示“对……有害”。</li>
          <li><b>Second, I don't drink enough water.</b><br>second 用于列举；enough + 名词表示“足够的……”。</li>
          <li><b>I drink water when I am thirsty, but it's better to drink before I get thirsty.</b><br>when 引导时间状语从句；it's better to do sth. 表示“最好做某事”。</li>
          <li><b>In future, I should drink more water.</b><br>in future 表示“今后”；should + 动词原形表示建议。</li>
          <li><b>The human body needs to eat many different types of food to stay healthy.</b><br>need to do sth. 需要做某事；to stay healthy 表示目的。</li>
          <li><b>The Chinese Food Guide Pagoda shows us what food we should eat.</b><br>show sb. sth. 给某人看某物；what food we should eat 是宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>While fruit and vegetables are healthy choices, it is just as important to eat foods from other food groups.</b><br>while 表示“虽然、尽管”；it is + 形容词 + to do sth.；as ... as 表示“和……一样”。</li>
          <li><b>Milk, for example, contains many nutrients and is good for our bones.</b><br>for example 作插入语；and 连接两个谓语。</li>
          <li><b>We should include milk or dairy products among the things we eat.</b><br>should + 动词原形；include ... among ... 表示“把……包括在……之中”。</li>
          <li><b>Eating fat is important for keeping us healthy.</b><br>动名词短语作主语；be important for 表示“对……重要”。</li>
          <li><b>It gives us energy and helps our body to take in nutrients.</b><br>give sb. sth.；help sb. to do sth. 帮助某人做某事。</li>
          <li><b>Not all fat makes us gain weight.</b><br>not all 表示“并非所有”，是部分否定；make sb. do sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>Some fat can even encourage our body to lose weight.</b><br>encourage sb. to do sth. 鼓励某人做某事；lose weight 表示“减重”。</li>
          <li><b>It is necessary to include some, but not too much fat in our food to help our body work well.</b><br>It is + 形容词 + to do sth.；but 表转折；help sb. do sth.。</li>
          <li><b>When we are young, it might feel like we can just eat whatever we want!</b><br>when 引导时间状语从句；whatever 引导宾语从句，表示“无论什么”。</li>
          <li><b>Eating balanced meals is very important when we are young.</b><br>动名词短语作主语；when 引导时间状语从句。</li>
          <li><b>Bad eating habits may stay with us our whole life, so it is best to learn good eating habits early!</b><br>may + 动词原形表示可能；so 表示结果；it is best to do sth. 表示“最好做某事”。</li>
          <li><b>For example, sweets and fried foods taste delicious.</b><br>for example 引出例子；taste 是系动词，后接形容词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>would like to do sth. 想要做某事</li>
          <li>What about ...? ……怎么样</li>
          <li>taste different 尝起来不一样</li>
          <li>I'd like to ... 我想要……</li>
          <li>a hot tofu dish 一份热豆腐</li>
          <li>a cold one 一份凉的</li>
          <li>order some vegetables 点些蔬菜</li>
          <li>a chicken and cabbage salad 鸡肉卷心菜沙拉</li>
          <li>that sounds good 听起来不错</li>
          <li>order / get soup 点 / 要汤</li>
          <li>rice or dumplings / noodles 米饭还是饺子 / 面条</li>
          <li>let's get that 我们就点这些吧</li>
          <li>eating habits 饮食习惯</li>
          <li>be important for 对……重要</li>
          <li>fast food 快餐</li>
          <li>put on weight 增重；发胖</li>
          <li>cause heart problems 引发心脏问题</li>
          <li>cook your own meals 自己做饭</li>
          <li>healthy balanced meals 健康均衡的饭菜</li>
          <li>three meals a day 一日三餐</li>
          <li>feel hungry 感到饥饿</li>
          <li>too busy to do sth. 太忙而不能做某事</li>
          <li>feel sleepy 感到困倦</li>
          <li>focus on 专注于</li>
          <li>cause tooth problems 引发牙齿问题</li>
          <li>after all 毕竟；终究</li>
          <li>eating habits 饮食习惯</li>
          <li>three meals a day 一日三餐</li>
          <li>on time 按时</li>
          <li>a lot of vegetables 很多蔬菜</li>
          <li>all kinds of 各种各样的</li>
          <li>soft drinks 软饮料</li>
          <li>taste so good 味道这么好</li>
          <li>a lot of sugar 很多糖</li>
          <li>be bad for 对……有害</li>
          <li>drink enough water 喝足够的水</li>
          <li>get thirsty 觉得渴</li>
          <li>in future 今后</li>
          <li>healthy foods 健康食品</li>
          <li>the human body 人体</li>
          <li>types of food 食物种类</li>
          <li>stay healthy 保持健康</li>
          <li>just as important 同样重要</li>
          <li>food groups 食物种类（食物组）</li>
          <li>for example 例如</li>
          <li>be good for our bones 对我们的骨骼有好处</li>
          <li>dairy products 奶制品</li>
          <li>gain weight 增重</li>
          <li>lose weight 减重</li>
          <li>balanced meals 均衡的饭菜</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Eat Well · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · At the Restaurant",
          sentences: [
            { en: "Waiter: Hello! What would you like to order?", cn: "你好！你想点什么？" },
            { en: "Tom: What about Gongbao chicken?", cn: "宫保鸡丁怎么样？" },
            { en: "Tom: We often have it in America, but it may taste different here.", cn: "我们在美国经常吃这道菜，但这里的味道可能不一样。" },
            { en: "Tom: I'd like to try it.", cn: "我想尝尝。" },
            { en: "Dad: Good idea!", cn: "好主意！" },
            { en: "Mum: Do you have anything with tofu?", cn: "你们有什么带豆腐的菜吗？" },
            { en: "Waiter: Yes.", cn: "有的。" },
            { en: "Waiter: Would you like a hot tofu dish or a cold one?", cn: "你想要热豆腐还是凉豆腐？" },
            { en: "Mum: A hot tofu dish, please.", cn: "请来一份热豆腐。" },
            { en: "Waiter: We have Mapo tofu.", cn: "我们有麻婆豆腐。" },
            { en: "Waiter: Would you like that?", cn: "你想要那个吗？" },
            { en: "Mum: Yes, please.", cn: "好的，请来一份。" },
            { en: "Mum: We should also order some vegetables / a salad.", cn: "我们还应该点些蔬菜 / 一份沙拉。" },
            { en: "Dad: How about a chicken and cabbage salad?", cn: "鸡肉卷心菜沙拉怎么样？" },
            { en: "Tom: That sounds good.", cn: "听起来不错。" },
            { en: "Tom: Can we order / get soup too?", cn: "我们还能点 / 要汤吗？" },
            { en: "Dad: OK.", cn: "好的。" },
            { en: "Dad: Let's see ...", cn: "让我看看……" },
            { en: "Dad: Which soup would you like, chicken or fish?", cn: "你想喝哪种汤，鸡汤还是鱼汤？" },
            { en: "Mum: Fish, please!", cn: "请来鱼汤！" },
            { en: "Dad: Sure.", cn: "好的。" },
            { en: "Dad: Now, would you like rice or dumplings / noodles?", cn: "现在，你想吃米饭还是饺子 / 面条？" },
            { en: "Tom: Rice, please.", cn: "请来米饭。" },
            { en: "Mum: OK. Let's get that.", cn: "好的。我们就点这些吧。" },
          ]
        },
        {
          heading: "Section B 1b · Improve Your Eating Habits",
          sentences: [
            { en: "Healthy eating is important for a healthy body and mind.", cn: "健康饮食对健康的身体和头脑很重要。" },
            { en: "Both what we eat and how we eat are important!", cn: "我们吃什么和怎么吃都很重要！" },
            { en: "For example, some people have fast food every week.", cn: "例如，有些人每周都吃快餐。" },
            { en: "It is easy and delicious!", cn: "它既方便又美味！" },
            { en: "But it often has lots of salt, fat, and sugar.", cn: "但它往往含有很多盐、脂肪和糖。" },
            { en: "That makes us put on weight.", cn: "那会让我们发胖。" },
            { en: "Eating fast food like pizza and hamburgers too often may cause heart problems later.", cn: "太频繁地吃披萨、汉堡这类快餐，以后可能引发心脏问题。" },
            { en: "If you cook your own meals instead, you can make healthy balanced meals.", cn: "如果你改为自己做饭，就能做出健康均衡的饭菜。" },
            { en: "Eating three meals a day is important.", cn: "一日三餐很重要。" },
            { en: "But some people don't have breakfast.", cn: "但有些人不吃早饭。" },
            { en: "Maybe they don't feel hungry in the morning, or they are too busy to eat anything.", cn: "也许他们早上不觉得饿，或者太忙了，没时间吃东西。" },
            { en: "But food gives us energy.", cn: "但食物给我们能量。" },
            { en: "It is easy to feel sleepy and find it hard to focus on our work or studies if we don't eat breakfast.", cn: "如果不吃早饭，我们很容易感到困倦，也很难集中精力学习或工作。" },
            { en: "Some people also eat too many sweet things.", cn: "有些人还吃太多甜食。" },
            { en: "Ice cream, sweets, and chocolate are delicious, but they usually have lots of sugar.", cn: "冰淇淋、糖果和巧克力很美味，但它们通常含有很多糖。" },
            { en: "This can cause tooth problems.", cn: "这会导致牙齿问题。" },
            { en: "When you want a snack, why don't you have some fruit instead?", cn: "当你想吃零食时，为什么不改吃点水果呢？" },
            { en: "After all, an apple a day keeps the doctor away.", cn: "毕竟，一天一苹果，医生远离我。" },
            { en: "Remember: You are what you eat.", cn: "记住：人如其食。" },
            { en: "Healthy eating means eating healthy food and having good eating habits.", cn: "健康饮食意味着吃健康的食物、养成良好的饮食习惯。" },
          ]
        },
        {
          heading: "Section B 2a · Lisa's Post",
          sentences: [
            { en: "I have some good eating habits.", cn: "我有一些好的饮食习惯。" },
            { en: "I eat three meals a day and I have them on time.", cn: "我一日三餐都按时吃。" },
            { en: "I eat a lot of vegetables too.", cn: "我还吃很多蔬菜。" },
            { en: "Some of my friends don't like carrots or other vegetables, and they don't eat them, but I eat all kinds of vegetables.", cn: "我的一些朋友不喜欢胡萝卜或其他蔬菜，也不吃它们，但我各种蔬菜都吃。" },
            { en: "However, I have some bad eating habits too.", cn: "不过，我也有一些不好的饮食习惯。" },
            { en: "First, I drink too many soft drinks.", cn: "第一，我喝太多软饮料。" },
            { en: "I love soft drinks because they taste so good!", cn: "我爱喝软饮料，因为它们味道太好了！" },
            { en: "But soft drinks usually have a lot of sugar.", cn: "但软饮料通常含有很多糖。" },
            { en: "They're bad for me.", cn: "它们对我不好。" },
            { en: "Second, I don't drink enough water.", cn: "第二，我喝水不够。" },
            { en: "I drink water when I am thirsty, but it's better to drink before I get thirsty.", cn: "我渴了才喝水，但最好在渴之前就喝。" },
            { en: "In future, I should drink more water.", cn: "今后，我应该多喝水。" },
          ]
        },
        {
          heading: "Reading Plus · Food Myths",
          sentences: [
            { en: "\"Only fruit and vegetables are healthy foods\"", cn: "“只有水果和蔬菜才是健康食品”" },
            { en: "The human body needs to eat many different types of food to stay healthy.", cn: "人体需要吃许多不同种类的食物来保持健康。" },
            { en: "The Chinese Food Guide Pagoda shows us what food we should eat.", cn: "中国居民平衡膳食宝塔告诉我们应该吃哪些食物。" },
            { en: "While fruit and vegetables are healthy choices, it is just as important to eat foods from other food groups.", cn: "虽然水果和蔬菜是健康的选择，但吃其他食物种类同样重要。" },
            { en: "Milk, for example, contains many nutrients and is good for our bones.", cn: "例如，牛奶含有许多营养，对我们的骨骼有好处。" },
            { en: "We should include milk or dairy products among the things we eat.", cn: "我们应该把牛奶或奶制品列入日常饮食中。" },
            { en: "\"Eating fat makes you fat.\"", cn: "“吃脂肪会让你发胖。”" },
            { en: "Eating fat is important for keeping us healthy.", cn: "吃脂肪对保持健康很重要。" },
            { en: "It gives us energy and helps our body to take in nutrients.", cn: "它能给我们能量，帮助身体吸收营养。" },
            { en: "Not all fat makes us gain weight.", cn: "并不是所有的脂肪都会让我们增重。" },
            { en: "Some fat can even encourage our body to lose weight.", cn: "有些脂肪甚至能促进身体减重。" },
            { en: "It is necessary to include some, but not too much fat in our food to help our body work well.", cn: "我们的食物中需要有一些脂肪，但不能太多，这样才能让身体正常运转。" },
            { en: "\"It's OK to eat only what I like while I'm young.\"", cn: "“趁年轻，只吃自己喜欢的东西也没关系。”" },
            { en: "When we are young, it might feel like we can just eat whatever we want!", cn: "年轻时，我们可能觉得想吃什么就吃什么！" },
            { en: "For example, sweets and fried foods taste delicious.", cn: "例如，甜食和油炸食品尝起来很美味。" },
            { en: "But we cannot eat those foods alone.", cn: "但我们不能只吃那些食物。" },
            { en: "Eating balanced meals is very important when we are young.", cn: "年轻时吃均衡的饭菜非常重要。" },
            { en: "It helps our body and brain to grow well.", cn: "它有助于我们的身体和大脑良好发育。" },
            { en: "Bad eating habits may stay with us our whole life, so it is best to learn good eating habits early!", cn: "不良的饮食习惯可能会伴随我们一生，所以最好尽早养成好的饮食习惯！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Tom want to try?",
        options: ["Rice.", "Fish.", "Gongbao chicken.", "Mapo tofu."],
        answer: 2,
        explain: "原文：Tom: What about Gongbao chicken? ... I'd like to try it. 可知 Tom 想尝宫保鸡丁。"
      },
      {
        type: "choice",
        question: "What soup does Mum choose?",
        options: ["Fish soup.", "Chicken soup.", "Tofu soup.", "Vegetable soup."],
        answer: 0,
        explain: "原文：Dad: ... Which soup would you like, chicken or fish? Mum: Fish, please! 可知妈妈选了鱼汤。"
      },
      {
        type: "choice",
        question: "What does fast food often have lots of?",
        options: ["Fruit.", "Milk.", "Vegetables.", "Salt, fat, and sugar."],
        answer: 3,
        explain: "原文：But it often has lots of salt, fat, and sugar. 可知快餐往往含有很多盐、脂肪和糖。"
      },
      {
        type: "choice",
        question: "What may happen if we don't eat breakfast?",
        options: ["We may feel happy.", "We may feel sleepy and find it hard to focus.", "We may grow tall fast.", "We may eat more fruit."],
        answer: 1,
        explain: "原文：It is easy to feel sleepy and find it hard to focus on our work or studies if we don't eat breakfast. 可知不吃早饭容易困倦、难以集中注意力。"
      },
      {
        type: "choice",
        question: "How many meals does Lisa eat a day?",
        options: ["Three.", "Two.", "Four.", "One."],
        answer: 0,
        explain: "原文：I eat three meals a day and I have them on time. 可知 Lisa 一日三餐按时吃。"
      },
      {
        type: "choice",
        question: "Why does Lisa drink too many soft drinks?",
        options: ["Because they are cheap.", "Because they are healthy.", "Because her friends drink them.", "Because they taste so good."],
        answer: 3,
        explain: "原文：I love soft drinks because they taste so good! 可知 Lisa 爱喝软饮料是因为它们味道很好。"
      },
      {
        type: "choice",
        question: "What is good for our bones according to the text?",
        options: ["Sugar.", "Many nutrients in milk.", "Fat only.", "Salt."],
        answer: 1,
        explain: "原文：Milk, for example, contains many nutrients and is good for our bones. 可知牛奶含有许多营养，对骨骼有好处。"
      },
      {
        type: "choice",
        question: "Why is eating balanced meals important when we are young?",
        options: ["Because it makes us fat.", "Because it helps us sleep better.", "Because it helps our body and brain grow well.", "Because it makes us eat more."],
        answer: 2,
        explain: "原文：Eating balanced meals is very important when we are young. It helps our body and brain to grow well. 可知年轻时吃均衡的饭菜有助于身体和大脑发育。"
      },
    ]
  },
  {
    id: 5,
    title: "Unit 5 Here and Now",
    status: "ready",
    writing: {
          patterns: [
        { en: "Right now, I am ___ in ___.", cn: "此刻，我正在___在___。" },
        { en: "Many students are ___ in the classroom.", cn: "许多学生正在教室里___。" },
        { en: "Meanwhile, some of my classmates are ___.", cn: "与此同时，我的一些同学正在___。" },
        { en: "Outside the window, people are ___.", cn: "窗外，人们正在___。" },
        { en: "I can hear ___ and smell ___.", cn: "我能听到___，闻到___。" },
        { en: "This moment makes me feel ___.", cn: "这一刻让我感觉___。" },
        { en: "Even though it is just an ordinary afternoon, ___.", cn: "尽管这只是一个普通的下午，___。" },
        { en: "I want to remember this moment because ___.", cn: "我想记住这一刻，因为___。" }
          ],
          groupA: [
        {
          title: "A Busy Afternoon in My Classroom",
          text: "Right now, I am sitting by the window in my classroom, enjoying the warm afternoon sunlight. Many students around me are reading quietly, while a few are discussing their maths homework in low voices. Meanwhile, some of my classmates are drawing pictures for the art competition that is coming up next week. Outside the window, people are walking across the playground, and a group of younger students are playing basketball happily. I can hear the soft sound of pages turning and smell the fresh flowers that our teacher placed on her desk this morning. This moment makes me feel calm and content, as if time has slowed down just a little. Even though it is just an ordinary afternoon, I find something beautiful in watching everyone quietly doing what they love. I want to remember this moment because it reminds me that happiness often hides in small, simple things that we usually overlook.",
          cn: "此刻，我正坐在教室的窗边，享受着温暖的午后阳光。周围许多同学正安静地看书，还有几个同学正低声讨论数学作业。与此同时，我的一些同学正在为下周的美术比赛画画。窗外，人们正走过操场，一群低年级的学生正开心地打篮球。我能听到轻轻翻书的声音，闻到老师今天早上放在桌上的鲜花的香味。这一刻让我感到平静而满足，仿佛时间都慢了下来。尽管这只是一个普通的下午，我却在看着大家静静地做自己喜欢的事情中发现了一种美。我想记住这一刻，因为它提醒我，幸福往往藏在我们平时容易忽视的那些微小而简单的事物里。",
          html: "<p>Right now, I am sitting by the window in my classroom, enjoying the warm afternoon sunlight. <mark data-n=\"1\">Many students around me are reading quietly, while a few are discussing their maths homework in low voices.</mark> Meanwhile, some of my classmates are drawing pictures for the art competition that is coming up next week. Outside the window, people are walking across the playground, and a group of younger students are playing basketball happily. I can hear the soft sound of pages turning and smell the fresh flowers that our teacher placed on her desk this morning. <mark data-n=\"2\">This moment makes me feel calm and content, as if time has slowed down just a little.</mark> <mark data-n=\"3\">Even though it is just an ordinary afternoon, I find something beautiful in watching everyone quietly doing what they love.</mark> I want to remember this moment because it reminds me that happiness often hides in small, simple things that we usually overlook.</p>",
          notes: [
            { n: 1, text: "while连接两个现在进行时分句，形成对比，描绘出同一时刻不同的画面。" },
            { n: 2, text: "as if引导方式状语从句，表示想象或虚拟的情景，使描写更生动。" },
            { n: 3, text: "even though引导让步状语从句，what引导宾语从句嵌套其中，结构层层递进。" }
          ]
        },
        {
          title: "Right Now in My Neighbourhood",
          text: "At this very moment, something interesting is happening almost everywhere in my neighbourhood. An old man is practising tai chi slowly in the small garden, while his dog is lying quietly beside him in the morning sun. A few streets away, workers are building a new park where children will play in the future. In the market, sellers are calling out loudly to attract customers, and the smell of fresh bread is spreading through the air. What I enjoy most about watching this scene is realizing how many different lives are moving forward at the very same time, each with its own story. Although none of these people know each other well, they are all part of the same busy, living community. Taking a moment to notice what is happening right now, instead of always rushing to the next thing, has taught me to appreciate ordinary life a little more.",
          cn: "就在此刻，我家附近几乎到处都在发生着有趣的事情。一位老爷爷正在小花园里慢慢地打太极拳，他的狗安静地躺在他身边享受着晨光。几条街以外，工人们正在建一个新公园，将来孩子们会在那里玩耍。在市场上，商贩们正大声吆喝来吸引顾客，新鲜面包的香味弥漫在空气中。观察这幅场景时我最喜欢的，是意识到有这么多不同的生活正在同一时刻向前推进，每一个都有自己的故事。尽管这些人彼此并不十分熟悉，他们却都是这个繁忙而充满生机的社区的一部分。花点时间留意此刻正在发生的事情，而不是总是匆匆赶往下一件事，这教会了我更懂得欣赏平凡的生活。",
          html: "<p>At this very moment, something interesting is happening almost everywhere in my neighbourhood. An old man is practising tai chi slowly in the small garden, while his dog is lying quietly beside him in the morning sun. <mark data-n=\"1\">A few streets away, workers are building a new park where children will play in the future.</mark> In the market, sellers are calling out loudly to attract customers, and the smell of fresh bread is spreading through the air. <mark data-n=\"2\">What I enjoy most about watching this scene is realizing how many different lives are moving forward at the very same time, each with its own story.</mark> <mark data-n=\"3\">Although none of these people know each other well, they are all part of the same busy, living community.</mark> Taking a moment to notice what is happening right now, instead of always rushing to the next thing, has taught me to appreciate ordinary life a little more.</p>",
          notes: [
            { n: 1, text: "where引导定语从句修饰park，说明这个新公园未来的用途。" },
            { n: 2, text: "what引导主语从句，how引导宾语从句嵌套其中，句式复杂而不混乱，体现较高写作水平。" },
            { n: 3, text: "although引导让步状语从句，形成\"尽管……却……\"的转折，增强说理深度。" }
          ]
        }
          ],
          groupB: [
        {
          title: "What Is Happening in My House Now",
          en: "Right now, my little sister is playing with her toys on the living room floor, laughing happily at her own games. My mother is cooking dinner in the kitchen, and I can already smell the delicious soup she is making. My father is sitting on the sofa, reading today's newspaper after a long day at work. Our cat is sleeping quietly on the windowsill, enjoying the last sunlight of the day. I am sitting at my desk, finishing my homework before dinner is ready. Although we are all doing different things, I can feel that our home is full of warmth and peace at this moment.",
          cn: "此刻，我的小妹妹正在客厅地板上玩玩具，为自己的游戏开心地笑着。妈妈正在厨房做晚饭，我已经能闻到她做的美味汤的香味。爸爸辛苦工作了一天后，正坐在沙发上看今天的报纸。我家的猫正安静地躺在窗台上，享受着这一天最后的阳光。我正坐在书桌前，在晚饭准备好之前完成作业。尽管我们都在做着不同的事情，但我能感觉到此刻我们的家里充满了温暖与宁静。"
        },
        {
          title: "A Moment at the Park",
          en: "This afternoon, I am sitting on a bench in the park near my home, watching the world go by. Some children are flying kites in the open field, and their laughter fills the air. An old couple is walking their dog slowly along the path, enjoying the cool breeze. A group of teenagers is playing basketball on the court nearby, shouting with excitement whenever someone scores. I am simply enjoying this peaceful afternoon, doing nothing special but feeling completely relaxed. Sometimes, just sitting here and now, without worrying about yesterday or tomorrow, is the best way to rest.",
          cn: "今天下午，我正坐在家附近公园的长椅上，看着周围的世界。几个孩子正在空地上放风筝，他们的笑声充满了空气。一对老夫妇正牵着狗沿小路慢慢散步，享受着凉爽的微风。附近球场上一群青少年正在打篮球，每次有人得分都兴奋地大喊。我只是单纯地享受这个宁静的下午，没有做什么特别的事，却感觉完全放松。有时候，不去担心昨天或明天，只是此时此刻地坐着，就是最好的休息方式。"
        }
          ]
    },
    vocab: [
      { word: "happen", pos: "v.", phonetic: "/ˈhæpən/", meaning: "发生", example: "What is happening in different time zones around the world right now!", exampleCn: "此时此刻，世界上不同的时区正在发生什么！" },
      { word: "time zone", pos: "n.", phonetic: "/tɑem/", meaning: "时区", example: "What is happening in different time zones around the world right now!", exampleCn: "此时此刻，世界上不同的时区正在发生什么！" },
      { word: "rush", pos: "v.", phonetic: "/ɹʌʃ/", meaning: "匆忙；赶快", example: "Some people are rushing to get home from work.", exampleCn: "一些人正赶着下班回家。" },
      { word: "hurry", pos: "n.", phonetic: "/ˈhʌ.ɹi/", meaning: "匆忙", example: "But others are not in a hurry!", exampleCn: "但另一些人并不着急！" },
      { word: "enjoy", pos: "v.", phonetic: "/ənˈd͡ʒɔɪ/", meaning: "享受；欣赏", example: "They are enjoying the city at night.", exampleCn: "他们正在享受夜晚的城市。" },
      { word: "brightly", pos: "adv.", phonetic: "/ˈbɹaɪtli/", meaning: "明亮地", example: "Lights are shining brightly across the city and colourful boats are moving slowly down the river.", exampleCn: "灯光照亮整座城市，彩色的船只沿着河缓慢移动。" },
      { word: "colourful", pos: "adj.", phonetic: "/ˈkʌlərfl/", meaning: "色彩鲜艳的", example: "Lights are shining brightly across the city and colourful boats are moving slowly down the river.", exampleCn: "灯光照亮整座城市，彩色的船只沿着河缓慢移动。" },
      { word: "slowly", pos: "adv.", phonetic: "/ˈsləʊli/", meaning: "缓慢地", example: "Lights are shining brightly across the city and colourful boats are moving slowly down the river.", exampleCn: "灯光照亮整座城市，彩色的船只沿着河缓慢移动。" },
      { word: "delicious", pos: "adj.", phonetic: "/dɪˈlɪʃəs/", meaning: "美味的", example: "People are eating delicious food, such as Chongqing hot pot and noodles.", exampleCn: "人们正在吃美味的食物，比如重庆火锅和面条。" },
      { word: "passenger", pos: "n.", phonetic: "/ˈpæsənd͡ʒə/", meaning: "乘客", example: "Bright yellow taxis are picking up and dropping off passengers.", exampleCn: "亮黄色的出租车正在接送乘客。" },
      { word: "welcome", pos: "v./adj.", phonetic: "/ˈwɛlkəm/", meaning: "欢迎；受欢迎的", example: "Welcome back to my channel!", exampleCn: "欢迎回到我的频道！" },
      { word: "channel", pos: "n.", phonetic: "/ˈtʃænəl/", meaning: "频道", example: "Welcome back to my channel!", exampleCn: "欢迎回到我的频道！" },
      { word: "tourist", pos: "n.", phonetic: "/ˈtʊəɹɪst/", meaning: "游客", example: "There are many tourists here.", exampleCn: "这里有很多游客。" },
      { word: "museum", pos: "n.", phonetic: "/mjuːˈziːəm/", meaning: "博物馆", example: "They're visiting the museums and galleries.", exampleCn: "他们正在参观博物馆和美术馆。" },
      { word: "gallery", pos: "n.", phonetic: "/ˈɡæləɹi/", meaning: "美术馆；画廊", example: "They're visiting the museums and galleries.", exampleCn: "他们正在参观博物馆和美术馆。" },
      { word: "boat", pos: "n.", phonetic: "/bəʊt/", meaning: "小船", example: "Lights are shining brightly across the city and colourful boats are moving slowly down the river.", exampleCn: "灯光照亮整座城市，彩色的船只沿着河缓慢移动。" },
      { word: "photo", pos: "n.", phonetic: "/ˈfəʊ.təʊ/", meaning: "照片", example: "I'm taking lots of photos to send to my family.", exampleCn: "我正在拍许多照片，准备发给我的家人。" },
      { word: "send", pos: "v.", phonetic: "/sɛnd/", meaning: "发送；寄", example: "I'm taking lots of photos to send to my family.", exampleCn: "我正在拍许多照片，准备发给我的家人。" },
      { word: "wonderful", pos: "adj.", phonetic: "/ˈwʌn.də.fl/", meaning: "美妙的；极好的", example: "In this city, people live side by side with many wonderful animals!", exampleCn: "在这座城市里，人们与许多奇妙的动物比邻而居！" },
      { word: "tower", pos: "n.", phonetic: "/ˈtaʊ.ə(ɹ)/", meaning: "塔", example: "My friends and I are going to the Eiffel Tower now!", exampleCn: "我和朋友们现在正要去埃菲尔铁塔！" },
      { word: "tour", pos: "n.", phonetic: "/tɔː(ɹ)/", meaning: "旅行；游览", example: "We're all on a tour of the Niagara Falls.", exampleCn: "我们都在游览尼亚加拉瀑布。" },
      { word: "waterfall", pos: "n.", phonetic: "/ˈwɔːtəfɔːl/", meaning: "瀑布", example: "The water's pouring fast over the falls.", exampleCn: "水流正快速地从瀑布上倾泻而下。" },
      { word: "amazing", pos: "adj.", phonetic: "/əˈmeɪzɪŋ/", meaning: "令人惊叹的", example: "It's amazing!", exampleCn: "太棒了！" },
      { word: "powerful", pos: "adj.", phonetic: "/ˈpaʊəfl/", meaning: "有力量的；强大的", example: "It's so powerful!", exampleCn: "它如此有力量！" },
      { word: "raincoat", pos: "n.", phonetic: "/ˈɹeɪnkəʊt/", meaning: "雨衣", example: "We're wearing raincoats but are still getting very wet!", exampleCn: "我们穿着雨衣，但还是浑身湿透了！" },
      { word: "wet", pos: "adj.", phonetic: "/wɛt/", meaning: "湿的", example: "We're wearing raincoats but are still getting very wet!", exampleCn: "我们穿着雨衣，但还是浑身湿透了！" },
      { word: "fun", pos: "n.", phonetic: "/fʊn/", meaning: "乐趣", example: "We're having great fun anyway!", exampleCn: "不管怎样，我们玩得很开心！" },
      { word: "anyway", pos: "adv.", phonetic: "/ˈɛniweɪ/", meaning: "不管怎样；无论如何", example: "We're having great fun anyway!", exampleCn: "不管怎样，我们玩得很开心！" },
      { word: "pour", pos: "v.", phonetic: "/pɔː/", meaning: "倾泻；倒", example: "The water's pouring fast over the falls.", exampleCn: "水流正快速地从瀑布上倾泻而下。" },
      { word: "close", pos: "adj./adv.", phonetic: "/kləʊz/", meaning: "近的；靠近地", example: "We're on a boat close to the falls.", exampleCn: "我们在一艘靠近瀑布的船上。" },
      { word: "beach", pos: "n.", phonetic: "/biːt͡ʃ/", meaning: "海滩", example: "We're at the beach now!", exampleCn: "我们现在在海滩上！" },
      { word: "sea", pos: "n.", phonetic: "/siː/", meaning: "大海", example: "I'm from Switzerland, and this is actually my first time seeing the sea!", exampleCn: "我来自瑞士，这实际上是我第一次看到大海！" },
      { word: "sunbathe", pos: "v.", phonetic: "/ˈsʌnbeɪð/", meaning: "日光浴", example: "Some people are swimming and playing in the water and others are sunbathing or playing games on the beach.", exampleCn: "一些人在水里游泳、玩耍，另一些人则在沙滩上日光浴或做游戏。" },
      { word: "surf", pos: "v.", phonetic: "/sɜːf/", meaning: "冲浪", example: "My uncle is teaching me how to surf.", exampleCn: "我叔叔正在教我如何冲浪。" },
      { word: "tricky", pos: "adj.", phonetic: "/tɹɪki/", meaning: "难办的；棘手的", example: "It's tricky, but I think I'm making good progress.", exampleCn: "这很难，但我觉得自己进步很大。" },
      { word: "progress", pos: "n.", phonetic: "/ˈpɹɒɡɹɛs/", meaning: "进步", example: "It's tricky, but I think I'm making good progress.", exampleCn: "这很难，但我觉得自己进步很大。" },
      { word: "wave", pos: "n.", phonetic: "/weɪv/", meaning: "海浪", example: "It feels great to ride the waves!", exampleCn: "驾驭海浪的感觉太棒了！" },
      { word: "uncle", pos: "n.", phonetic: "/ˈʌŋ.kəl/", meaning: "叔叔；舅舅", example: "Today I'm visiting my uncle in Thailand.", exampleCn: "今天我正在泰国拜访我的叔叔。" },
      { word: "actually", pos: "adv.", phonetic: "/-ɪ/", meaning: "实际上", example: "I'm from Switzerland, and this is actually my first time seeing the sea!", exampleCn: "我来自瑞士，这实际上是我第一次看到大海！" },
      { word: "shine", pos: "v.", phonetic: "/ʃaɪn/", meaning: "照耀", example: "", exampleCn: "" },
    ],
    sentences: [
      { en: "What is happening in different time zones around the world right now!", cn: "此时此刻，世界上不同的时区正在发生什么！" },
      { en: "What are people doing in different places?", cn: "不同地方的人们正在做什么？" },
      { en: "It's 8 p.m. in Chongqing, China.", cn: "中国重庆现在是晚上八点。" },
      { en: "Some people are rushing to get home from work.", cn: "一些人正赶着下班回家。" },
      { en: "But others are not in a hurry!", cn: "但另一些人并不着急！" },
      { en: "They are enjoying the city at night.", cn: "他们正在享受夜晚的城市。" },
      { en: "Lights are shining brightly across the city and colourful boats are moving slowly down the river.", cn: "灯光照亮整座城市，彩色的船只沿着河缓慢移动。" },
      { en: "People are eating delicious food, such as Chongqing hot pot and noodles.", cn: "人们正在吃美味的食物，比如重庆火锅和面条。" },
      { en: "In Nairobi, Kenya, it's 3 p.m.", cn: "在肯尼亚内罗毕，现在是下午三点。" },
      { en: "Many people are working hard in their offices.", cn: "许多人在办公室里努力工作。" },
      { en: "Some people are shopping for gifts, such as paintings and bags, in the markets.", cn: "一些人正在市场上购买礼物，比如画和包。" },
      { en: "Many others are walking in the parks and looking at elephants and giraffes.", cn: "其他许多人在公园里散步，观看大象和长颈鹿。" },
      { en: "In this city, people live side by side with many wonderful animals!", cn: "在这座城市里，人们与许多奇妙的动物比邻而居！" },
      { en: "It's 8 a.m. in New York, USA.", cn: "美国纽约现在是早上八点。" },
      { en: "It's early, but the city is getting busy!", cn: "时间还早，但城市正变得忙碌起来！" },
      { en: "Many people are rushing to the subway.", cn: "许多人正赶着去坐地铁。" },
      { en: "They are going to work.", cn: "他们正要去上班。" },
      { en: "Bright yellow taxis are picking up and dropping off passengers.", cn: "亮黄色的出租车正在接送乘客。" },
      { en: "Some people are jogging, walking, and riding bikes in Central Park.", cn: "一些人正在中央公园里慢跑、散步和骑自行车。" },
      { en: "Others are drinking coffee and eating breakfast in coffee shops.", cn: "其他人正在咖啡店里喝咖啡、吃早餐。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Here and Now</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>What is happening in different time zones around the world right now!</b><br>现在进行时特殊疑问句 What is happening...?；right now 表示“此刻”。</li>
          <li><b>What are people doing in different places?</b><br>What are + 复数主语 + doing? 现在进行时特殊疑问句。</li>
          <li><b>It's 8 p.m. in Chongqing, China.</b><br>It's + 时间 + in + 地点，表示某地现在是几点；p.m. 表示下午或晚上。</li>
          <li><b>Some people are rushing to get home from work.</b><br>现在进行时 are rushing；rush to do sth. 表示“匆忙做某事”。</li>
          <li><b>But others are not in a hurry!</b><br>现在进行时否定式 be + not + doing；in a hurry 是固定搭配。</li>
          <li><b>They are enjoying the city at night.</b><br>enjoy + 名词；at night 作时间状语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Lights are shining brightly across the city and colourful boats are moving slowly down the river.</b><br>and 连接两个并列的现在进行时分句；brightly、slowly 是副词。</li>
          <li><b>People are eating delicious food, such as Chongqing hot pot and noodles.</b><br>such as 用于举例；现在进行时表示正在发生。</li>
          <li><b>In Nairobi, Kenya, it's 3 p.m.</b><br>It's + 时间 + in + 地点；in 后接城市、国家。</li>
          <li><b>Many people are working hard in their offices.</b><br>现在进行时 are working；work hard 固定搭配。</li>
          <li><b>Some people are shopping for gifts, such as paintings and bags, in the markets.</b><br>shop for sth. 表示“购买某物”；such as 举例。</li>
          <li><b>Many others are walking in the parks and looking at elephants and giraffes.</b><br>and 连接两个并列的现在分词短语；look at 表示“看”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>In this city, people live side by side with many wonderful animals!</b><br>side by side with 表示“与……并肩、共处”；一般现在时表常态。</li>
          <li><b>It's early, but the city is getting busy!</b><br>It's + 形容词表示时间；but 表转折；get + 形容词表示“变得”。</li>
          <li><b>Bright yellow taxis are picking up and dropping off passengers.</b><br>pick up 与 drop off 成对使用，共用宾语 passengers。</li>
          <li><b>Hey, I'm Sandra from Lisbon.</b><br>I'm = I am；be from + 地点表示“来自”。</li>
          <li><b>Welcome back to my channel!</b><br>祈使句表达欢迎；welcome back to... 欢迎回到……。</li>
          <li><b>Today I'm visiting a friend in Paris.</b><br>现在进行时表示当前正在进行的活动；today 是时间状语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>It's a wonderful city!</b><br>It's + a + 形容词 + 名词，主系表结构。</li>
          <li><b>There are many tourists here.</b><br>There are + 复数名词 + 地点副词 here。</li>
          <li><b>They're visiting the museums and galleries.</b><br>They're = They are；the + 复数名词表示一类场所。</li>
          <li><b>Some tourists are taking a boat along the River Seine too!</b><br>take a boat 乘船；along 表示“沿着”；too 用于肯定句末表示“也”。</li>
          <li><b>My friends and I are going to the Eiffel Tower now!</b><br>and 连接并列主语；be going to + 地点表示“正要去某地”。</li>
          <li><b>I'm taking lots of photos to send to my family.</b><br>现在进行时；不定式 to send 作目的状语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>I'm from Lisbon.</b><br>be from 表示“来自”，后接城市或国家。</li>
          <li><b>They're visiting the museums and galleries.</b><br>museums and galleries 是并列的复数名词，用 and 连接。</li>
          <li><b>My friends and I are going to the Eiffel Tower now!</b><br>now 常与现在进行时连用，表示“此刻”。</li>
          <li><b>Nihao!</b><br>Nihao 是“你好”的汉语拼音，用于口语问候。</li>
          <li><b>It's Liu Ming from Shanghai.</b><br>It's + 人名 + from + 地点，表示“我是来自……的……”。</li>
          <li><b>Right now my family and I are visiting friends in Canada.</b><br>现在进行时；right now 与现在进行时连用；my family and I 是并列主语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>We're all on a tour of the Niagara Falls.</b><br>We're = We are；all 作同位语；on a tour of 表示“在……游览”。</li>
          <li><b>It's amazing!</b><br>It's + 形容词，表达赞叹。</li>
          <li><b>We're on a boat close to the falls.</b><br>close to 是介词短语，表示“靠近……”。</li>
          <li><b>The water's pouring fast over the falls.</b><br>The water's = The water is；现在进行时表示正在发生。</li>
          <li><b>It's so powerful!</b><br>so + 形容词表示“如此……”。</li>
          <li><b>We're wearing raincoats but are still getting very wet!</b><br>but 表转折；现在进行时 are still getting；get wet 表示“淋湿”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>We're having great fun anyway!</b><br>have fun 是固定搭配；anyway 常用于句末表示“无论如何”。</li>
          <li><b>Right now my family and I are visiting friends in Canada.</b><br>现在进行时的构成：be + 动词-ing；主语是复数，be 用 are。</li>
          <li><b>We're all on a tour of the Niagara Falls.</b><br>专有名词 the Niagara Falls 前用 the，首字母大写。</li>
          <li><b>Hey everyone, it's Alex.</b><br>It's + 人名，口语中用于介绍自己。</li>
          <li><b>Today I'm visiting my uncle in Thailand.</b><br>现在进行时表示当前正在进行的活动。</li>
          <li><b>We're at the beach now!</b><br>We're = We are；at the beach 表示“在海滩上”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>I'm from Switzerland, and this is actually my first time seeing the sea!</b><br>be from + 地点；my first time doing sth. 表示“我第一次做某事”。</li>
          <li><b>It's great.</b><br>It's + 形容词，评价感受。</li>
          <li><b>The sun is shining and it's really hot, but there are still lots of people here.</b><br>and、but 连接并列分句；really 修饰形容词 hot。</li>
          <li><b>Some people are swimming and playing in the water and others are sunbathing or playing games on the beach.</b><br>and 连接两个并列分句；前一分句用 and、后一分句用 or 连接动作。</li>
          <li><b>My uncle is teaching me how to surf.</b><br>teach sb. how to do sth. 教某人如何做某事。</li>
          <li><b>It's tricky, but I think I'm making good progress.</b><br>but 表转折；I think 后接宾语从句；make progress 表示“取得进步”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>It feels great to ride the waves!</b><br>It feels + 形容词 + to do sth. 句型，it 是形式主语。</li>
          <li><b>We're at the beach now!</b><br>now 常与现在进行时连用。</li>
          <li><b>The sun is shining and it's really hot, but there are still lots of people here.</b><br>There are + 复数名词 + 地点，表示“有……”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>around the world 全世界</li>
          <li>right now 此刻；现在</li>
          <li>in a hurry 匆忙地</li>
          <li>at night 在夜里</li>
          <li>across the city 遍布全城</li>
          <li>down the river 沿着河</li>
          <li>such as 例如</li>
          <li>get home from work 下班回家</li>
          <li>side by side 并肩；并排</li>
          <li>pick up and drop off 接送</li>
          <li>go to work 去上班</li>
          <li>in different places 在不同的地方</li>
          <li>rush to the subway 赶地铁</li>
          <li>Central Park 中央公园</li>
          <li>welcome back 欢迎回来</li>
          <li>my channel 我的频道</li>
          <li>visit a friend 拜访朋友</li>
          <li>a wonderful city 一座美妙的城市</li>
          <li>many tourists 许多游客</li>
          <li>the museums and galleries 博物馆和美术馆</li>
          <li>take a boat 乘船</li>
          <li>along the River Seine 沿着塞纳河</li>
          <li>the Eiffel Tower 埃菲尔铁塔</li>
          <li>lots of photos 许多照片</li>
          <li>send ... to ... 把……发送给……</li>
          <li>in Paris 在巴黎</li>
          <li>from Lisbon 来自里斯本</li>
          <li>right now 此刻；现在</li>
          <li>visit friends 拜访朋友</li>
          <li>in Canada 在加拿大</li>
          <li>on a tour of 在……游览</li>
          <li>the Niagara Falls 尼亚加拉瀑布</li>
          <li>close to the falls 靠近瀑布</li>
          <li>pour over 倾泻而下</li>
          <li>so powerful 如此有力量</li>
          <li>wear raincoats 穿雨衣</li>
          <li>get very wet 浑身湿透</li>
          <li>have great fun 玩得很开心</li>
          <li>anyway 不管怎样</li>
          <li>visit my uncle 拜访我的叔叔</li>
          <li>at the beach 在海滩上</li>
          <li>from Switzerland 来自瑞士</li>
          <li>my first time 我的第一次</li>
          <li>see the sea 看大海</li>
          <li>the sun is shining 阳光明媚</li>
          <li>lots of people 许多人</li>
          <li>play in the water 在水里玩</li>
          <li>play games on the beach 在沙滩上做游戏</li>
          <li>teach me how to surf 教我如何冲浪</li>
          <li>make good progress 取得进步</li>
          <li>ride the waves 驾驭海浪</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Here and Now · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section B 1b · Video Script: Life in Different Time Zones",
          sentences: [
            { en: "What is happening in different time zones around the world right now!", cn: "此时此刻，世界上不同的时区正在发生什么！" },
            { en: "What are people doing in different places?", cn: "不同地方的人们正在做什么？" },
            { en: "It's 8 p.m. in Chongqing, China.", cn: "中国重庆现在是晚上八点。" },
            { en: "Some people are rushing to get home from work.", cn: "一些人正赶着下班回家。" },
            { en: "But others are not in a hurry!", cn: "但另一些人并不着急！" },
            { en: "They are enjoying the city at night.", cn: "他们正在享受夜晚的城市。" },
            { en: "Lights are shining brightly across the city and colourful boats are moving slowly down the river.", cn: "灯光照亮整座城市，彩色的船只沿着河缓慢移动。" },
            { en: "People are eating delicious food, such as Chongqing hot pot and noodles.", cn: "人们正在吃美味的食物，比如重庆火锅和面条。" },
            { en: "In Nairobi, Kenya, it's 3 p.m.", cn: "在肯尼亚内罗毕，现在是下午三点。" },
            { en: "Many people are working hard in their offices.", cn: "许多人在办公室里努力工作。" },
            { en: "Some people are shopping for gifts, such as paintings and bags, in the markets.", cn: "一些人正在市场上购买礼物，比如画和包。" },
            { en: "Many others are walking in the parks and looking at elephants and giraffes.", cn: "其他许多人在公园里散步，观看大象和长颈鹿。" },
            { en: "In this city, people live side by side with many wonderful animals!", cn: "在这座城市里，人们与许多奇妙的动物比邻而居！" },
            { en: "It's 8 a.m. in New York, USA.", cn: "美国纽约现在是早上八点。" },
            { en: "It's early, but the city is getting busy!", cn: "时间还早，但城市正变得忙碌起来！" },
            { en: "Many people are rushing to the subway.", cn: "许多人正赶着去坐地铁。" },
            { en: "They are going to work.", cn: "他们正要去上班。" },
            { en: "Bright yellow taxis are picking up and dropping off passengers.", cn: "亮黄色的出租车正在接送乘客。" },
            { en: "Some people are jogging, walking, and riding bikes in Central Park.", cn: "一些人正在中央公园里慢跑、散步和骑自行车。" },
            { en: "Others are drinking coffee and eating breakfast in coffee shops.", cn: "其他人正在咖啡店里喝咖啡、吃早餐。" },
          ]
        },
        {
          heading: "Reading Plus · Visiting New Places: Sandra",
          sentences: [
            { en: "Hey, I'm Sandra from Lisbon.", cn: "嗨，我是来自里斯本的桑德拉。" },
            { en: "Welcome back to my channel!", cn: "欢迎回到我的频道！" },
            { en: "Today I'm visiting a friend in Paris.", cn: "今天我正在巴黎拜访一位朋友。" },
            { en: "It's a wonderful city!", cn: "它是一座美妙的城市！" },
            { en: "There are many tourists here.", cn: "这里有很多游客。" },
            { en: "They're visiting the museums and galleries.", cn: "他们正在参观博物馆和美术馆。" },
            { en: "Some tourists are taking a boat along the River Seine too!", cn: "一些游客还沿着塞纳河乘船游览！" },
            { en: "My friends and I are going to the Eiffel Tower now!", cn: "我和朋友们现在正要去埃菲尔铁塔！" },
            { en: "I'm taking lots of photos to send to my family.", cn: "我正在拍许多照片，准备发给我的家人。" },
          ]
        },
        {
          heading: "Reading Plus · Visiting New Places: Liu Ming",
          sentences: [
            { en: "Nihao!", cn: "你好！" },
            { en: "It's Liu Ming from Shanghai.", cn: "我是来自上海的刘明。" },
            { en: "Right now my family and I are visiting friends in Canada.", cn: "此刻我和家人正在加拿大拜访朋友。" },
            { en: "We're all on a tour of the Niagara Falls.", cn: "我们都在游览尼亚加拉瀑布。" },
            { en: "It's amazing!", cn: "太棒了！" },
            { en: "We're on a boat close to the falls.", cn: "我们在一艘靠近瀑布的船上。" },
            { en: "The water's pouring fast over the falls.", cn: "水流正快速地从瀑布上倾泻而下。" },
            { en: "It's so powerful!", cn: "它如此有力量！" },
            { en: "We're wearing raincoats but are still getting very wet!", cn: "我们穿着雨衣，但还是浑身湿透了！" },
            { en: "We're having great fun anyway!", cn: "不管怎样，我们玩得很开心！" },
          ]
        },
        {
          heading: "Reading Plus · Visiting New Places: Alex",
          sentences: [
            { en: "Hey everyone, it's Alex.", cn: "大家好，我是亚历克斯。" },
            { en: "Today I'm visiting my uncle in Thailand.", cn: "今天我正在泰国拜访我的叔叔。" },
            { en: "We're at the beach now!", cn: "我们现在在海滩上！" },
            { en: "I'm from Switzerland, and this is actually my first time seeing the sea!", cn: "我来自瑞士，这实际上是我第一次看到大海！" },
            { en: "It's great.", cn: "太棒了。" },
            { en: "The sun is shining and it's really hot, but there are still lots of people here.", cn: "阳光明媚，天气真的很热，但这里仍然有很多人。" },
            { en: "Some people are swimming and playing in the water and others are sunbathing or playing games on the beach.", cn: "一些人在水里游泳、玩耍，另一些人则在沙滩上日光浴或做游戏。" },
            { en: "My uncle is teaching me how to surf.", cn: "我叔叔正在教我如何冲浪。" },
            { en: "It's tricky, but I think I'm making good progress.", cn: "这很难，但我觉得自己进步很大。" },
            { en: "It feels great to ride the waves!", cn: "驾驭海浪的感觉太棒了！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What time is it in New York in the video script?",
        options: ["8 a.m.", "8 p.m.", "3 p.m.", "3 a.m."],
        answer: 0,
        explain: "原文：It's 8 a.m. in New York, USA. 可知纽约此时是早上八点。"
      },
      {
        type: "choice",
        question: "What are people in Chongqing eating?",
        options: ["Pizza and salad.", "Chongqing hot pot and noodles.", "Coffee and breakfast.", "Paintings and bags."],
        answer: 1,
        explain: "原文：People are eating delicious food, such as Chongqing hot pot and noodles. 可知重庆人正在吃火锅和面条。"
      },
      {
        type: "choice",
        question: "Where is Sandra visiting a friend?",
        options: ["In Lisbon.", "In Canada.", "In Paris.", "In Thailand."],
        answer: 2,
        explain: "原文：Today I'm visiting a friend in Paris. 可知桑德拉正在巴黎拜访朋友。"
      },
      {
        type: "choice",
        question: "What are Sandra and her friends going to do now?",
        options: ["Take a boat on the River Seine.", "Visit the museums and galleries.", "Send photos to her family.", "Go to the Eiffel Tower."],
        answer: 3,
        explain: "原文：My friends and I are going to the Eiffel Tower now! 可知他们现在正要去埃菲尔铁塔。"
      },
      {
        type: "choice",
        question: "Where is Liu Ming's family visiting friends?",
        options: ["In Canada.", "In Shanghai.", "In Thailand.", "In Switzerland."],
        answer: 0,
        explain: "原文：Right now my family and I are visiting friends in Canada. 可知刘明一家正在加拿大拜访朋友。"
      },
      {
        type: "choice",
        question: "What are Liu Ming's family wearing on the boat?",
        options: ["Sunglasses.", "Raincoats.", "Swimming suits.", "Hats."],
        answer: 1,
        explain: "原文：We're wearing raincoats but are still getting very wet! 可知他们在船上穿着雨衣。"
      },
      {
        type: "choice",
        question: "Where is Alex from?",
        options: ["Thailand.", "Canada.", "Switzerland.", "Lisbon."],
        answer: 2,
        explain: "原文：I'm from Switzerland, and this is actually my first time seeing the sea! 可知亚历克斯来自瑞士。"
      },
      {
        type: "choice",
        question: "What is Alex's uncle teaching him to do?",
        options: ["Ride a bike.", "Play games.", "Take photos.", "Surf."],
        answer: 3,
        explain: "原文：My uncle is teaching me how to surf. 可知叔叔正在教亚历克斯冲浪。"
      },
    ]
  },
  {
    id: 6,
    title: "Unit 6 Rain or Shine",
    status: "ready",
    writing: {
          patterns: [
        { en: "No matter what the weather is like, I always ___.", cn: "无论天气如何，我总是___。" },
        { en: "If it rains, we usually ___ instead.", cn: "如果下雨，我们通常会改为___。" },
        { en: "On sunny days, I like to ___.", cn: "在晴天，我喜欢___。" },
        { en: "The weather forecast says it will be ___ tomorrow.", cn: "天气预报说明天将会___。" },
        { en: "We should bring ___ in case the weather changes.", cn: "我们应该带上___以防天气变化。" },
        { en: "Even in bad weather, ___ can still be fun.", cn: "即使天气不好，___仍然可以很有趣。" },
        { en: "I don't mind ___ weather as long as I am with my friends.", cn: "只要和朋友在一起，我不介意___的天气。" },
        { en: "Rain or shine, I will always ___.", cn: "无论下雨还是晴天，我都会一直___。" }
          ],
          groupA: [
        {
          title: "Our Rain-or-Shine Picnic",
          text: "No matter what the weather is like, my family always goes on a picnic every Saturday, because we believe that time together is more important than sunshine. Last weekend, the weather forecast said it would rain in the afternoon, so we brought an umbrella and a waterproof mat in case the weather changed suddenly. On sunny days, we usually sit under a big tree and enjoy sandwiches while watching clouds drift slowly across the sky. However, as soon as we finished lunch that day, dark clouds covered the sun and rain started to fall. Instead of rushing home, we moved under a small shelter and continued playing cards, laughing at how silly we looked trying to protect our food from the wind. Even in bad weather, a picnic can still be fun if everyone keeps a positive attitude. I don't mind rainy or windy weather as long as I am surrounded by the people I love. Rain or shine, I will always treasure these simple family moments.",
          cn: "无论天气如何，我家每个周六都会去野餐，因为我们相信在一起的时光比阳光更重要。上周末，天气预报说下午会下雨，所以我们带了一把伞和一块防水垫，以防天气突然变化。在晴天，我们通常坐在一棵大树下，一边吃三明治一边看云朵慢慢飘过天空。然而，那天我们刚吃完午饭，乌云就遮住了太阳，开始下起雨来。我们没有急着回家，而是躲到一个小棚子下继续打牌，还笑着说我们为保护食物不被风吹走而手忙脚乱的样子有多滑稽。即使天气不好，只要大家都保持积极的态度，野餐仍然可以很有趣。只要和我爱的人在一起，我不介意刮风下雨的天气。无论下雨还是晴天，我都会一直珍惜这些简单的家庭时光。",
          html: "<p>No matter what the weather is like, my family always goes on a picnic every Saturday, because we believe that time together is more important than sunshine. <mark data-n=\"1\">Last weekend, the weather forecast said it would rain in the afternoon, so we brought an umbrella and a waterproof mat in case the weather changed suddenly.</mark> On sunny days, we usually sit under a big tree and enjoy sandwiches while watching clouds drift slowly across the sky. <mark data-n=\"2\">However, as soon as we finished lunch that day, dark clouds covered the sun and rain started to fall.</mark> Instead of rushing home, we moved under a small shelter and continued playing cards, laughing at how silly we looked trying to protect our food from the wind. <mark data-n=\"3\">Even in bad weather, a picnic can still be fun if everyone keeps a positive attitude.</mark> I don't mind rainy or windy weather as long as I am surrounded by the people I love. Rain or shine, I will always treasure these simple family moments.</p>",
          notes: [
            { n: 1, text: "in case引导目的状语从句，表示\"以防……\"，体现做事前周密的考虑。" },
            { n: 2, text: "as soon as引导时间状语从句，表示\"一……就……\"，使情节转折更加紧凑自然。" },
            { n: 3, text: "even+介词短语表让步，if引导条件状语从句，两者结合使说理更有逻辑性。" }
          ]
        },
        {
          title: "A Lesson from a Rainy Sports Day",
          text: "Our school sports day was supposed to be held on a sunny Friday morning, but to everyone's disappointment, it started raining heavily just before the opening ceremony. At first, many students complained, worrying that all their training would be wasted if the event got cancelled. Fortunately, our teachers decided that, rather than giving up, we should simply move some events indoors and continue others once the rain became lighter. Although the track was slippery and our shoes got wet, nobody wanted to stop running, because we had all been waiting for this day for weeks. What impressed me most was watching how everyone cheered just as loudly in the rain as they would have done under clear skies. By the end of the afternoon, when the rain finally stopped and a rainbow appeared above the field, we realized that the weather had actually made the day more memorable, not less. Since then, I have learned that a good attitude can turn even the worst weather into a great memory.",
          cn: "我们学校的运动会本应在一个晴朗的周五上午举行，但令所有人失望的是，开幕式前不久就下起了大雨。起初，许多学生都在抱怨，担心如果活动被取消，自己之前的训练就都白费了。幸运的是，老师们决定与其放弃，不如把一些项目转移到室内，等雨小一些后再继续其他项目。尽管跑道很滑，我们的鞋子也湿透了，但没有人想停止比赛，因为我们都为这一天期待了好几个星期。给我印象最深的是，看到大家在雨中欢呼的声音和晴天时一样响亮。到了下午快结束的时候，雨终于停了，一道彩虹出现在赛场上空，我们意识到这样的天气反而让这一天更加难忘，而不是逊色了。从那以后，我明白了一个好的心态能把即使是最糟糕的天气也变成一段美好的回忆。",
          html: "<p>Our school sports day was supposed to be held on a sunny Friday morning, but to everyone's disappointment, it started raining heavily just before the opening ceremony. At first, many students complained, worrying that all their training would be wasted if the event got cancelled. <mark data-n=\"1\">Fortunately, our teachers decided that, rather than giving up, we should simply move some events indoors and continue others once the rain became lighter.</mark> Although the track was slippery and our shoes got wet, nobody wanted to stop running, because we had all been waiting for this day for weeks. <mark data-n=\"2\">What impressed me most was watching how everyone cheered just as loudly in the rain as they would have done under clear skies.</mark> <mark data-n=\"3\">By the end of the afternoon, when the rain finally stopped and a rainbow appeared above the field, we realized that the weather had actually made the day more memorable, not less.</mark> Since then, I have learned that a good attitude can turn even the worst weather into a great memory.</p>",
          notes: [
            { n: 1, text: "rather than后接动名词短语作插入语，once引导时间状语从句，表达决策过程更细致。" },
            { n: 2, text: "what引导主语从句，how引导宾语从句，并用as...as同级比较加虚拟语气，表达更细腻。" },
            { n: 3, text: "when引导时间状语从句，that引导宾语从句，句末not less与more memorable形成对比强调。" }
          ]
        }
          ],
          groupB: [
        {
          title: "My Rainy Day Routine",
          en: "Whenever it rains outside, I like to stay at home and do quiet activities instead of going out to play. I usually read a good book by the window, listening to the sound of raindrops falling on the glass. Sometimes I help my mother bake cookies, and the warm smell fills the whole kitchen. If my friends are free, we play board games together and often end up laughing loudly over silly mistakes. Although I enjoy sunny days for sports and outdoor trips, I also love the peaceful feeling that rainy days bring. To me, every kind of weather has something special to offer.",
          cn: "每当外面下雨的时候，我都喜欢待在家里做一些安静的活动，而不是出去玩。我通常会坐在窗边读一本好书，听着雨滴落在玻璃上的声音。有时我会帮妈妈烤饼干，温暖的香味弥漫整个厨房。如果朋友们有空，我们会一起玩桌游，常常因为一些愚蠢的失误而放声大笑。虽然我喜欢晴天去运动和户外旅行，但我也喜欢雨天带来的那种宁静的感觉。对我来说，每一种天气都有它独特的美好之处。"
        },
        {
          title: "Camping Rain or Shine",
          en: "Last summer, my family planned a camping trip, but the weather forecast warned of possible rain during the whole weekend. Instead of cancelling our plan, we decided to bring extra raincoats and a stronger tent, just in case. On the first day, the sun was shining brightly, so we went hiking and swimming in the nearby river. On the second day, it rained as predicted, but we simply sat inside our tent, telling stories and playing cards by candlelight. Surprisingly, the rainy evening became one of our favourite parts of the whole trip. This experience taught me that a good plan can make any weather enjoyable.",
          cn: "去年夏天，我家计划了一次露营旅行，但天气预报警告说整个周末都可能下雨。我们没有取消计划，而是决定多带几件雨衣和一顶更结实的帐篷，以防万一。第一天，阳光明媚，我们去附近的河边徒步和游泳。第二天，雨果然如预报所说下了起来，但我们只是坐在帐篷里，借着烛光讲故事、打牌。令人惊讶的是，那个下雨的夜晚竟成了整个旅程中我们最喜欢的部分之一。这次经历教会了我，一个好的计划能让任何天气都变得令人愉快。"
        }
          ]
    },
    vocab: [
      { word: "mount", pos: "n.", phonetic: "/maʊnt/", meaning: "山（常用于地名）", example: "We're here at Mount Huangshan!", exampleCn: "我们到黄山啦！" },
      { word: "cloud", pos: "n.", phonetic: "/klaʊd/", meaning: "云", example: "The clouds look amazing.", exampleCn: "云朵看起来令人惊叹。" },
      { word: "amazing", pos: "adj.", phonetic: "/əˈmeɪzɪŋ/", meaning: "令人惊叹的", example: "The clouds look amazing.", exampleCn: "云朵看起来令人惊叹。" },
      { word: "magical", pos: "adj.", phonetic: "/ˈmædʒɪkəl/", meaning: "有魔力的；神奇的", example: "It feels like a magical place.", exampleCn: "感觉像是一个神奇的地方。" },
      { word: "rock", pos: "n.", phonetic: "/ɹɒk/", meaning: "岩石", example: "The trees and rocks look like a part of a painting.", exampleCn: "树木和岩石看起来像画的一部分。" },
      { word: "painting", pos: "n.", phonetic: "/ˈpeɪn.tɪŋ/", meaning: "绘画；画作", example: "The trees and rocks look like a part of a painting.", exampleCn: "树木和岩石看起来像画的一部分。" },
      { word: "rest area", pos: "n.", phonetic: "/ɹɛst/", meaning: "休息区", example: "We're at a rest area now.", exampleCn: "我们现在在一个休息区。" },
      { word: "progress", pos: "n.", phonetic: "/ˈpɹɒɡɹɛs/", meaning: "进步；进展", example: "Climbing is hard, but we're making good progress.", exampleCn: "爬山很辛苦，但我们进展不错。" },
      { word: "spirit", pos: "n.", phonetic: "/ˈspɪɹɪt/", meaning: "精神；情绪（复数 spirits）", example: "Although the weather is bad, many people here are still in high spirits.", exampleCn: "虽然天气不好，但这里的许多人仍然情绪高涨。" },
      { word: "experience", pos: "n.", phonetic: "/ɪkˈspɪə.ɹɪəns/", meaning: "经历；体验", example: "I don't think my brother Peter is enjoying the experience very much, so I'm encouraging him.", exampleCn: "我觉得我弟弟彼得并不太享受这次经历，所以我在鼓励他。" },
      { word: "visit", pos: "v.", phonetic: "/ˈvɪzɪt/", meaning: "游览；参观", example: "Today I'm visiting Mount Huangshan with my family.", exampleCn: "今天我和家人一起游览黄山。" },
      { word: "grey", pos: "adj.", phonetic: "/ɡɹeɪ/", meaning: "灰色的；灰暗的", example: "Everything looks grey, and you can't see much because of the heavy fog.", exampleCn: "一切看起来都是灰蒙蒙的，因为大雾，你看不到多少东西。" },
      { word: "fog", pos: "n.", phonetic: "/fɒɡ/", meaning: "雾", example: "Everything looks grey, and you can't see much because of the heavy fog.", exampleCn: "一切看起来都是灰蒙蒙的，因为大雾，你看不到多少东西。" },
      { word: "ground", pos: "n.", phonetic: "/ɡɹaʊnd/", meaning: "地面", example: "The ground is very wet, so we have to climb slowly.", exampleCn: "地面很湿，所以我们不得不慢慢爬。" },
      { word: "slowly", pos: "adv.", phonetic: "/ˈsləʊli/", meaning: "缓慢地", example: "The ground is very wet, so we have to climb slowly.", exampleCn: "地面很湿，所以我们不得不慢慢爬。" },
      { word: "tiring", pos: "adj.", phonetic: "/ˈtaɪərɪŋ/", meaning: "令人疲倦的", example: "Climbing is tiring!", exampleCn: "爬山真累人！" },
      { word: "dirty", pos: "adj.", phonetic: "/ˈdɜːti/", meaning: "肮脏的", example: "My shoes are all wet and dirty too.", exampleCn: "我的鞋子也全都又湿又脏。" },
      { word: "tourist", pos: "n.", phonetic: "/ˈtʊəɹɪst/", meaning: "游客", example: "There are many other tourists at this rest area, but they don't seem tired at all.", exampleCn: "这个休息区还有很多其他游客，但他们看起来一点也不累。" },
      { word: "instead", pos: "adv.", phonetic: "/ɪnˈstɛd/", meaning: "反而；代替", example: "Instead, they're talking and laughing!", exampleCn: "相反，他们正说说笑笑！" },
      { word: "tired", pos: "adj.", phonetic: "/taɪəd/", meaning: "疲倦的", example: "There are many other tourists at this rest area, but they don't seem tired at all.", exampleCn: "这个休息区还有很多其他游客，但他们看起来一点也不累。" },
      { word: "affect", pos: "v.", phonetic: "/əˈfɛkt/", meaning: "影响", example: "Do you know how weather affects our lives?", exampleCn: "你知道天气如何影响我们的生活吗？" },
      { word: "behave", pos: "v.", phonetic: "/bəˈheɪv/", meaning: "表现；行为", example: "And it also affects how we feel and behave.", exampleCn: "它还影响我们的感受和行为。" },
      { word: "stressed", pos: "adj.", phonetic: "/stɹɛst/", meaning: "感到压力的", example: "If we are feeling stressed and busy, we can say that we are \"snowed under\".", exampleCn: "如果我们感到压力大、很忙，我们可以说自己 snowed under（忙得不可开交）。" },
      { word: "unusually", pos: "adv.", phonetic: "/ʌnˈjuːʒuəli/", meaning: "不同寻常地", example: "But some parts of the world get less sunlight in winter, so people can feel unusually sad then.", exampleCn: "但世界上有些地方冬天阳光较少，所以那时人们会感到异常难过。" },
      { word: "improve", pos: "v.", phonetic: "/ɪmˈpɹuːv/", meaning: "改善；提高", example: "This vitamin can improve our mood.", exampleCn: "这种维生素能改善我们的心情。" },
      { word: "mood", pos: "n.", phonetic: "/muːd/", meaning: "心情；情绪", example: "Weather and Mood", exampleCn: "天气与心情" },
      { word: "vitamin", pos: "n.", phonetic: "/ˈvɑet.ə.mən/", meaning: "维生素", example: "For example, sunlight helps our body to produce vitamin D.", exampleCn: "例如，阳光帮助我们的身体产生维生素 D。" },
      { word: "sunlight", pos: "n.", phonetic: "/ˈsʌnˌlaɪt/", meaning: "阳光", example: "Mount Huangshan is beautiful in the sunlight.", exampleCn: "阳光下的黄山很美。" },
      { word: "fresh", pos: "adj.", phonetic: "/fɹɛʃ/", meaning: "新鲜的", example: "Getting no fresh air or sunlight and spending too much time inside can make us feel down.", exampleCn: "呼吸不到新鲜空气、晒不到阳光，在室内待太久，会让我们情绪低落。" },
      { word: "outside", pos: "adv.", phonetic: "/ˌaʊtˈsaɪd/", meaning: "在外面", example: "These days, many of us spend less time outside than in the past.", exampleCn: "如今，我们中许多人待在外面的时间比过去少了。" },
    ],
    sentences: [
      { en: "Helen 7:22 1 May", cn: "海伦 7:22  5 月 1 日" },
      { en: "We're here at Mount Huangshan!", cn: "我们到黄山啦！" },
      { en: "The clouds look amazing.", cn: "云朵看起来令人惊叹。" },
      { en: "It feels like a magical place.", cn: "感觉像是一个神奇的地方。" },
      { en: "The trees and rocks look like a part of a painting.", cn: "树木和岩石看起来像画的一部分。" },
      { en: "Helen 9:18 1 May", cn: "海伦 9:18  5 月 1 日" },
      { en: "We're at a rest area now.", cn: "我们现在在一个休息区。" },
      { en: "Climbing is hard, but we're making good progress.", cn: "爬山很辛苦，但我们进展不错。" },
      { en: "Although the weather is bad, many people here are still in high spirits.", cn: "虽然天气不好，但这里的许多人仍然情绪高涨。" },
      { en: "I don't think my brother Peter is enjoying the experience very much, so I'm encouraging him.", cn: "我觉得我弟弟彼得并不太享受这次经历，所以我在鼓励他。" },
      { en: "Helen 10:36 1 May", cn: "海伦 10:36  5 月 1 日" },
      { en: "The sun is shining through the clouds!", cn: "太阳正透过云层照耀！" },
      { en: "It's a lovely sight.", cn: "这景色真美。" },
      { en: "I'm so glad we're here at Bright Peak.", cn: "我真高兴我们来到了光明顶。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Rain or Shine</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>We're here at Mount Huangshan!</b><br>We're = We are；here at + 地点，表示“现在就在……”。</li>
          <li><b>The clouds look amazing.</b><br>look 是系动词，后接形容词 amazing 作表语。</li>
          <li><b>It feels like a magical place.</b><br>feel like 表示“感觉像……”；magical 作定语修饰 place。</li>
          <li><b>The trees and rocks look like a part of a painting.</b><br>look like 表示“看起来像……”；a part of 表示“……的一部分”。</li>
          <li><b>We're at a rest area now.</b><br>at + 地点表示“在……”；now 表示“现在”。</li>
          <li><b>Climbing is hard, but we're making good progress.</b><br>动名词 Climbing 作主语；but 表示转折；make progress 是固定搭配。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Although the weather is bad, many people here are still in high spirits.</b><br>although 引导让步状语从句；in high spirits 表示“情绪高涨”。</li>
          <li><b>I don't think my brother Peter is enjoying the experience very much, so I'm encouraging him.</b><br>I don't think ... 是否定前移结构，否定的是宾语从句；so 表示结果。</li>
          <li><b>The sun is shining through the clouds!</b><br>现在进行时表示正在发生；shine through 表示“透过……照耀”。</li>
          <li><b>It's a lovely sight.</b><br>It's + 形容词 + 名词，用于描述景象；sight 表示“景象”。</li>
          <li><b>I'm so glad we're here at Bright Peak.</b><br>be glad + 从句表示“很高兴……”；so 修饰 glad 表示程度。</li>
          <li><b>still in high spirits</b><br>still 表示“仍然”；in high spirits 是固定短语，意为“情绪高涨”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Today I'm visiting Mount Huangshan with my family.</b><br>现在进行时表示正在进行的动作；with my family 表示“和家人一起”。</li>
          <li><b>I'm not really enjoying the experience.</b><br>现在进行时的否定式；really 修饰动词，表示“真的”。</li>
          <li><b>Everything looks grey, and you can't see much because of the heavy fog.</b><br>look 是系动词；can't see much 表示“看不到多少东西”；because of + 名词短语。</li>
          <li><b>The ground is very wet, so we have to climb slowly.</b><br>so 表示结果；have to do sth. 表示“不得不做某事”；slowly 修饰 climb。</li>
          <li><b>Climbing is tiring!</b><br>动名词 Climbing 作主语；tiring 表示“令人疲倦的”，修饰事物。</li>
          <li><b>My shoes are all wet and dirty too.</b><br>all 修饰表语；and 连接两个并列形容词；too 放句末表示“也”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>There are many other tourists at this rest area, but they don't seem tired at all.</b><br>There are + 复数名词；seem + 形容词表示“看起来……”；not ... at all 表示“一点也不”。</li>
          <li><b>Instead, they're talking and laughing!</b><br>Instead 作连接副词，表示“相反、反而”；现在进行时描述正在发生的动作。</li>
          <li><b>My sister Helen is also in high spirits.</b><br>in high spirits 是固定短语；also 放在 be 动词之后。</li>
          <li><b>We're here at Bright Peak.</b><br>We're = We are；here at + 地点。</li>
          <li><b>Mount Huangshan is beautiful in the sunlight.</b><br>in the sunlight 表示“在阳光下”；形容词 beautiful 作表语。</li>
          <li><b>I'm tired and hungry, but it feels good to be at the top!</b><br>but 表示转折；it feels good to do sth. 句型，it 是形式主语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Do you know how weather affects our lives?</b><br>Do you know + 宾语从句；宾语从句用陈述语序 how weather affects our lives。</li>
          <li><b>Well, it affects where we go, what we do, and what we wear.</b><br>where / what 引导的宾语从句并列作 affects 的宾语。</li>
          <li><b>And it also affects how we feel and behave.</b><br>how 引导的宾语从句；also 表示“也、还”。</li>
          <li><b>It is a big part of our lives!</b><br>a part of 表示“……的一部分”；It 指代天气的影响。</li>
          <li><b>We often use weather language to describe how we feel.</b><br>use sth. to do sth. 用某物做某事；how we feel 是宾语从句。</li>
          <li><b>For example, if we are feeling ill, we say we are "under the weather".</b><br>if 引导条件状语从句；under the weather 是习语，意为“身体不舒服”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>If we are feeling stressed and busy, we can say that we are "snowed under".</b><br>if 引导条件状语从句；say + that 宾语从句；snowed under 是习语，意为“忙得不可开交”。</li>
          <li><b>We use "bad" weather (rainy, stormy, etc.) to describe a bad mood, and "good" weather (sunny, warm, etc.) to describe a good mood.</b><br>use ... to describe ... 结构；and 连接两个并列成分；etc. 表示“等等”。</li>
          <li><b>The weather can even change the way we feel!</b><br>the way we feel 表示“我们的感受方式”，way 后省略了 in which。</li>
          <li><b>For example, sunlight helps our body to produce vitamin D.</b><br>help sb./sth. (to) do sth. 帮助……做某事。</li>
          <li><b>But some parts of the world get less sunlight in winter, so people can feel unusually sad then.</b><br>get + 名词表示“获得”；so 表示结果；unusually 修饰形容词 sad。</li>
          <li><b>However, when it is hot and sunny, some people may get angry easily too!</b><br>however 作连接副词表示转折；when 引导时间状语从句；get angry 表示“生气”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>It is very important to go outside once in a while, whatever the weather, rain or shine!</b><br>It is + 形容词 + to do sth. 句型；whatever 引导让步状语从句；rain or shine 是习语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>Mount Huangshan 黄山</li>
          <li>look amazing 看起来令人惊叹</li>
          <li>feel like 感觉像</li>
          <li>a part of a painting 画的一部分</li>
          <li>a rest area 休息区</li>
          <li>make good progress 取得很大进步</li>
          <li>in high spirits 情绪高涨</li>
          <li>enjoy the experience 享受这次经历</li>
          <li>encourage him 鼓励他</li>
          <li>shine through the clouds 透过云层照耀</li>
          <li>a lovely sight 美丽的景象</li>
          <li>at Bright Peak 在光明顶</li>
          <li>with my family 和我的家人一起</li>
          <li>not really 并不真正</li>
          <li>look grey 看起来灰暗</li>
          <li>because of 因为</li>
          <li>the heavy fog 大雾</li>
          <li>climb slowly 慢慢爬</li>
          <li>all wet and dirty 又湿又脏</li>
          <li>not ... at all 一点也不</li>
          <li>talk and laugh 说说笑笑</li>
          <li>in high spirits 情绪高涨</li>
          <li>at the top 在山顶</li>
          <li>feel good 感觉很好</li>
          <li>describe how we feel 描述我们的感受</li>
          <li>under the weather 身体不舒服</li>
          <li>snowed under 忙得不可开交</li>
          <li>a bad mood 坏心情</li>
          <li>a good mood 好心情</li>
          <li>produce vitamin D 产生维生素 D</li>
          <li>improve our mood 改善我们的心情</li>
          <li>less sunlight 更少的阳光</li>
          <li>feel unusually sad 感到异常难过</li>
          <li>get angry easily 容易生气</li>
          <li>spend less time outside 在户外待的时间更少</li>
          <li>spend too much time inside 在室内待的时间太多</li>
          <li>once in a while 偶尔</li>
          <li>rain or shine 风雨无阻</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Rain or Shine · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section B 1b · Helen's Posts: At Mount Huangshan",
          sentences: [
            { en: "Helen 7:22 1 May", cn: "海伦 7:22  5 月 1 日" },
            { en: "We're here at Mount Huangshan!", cn: "我们到黄山啦！" },
            { en: "The clouds look amazing.", cn: "云朵看起来令人惊叹。" },
            { en: "It feels like a magical place.", cn: "感觉像是一个神奇的地方。" },
            { en: "The trees and rocks look like a part of a painting.", cn: "树木和岩石看起来像画的一部分。" },
            { en: "Helen 9:18 1 May", cn: "海伦 9:18  5 月 1 日" },
            { en: "We're at a rest area now.", cn: "我们现在在一个休息区。" },
            { en: "Climbing is hard, but we're making good progress.", cn: "爬山很辛苦，但我们进展不错。" },
            { en: "Although the weather is bad, many people here are still in high spirits.", cn: "虽然天气不好，但这里的许多人仍然情绪高涨。" },
            { en: "I don't think my brother Peter is enjoying the experience very much, so I'm encouraging him.", cn: "我觉得我弟弟彼得并不太享受这次经历，所以我在鼓励他。" },
            { en: "Helen 10:36 1 May", cn: "海伦 10:36  5 月 1 日" },
            { en: "The sun is shining through the clouds!", cn: "太阳正透过云层照耀！" },
            { en: "It's a lovely sight.", cn: "这景色真美。" },
            { en: "I'm so glad we're here at Bright Peak.", cn: "我真高兴我们来到了光明顶。" },
          ]
        },
        {
          heading: "Section B 1b · Peter's Posts: Up Mount Huangshan",
          sentences: [
            { en: "Peter 6:35 1 May", cn: "彼得 6:35  5 月 1 日" },
            { en: "Today I'm visiting Mount Huangshan with my family.", cn: "今天我和家人一起游览黄山。" },
            { en: "I'm not really enjoying the experience.", cn: "我并不太享受这次经历。" },
            { en: "Everything looks grey, and you can't see much because of the heavy fog.", cn: "一切看起来都是灰蒙蒙的，因为大雾，你看不到多少东西。" },
            { en: "The ground is very wet, so we have to climb slowly.", cn: "地面很湿，所以我们不得不慢慢爬。" },
            { en: "Peter 9:15 1 May", cn: "彼得 9:15  5 月 1 日" },
            { en: "Climbing is tiring!", cn: "爬山真累人！" },
            { en: "My shoes are all wet and dirty too.", cn: "我的鞋子也全都又湿又脏。" },
            { en: "There are many other tourists at this rest area, but they don't seem tired at all.", cn: "这个休息区还有很多其他游客，但他们看起来一点也不累。" },
            { en: "Instead, they're talking and laughing!", cn: "相反，他们正说说笑笑！" },
            { en: "My sister Helen is also in high spirits.", cn: "我姐姐海伦也情绪高涨。" },
            { en: "Peter 10:40 1 May", cn: "彼得 10:40  5 月 1 日" },
            { en: "We're here at Bright Peak.", cn: "我们到光明顶了。" },
            { en: "Mount Huangshan is beautiful in the sunlight.", cn: "阳光下的黄山很美。" },
            { en: "I'm tired and hungry, but it feels good to be at the top!", cn: "我又累又饿，但站在山顶的感觉真好！" },
          ]
        },
        {
          heading: "Reading Plus · Weather and Mood",
          sentences: [
            { en: "Weather and Mood", cn: "天气与心情" },
            { en: "Do you know how weather affects our lives?", cn: "你知道天气如何影响我们的生活吗？" },
            { en: "Well, it affects where we go, what we do, and what we wear.", cn: "嗯，它影响我们去哪里、做什么、穿什么。" },
            { en: "And it also affects how we feel and behave.", cn: "它还影响我们的感受和行为。" },
            { en: "It is a big part of our lives!", cn: "它是我们生活中很重要的一部分！" },
            { en: "We often use weather language to describe how we feel.", cn: "我们经常用天气语言来描述我们的感受。" },
            { en: "For example, if we are feeling ill, we say we are \"under the weather\".", cn: "例如，如果我们生病了，我们会说自己 under the weather（身体不舒服）。" },
            { en: "If we are feeling stressed and busy, we can say that we are \"snowed under\".", cn: "如果我们感到压力大、很忙，我们可以说自己 snowed under（忙得不可开交）。" },
            { en: "We use \"bad\" weather (rainy, stormy, etc.) to describe a bad mood, and \"good\" weather (sunny, warm, etc.) to describe a good mood.", cn: "我们用“坏”天气（如雨天、暴风雨等）来描述坏心情，用“好”天气（如晴天、温暖等）来描述好心情。" },
            { en: "And that is not all.", cn: "还不止这些。" },
            { en: "The weather can even change the way we feel!", cn: "天气甚至能改变我们的感受！" },
            { en: "For example, sunlight helps our body to produce vitamin D.", cn: "例如，阳光帮助我们的身体产生维生素 D。" },
            { en: "This vitamin can improve our mood.", cn: "这种维生素能改善我们的心情。" },
            { en: "But some parts of the world get less sunlight in winter, so people can feel unusually sad then.", cn: "但世界上有些地方冬天阳光较少，所以那时人们会感到异常难过。" },
            { en: "However, when it is hot and sunny, some people may get angry easily too!", cn: "然而，天气炎热晴朗时，有些人也容易生气！" },
            { en: "Scientists are still studying how the weather changes the way people feel and behave.", cn: "科学家们仍在研究天气如何改变人们的感受和行为。" },
            { en: "These days, many of us spend less time outside than in the past.", cn: "如今，我们中许多人待在外面的时间比过去少了。" },
            { en: "Getting no fresh air or sunlight and spending too much time inside can make us feel down.", cn: "呼吸不到新鲜空气、晒不到阳光，在室内待太久，会让我们情绪低落。" },
            { en: "It is very important to go outside once in a while, whatever the weather, rain or shine!", cn: "偶尔到户外去非常重要，无论天气如何，风雨无阻！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What time does Helen first post about Mount Huangshan?",
        options: ["6:35.", "7:22.", "9:18.", "10:36."],
        answer: 1,
        explain: "原文时间行：Helen 7:22 1 May，且第一条帖子是 We're here at Mount Huangshan! 可知 Helen 在 7:22 第一次发帖。"
      },
      {
        type: "choice",
        question: "How does Peter feel at 6:35?",
        options: ["He is happy and excited.", "He enjoys the experience very much.", "He is not really enjoying the experience.", "He is tired but feels good."],
        answer: 2,
        explain: "原文：I'm not really enjoying the experience. 可知 Peter 在 6:35 并不太享受这次经历。"
      },
      {
        type: "choice",
        question: "What can sunlight help our body produce?",
        options: ["Vitamin A.", "Vitamin B.", "Vitamin C.", "Vitamin D."],
        answer: 3,
        explain: "原文：For example, sunlight helps our body to produce vitamin D. 可知阳光帮助身体产生维生素 D。"
      },
      {
        type: "choice",
        question: "Where is Helen at 9:18?",
        options: ["At a rest area.", "At Bright Peak.", "At the top of the mountain.", "At home."],
        answer: 0,
        explain: "原文：We're at a rest area now.（Helen 9:18）可知 9:18 时 Helen 在休息区。"
      },
      {
        type: "choice",
        question: "How does Peter feel at 10:40?",
        options: ["He is hungry but sad.", "He is tired and hungry, but it feels good to be at the top.", "He is tired and cold.", "He is happy and full."],
        answer: 1,
        explain: "原文：I'm tired and hungry, but it feels good to be at the top! 可知 Peter 又累又饿，但在山顶感觉很好。"
      },
      {
        type: "choice",
        question: "If we are feeling stressed and busy, what can we say?",
        options: ["We are under the weather.", "We are in a good mood.", "We are snowed under.", "We are rain or shine."],
        answer: 2,
        explain: "原文：If we are feeling stressed and busy, we can say that we are \"snowed under\". 可知压力大、忙碌时说 snowed under。"
      },
      {
        type: "choice",
        question: "What is the main idea of the text Weather and Mood?",
        options: ["How to cook healthy food.", "Why it rains a lot in winter.", "Different kinds of weather.", "How weather affects our lives and feelings."],
        answer: 3,
        explain: "原文：Do you know how weather affects our lives? ... And it also affects how we feel and behave. 可知文章主要讲天气如何影响我们的生活与感受。"
      },
      {
        type: "choice",
        question: "What does Helen think about the trees and rocks?",
        options: ["They look like a part of a painting.", "They are grey and hard to see.", "They are wet and dirty.", "They look like the clouds."],
        answer: 0,
        explain: "原文：The trees and rocks look like a part of a painting. 可知 Helen 觉得树木和岩石像画的一部分。"
      },
    ]
  },
  {
    id: 7,
    title: "Unit 7 A Day to Remember",
    status: "ready",
    writing: {
          patterns: [
        { en: "Last ___, something unforgettable happened to me.", cn: "上个___，我身上发生了一件难忘的事。" },
        { en: "In the morning, I ___.", cn: "早上，我___。" },
        { en: "Suddenly, ___ happened, which surprised everyone.", cn: "突然，发生了___，这让所有人都很惊讶。" },
        { en: "At that moment, I felt extremely ___.", cn: "那一刻，我感到极其___。" },
        { en: "After that, we decided to ___.", cn: "在那之后，我们决定___。" },
        { en: "It was the first time that I had ever ___.", cn: "这是我第一次___。" },
        { en: "Although it was ___, I still enjoyed every minute of it.", cn: "尽管那天___，我仍然享受了每一分钟。" },
        { en: "I will never forget this special day because ___.", cn: "我永远不会忘记这个特别的日子，因为___。" }
          ],
          groupA: [
        {
          title: "The Day I Won the Speech Contest",
          text: "Last Friday, something unforgettable happened to me that I will remember for a long time. In the morning, I was so nervous about the school speech contest that I could barely eat my breakfast. When it was finally my turn to speak, my hands were shaking, but I took a deep breath and reminded myself how much I had practised. Suddenly, halfway through my speech, I forgot the next line completely, which surprised everyone in the hall, including myself. Instead of panicking, I paused, smiled and continued speaking in my own words, which actually made my speech sound more natural. At that moment, I felt extremely nervous yet strangely confident at the same time. After I finished, the audience clapped loudly, and I later learned that I had won first prize. It was the first time that I had ever won a contest in front of so many people. Although the experience was stressful, I still enjoyed every minute of it, because it taught me that mistakes do not always ruin success.",
          cn: "上周五，我身上发生了一件我会记很久的难忘的事。早上，我因为紧张学校的演讲比赛，几乎吃不下早餐。终于轮到我上台演讲时，我的手在发抖，但我深吸一口气，提醒自己已经练习了很久。突然，在演讲进行到一半时，我完全忘了下一句，这让全场所有人，包括我自己，都大吃一惊。我没有惊慌失措，而是停顿了一下，微笑着用自己的话继续讲下去，这反而让我的演讲听起来更自然。那一刻，我感到极度紧张，却又出奇地自信。讲完之后，观众热烈鼓掌，后来我才知道自己获得了第一名。这是我第一次在这么多人面前赢得比赛。尽管这次经历充满压力，我仍然享受了其中的每一分钟，因为它让我明白了失误并不总是会毁掉成功。",
          html: "<p>Last Friday, something unforgettable happened to me that I will remember for a long time. In the morning, I was so nervous about the school speech contest that I could barely eat my breakfast. When it was finally my turn to speak, my hands were shaking, but I took a deep breath and reminded myself how much I had practised. <mark data-n=\"1\">Suddenly, halfway through my speech, I forgot the next line completely, which surprised everyone in the hall, including myself.</mark> <mark data-n=\"2\">Instead of panicking, I paused, smiled and continued speaking in my own words, which actually made my speech sound more natural.</mark> At that moment, I felt extremely nervous yet strangely confident at the same time. After I finished, the audience clapped loudly, and I later learned that I had won first prize. <mark data-n=\"3\">It was the first time that I had ever won a contest in front of so many people.</mark> Although the experience was stressful, I still enjoyed every minute of it, because it taught me that mistakes do not always ruin success.</p>",
          notes: [
            { n: 1, text: "which引导非限制性定语从句，补充说明前面整件事带来的结果，让叙述更连贯。" },
            { n: 2, text: "instead of+动名词短语表选择，which再次引导非限制性定从，连用增强层次感。" },
            { n: 3, text: "It was the first time that+过去完成时是强调\"第一次经历\"的固定句型，提升语言的地道性。" }
          ]
        },
        {
          title: "A Day I Will Always Remember",
          text: "Among all the days in my life, there is one that stands out clearly in my memory: the day my grandmother came to live with us. Early that morning, my whole family cleaned the house together and prepared her favourite dishes, hoping to make her feel welcome. When her train finally arrived at noon, I ran to the station so fast that I almost tripped over my own feet. As soon as I saw her familiar smile, I could not stop myself from hugging her tightly. That evening, we all sat around the table, sharing old stories and laughing until it got dark outside. What made the day truly special was not the delicious food, but the warm feeling of the whole family being together again. Although it was just an ordinary Saturday for most people, for my family it became a day full of love and laughter. I will never forget this special day, because it reminded me how precious our time with family really is.",
          cn: "在我生命中所有的日子里，有一天在我记忆中格外清晰：那就是奶奶搬来和我们一起住的那一天。那天早上，全家人一起打扫房子，准备她最喜欢的菜，希望能让她感到受欢迎。当她的火车终于在中午到达时，我跑向车站的速度快得差点被自己的脚绊倒。我一看到她熟悉的笑容，就情不自禁地紧紧抱住了她。那天晚上，我们全家围坐在桌边，分享着往事，笑到外面天都黑了。这一天真正特别之处，不是美味的食物，而是全家人再次团聚的那种温暖感觉。虽然对大多数人来说那只是一个普通的周六，但对我家来说，那一天却充满了爱与欢笑。我永远不会忘记这个特别的日子，因为它让我明白了和家人在一起的时光是多么珍贵。",
          html: "<p>Among all the days in my life, there is one that stands out clearly in my memory: the day my grandmother came to live with us. Early that morning, my whole family cleaned the house together and prepared her favourite dishes, hoping to make her feel welcome. When her train finally arrived at noon, I ran to the station so fast that I almost tripped over my own feet. <mark data-n=\"1\">As soon as I saw her familiar smile, I could not stop myself from hugging her tightly.</mark> That evening, we all sat around the table, sharing old stories and laughing until it got dark outside. <mark data-n=\"2\">What made the day truly special was not the delicious food, but the warm feeling of the whole family being together again.</mark> <mark data-n=\"3\">Although it was just an ordinary Saturday for most people, for my family it became a day full of love and laughter.</mark> I will never forget this special day, because it reminded me how precious our time with family really is.</p>",
          notes: [
            { n: 1, text: "as soon as引导时间状语从句，表示\"一……就……\"，使动作衔接自然流畅。" },
            { n: 2, text: "what引导主语从句，句末用not...but...强调对比，突出情感的重点。" },
            { n: 3, text: "although引导让步状语从句，形成\"对别人平常，对我们特别\"的鲜明对比，增强感染力。" }
          ]
        }
          ],
          groupB: [
        {
          title: "The Day I Learned to Ride a Bike",
          en: "Last summer, my father decided to teach me how to ride a bike in the park near our home. At first, I kept losing my balance and fell down several times, which made me want to give up. However, my father patiently held the back of my bike and encouraged me to keep trying. After almost an hour of practice, I suddenly realized that he had let go of the bike, and I was riding all by myself! I was so excited that I shouted with joy and almost forgot to use the brake. From that day on, I have loved riding my bike every weekend. I will always remember that afternoon as the day I learned a new skill and felt truly proud of myself.",
          cn: "去年夏天，爸爸决定在我们家附近的公园教我骑自行车。一开始，我一直摇摇晃晃，摔倒了好几次，这让我想要放弃。然而，爸爸耐心地扶着我车子的后座，鼓励我继续尝试。练习了将近一个小时后，我突然意识到他早已松开了手，而我正独自骑着车！我兴奋极了，高兴地大喊起来，差点忘了刹车。从那天起，我每个周末都喜欢骑自行车。我会永远记得那个下午，那是我学会一项新技能、真正为自己感到骄傲的日子。"
        },
        {
          title: "An Unforgettable School Trip",
          en: "Two months ago, our class went on a school trip to a science museum, and it turned out to be a day I will never forget. We saw many amazing exhibits, including a huge model of the solar system and a real rocket engine. During the trip, I accidentally got separated from my group while looking at a dinosaur exhibit, and for a few minutes I felt quite worried. Luckily, my teacher found me near the entrance and we were soon reunited with the rest of the class. Although that moment was a little frightening, the rest of the day was full of fun and new discoveries. This trip taught me to always stay close to my group, and it remains one of the most exciting days of my school life.",
          cn: "两个月前，我们班去了一所科学博物馆进行校外活动，结果那成了我永远不会忘记的一天。我们看到了许多令人惊叹的展品，包括一个巨大的太阳系模型和一台真正的火箭发动机。旅行中，我在看恐龙展品时不小心和队伍走散了，有几分钟我感到非常担心。幸运的是，老师在入口附近找到了我，我们很快就和班里其他同学重新会合了。虽然那一刻有点吓人，但那天剩下的时间里充满了乐趣和新的发现。这次旅行教会了我要一直跟紧队伍，它仍然是我学校生活中最令人兴奋的日子之一。"
        }
          ]
    },
    vocab: [
      { word: "diary", pos: "n.", phonetic: "/ˈdaɪəɹi/", meaning: "日记", example: "", exampleCn: "" },
      { word: "trip", pos: "n.", phonetic: "/tɹɪp/", meaning: "旅行；旅行活动", example: "Today we went on a school trip to a farm!", exampleCn: "今天我们参加了学校组织的农场之旅！" },
      { word: "farm", pos: "n.", phonetic: "/fɑːɹm/", meaning: "农场", example: "Today we went on a school trip to a farm!", exampleCn: "今天我们参加了学校组织的农场之旅！" },
      { word: "explore", pos: "v.", phonetic: "/ɪkˈsplɔː/", meaning: "探索；参观", example: "In the morning, we explored the farm.", exampleCn: "上午，我们参观了农场。" },
      { word: "tent", pos: "n.", phonetic: "/tɛnt/", meaning: "棚；帐篷", example: "There were large tents with tomatoes, cucumbers and many other fruits and vegetables.", exampleCn: "那里有一个个大棚，里面种着西红柿、黄瓜和许多其他水果蔬菜。" },
      { word: "cucumber", pos: "n.", phonetic: "/ˈkjuːˌkʌmbə/", meaning: "黄瓜", example: "There were large tents with tomatoes, cucumbers and many other fruits and vegetables.", exampleCn: "那里有一个个大棚，里面种着西红柿、黄瓜和许多其他水果蔬菜。" },
      { word: "strawberry", pos: "n.", phonetic: "/ˈstɹɔːb(ə)ɹi/", meaning: "草莓", example: "First, we picked some strawberries.", exampleCn: "首先，我们摘了一些草莓。" },
      { word: "branch", pos: "n.", phonetic: "/bɹæntʃ/", meaning: "枝条", example: "In the afternoon, the farmer taught us how to cut branches and leaves from tomato plants.", exampleCn: "下午，农场主教我们如何修剪西红柿植株的枝叶。" },
      { word: "water", pos: "v.", phonetic: "/ˈwoːtə/", meaning: "浇水", example: "Finally, we watered the plants.", exampleCn: "最后，我们给植物浇了水。" },
      { word: "grain", pos: "n.", phonetic: "/ɡɹeɪn/", meaning: "谷物；粮食", example: "It made me think of the saying: \"Every grain comes from hard work.\"", exampleCn: "这让我想到那句谚语：“每一粒粮食都来自辛勤劳动。”" },
      { word: "eclipse", pos: "n.", phonetic: "/iˈklɪps/", meaning: "日食；月食", example: "There was a total solar eclipse in Wuhan!", exampleCn: "武汉出现了日全食！" },
      { word: "total", pos: "adj.", phonetic: "/ˈtəʊ.təl/", meaning: "完全的；全部的", example: "There was a total solar eclipse in Wuhan!", exampleCn: "武汉出现了日全食！" },
      { word: "solar", pos: "adj.", phonetic: "/ˈsəʊlə/", meaning: "太阳的", example: "There was a total solar eclipse in Wuhan!", exampleCn: "武汉出现了日全食！" },
      { word: "gather", pos: "v.", phonetic: "/ˈɡæðə/", meaning: "聚集", example: "Lots of people gathered there to watch too.", exampleCn: "许多人也聚集在那里观看。" },
      { word: "gasp", pos: "v.", phonetic: "/ɡɑːsp/", meaning: "惊叹；倒吸一口气", example: "The crowd gasped and cheered.", exampleCn: "人群惊叹欢呼。" },
      { word: "cheer", pos: "v.", phonetic: "/t͡ʃɪə(ɹ)/", meaning: "欢呼", example: "The crowd gasped and cheered.", exampleCn: "人群惊叹欢呼。" },
      { word: "astronomer", pos: "n.", phonetic: "/ə.ˈstɹɑ.nə.mɚ/", meaning: "天文学家", example: "In the afternoon, I spent hours reading about astronomers, eclipses, and how the planets move in our solar system.", exampleCn: "下午，我花了好几个小时阅读关于天文学家、日食以及行星如何在我们太阳系中运行的知识。" },
      { word: "astronaut", pos: "n.", phonetic: "/ˈæstɹəˌnɒt/", meaning: "宇航员", example: "I also watched some videos with famous Chinese astronauts.", exampleCn: "我还看了一些中国著名宇航员的视频。" },
      { word: "universe", pos: "n.", phonetic: "/ˈjuːnɪˌvɜːs/", meaning: "宇宙", example: "The universe is simply amazing!", exampleCn: "宇宙真是太神奇了！" },
    ],
    sentences: [
      { en: "Friday, 30 May", cn: "5 月 30 日，星期五" },
      { en: "Today we went on a school trip to a farm!", cn: "今天我们参加了学校组织的农场之旅！" },
      { en: "It was tiring but great fun!", cn: "虽然很累，但非常有趣！" },
      { en: "In the morning, we explored the farm.", cn: "上午，我们参观了农场。" },
      { en: "There were large tents with tomatoes, cucumbers and many other fruits and vegetables.", cn: "那里有一个个大棚，里面种着西红柿、黄瓜和许多其他水果蔬菜。" },
      { en: "The farmer told us about how these fruits and vegetables go from the fields to our tables.", cn: "农场主给我们讲了这些果蔬如何从田间来到我们的餐桌。" },
      { en: "I was very interested because I usually only see them in the supermarket.", cn: "我很感兴趣，因为我通常只在超市里见到它们。" },
      { en: "Then we got straight to work!", cn: "然后我们就直接开始干活了！" },
      { en: "First, we picked some strawberries.", cn: "首先，我们摘了一些草莓。" },
      { en: "The work seemed easy, but it took time to get it right.", cn: "这活儿看起来简单，但要做好需要花时间。" },
      { en: "Slowly, we filled many baskets.", cn: "慢慢地，我们装满了许多篮子。" },
      { en: "In the afternoon, the farmer taught us how to cut branches and leaves from tomato plants.", cn: "下午，农场主教我们如何修剪西红柿植株的枝叶。" },
      { en: "This helps them to grow more fruit.", cn: "这样能帮助它们结出更多的果实。" },
      { en: "Finally, we watered the plants.", cn: "最后，我们给植物浇了水。" },
      { en: "Plants need so much work!", cn: "种植物需要干好多活儿！" },
      { en: "It was tiring, but I enjoyed working with my hands.", cn: "虽然很累，但我喜欢动手干活。" },
      { en: "One thing I learnt today: Farming isn't easy!", cn: "今天我明白了一件事：务农并不容易！" },
      { en: "It made me think of the saying: \"Every grain comes from hard work.\"", cn: "这让我想到那句谚语：“每一粒粮食都来自辛勤劳动。”" },
      { en: "The farmer let us take some vegetables home.", cn: "农场主让我们带了一些蔬菜回家。" },
      { en: "My mum cooked some for dinner, and they were fresh and delicious!", cn: "我妈妈做了一些当晚餐，它们又新鲜又美味！" },
      { en: "They certainly taste better when you work for them!", cn: "自己付出劳动后，它们尝起来当然更好吃！" },
      { en: "Today was really a day to remember.", cn: "今天真是难忘的一天。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>A Day to Remember</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Today we went on a school trip to a farm!</b><br>一般过去时：go 的过去式是 went；go on a school trip 表示“参加学校旅行”。</li>
          <li><b>It was tiring but great fun!</b><br>but 连接两个并列成分；fun 是不可数名词。</li>
          <li><b>In the morning, we explored the farm.</b><br>in the morning 表示“在上午”；explore 的过去式是 explored。</li>
          <li><b>There were large tents with tomatoes, cucumbers and many other fruits and vegetables.</b><br>There be 句型的过去式 There were；and 连接并列名词。</li>
          <li><b>The farmer told us about how these fruits and vegetables go from the fields to our tables.</b><br>tell sb. about sth. 告诉某人关于某事；how 引导宾语从句。</li>
          <li><b>I was very interested because I usually only see them in the supermarket.</b><br>be interested 表示“感兴趣”；because 引导原因状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>First, we picked some strawberries.</b><br>first 表示顺序；pick 的过去式是 picked。</li>
          <li><b>The work seemed easy, but it took time to get it right.</b><br>seem + 形容词；It takes time to do sth. 表示“做某事需要时间”。</li>
          <li><b>In the afternoon, the farmer taught us how to cut branches and leaves from tomato plants.</b><br>teach sb. how to do sth. 教某人如何做某事；teach 的过去式是 taught。</li>
          <li><b>This helps them to grow more fruit.</b><br>help sb. (to) do sth. 帮助某人做某事。</li>
          <li><b>Finally, we watered the plants.</b><br>finally 表示顺序；water 作动词表示“浇水”。</li>
          <li><b>It was tiring, but I enjoyed working with my hands.</b><br>enjoy doing sth. 喜欢做某事；but 表转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>One thing I learnt today: Farming isn't easy!</b><br>learn 的过去式是 learnt；One thing I learnt today 用于点题。</li>
          <li><b>It made me think of the saying: "Every grain comes from hard work."</b><br>make sb. do sth. 使某人做某事；think of 表示“想到”。</li>
          <li><b>My mum cooked some for dinner, and they were fresh and delicious!</b><br>and 连接两个并列分句；they 指代蔬菜。</li>
          <li><b>Today was an amazing day.</b><br>一般过去时：主语 + was + 形容词。</li>
          <li><b>There was a total solar eclipse in Wuhan!</b><br>There be 句型的过去式 There was + 单数名词。</li>
          <li><b>I woke up early because I couldn't wait to see it!</b><br>wake up 的过去式是 woke up；can't wait to do sth. 表示“迫不及待做某事”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>My friends and I went down to the Yangtze River to find a good place to watch it.</b><br>go 的过去式是 went；to find 表示目的。</li>
          <li><b>We took cameras, chairs, food and drink, and special glasses so we could look at it.</b><br>take 的过去式是 took；so 引导目的状语从句；could 是 can 的过去式。</li>
          <li><b>Lots of people gathered there to watch too.</b><br>lots of + 可数名词复数；gather 的过去式是 gathered。</li>
          <li><b>Slowly, the moon moved in front of the sun.</b><br>副词 slowly 修饰整个句子；move 的过去式是 moved。</li>
          <li><b>It looked like someone hit a hole in the sun!</b><br>look like 表示“看起来像”；hit 的过去式仍为 hit。</li>
          <li><b>It got darker and darker as the moon slowly covered the sun.</b><br>get + 比较级 and 比较级 表示“越来越……”；as 引导时间状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>At 9:26 a.m., the moon completely covered the sun.</b><br>at + 具体时刻；completely 修饰动词 covered。</li>
          <li><b>The light of the sun made a ring of light around the moon.</b><br>make 的过去式是 made；a ring of light 表示“一圈光”。</li>
          <li><b>The total eclipse lasted for over five minutes!</b><br>last for + 时间段表示“持续……”。</li>
          <li><b>I was really inspired by the eclipse this morning.</b><br>be inspired by 表示“受到……的启发/震撼”。</li>
          <li><b>In the afternoon, I spent hours reading about astronomers, eclipses, and how the planets move in our solar system.</b><br>spend + 时间 + doing sth. 表示“花时间做某事”；how 引导宾语从句。</li>
          <li><b>I want to become an astronomer or an astronaut someday too.</b><br>want to do sth. 想要做某事；or 连接两个并列名词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>go on a school trip 参加学校旅行</li>
          <li>in the morning 在上午</li>
          <li>many other 许多其他的</li>
          <li>from the fields to our tables 从田间到餐桌</li>
          <li>get straight to work 直接开始干活</li>
          <li>take time to do sth. 花时间做某事</li>
          <li>cut branches and leaves 修剪枝叶</li>
          <li>grow more fruit 结出更多果实</li>
          <li>water the plants 给植物浇水</li>
          <li>work with my hands 动手干活</li>
          <li>think of the saying 想到那句谚语</li>
          <li>every grain comes from hard work 每一粒粮食都来自辛勤劳动</li>
          <li>take sth. home 把某物带回家</li>
          <li>a day to remember 难忘的一天</li>
          <li>a total solar eclipse 日全食</li>
          <li>wake up early 早早醒来</li>
          <li>can't wait to do sth. 迫不及待做某事</li>
          <li>go down to the river 到河边去</li>
          <li>find a good place 找个好位置</li>
          <li>special glasses 专门的眼镜</li>
          <li>lots of people 许多人</li>
          <li>move in front of 移动到……前面</li>
          <li>get darker and darker 变得越来越暗</li>
          <li>a ring of light 一圈光环</li>
          <li>last for over five minutes 持续五分多钟</li>
          <li>get brighter 变亮</li>
          <li>spend hours doing sth. 花数小时做某事</li>
          <li>the sky is the limit 天空才是极限（前途无量）</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "A Day to Remember · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section B 1b · Sam's Diary",
          sentences: [
            { en: "Friday, 30 May", cn: "5 月 30 日，星期五" },
            { en: "Today we went on a school trip to a farm!", cn: "今天我们参加了学校组织的农场之旅！" },
            { en: "It was tiring but great fun!", cn: "虽然很累，但非常有趣！" },
            { en: "In the morning, we explored the farm.", cn: "上午，我们参观了农场。" },
            { en: "There were large tents with tomatoes, cucumbers and many other fruits and vegetables.", cn: "那里有一个个大棚，里面种着西红柿、黄瓜和许多其他水果蔬菜。" },
            { en: "The farmer told us about how these fruits and vegetables go from the fields to our tables.", cn: "农场主给我们讲了这些果蔬如何从田间来到我们的餐桌。" },
            { en: "I was very interested because I usually only see them in the supermarket.", cn: "我很感兴趣，因为我通常只在超市里见到它们。" },
            { en: "Then we got straight to work!", cn: "然后我们就直接开始干活了！" },
            { en: "First, we picked some strawberries.", cn: "首先，我们摘了一些草莓。" },
            { en: "The work seemed easy, but it took time to get it right.", cn: "这活儿看起来简单，但要做好需要花时间。" },
            { en: "Slowly, we filled many baskets.", cn: "慢慢地，我们装满了许多篮子。" },
            { en: "In the afternoon, the farmer taught us how to cut branches and leaves from tomato plants.", cn: "下午，农场主教我们如何修剪西红柿植株的枝叶。" },
            { en: "This helps them to grow more fruit.", cn: "这样能帮助它们结出更多的果实。" },
            { en: "Finally, we watered the plants.", cn: "最后，我们给植物浇了水。" },
            { en: "Plants need so much work!", cn: "种植物需要干好多活儿！" },
            { en: "It was tiring, but I enjoyed working with my hands.", cn: "虽然很累，但我喜欢动手干活。" },
            { en: "One thing I learnt today: Farming isn't easy!", cn: "今天我明白了一件事：务农并不容易！" },
            { en: "It made me think of the saying: \"Every grain comes from hard work.\"", cn: "这让我想到那句谚语：“每一粒粮食都来自辛勤劳动。”" },
            { en: "The farmer let us take some vegetables home.", cn: "农场主让我们带了一些蔬菜回家。" },
            { en: "My mum cooked some for dinner, and they were fresh and delicious!", cn: "我妈妈做了一些当晚餐，它们又新鲜又美味！" },
            { en: "They certainly taste better when you work for them!", cn: "自己付出劳动后，它们尝起来当然更好吃！" },
            { en: "Today was really a day to remember.", cn: "今天真是难忘的一天。" },
          ]
        },
        {
          heading: "Reading Plus · Lisa's Diary",
          sentences: [
            { en: "Wednesday, 22 July", cn: "7 月 22 日，星期三" },
            { en: "Today was an amazing day.", cn: "今天真是奇妙的一天。" },
            { en: "There was a total solar eclipse in Wuhan!", cn: "武汉出现了日全食！" },
            { en: "I woke up early because I couldn't wait to see it!", cn: "我早早醒来，因为我迫不及待地想看日全食！" },
            { en: "My friends and I went down to the Yangtze River to find a good place to watch it.", cn: "我和朋友们来到长江边，找一个好位置观看。" },
            { en: "We took cameras, chairs, food and drink, and special glasses so we could look at it.", cn: "我们带上相机、椅子、食物和饮料，还有专门的眼镜，以便观看。" },
            { en: "Lots of people gathered there to watch too.", cn: "许多人也聚集在那里观看。" },
            { en: "Slowly, the moon moved in front of the sun.", cn: "月亮慢慢地移到了太阳前面。" },
            { en: "It looked like someone hit a hole in the sun!", cn: "看起来就像有人在太阳上打了一个洞！" },
            { en: "It got darker and darker as the moon slowly covered the sun.", cn: "随着月亮慢慢遮住太阳，天变得越来越暗。" },
            { en: "At 9:26 a.m., the moon completely covered the sun.", cn: "上午 9:26，月亮完全遮住了太阳。" },
            { en: "The city went dark.", cn: "城市暗了下来。" },
            { en: "The crowd gasped and cheered.", cn: "人群惊叹欢呼。" },
            { en: "The light of the sun made a ring of light around the moon.", cn: "太阳的光在月亮周围形成了一圈光环。" },
            { en: "I took this photograph then.", cn: "我拍下了这张照片。" },
            { en: "The total eclipse lasted for over five minutes!", cn: "日全食持续了五分多钟！" },
            { en: "Then it passed and the sky started to get brighter again.", cn: "然后日全食结束了，天空又开始变亮。" },
            { en: "I was really inspired by the eclipse this morning.", cn: "今天上午，我被日全食深深震撼了。" },
            { en: "In the afternoon, I spent hours reading about astronomers, eclipses, and how the planets move in our solar system.", cn: "下午，我花了好几个小时阅读关于天文学家、日食以及行星如何在我们太阳系中运行的知识。" },
            { en: "The universe is simply amazing!", cn: "宇宙真是太神奇了！" },
            { en: "I also watched some videos with famous Chinese astronauts.", cn: "我还看了一些中国著名宇航员的视频。" },
            { en: "I want to become an astronomer or an astronaut someday too.", cn: "我希望有一天也能成为天文学家或宇航员。" },
            { en: "The sky is the limit!", cn: "天空才是极限（前途无量）！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Where did Sam go on the school trip?",
        options: ["To a zoo.", "To a farm.", "To a park.", "To a museum."],
        answer: 1,
        explain: "原文：Today we went on a school trip to a farm! 可知 Sam 参加的学校旅行去了农场。"
      },
      {
        type: "choice",
        question: "What did Sam and his classmates pick first?",
        options: ["Tomatoes.", "Cucumbers.", "Apples.", "Strawberries."],
        answer: 3,
        explain: "原文：First, we picked some strawberries. 可知他们首先摘的是草莓。"
      },
      {
        type: "choice",
        question: "What did the farmer teach them to do in the afternoon?",
        options: ["Cut branches and leaves from tomato plants.", "Pick strawberries.", "Water the plants.", "Cook vegetables."],
        answer: 0,
        explain: "原文：In the afternoon, the farmer taught us how to cut branches and leaves from tomato plants. 可知下午农场主教他们修剪西红柿植株的枝叶。"
      },
      {
        type: "choice",
        question: "Why did Sam think the vegetables tasted better?",
        options: ["Because they were from the supermarket.", "Because his mum cooked them.", "Because they worked for them.", "Because they were fresh."],
        answer: 2,
        explain: "原文：They certainly taste better when you work for them! 可知自己付出劳动后蔬菜尝起来更好吃。"
      },
      {
        type: "choice",
        question: "Where did Lisa and her friends watch the eclipse?",
        options: ["In a park.", "Down by the Yangtze River.", "At school.", "On a farm."],
        answer: 1,
        explain: "原文：My friends and I went down to the Yangtze River to find a good place to watch it. 可知他们在长江边观测日全食。"
      },
      {
        type: "choice",
        question: "What time did the moon completely cover the sun?",
        options: ["At 9:26 a.m.", "At 9:26 p.m.", "At 10:26 a.m.", "At 8:26 a.m."],
        answer: 0,
        explain: "原文：At 9:26 a.m., the moon completely covered the sun. 可知月亮在上午 9:26 完全遮住太阳。"
      },
      {
        type: "choice",
        question: "How long did the total eclipse last?",
        options: ["Over five hours.", "Over nine minutes.", "About two minutes.", "Over five minutes."],
        answer: 3,
        explain: "原文：The total eclipse lasted for over five minutes! 可知日全食持续了五分多钟。"
      },
      {
        type: "choice",
        question: "What does Lisa want to become someday?",
        options: ["A teacher.", "A farmer.", "An astronomer or an astronaut.", "A doctor."],
        answer: 2,
        explain: "原文：I want to become an astronomer or an astronaut someday too. 可知 Lisa 希望有一天成为天文学家或宇航员。"
      },
    ]
  },
  {
    id: 8,
    title: "Unit 8 Once upon a Time",
    status: "ready",
    writing: {
          patterns: [
        { en: "Once upon a time, there lived a ___ who ___.", cn: "从前，有一个___，他/她___。" },
        { en: "Every day, the ___ would ___.", cn: "每天，这个___都会___。" },
        { en: "One day, something surprising happened: ___.", cn: "有一天，发生了一件令人惊讶的事：___。" },
        { en: "The ___ decided to ___ in order to ___.", cn: "这个___决定___以便___。" },
        { en: "After a long journey, ___ finally ___.", cn: "经过长途旅行，___终于___。" },
        { en: "In the end, ___ learned that ___.", cn: "最后，___明白了___。" },
        { en: "From then on, ___ always ___.", cn: "从那以后，___总是___。" },
        { en: "And they all lived happily ever after.", cn: "从此他们过上了幸福的生活。" }
          ],
          groupA: [
        {
          title: "The Clever Rabbit and the Lazy Fox",
          text: "Once upon a time, there lived a clever little rabbit who loved to help other animals in the forest. Every day, the rabbit would walk through the woods, sharing fresh vegetables with anyone who was hungry. One day, something surprising happened: a lazy fox, who had never worked hard in his life, tried to trick the rabbit into giving him all his food for free. The rabbit, who had noticed the fox's tricky smile, decided to teach him a lesson instead of simply refusing him. She told the fox that if he helped her plant vegetables for a week, he could share the harvest with everyone in the forest. Reluctantly, the fox agreed, and after a long week of hard work, he finally understood how tiring but rewarding honest labour could be. In the end, the fox learned that laziness brings nothing but hunger, while kindness and effort bring true happiness. From then on, the fox always worked together with the other animals instead of trying to cheat them. And they all lived happily ever after in the peaceful forest.",
          cn: "从前，有一只聪明的小兔子，它喜欢帮助森林里的其他动物。每天，这只兔子都会走过树林，把新鲜的蔬菜分给任何饥饿的动物。有一天，发生了一件令人惊讶的事：一只从未努力工作过的懒狐狸，想骗这只兔子白白把所有食物都给它。兔子注意到了狐狸狡猾的笑容，决定给它一个教训，而不是直接拒绝它。她告诉狐狸，如果它能帮她种一个星期的菜，就可以和森林里的大家分享收获。狐狸不情愿地答应了，经过辛苦工作的一周后，它终于明白了诚实劳动虽然辛苦却很有价值。最后，狐狸明白了懒惰只会带来饥饿，而善良和努力才能带来真正的幸福。从那以后，狐狸总是和其他动物一起合作，而不再想着欺骗它们。从此他们都在这片宁静的森林里过上了幸福的生活。",
          html: "<p>Once upon a time, there lived a clever little rabbit who loved to help other animals in the forest. Every day, the rabbit would walk through the woods, sharing fresh vegetables with anyone who was hungry. <mark data-n=\"1\">One day, something surprising happened: a lazy fox, who had never worked hard in his life, tried to trick the rabbit into giving him all his food for free.</mark> <mark data-n=\"2\">The rabbit, who had noticed the fox's tricky smile, decided to teach him a lesson instead of simply refusing him.</mark> She told the fox that if he helped her plant vegetables for a week, he could share the harvest with everyone in the forest. Reluctantly, the fox agreed, and after a long week of hard work, he finally understood how tiring but rewarding honest labour could be. <mark data-n=\"3\">In the end, the fox learned that laziness brings nothing but hunger, while kindness and effort bring true happiness.</mark> From then on, the fox always worked together with the other animals instead of trying to cheat them. And they all lived happily ever after in the peaceful forest.</p>",
          notes: [
            { n: 1, text: "who引导非限制性定语从句修饰fox，trick sb. into doing sth.是固定搭配，表示\"骗某人做某事\"。" },
            { n: 2, text: "who引导非限制性定语从句，instead of+动名词短语表选择对比，使句子更紧凑。" },
            { n: 3, text: "that引导宾语从句，while引导对比状语从句，形成鲜明对照，深化故事寓意。" }
          ]
        },
        {
          title: "The Boy Who Loved the Stars",
          text: "Once upon a time, there lived a poor boy who loved nothing more than watching the stars every night from his small window. Every night, the boy would lie on his bed, dreaming about one day travelling far beyond his tiny village. One day, an old traveller, who happened to be passing through the village, noticed the boy staring at the sky and asked him why he looked so curious. The boy explained his dream, and the traveller, instead of laughing at him, gave him an old map that supposedly led to a hidden observatory in the mountains. After a long and difficult journey full of storms and lost paths, the boy finally reached the top of the mountain and saw the stars more clearly than he had ever imagined. In the end, the boy learned that dreams are worth chasing, no matter how impossible they may seem at first. From then on, he always encouraged other children in his village to look up at the sky and believe in their own dreams, and they all lived happily, inspired by his courage, ever after.",
          cn: "从前，有一个贫穷的男孩，他最喜欢的事莫过于每晚从自己的小窗口仰望星空。每天晚上，这个男孩都会躺在床上，梦想着有一天能去到自己小村庄以外遥远的地方。有一天，一位恰好路过村庄的老旅行者注意到男孩正盯着天空，便问他为什么看起来这么好奇。男孩说出了自己的梦想，这位旅行者没有嘲笑他，反而给了他一张据说能通往山中一座隐秘天文台的旧地图。经过一段充满风暴和迷路的艰难长途旅行，男孩终于到达了山顶，看到了比他想象中还要清晰的星空。最后，男孩明白了梦想是值得去追逐的，无论它一开始看起来多么不可能实现。从那以后，他总是鼓励村里的其他孩子仰望星空，相信自己的梦想，大家都因为他的勇气而受到鼓舞，从此过上了幸福的生活。",
          html: "<p>Once upon a time, there lived a poor boy who loved nothing more than watching the stars every night from his small window. Every night, the boy would lie on his bed, dreaming about one day travelling far beyond his tiny village. <mark data-n=\"1\">One day, an old traveller, who happened to be passing through the village, noticed the boy staring at the sky and asked him why he looked so curious.</mark> <mark data-n=\"2\">The boy explained his dream, and the traveller, instead of laughing at him, gave him an old map that supposedly led to a hidden observatory in the mountains.</mark> After a long and difficult journey full of storms and lost paths, the boy finally reached the top of the mountain and saw the stars more clearly than he had ever imagined. <mark data-n=\"3\">In the end, the boy learned that dreams are worth chasing, no matter how impossible they may seem at first.</mark> From then on, he always encouraged other children in his village to look up at the sky and believe in their own dreams, and they all lived happily, inspired by his courage, ever after.</p>",
          notes: [
            { n: 1, text: "who引导非限制性定语从句修饰traveller，why引导宾语从句嵌套其中，句式丰富。" },
            { n: 2, text: "instead of+动名词短语作插入语，that引导定语从句修饰map，使叙述更细致生动。" },
            { n: 3, text: "that引导宾语从句，no matter how引导让步状语从句，强调追梦精神的道理。" }
          ]
        }
          ],
          groupB: [
        {
          title: "The Ant and the Grasshopper",
          en: "Once upon a time, there lived an ant who worked hard all summer, collecting food for the cold winter ahead. Nearby lived a grasshopper who spent every day singing and playing instead of preparing for winter. The ant often warned the grasshopper that winter would come eventually, but the grasshopper only laughed and continued enjoying the sunshine. When winter finally arrived, the grasshopper had no food left and nearly froze from hunger and cold. Feeling sorry for him, the kind ant shared some of her food with the grasshopper and taught him how to plan ahead for the future. From then on, the grasshopper always worked hard during the warm months, remembering the lesson the ant had taught him.",
          cn: "从前，有一只蚂蚁整个夏天都在努力工作，为即将到来的寒冬储存食物。附近住着一只蚱蜢，它每天都在唱歌玩耍，而不是为冬天做准备。蚂蚁经常提醒蚱蜢冬天终将到来，但蚱蜢只是笑笑，继续享受着阳光。当冬天终于来临时，蚱蜢已经没有食物了，差点因为饥饿和寒冷而冻僵。善良的蚂蚁心生怜悯，把自己的一些食物分给了蚱蜢，并教会它如何为未来提前做好计划。从那以后，蚱蜢总是在温暖的月份里努力工作，牢记着蚂蚁教给它的教训。"
        },
        {
          title: "The Little Girl and the Magic Seed",
          en: "Once upon a time, a little girl found a strange seed lying beside a quiet river near her village. Curious about the seed, she decided to plant it in her small garden and water it every single day. After a few weeks, the seed grew into a magical tree that could grant one small wish to anyone who was truly kind-hearted. Many greedy people from nearby villages tried to steal the tree, but the magic always disappeared whenever someone selfish touched it. Only the little girl, who had cared for it patiently without expecting anything in return, was able to make her wish come true. In the end, she wished for enough food for every hungry family in her village, and her wish was granted at last.",
          cn: "从前，一个小女孩在村子附近一条安静的小河边发现了一颗奇怪的种子。她对这颗种子感到好奇，便决定把它种在自己的小花园里，每天都浇水。几周后，这颗种子长成了一棵神奇的树，它能为任何真正善良的人实现一个小小的愿望。附近村庄里许多贪婪的人都试图偷走这棵树，但每当有自私的人碰它时，魔法就会消失。只有这个耐心照顾它、不求回报的小女孩，才能让自己的愿望成真。最后，她许愿让村里每一个饥饿的家庭都能获得足够的食物，她的愿望终于实现了。"
        }
          ]
    },
    vocab: [
      { word: "emperor", pos: "n.", phonetic: "/ˈempɘɹɘ/", meaning: "皇帝", example: "Here's The Emperor's New Clothes by Hans Christian Andersen.", exampleCn: "这是汉斯·克里斯蒂安·安徒生的《皇帝的新装》。" },
      { word: "clothes", pos: "n.", phonetic: "/kləʊ(ð)z/", meaning: "衣服", example: "Here's The Emperor's New Clothes by Hans Christian Andersen.", exampleCn: "这是汉斯·克里斯蒂安·安徒生的《皇帝的新装》。" },
      { word: "lie", pos: "v.", phonetic: "/laɪ̯/", meaning: "说谎", example: "Two brothers came and lied to him, \"We can make wonderful clothes!\"", exampleCn: "两兄弟来了，对他说谎：“我们能做出奇妙的衣服！”" },
      { word: "clever", pos: "adj.", phonetic: "/ˈklɛvɚ/", meaning: "聪明的", example: "\"But only clever / smart people can see them!\"", exampleCn: "“但是只有聪明的人才能看见它们！”" },
      { word: "pretend", pos: "v.", phonetic: "/pɹɪˈtɛnd/", meaning: "假装", example: "They pretended to make the clothes.", exampleCn: "他们假装在制作衣服。" },
      { word: "official", pos: "n.", phonetic: "/əˈfɪʃəl/", meaning: "官员", example: "The emperor's officials couldn't see the clothes, but they said, \"What lovely clothes!\"", exampleCn: "皇帝的官员们看不见这些衣服，但他们说：“多么漂亮的衣服啊！”" },
      { word: "lovely", pos: "adj.", phonetic: "/ˈlʌvli/", meaning: "漂亮的；可爱的", example: "The emperor's officials couldn't see the clothes, but they said, \"What lovely clothes!\"", exampleCn: "皇帝的官员们看不见这些衣服，但他们说：“多么漂亮的衣服啊！”" },
      { word: "silly", pos: "adj.", phonetic: "/ˈsɪli/", meaning: "愚蠢的", example: "No one wanted to look silly.", exampleCn: "没有人想显得愚蠢。" },
      { word: "praise", pos: "v.", phonetic: "/pɹeɪz/", meaning: "称赞", example: "People in the street / city praised them.", exampleCn: "街上 / 城里的人们都称赞这些衣服。" },
      { word: "decide", pos: "v.", phonetic: "/dɪˈsaɪd/", meaning: "决定", example: "The emperor decided to show everyone his new clothes.", exampleCn: "皇帝决定给大家看他的新衣服。" },
      { word: "duckling", pos: "n.", phonetic: "/ˈdʌklɪŋ/", meaning: "小鸭子", example: "She had six little ducklings.", exampleCn: "她有六只小鸭子。" },
      { word: "ugly", pos: "adj.", phonetic: "/ˈʌɡli/", meaning: "丑陋的", example: "\"What an ugly duckling!\" the other ducklings said.", exampleCn: "“多丑的小鸭子啊！”其他小鸭子说。" },
      { word: "yellow", pos: "adj./n.", phonetic: "/jɛlə/", meaning: "黄色的；黄色", example: "Five of the ducklings were small and yellow, but the last duckling was big and grey.", exampleCn: "五只小鸭子又小又黄，但最后一只小鸭子又大又灰。" },
      { word: "grey", pos: "adj./n.", phonetic: "/ɡɹeɪ/", meaning: "灰色的；灰色", example: "Five of the ducklings were small and yellow, but the last duckling was big and grey.", exampleCn: "五只小鸭子又小又黄，但最后一只小鸭子又大又灰。" },
      { word: "river", pos: "n.", phonetic: "/ˈɹɪvə/", meaning: "河流", example: "At the river, the ugly duckling swam well, just like all the other ducklings.", exampleCn: "在河里，丑小鸭游得很好，就像其他小鸭子一样。" },
      { word: "laugh", pos: "v.", phonetic: "/laːf/", meaning: "笑；嘲笑", example: "They started / began laughing.", exampleCn: "他们开始大笑起来。" },
      { word: "search", pos: "v.", phonetic: "/sɜːt͡ʃ/", meaning: "寻找", example: "It made the poor duckling very sad, so he decided to search for a new home.", exampleCn: "这让可怜的丑小鸭非常伤心，于是它决定寻找一个新家。" },
      { word: "swan", pos: "n.", phonetic: "/swɒn/", meaning: "天鹅", example: "There, he saw three beautiful swans with long necks and white feathers.", exampleCn: "在那里，它看见三只长着长脖子、白色羽毛的美丽天鹅。" },
      { word: "feather", pos: "n.", phonetic: "/ˈfɛð.ə(ɹ)/", meaning: "羽毛", example: "There, he saw three beautiful swans with long necks and white feathers.", exampleCn: "在那里，它看见三只长着长脖子、白色羽毛的美丽天鹅。" },
      { word: "surprise", pos: "n.", phonetic: "/səˈpɹaɪz/", meaning: "惊讶", example: "The duckling looked down, and to his surprise, he saw that he was a beautiful white swan too!", exampleCn: "丑小鸭低头一看，令他惊讶的是，它发现自己也是一只美丽的白天鹅！" },
      { word: "fisherman", pos: "n.", phonetic: "/ˈfɪʃəmən/", meaning: "渔夫", example: "Adapted from The Tale of the Fisherman and the Golden Fish by Alexander Pushkin", exampleCn: "改编自普希金的《渔夫和金鱼的故事》" },
      { word: "golden", pos: "adj.", phonetic: "/ˈɡəʊl.dən/", meaning: "金色的", example: "Adapted from The Tale of the Fisherman and the Golden Fish by Alexander Pushkin", exampleCn: "改编自普希金的《渔夫和金鱼的故事》" },
      { word: "wife", pos: "n.", phonetic: "/waɪf/", meaning: "妻子", example: "Narrator: There was once a fisherman who lived in a small house by the sea with his wife.", exampleCn: "从前有一位渔夫，和妻子住在海边的一座小房子里。" },
      { word: "hut", pos: "n.", phonetic: "/hʌt/", meaning: "小屋", example: "Scene One: [The fisherman's hut.]", exampleCn: "第一场：[渔夫的小屋。]" },
      { word: "fortune", pos: "n.", phonetic: "/ˈfɔːtʃuːn/", meaning: "幸运；运气", example: "Wife: At last, fortune smiles upon us!", exampleCn: "终于，幸运降临到我们头上了！" },
      { word: "wish", pos: "n./v.", phonetic: "/wɪʃ/", meaning: "愿望；希望", example: "\"I wish I looked like you!\" he cried.", exampleCn: "“我希望能像你们一样！”它喊道。" },
      { word: "pot", pos: "n.", phonetic: "/pɒt/", meaning: "盆；罐", example: "Fisherman: We need a new pot.", exampleCn: "我们需要一个新盆。" },
      { word: "grant", pos: "v.", phonetic: "/ɡɹɑːnt/", meaning: "满足；授予", example: "Narrator: Again, the golden fish granted his wish.", exampleCn: "金鱼又一次满足了他的愿望。" },
      { word: "rich", pos: "adj.", phonetic: "/ɹɪt͡ʃ/", meaning: "富有的", example: "Wife: The house is nice, but I want to be rich too!", exampleCn: "房子是不错，但我也想变得富有！" },
      { word: "scene", pos: "n.", phonetic: "/siːn/", meaning: "场；场景", example: "Scene One: [The fisherman's hut.]", exampleCn: "第一场：[渔夫的小屋。]" },
    ],
    sentences: [
      { en: "Here's The Emperor's New Clothes by Hans Christian Andersen.", cn: "这是汉斯·克里斯蒂安·安徒生的《皇帝的新装》。" },
      { en: "Once upon a time, an emperor loved new clothes very much.", cn: "从前，有一位皇帝非常喜欢新衣服。" },
      { en: "He wanted to buy some new clothes.", cn: "他想买一些新衣服。" },
      { en: "Two brothers came and lied to him, \"We can make wonderful clothes!\"", cn: "两兄弟来了，对他说谎：“我们能做出奇妙的衣服！”" },
      { en: "\"But only clever / smart people can see them!\"", cn: "“但是只有聪明的人才能看见它们！”" },
      { en: "They pretended to make the clothes.", cn: "他们假装在制作衣服。" },
      { en: "The emperor's officials couldn't see the clothes, but they said, \"What lovely clothes!\"", cn: "皇帝的官员们看不见这些衣服，但他们说：“多么漂亮的衣服啊！”" },
      { en: "The emperor couldn't see anything either, but he said, \"They're beautiful!\"", cn: "皇帝也什么都看不见，但他说：“它们真漂亮！”" },
      { en: "No one wanted to look silly.", cn: "没有人想显得愚蠢。" },
      { en: "The emperor decided to show everyone his new clothes.", cn: "皇帝决定给大家看他的新衣服。" },
      { en: "People in the street / city praised them.", cn: "街上 / 城里的人们都称赞这些衣服。" },
      { en: "They were afraid to look silly too!", cn: "他们也害怕显得愚蠢！" },
      { en: "Suddenly, a boy cried / shouted, \"Look! The emperor has no clothes on!\"", cn: "突然，一个男孩喊道：“看！皇帝没有穿衣服！”" },
      { en: "Everyone looked at one another.", cn: "大家互相看着。" },
      { en: "They started / began laughing.", cn: "他们开始大笑起来。" },
      { en: "The end!", cn: "故事结束！" },
      { en: "Did you like the story?", cn: "你喜欢这个故事吗？" },
      { en: "Please tell me what you think!", cn: "请告诉我你的想法！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Once upon a Time</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Here's The Emperor's New Clothes by Hans Christian Andersen.</b><br>Here's = Here is；by 用于说明作者。</li>
          <li><b>Once upon a time, an emperor loved new clothes very much.</b><br>once upon a time 是故事开头的常用语；一般过去时。</li>
          <li><b>He wanted to buy some new clothes.</b><br>want to do sth. 想要做某事；一般过去时 wanted。</li>
          <li><b>Two brothers came and lied to him, "We can make wonderful clothes!"</b><br>and 连接两个并列谓语；直接引语用引号标出。</li>
          <li><b>"But only clever / smart people can see them!"</b><br>only + 名词；can 是情态动词；斜杠选项 clever / smart。</li>
          <li><b>They pretended to make the clothes.</b><br>pretend to do sth. 假装做某事。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>The emperor's officials couldn't see the clothes, but they said, "What lovely clothes!"</b><br>but 表转折；What lovely clothes! 是感叹句。</li>
          <li><b>The emperor couldn't see anything either, but he said, "They're beautiful!"</b><br>either 用于否定句末尾；They're = They are。</li>
          <li><b>No one wanted to look silly.</b><br>no one 作主语，谓语用单数；look + 形容词。</li>
          <li><b>The emperor decided to show everyone his new clothes.</b><br>decide to do sth.；show sb. sth. 双宾语结构。</li>
          <li><b>People in the street / city praised them.</b><br>in the street 作后置定语；斜杠选项 street / city。</li>
          <li><b>They were afraid to look silly too!</b><br>be afraid to do sth.；too 用于肯定句末尾。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Suddenly, a boy cried / shouted, "Look! The emperor has no clothes on!"</b><br>suddenly 作状语；直接引语；斜杠选项 cried / shouted。</li>
          <li><b>Everyone looked at one another.</b><br>look at one another 表示“互相看”。</li>
          <li><b>They started / began laughing.</b><br>start / begin doing sth. 开始做某事；斜杠表示两种可选说法。</li>
          <li><b>Once upon a time, there was a mother duck.</b><br>There was + 单数名词，是故事开头的常用句型。</li>
          <li><b>She had six little ducklings.</b><br>have 的过去式 had；数词 six 修饰复数名词。</li>
          <li><b>Five of the ducklings were small and yellow, but the last duckling was big and grey.</b><br>but 表转折；be 的过去式 were / was。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>"He doesn't look like us!"</b><br>look like 表示“看起来像”；doesn't + 动词原形。</li>
          <li><b>"What an ugly duckling!" the other ducklings said.</b><br>What + a/an + 形容词 + 名词！感叹句；said 是 say 的过去式。</li>
          <li><b>"That's not nice!" said Mother Duck.</b><br>直接引语后用 said + 主语。</li>
          <li><b>"He's still a duck like us!"</b><br>He's = He is；still 表示“仍然”。</li>
          <li><b>At the river, the ugly duckling swam well, just like all the other ducklings.</b><br>一般过去时 swam；just like 表示“就像”。</li>
          <li><b>But the other ducklings still laughed at him and told him to go away.</b><br>laugh at sb. 嘲笑某人；tell sb. to do sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>It made the poor duckling very sad, so he decided to search for a new home.</b><br>make sb. + 形容词；so 表结果；decide to do sth.。</li>
          <li><b>He met many other birds, but all of them thought that he was ugly too.</b><br>all of them 作主语；thought 后接宾语从句。</li>
          <li><b>They did not want him to live with them.</b><br>want sb. to do sth.；live with sb.。</li>
          <li><b>"May I stay with you?" he asked hopefully.</b><br>May I...? 礼貌地请求允许；hopefully 修饰 asked。</li>
          <li><b>Some days later, the ugly duckling came to a lake.</b><br>some days later 表示“几天后”；一般过去时。</li>
          <li><b>The duckling looked down, and to his surprise, he saw that he was a beautiful white swan too!</b><br>to one's surprise 固定短语；saw 后接宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Adapted from The Tale of the Fisherman and the Golden Fish by Alexander Pushkin</b><br>adapted from 表示“改编自”；by 说明原作者。</li>
          <li><b>There was once a fisherman who lived in a small house by the sea with his wife.</b><br>There was + 名词 + who 引导的定语从句。</li>
          <li><b>One day, something very special happened.</b><br>something 作主语，谓语用单数；一般过去时。</li>
          <li><b>Scene One: [The fisherman's hut.]</b><br>剧本场景标题的写法；方括号表示舞台提示。</li>
          <li><b>An amazing thing happened when I went fishing today!</b><br>when 引导时间状语从句；go fishing 去钓鱼。</li>
          <li><b>I caught a little golden fish.</b><br>catch 的过去式 caught。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>It could speak!</b><br>could 是 can 的过去式，表示“能够”。</li>
          <li><b>It promised me whatever I wanted if I set it free.</b><br>promise sb. sth.；if 引导条件状语从句。</li>
          <li><b>At last, fortune smiles upon us!</b><br>at last 表示“终于”；一般现在时表示此刻的感叹。</li>
          <li><b>What did you wish for?</b><br>What did + 主语 + 动词原形? 一般过去时特殊疑问句。</li>
          <li><b>Well... I felt sorry for the fish, so I just put it back into the sea.</b><br>feel 的过去式 felt；so 表结果。</li>
          <li><b>His wife was very angry and made him find the fish.</b><br>make sb. do sth. 让某人做某事。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>My wife was very angry because I didn't make a wish.</b><br>because 引导原因状语从句；didn't + 动词原形。</li>
          <li><b>Again, the golden fish granted his wish.</b><br>grant one's wish 表示“满足某人的愿望”。</li>
          <li><b>The house is nice, but I want to be rich too!</b><br>but 表转折；want to be + 形容词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>once upon a time 很久以前</li>
          <li>want to buy 想买</li>
          <li>lie to sb. 对某人撒谎</li>
          <li>make wonderful clothes 制作奇妙的衣服</li>
          <li>pretend to do sth. 假装做某事</li>
          <li>what lovely clothes 多漂亮的衣服</li>
          <li>no one 没有人</li>
          <li>look silly 显得愚蠢</li>
          <li>decide to do sth. 决定做某事</li>
          <li>in the street 在街上</li>
          <li>be afraid to do sth. 害怕做某事</li>
          <li>start laughing 开始大笑</li>
          <li>the end 结束</li>
          <li>tell me what you think 告诉我你的想法</li>
          <li>once upon a time 很久以前</li>
          <li>a mother duck 鸭妈妈</li>
          <li>little duckling 小鸭子</li>
          <li>big and grey 又大又灰</li>
          <li>at the river 在河边</li>
          <li>swim well 游得好</li>
          <li>laugh at sb. 嘲笑某人</li>
          <li>go away 走开</li>
          <li>make sb. sad 使某人伤心</li>
          <li>search for 寻找</li>
          <li>one day 有一天</li>
          <li>stay with sb. 和某人待在一起</li>
          <li>look like 看起来像</li>
          <li>to one's surprise 令某人惊讶的是</li>
          <li>by the sea 在海边</li>
          <li>one day 有一天</li>
          <li>go fishing 去钓鱼</li>
          <li>set ... free 释放……</li>
          <li>at last 终于</li>
          <li>smile upon sb. 对某人微笑（幸运降临）</li>
          <li>put ... back 把……放回</li>
          <li>make a wish 许愿</li>
          <li>go back 回去</li>
          <li>ask for 请求；要</li>
          <li>grant one's wish 满足某人的愿望</li>
          <li>go back home 回家</li>
          <li>be rich 富有</li>
          <li>at the end of 在……结束时</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Once upon a Time · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · The Emperor's New Clothes",
          sentences: [
            { en: "Here's The Emperor's New Clothes by Hans Christian Andersen.", cn: "这是汉斯·克里斯蒂安·安徒生的《皇帝的新装》。" },
            { en: "Once upon a time, an emperor loved new clothes very much.", cn: "从前，有一位皇帝非常喜欢新衣服。" },
            { en: "He wanted to buy some new clothes.", cn: "他想买一些新衣服。" },
            { en: "Two brothers came and lied to him, \"We can make wonderful clothes!\"", cn: "两兄弟来了，对他说谎：“我们能做出奇妙的衣服！”" },
            { en: "\"But only clever / smart people can see them!\"", cn: "“但是只有聪明的人才能看见它们！”" },
            { en: "They pretended to make the clothes.", cn: "他们假装在制作衣服。" },
            { en: "The emperor's officials couldn't see the clothes, but they said, \"What lovely clothes!\"", cn: "皇帝的官员们看不见这些衣服，但他们说：“多么漂亮的衣服啊！”" },
            { en: "The emperor couldn't see anything either, but he said, \"They're beautiful!\"", cn: "皇帝也什么都看不见，但他说：“它们真漂亮！”" },
            { en: "No one wanted to look silly.", cn: "没有人想显得愚蠢。" },
            { en: "The emperor decided to show everyone his new clothes.", cn: "皇帝决定给大家看他的新衣服。" },
            { en: "People in the street / city praised them.", cn: "街上 / 城里的人们都称赞这些衣服。" },
            { en: "They were afraid to look silly too!", cn: "他们也害怕显得愚蠢！" },
            { en: "Suddenly, a boy cried / shouted, \"Look! The emperor has no clothes on!\"", cn: "突然，一个男孩喊道：“看！皇帝没有穿衣服！”" },
            { en: "Everyone looked at one another.", cn: "大家互相看着。" },
            { en: "They started / began laughing.", cn: "他们开始大笑起来。" },
            { en: "The end!", cn: "故事结束！" },
            { en: "Did you like the story?", cn: "你喜欢这个故事吗？" },
            { en: "Please tell me what you think!", cn: "请告诉我你的想法！" },
          ]
        },
        {
          heading: "Section B 1b · The Ugly Duckling",
          sentences: [
            { en: "Once upon a time, there was a mother duck.", cn: "从前，有一只鸭妈妈。" },
            { en: "She had six little ducklings.", cn: "她有六只小鸭子。" },
            { en: "Five of the ducklings were small and yellow, but the last duckling was big and grey.", cn: "五只小鸭子又小又黄，但最后一只小鸭子又大又灰。" },
            { en: "\"He doesn't look like us!\"", cn: "“他看起来不像我们！”" },
            { en: "\"What an ugly duckling!\" the other ducklings said.", cn: "“多丑的小鸭子啊！”其他小鸭子说。" },
            { en: "\"That's not nice!\" said Mother Duck.", cn: "“那可不好！”鸭妈妈说。" },
            { en: "\"He's still a duck like us!\"", cn: "“他仍然像我们一样是一只鸭子！”" },
            { en: "At the river, the ugly duckling swam well, just like all the other ducklings.", cn: "在河里，丑小鸭游得很好，就像其他小鸭子一样。" },
            { en: "But the other ducklings still laughed at him and told him to go away.", cn: "但其他小鸭子仍然嘲笑它，让它走开。" },
            { en: "It made the poor duckling very sad, so he decided to search for a new home.", cn: "这让可怜的丑小鸭非常伤心，于是它决定寻找一个新家。" },
            { en: "He met many other birds, but all of them thought that he was ugly too.", cn: "它遇到许多别的鸟，但它们都觉得它也很丑。" },
            { en: "They did not want him to live with them.", cn: "它们不想让它和自己一起生活。" },
            { en: "One day, the duckling met a cat and a hen.", cn: "有一天，丑小鸭遇到一只猫和一只母鸡。" },
            { en: "\"May I stay with you?\" he asked hopefully.", cn: "“我可以和你们待在一起吗？”它满怀希望地问。" },
            { en: "But the two animals said no.", cn: "但这两只动物拒绝了。" },
            { en: "They did not like him because he could not purr or lay eggs!", cn: "它们不喜欢它，因为它既不会发出呼噜声，也不会下蛋！" },
            { en: "Some days later, the ugly duckling came to a lake.", cn: "几天后，丑小鸭来到一个湖边。" },
            { en: "There, he saw three beautiful swans with long necks and white feathers.", cn: "在那里，它看见三只长着长脖子、白色羽毛的美丽天鹅。" },
            { en: "\"I wish I looked like you!\" he cried.", cn: "“我希望能像你们一样！”它喊道。" },
            { en: "\"My friend, you do look like us!\"", cn: "“我的朋友，你确实看起来像我们！”" },
            { en: "\"Look in the water!\" one of the swans said.", cn: "“看看水里！”一只天鹅说。" },
            { en: "The duckling looked down, and to his surprise, he saw that he was a beautiful white swan too!", cn: "丑小鸭低头一看，令他惊讶的是，它发现自己也是一只美丽的白天鹅！" },
          ]
        },
        {
          heading: "Reading Plus · The Fisherman and the Golden Fish (A play!)",
          sentences: [
            { en: "Adapted from The Tale of the Fisherman and the Golden Fish by Alexander Pushkin", cn: "改编自普希金的《渔夫和金鱼的故事》" },
            { en: "Narrator: There was once a fisherman who lived in a small house by the sea with his wife.", cn: "从前有一位渔夫，和妻子住在海边的一座小房子里。" },
            { en: "Narrator: One day, something very special happened.", cn: "有一天，发生了一件非常特别的事。" },
            { en: "Scene One: [The fisherman's hut.]", cn: "第一场：[渔夫的小屋。]" },
            { en: "Fisherman: An amazing thing happened when I went fishing today!", cn: "今天我去钓鱼时发生了一件奇妙的事！" },
            { en: "Fisherman: I caught a little golden fish.", cn: "我钓到了一条小金鱼。" },
            { en: "Fisherman: It could speak!", cn: "它会说话！" },
            { en: "Fisherman: It promised me whatever I wanted if I set it free.", cn: "它答应我，只要我放了它，我想要什么都可以。" },
            { en: "Wife: At last, fortune smiles upon us!", cn: "终于，幸运降临到我们头上了！" },
            { en: "Wife: What did you wish for?", cn: "你许了什么愿？" },
            { en: "Fisherman: Well... I felt sorry for the fish, so I just put it back into the sea.", cn: "嗯……我为那条鱼感到难过，所以就把它放回海里了。" },
            { en: "Narrator: His wife was very angry and made him find the fish.", cn: "他的妻子非常生气，让他去找那条鱼。" },
            { en: "Scene Two: [By the sea.]", cn: "第二场：[海边。]" },
            { en: "Fisherman: Little golden fish, are you there?", cn: "小金鱼，你在吗？" },
            { en: "Golden fish: Hello, kind fisherman.", cn: "你好，善良的渔夫。" },
            { en: "Golden fish: What's the matter?", cn: "怎么了？" },
            { en: "Fisherman: My wife was very angry because I didn't make a wish.", cn: "我的妻子非常生气，因为我没有许愿。" },
            { en: "Fisherman: We need a new pot.", cn: "我们需要一个新盆。" },
            { en: "Fisherman: Please give us one!", cn: "请给我们一个吧！" },
            { en: "Narrator: The golden fish said yes, and it went back into the water.", cn: "金鱼答应了，然后它回到水中。" },
            { en: "Scene Three: [The fisherman's hut.]", cn: "第三场：[渔夫的小屋。]" },
            { en: "Narrator: Back home, the fisherman found a new pot outside the house.", cn: "回到家，渔夫发现屋外有一个新盆。" },
            { en: "Fisherman: Look, a new pot!", cn: "看，一个新盆！" },
            { en: "Wife: You fool!", cn: "你这个傻瓜！" },
            { en: "Wife: Can't you see we need a new house instead?", cn: "难道你看不出我们需要的是新房子吗？" },
            { en: "Wife: Go back again and ask for one!", cn: "再回去要一个！" },
            { en: "Scene Four: [By the sea.]", cn: "第四场：[海边。]" },
            { en: "Fisherman: Little golden fish, are you still there?", cn: "小金鱼，你还在吗？" },
            { en: "Golden fish: Hello again, kind fisherman.", cn: "又见面了，善良的渔夫。" },
            { en: "Fisherman: My wife wants a new house!", cn: "我的妻子想要一座新房子！" },
            { en: "Fisherman: Can you help me please?", cn: "你能帮帮我吗？" },
            { en: "Narrator: Again, the golden fish granted his wish.", cn: "金鱼又一次满足了他的愿望。" },
            { en: "Scene Five: [The fisherman's hut.]", cn: "第五场：[渔夫的小屋。]" },
            { en: "Narrator: The fisherman went back home.", cn: "渔夫回到家。" },
            { en: "Narrator: But his house was now big and beautiful.", cn: "但他的房子现在又大又漂亮。" },
            { en: "Fisherman: Wow!", cn: "哇！" },
            { en: "Fisherman: Our house looks amazing!", cn: "我们的房子看起来太棒了！" },
            { en: "Wife: The house is nice, but I want to be rich too!", cn: "房子是不错，但我也想变得富有！" },
            { en: "Wife: Go back and ask for money!", cn: "回去要钱！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What did the two brothers say about the clothes?",
        options: ["Only clever people could see them.", "The clothes were very cheap.", "The emperor could not wear them.", "The clothes were made of gold."],
        answer: 0,
        explain: "原文：But only clever / smart people can see them! 可知两兄弟说只有聪明人才能看见衣服。"
      },
      {
        type: "choice",
        question: "What did the boy cry out?",
        options: ["The clothes are beautiful!", "The emperor has no clothes on!", "The emperor is very clever!", "The clothes are too big!"],
        answer: 1,
        explain: "原文：Suddenly, a boy cried / shouted, \"Look! The emperor has no clothes on!\" 可知男孩喊的是“皇帝没有穿衣服”。"
      },
      {
        type: "choice",
        question: "Why did the other ducklings laugh at the ugly duckling?",
        options: ["Because it swam very well.", "Because it was very small.", "Because it was big and grey.", "Because it had many friends."],
        answer: 2,
        explain: "原文：Five of the ducklings were small and yellow, but the last duckling was big and grey. 可知它因为又大又灰而被嘲笑。"
      },
      {
        type: "choice",
        question: "What did the ugly duckling become at the end?",
        options: ["A grey duck.", "A big hen.", "A white cat.", "A beautiful white swan."],
        answer: 3,
        explain: "原文：he saw that he was a beautiful white swan too! 可知丑小鸭最后变成了美丽的白天鹅。"
      },
      {
        type: "choice",
        question: "What did the fisherman do with the golden fish at first?",
        options: ["He put it back into the sea.", "He took it home.", "He sold it in the market.", "He gave it to his wife."],
        answer: 0,
        explain: "原文：I felt sorry for the fish, so I just put it back into the sea. 可知渔夫一开始把金鱼放回了海里。"
      },
      {
        type: "choice",
        question: "What did the fisherman's wife want first?",
        options: ["Money.", "A new pot.", "A new house.", "A golden fish."],
        answer: 1,
        explain: "原文：We need a new pot. Please give us one! 可知妻子第一个愿望是要一个新盆。"
      },
      {
        type: "choice",
        question: "What did the fisherman's wife want after the new pot?",
        options: ["A new hat.", "A golden fish.", "A new house.", "A big boat."],
        answer: 2,
        explain: "原文：Can't you see we need a new house instead? 可知她随后又想要新房子。"
      },
      {
        type: "choice",
        question: "What does the wife want at the end of the play?",
        options: ["A new pot.", "A new house.", "A new dress.", "To be rich."],
        answer: 3,
        explain: "原文：The house is nice, but I want to be rich too! 可知最后妻子想要变得富有。"
      },
    ]
  },
  ];
  window.__registerBook('g7b', UNITS);
})();
