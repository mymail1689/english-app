(function(){
  var UNITS = [
  {
    id: 1,
    title: "Unit 1 The Changing World",
    status: "ready",
    vocab: [
      { word: "reporter", pos: "n.", phonetic: "/ɹɪˈpɔːtə/", meaning: "记者", example: "Reporter: How has life changed in your hometown over the last 20 years?", exampleCn: "过去 20 年你家乡的生活发生了哪些变化？" },
      { word: "villager", pos: "n.", phonetic: "/ˈvɪlɪd͡ʒə/", meaning: "村民", example: "Jiang Hui's friends and fellow villagers call her the \"flower girl\".", exampleCn: "江慧的朋友和乡亲们叫她“花姑娘”。" },
      { word: "hometown", pos: "n.", phonetic: "/ˈhoʊmtaʊn/", meaning: "家乡", example: "Reporter: How has life changed in your hometown over the last 20 years?", exampleCn: "过去 20 年你家乡的生活发生了哪些变化？" },
      { word: "greenhouse", pos: "n.", phonetic: "/ˈɡɹiːnˌhaʊs/", meaning: "温室", example: "Ms Wu: Now, I have large, high-tech greenhouses.", exampleCn: "现在，我有了大型高科技温室。" },
      { word: "highway", pos: "n.", phonetic: "/ˈhaɪweɪ/", meaning: "公路", example: "Reporter: Wow, the new highway and railway must have helped a lot!", exampleCn: "哇，新公路和铁路一定帮了大忙！" },
      { word: "railway", pos: "n.", phonetic: "/ˈɹeɪlˌweɪ/", meaning: "铁路", example: "Reporter: Wow, the new highway and railway must have helped a lot!", exampleCn: "哇，新公路和铁路一定帮了大忙！" },
      { word: "tourist", pos: "n.", phonetic: "/ˈtʊəɹɪst/", meaning: "游客", example: "Mr Yan: Our village has become a tourist attraction.", exampleCn: "我们村成了旅游景点。" },
      { word: "product", pos: "n.", phonetic: "/ˈpɹɒd.əkt/", meaning: "产品", example: "Mr Yan: We can now sell local products to tourists.", exampleCn: "我们现在可以把当地产品卖给游客。" },
      { word: "online", pos: "adv.", phonetic: "/ɒnˈlaɪn/", meaning: "在网上", example: "Mr Yan: We also sell products online to people all over China.", exampleCn: "我们还通过网络把产品卖给全国各地的人。" },
      { word: "socialist", pos: "adj.", phonetic: "/ˈsəʊʃəlɪst/", meaning: "社会主义的", example: "Reporter: Together you are building a new socialist village.", exampleCn: "你们正在共同建设社会主义新农村。" },
      { word: "transport", pos: "n.", phonetic: "/ˈtrænspɔːrt/", meaning: "交通；运输", example: "Before then, the only transport links between Mombasa, Kenya's main port, and Nairobi, Kenya's capital, were rough roads and an old railway line built in 1901.", exampleCn: "在那之前，蒙巴萨（肯尼亚主要港口）与内罗毕（肯尼亚首都）之间唯一的交通联系是崎岖的道路和一条建于 1901 年的旧铁路。" },
      { word: "link", pos: "n.", phonetic: "/lɪŋk/", meaning: "联系；连接", example: "Before then, the only transport links between Mombasa, Kenya's main port, and Nairobi, Kenya's capital, were rough roads and an old railway line built in 1901.", exampleCn: "在那之前，蒙巴萨（肯尼亚主要港口）与内罗毕（肯尼亚首都）之间唯一的交通联系是崎岖的道路和一条建于 1901 年的旧铁路。" },
      { word: "passenger", pos: "n.", phonetic: "/ˈpæsənd͡ʒə/", meaning: "乘客", example: "However, the new railway, built with China's help, has already cut the travel time between Mombasa and Nairobi to about four hours for passengers.", exampleCn: "然而，在中国帮助下建成的新铁路，已经把两地之间的旅行时间缩短到约 4 小时。" },
      { word: "benefit", pos: "v.", phonetic: "/ˈbɛn.ɪ.fɪt/", meaning: "受益", example: "Local Kenyans have benefited a lot from the new railway.", exampleCn: "当地肯尼亚人从新铁路中受益很多。" },
      { word: "government", pos: "n.", phonetic: "/ˈɡʌvə(n)mənt/", meaning: "政府", example: "A government worker said, \"I'm very happy with the new railway built by our Chinese friends. Many changes have taken place in the town over the last few years, and the people who live here have become rich.\"", exampleCn: "一位政府工作人员说：“我非常满意中国朋友修建的这条新铁路。过去几年镇上发生了很大变化，住在这里的人们变得富裕了。”" },
      { word: "convenient", pos: "adj.", phonetic: "/kənˈviːniənt/", meaning: "方便的", example: "A businessman said, \"My experience of using the train since 2017 has been good. It is very convenient and doesn't cost much money. I am able to get to places on time and make business deals with ease.\"", exampleCn: "一位商人说：“自 2017 年以来我乘火车的体验很好。它非常方便，花费也不多。我能准时到达各地，轻松地谈生意。”" },
      { word: "lorry", pos: "n.", phonetic: "/ˈlɒɹi/", meaning: "卡车", example: "\"Food used to take hundreds of lorries to carry between the two cities, but now it takes only two or three trains,\" said a supermarket manager.", exampleCn: "一位超市经理说：“过去两个城市之间运送食物需要数百辆卡车，现在只需要两三列火车。”" },
      { word: "manager", pos: "n.", phonetic: "/ˈmæn.ɪ.dʒə/", meaning: "经理", example: "\"Food used to take hundreds of lorries to carry between the two cities, but now it takes only two or three trains,\" said a supermarket manager.", exampleCn: "一位超市经理说：“过去两个城市之间运送食物需要数百辆卡车，现在只需要两三列火车。”" },
      { word: "capital", pos: "n.", phonetic: "/ˈkæp.ɪ.təl/", meaning: "首都", example: "Before then, the only transport links between Mombasa, Kenya's main port, and Nairobi, Kenya's capital, were rough roads and an old railway line built in 1901.", exampleCn: "在那之前，蒙巴萨（肯尼亚主要港口）与内罗毕（肯尼亚首都）之间唯一的交通联系是崎岖的道路和一条建于 1901 年的旧铁路。" },
      { word: "primary", pos: "adj.", phonetic: "/ˈpɹɒeməɹi/", meaning: "初等的；小学的", example: "Now that I am older, my life is different from when I was in primary school.", exampleCn: "现在我长大了，生活与小学时不同了。" },
      { word: "junior high school", pos: "n.", phonetic: "/ˈdʒuːnɪə/", meaning: "初中", example: "Ms Wu: Now, I have large, high-tech greenhouses.", exampleCn: "现在，我有了大型高科技温室。" },
      { word: "flat", pos: "n.", phonetic: "/flæt/", meaning: "公寓", example: "My family used to live in a small flat, but now we have moved to a much larger one.", exampleCn: "我家过去住在一套小公寓里，现在搬进了大得多的房子。" },
      { word: "farther", pos: "adv.", phonetic: "/ˈfɑːðə/", meaning: "更远", example: "Now my junior high school is farther from home.", exampleCn: "现在我的初中离家更远。" },
      { word: "confident", pos: "adj.", phonetic: "/ˈkɒn.fɪ.dənt/", meaning: "自信的", example: "I have become more confident in my studies and often attend group discussions.", exampleCn: "我在学习上变得更自信，经常参加小组讨论。" },
      { word: "discussion", pos: "n.", phonetic: "/dɪsˈkʊʃən/", meaning: "讨论", example: "I have become more confident in my studies and often attend group discussions.", exampleCn: "我在学习上变得更自信，经常参加小组讨论。" },
      { word: "achieve", pos: "v.", phonetic: "/əˈtʃiːv/", meaning: "取得；实现", example: "It's amazing how much we have achieved together.", exampleCn: "我们一起取得的进步令人惊叹。" },
      { word: "glad", pos: "adj.", phonetic: "/ɡlæd/", meaning: "高兴的", example: "I am glad that I get to see her every day.", exampleCn: "我很高兴每天都能见到她。" },
      { word: "shared", pos: "adj.", phonetic: "/ˈʃɛə(ɹ)d/", meaning: "共享的", example: "My life has changed in many ways, but one thing stays the same: the feeling of love and happiness shared by my family.", exampleCn: "我的生活在许多方面发生了变化，但有一件事始终不变：家人共享的爱与幸福的感觉。" },
      { word: "grandma", pos: "n.", phonetic: "/ˈɡɹænmɑː/", meaning: "奶奶", example: "My grandma lives with us now as well.", exampleCn: "我奶奶现在也和我们一起住。" },
      { word: "agricultural", pos: "adj.", phonetic: "/ˌæɡɹɪˈkʌltjʊəɹəl/", meaning: "农业的", example: "Liu Guanghui is an agricultural technology expert in watermelon farming.", exampleCn: "刘光辉是西瓜种植方面的农业技术专家。" },
      { word: "expert", pos: "n.", phonetic: "/ˈɛkspəːt/", meaning: "专家", example: "Liu Guanghui is an agricultural technology expert in watermelon farming.", exampleCn: "刘光辉是西瓜种植方面的农业技术专家。" },
      { word: "farmland", pos: "n.", phonetic: "/ˈfɑːmlænd/", meaning: "农田", example: "Although he is more than 70 years old, he still spends most of his days working in the sun on the farmland.", exampleCn: "虽然他七十多岁了，但仍把大部分时间花在田间地头。" },
      { word: "guidance", pos: "n.", phonetic: "/ˈɡaɪdəns/", meaning: "指导", example: "On his days off, Guanghui provides local farmers with technical training and guidance for free.", exampleCn: "休息日，光辉免费为当地农民提供技术培训和指导。" },
      { word: "joint", pos: "adj.", phonetic: "/dʒɔɪnt/", meaning: "共同的", example: "With joint efforts of the government, farmers, and experts like him, the farming economy in the province has grown by more than one billion yuan over the years.", exampleCn: "在政府、农民和他这样的专家的共同努力下，全省的农业经济多年来增长超过十亿元。" },
      { word: "province", pos: "n.", phonetic: "/ˈpɹɒvɪns/", meaning: "省", example: "With joint efforts of the government, farmers, and experts like him, the farming economy in the province has grown by more than one billion yuan over the years.", exampleCn: "在政府、农民和他这样的专家的共同努力下，全省的农业经济多年来增长超过十亿元。" },
      { word: "talent", pos: "n.", phonetic: "/ˈtalənt/", meaning: "天赋", example: "She also showed great talent in putting different flowers together beautifully.", exampleCn: "她还展现出把不同花搭配得漂亮的天赋。" },
      { word: "graduate", pos: "v.", phonetic: "/ˈɡrædʒuət/", meaning: "毕业", example: "As the first person from her village to graduate from university, Bailing decided to return to her hometown to become a teacher.", exampleCn: "作为村里第一个大学毕业生，白玲决定回乡当老师。" },
      { word: "witness", pos: "v.", phonetic: "/ˈwɪtnəs/", meaning: "见证", example: "As she grew up, she witnessed how her village changed greatly over the years.", exampleCn: "长大后，她见证了村子多年来发生的巨大变化。" },
      { word: "worthwhile", pos: "adj.", phonetic: "/wɜː(ɹ)θˈwaɪl/", meaning: "值得的", example: "\"This makes all the hard work worthwhile!\"", exampleCn: "“这让所有的努力都值得！”" },
    ],
    sentences: [
      { en: "Reporter: How has life changed in your hometown over the last 20 years?", cn: "过去 20 年你家乡的生活发生了哪些变化？" },
      { en: "Mr Yan: Oh, it has changed quite a lot!", cn: "哦，变化可大了！" },
      { en: "Mr Yan: Many young people used to work in big cities.", cn: "许多年轻人过去在大城市工作。" },
      { en: "Mr Yan: Now, more of them have come back to live and work here.", cn: "现在，他们中更多的人回来生活和工作了。" },
      { en: "Reporter: Great!", cn: "太好了！" },
      { en: "Reporter: Have there been any other changes?", cn: "还有别的变化吗？" },
      { en: "Ms Wu: Yes, we've changed the way we farm.", cn: "是的，我们改变了耕作方式。" },
      { en: "Ms Wu: I used to grow a few vegetables on a small farm to sell at the local market.", cn: "我过去在小农场上种少量蔬菜，卖到当地市场。" },
      { en: "Ms Wu: Now, I have large, high-tech greenhouses.", cn: "现在，我有了大型高科技温室。" },
      { en: "Ms Wu: There, I grow tons of fruit and vegetables, and sell them in large cities.", cn: "在那里，我种植大量水果蔬菜，并把它们卖到大城市。" },
      { en: "Reporter: Wow, the new highway and railway must have helped a lot!", cn: "哇，新公路和铁路一定帮了大忙！" },
      { en: "Mr Yan: Oh, they have!", cn: "哦，确实帮了大忙！" },
      { en: "Mr Yan: Our village has become a tourist attraction.", cn: "我们村成了旅游景点。" },
      { en: "Mr Yan: We can now sell local products to tourists.", cn: "我们现在可以把当地产品卖给游客。" },
      { en: "Mr Yan: We also sell products online to people all over China.", cn: "我们还通过网络把产品卖给全国各地的人。" },
      { en: "Reporter: Have these changes greatly improved your lives?", cn: "这些变化大大改善了你们的生活吗？" },
      { en: "Ms Wu: Yes!", cn: "是的！" },
      { en: "Ms Wu: We now have new houses.", cn: "我们现在有了新房子。" },
      { en: "Ms Wu: And our village has just built a new hospital and a library.", cn: "而且我们村刚刚建了新医院和图书馆。" },
      { en: "Reporter: Wonderful!", cn: "太好了！" },
      { en: "Reporter: Together you are building a new socialist village.", cn: "你们正在共同建设社会主义新农村。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>The Changing World</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>How has life changed in your hometown over the last 20 years?</b><br>现在完成时询问从过去到现在的变化；over the last 20 years 表示时间跨度。</li>
          <li><b>Oh, it has changed quite a lot!</b><br>现在完成时 has changed 表示变化已完成；quite a lot 表示程度。</li>
          <li><b>Many young people used to work in big cities.</b><br>used to do sth. 表示“过去常常做某事”（现在不了）。</li>
          <li><b>Now, more of them have come back to live and work here.</b><br>现在完成时 have come back；to live and work 表示目的。</li>
          <li><b>Have there been any other changes?</b><br>There be 句型的现在完成时 Have there been ...?。</li>
          <li><b>Yes, we've changed the way we farm.</b><br>the way + 从句表示“……的方式”；现在完成时 have changed。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Now, I have large, high-tech greenhouses.</b><br>一般现在时表示现在的状态；high-tech 作定语。</li>
          <li><b>There, I grow tons of fruit and vegetables, and sell them in large cities.</b><br>there 指“在温室里”；and 连接并列谓语。</li>
          <li><b>Wow, the new highway and railway must have helped a lot!</b><br>must have done sth. 表示对过去的肯定推测“一定已经……”。</li>
          <li><b>Our village has become a tourist attraction.</b><br>现在完成时 has become 表示变化的结果。</li>
          <li><b>We can now sell local products to tourists.</b><br>sell sth. to sb. 把某物卖给某人；can + 动词原形。</li>
          <li><b>We also sell products online to people all over China.</b><br>online 作状语；all over China 表示范围。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Have these changes greatly improved your lives?</b><br>现在完成时的一般疑问句；greatly 修饰动词 improved。</li>
          <li><b>Together you are building a new socialist village.</b><br>现在进行时 are building 表示正在进行的动作；together 表示“共同”。</li>
          <li><b>In 2017, the new 480-kilometre Mombasa–Nairobi railway was opened.</b><br>一般过去时的被动语态 was opened；480-kilometre 作定语。</li>
          <li><b>Before then, the only transport links ... were rough roads and an old railway line built in 1901.</b><br>before then 表示“在那之前”；built in 1901 是过去分词短语作后置定语。</li>
          <li><b>It took 10 hours to get to Nairobi from Mombasa by train.</b><br>It takes/took + 时间 + to do sth. 表示“做某事花费多少时间”。</li>
          <li><b>However, the new railway, built with China's help, has already cut the travel time to about four hours for passengers.</b><br>built with China's help 是过去分词短语作后置定语；现在完成时 has cut。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Now, more than two million people use it every year.</b><br>more than 表示“超过”；two million 表示“两百万”。</li>
          <li><b>Local Kenyans have benefited a lot from the new railway.</b><br>现在完成时 have benefited；benefit from 表示“从……中受益”。</li>
          <li><b>A government worker said, "I'm very happy with the new railway built by our Chinese friends."</b><br>直接引语；be happy with 表示“对……感到高兴”；built by ... 是过去分词短语作后置定语。</li>
          <li><b>Many changes have taken place in the town over the last few years, and the people who live here have become rich.</b><br>take place 表示“发生”，无被动语态；who live here 是定语从句。</li>
          <li><b>A businessman said, "My experience of using the train since 2017 has been good."</b><br>直接引语；since 2017 与现在完成时连用。</li>
          <li><b>It is very convenient and doesn't cost much money.</b><br>convenient 作表语；cost 表示“花费”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>I am able to get to places on time and make business deals with ease.</b><br>be able to do sth. 能够做某事；on time 准时；with ease 轻松地。</li>
          <li><b>The railway has also made the transport of food easier.</b><br>现在完成时 has made；make + 宾语 + 形容词比较级 easier。</li>
          <li><b>"Food used to take hundreds of lorries to carry between the two cities, but now it takes only two or three trains," said a supermarket manager.</b><br>直接引语；used to do sth.；hundreds of 表示“数百”。</li>
          <li><b>As a result, people now have more fresh food to eat.</b><br>as a result 表示“因此”；to eat 作后置定语。</li>
          <li><b>Although China and Kenya are far away from each other, the railway shows how different countries can work together to build a better world.</b><br>although 引导让步状语从句；how 引导宾语从句。</li>
          <li><b>Now that I am older, my life is different from when I was in primary school.</b><br>now that 引导原因状语从句，表示“既然、现在”；be different from 表示“与……不同”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>For example, my primary school was near my home, so I used to walk to school with my parents.</b><br>so 表示结果；used to do sth. 表示“过去常常做某事”。</li>
          <li><b>Now my junior high school is farther from home.</b><br>farther 是 far 的比较级，表示“更远”。</li>
          <li><b>I take a bus every day with my friends.</b><br>一般现在时表示现在的习惯；take a bus 表示“乘公交车”。</li>
          <li><b>My home has changed too.</b><br>现在完成时 has changed 表示变化已完成；too 表示“也”。</li>
          <li><b>My family used to live in a small flat, but now we have moved to a much larger one.</b><br>used to do sth.；but 表转折；one 代替 flat。</li>
          <li><b>My grandma lives with us now as well.</b><br>一般现在时；as well 表示“也”，放在句末。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>She has her own room and her own TV set.</b><br>has 表示“有”；own 表示“自己的”。</li>
          <li><b>I am glad that I get to see her every day.</b><br>be glad that ... 表示“很高兴……”；get to do sth. 表示“有机会做某事”。</li>
          <li><b>The way I study is also different.</b><br>the way I study 表示“我学习的方式”。</li>
          <li><b>I have become more confident in my studies and often attend group discussions.</b><br>现在完成时 have become；more confident 是比较级。</li>
          <li><b>I enjoy studying with my friends.</b><br>enjoy doing sth. 喜欢做某事。</li>
          <li><b>It's amazing how much we have achieved together.</b><br>It's amazing + 从句，表示“令人惊叹的是……”；现在完成时 have achieved。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>My life has changed in many ways, but one thing stays the same: the feeling of love and happiness shared by my family.</b><br>现在完成时 has changed；shared by my family 是过去分词短语作后置定语。</li>
          <li><b>With a deep love for their hometown, people of different ages and professions are contributing to its development and growing along with it.</b><br>with 短语表示伴随；现在进行时 are contributing / growing。</li>
          <li><b>Although he is more than 70 years old, he still spends most of his days working in the sun on the farmland.</b><br>although 引导让步状语从句；spend one's days doing sth. 表示“把时间花在……上”。</li>
          <li><b>He wears a wide hat, and his skin is brown from the sun.</b><br>and 连接并列分句；from the sun 表示原因。</li>
          <li><b>He loves farming and has spent his life researching ways to improve it.</b><br>现在完成时 has spent；spend one's life doing sth. 表示“一生从事……”。</li>
          <li><b>On his days off, Guanghui provides local farmers with technical training and guidance for free.</b><br>provide sb. with sth. 为某人提供某物；for free 表示“免费”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>With joint efforts of the government, farmers, and experts like him, the farming economy in the province has grown by more than one billion yuan over the years.</b><br>with 短语表示条件/伴随；现在完成时 has grown；grow by 表示“增长了”。</li>
          <li><b>Jiang Hui's friends and fellow villagers call her the "flower girl".</b><br>call + 宾语 + 宾语补足语；名词所有格 Jiang Hui's。</li>
          <li><b>When she was young, Hui often visited her aunt's flower field after school, where she learnt how to grow flowers.</b><br>when 引导时间状语从句；where 引导非限制性定语从句。</li>
          <li><b>She also showed great talent in putting different flowers together beautifully.</b><br>show talent in doing sth. 表示“在……方面展现天赋”。</li>
          <li><b>After graduating from university, Hui decided to return to her hometown and start her own flower business.</b><br>after doing sth. 表示“在……之后”；decide to do sth. 决定做某事。</li>
          <li><b>To promote sales, she started to sell her flowers online.</b><br>to do 表示目的；start to do sth. 开始做某事。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 10</h3>
        <ul>
          <li><b>It was hard at first, but she didn't give up.</b><br>it 指代创业这件事；give up 表示“放弃”。</li>
          <li><b>Gradually, her online shop became more popular.</b><br>gradually 表示“逐渐地”；become + 形容词比较级。</li>
          <li><b>As the first person from her village to graduate from university, Bailing decided to return to her hometown to become a teacher.</b><br>as 表示“作为”；the first person to do sth. 表示“第一个做某事的人”。</li>
          <li><b>Though the area still needs further development, through the courage and hard work of its people—like Bailing—it has a bright future ahead.</b><br>though 引导让步状语从句；through 表示方式；have a bright future 表示“有光明的未来”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>over the last 20 years 在过去 20 年里</li>
          <li>used to do sth. 过去常常做某事</li>
          <li>come back 回来</li>
          <li>the way we farm 我们耕作的方式</li>
          <li>a few 少量</li>
          <li>the local market 当地市场</li>
          <li>high-tech greenhouses 高科技温室</li>
          <li>tons of 大量的</li>
          <li>sell ... to ... 把……卖给……</li>
          <li>a tourist attraction 旅游景点</li>
          <li>local products 当地产品</li>
          <li>all over China 全中国</li>
          <li>greatly improve 大大改善</li>
          <li>build a new socialist village 建设社会主义新农村</li>
          <li>be opened 开通</li>
          <li>transport links 交通联系</li>
          <li>the main port 主要港口</li>
          <li>be built in 1901 建于 1901 年</li>
          <li>cut the travel time 缩短旅行时间</li>
          <li>more than two million 两百多万</li>
          <li>benefit from 从……中受益</li>
          <li>take place 发生</li>
          <li>become rich 变得富裕</li>
          <li>be convenient 方便的</li>
          <li>cost much money 花很多钱</li>
          <li>make business deals 谈生意</li>
          <li>as a result 因此</li>
          <li>work together 携手合作</li>
          <li>now that 既然；现在</li>
          <li>be different from 与……不同</li>
          <li>in primary school 在小学</li>
          <li>used to do sth. 过去常常做某事</li>
          <li>walk to school 步行上学</li>
          <li>junior high school 初中</li>
          <li>a small flat 一套小公寓</li>
          <li>move to 搬到</li>
          <li>as well 也</li>
          <li>TV set 电视机</li>
          <li>be glad that 很高兴……</li>
          <li>become more confident 变得更自信</li>
          <li>attend group discussions 参加小组讨论</li>
          <li>stay the same 保持不变</li>
          <li>contribute to 为……作贡献</li>
          <li>grow along with 与……一起成长</li>
          <li>spend most of one's days doing sth. 把大部分时间花在……上</li>
          <li>in the sun 在阳光下</li>
          <li>on one's days off 在休息日</li>
          <li>provide sb. with sth. 为某人提供某物</li>
          <li>for free 免费</li>
          <li>with joint efforts 在共同努力下</li>
          <li>grow by 增长了</li>
          <li>after graduating from university 大学毕业后</li>
          <li>start one's own business 自己创业</li>
          <li>give up 放弃</li>
          <li>offer advice to 向……提供建议</li>
          <li>be part of ……的一部分</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "The Changing World · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · A Changing Hometown",
          sentences: [
            { en: "Reporter: How has life changed in your hometown over the last 20 years?", cn: "过去 20 年你家乡的生活发生了哪些变化？" },
            { en: "Mr Yan: Oh, it has changed quite a lot!", cn: "哦，变化可大了！" },
            { en: "Mr Yan: Many young people used to work in big cities.", cn: "许多年轻人过去在大城市工作。" },
            { en: "Mr Yan: Now, more of them have come back to live and work here.", cn: "现在，他们中更多的人回来生活和工作了。" },
            { en: "Reporter: Great!", cn: "太好了！" },
            { en: "Reporter: Have there been any other changes?", cn: "还有别的变化吗？" },
            { en: "Ms Wu: Yes, we've changed the way we farm.", cn: "是的，我们改变了耕作方式。" },
            { en: "Ms Wu: I used to grow a few vegetables on a small farm to sell at the local market.", cn: "我过去在小农场上种少量蔬菜，卖到当地市场。" },
            { en: "Ms Wu: Now, I have large, high-tech greenhouses.", cn: "现在，我有了大型高科技温室。" },
            { en: "Ms Wu: There, I grow tons of fruit and vegetables, and sell them in large cities.", cn: "在那里，我种植大量水果蔬菜，并把它们卖到大城市。" },
            { en: "Reporter: Wow, the new highway and railway must have helped a lot!", cn: "哇，新公路和铁路一定帮了大忙！" },
            { en: "Mr Yan: Oh, they have!", cn: "哦，确实帮了大忙！" },
            { en: "Mr Yan: Our village has become a tourist attraction.", cn: "我们村成了旅游景点。" },
            { en: "Mr Yan: We can now sell local products to tourists.", cn: "我们现在可以把当地产品卖给游客。" },
            { en: "Mr Yan: We also sell products online to people all over China.", cn: "我们还通过网络把产品卖给全国各地的人。" },
            { en: "Reporter: Have these changes greatly improved your lives?", cn: "这些变化大大改善了你们的生活吗？" },
            { en: "Ms Wu: Yes!", cn: "是的！" },
            { en: "Ms Wu: We now have new houses.", cn: "我们现在有了新房子。" },
            { en: "Ms Wu: And our village has just built a new hospital and a library.", cn: "而且我们村刚刚建了新医院和图书馆。" },
            { en: "Reporter: Wonderful!", cn: "太好了！" },
            { en: "Reporter: Together you are building a new socialist village.", cn: "你们正在共同建设社会主义新农村。" },
          ]
        },
        {
          heading: "Section B 1b · On the Fast Track",
          sentences: [
            { en: "In 2017, the new 480-kilometre Mombasa–Nairobi railway was opened.", cn: "2017 年，全长 480 公里的蒙巴萨—内罗毕铁路开通了。" },
            { en: "Before then, the only transport links between Mombasa, Kenya's main port, and Nairobi, Kenya's capital, were rough roads and an old railway line built in 1901.", cn: "在那之前，蒙巴萨（肯尼亚主要港口）与内罗毕（肯尼亚首都）之间唯一的交通联系是崎岖的道路和一条建于 1901 年的旧铁路。" },
            { en: "The old trains were very slow.", cn: "旧火车非常慢。" },
            { en: "It took 10 hours to get to Nairobi from Mombasa by train.", cn: "乘火车从蒙巴萨到内罗毕要 10 个小时。" },
            { en: "However, the new railway, built with China's help, has already cut the travel time between Mombasa and Nairobi to about four hours for passengers.", cn: "然而，在中国帮助下建成的新铁路，已经把两地之间的旅行时间缩短到约 4 小时。" },
            { en: "Now, more than two million people use it every year.", cn: "现在每年有两百多万人使用它。" },
            { en: "Local Kenyans have benefited a lot from the new railway.", cn: "当地肯尼亚人从新铁路中受益很多。" },
            { en: "A government worker said, \"I'm very happy with the new railway built by our Chinese friends. Many changes have taken place in the town over the last few years, and the people who live here have become rich.\"", cn: "一位政府工作人员说：“我非常满意中国朋友修建的这条新铁路。过去几年镇上发生了很大变化，住在这里的人们变得富裕了。”" },
            { en: "A businessman said, \"My experience of using the train since 2017 has been good. It is very convenient and doesn't cost much money. I am able to get to places on time and make business deals with ease.\"", cn: "一位商人说：“自 2017 年以来我乘火车的体验很好。它非常方便，花费也不多。我能准时到达各地，轻松地谈生意。”" },
            { en: "The railway has also made the transport of food easier.", cn: "这条铁路还让食物运输变得更容易。" },
            { en: "\"Food used to take hundreds of lorries to carry between the two cities, but now it takes only two or three trains,\" said a supermarket manager.", cn: "一位超市经理说：“过去两个城市之间运送食物需要数百辆卡车，现在只需要两三列火车。”" },
            { en: "As a result, people now have more fresh food to eat.", cn: "因此，人们现在有更多新鲜食物可吃。" },
            { en: "Although China and Kenya are far away from each other, the railway shows how different countries can work together to build a better world.", cn: "虽然中国和肯尼亚相距遥远，但这条铁路表明不同国家可以携手共建更美好的世界。" },
          ]
        },
        {
          heading: "Section B · 3a · Changes in My Life",
          sentences: [
            { en: "Now that I am older, my life is different from when I was in primary school.", cn: "现在我长大了，生活与小学时不同了。" },
            { en: "For example, my primary school was near my home, so I used to walk to school with my parents.", cn: "例如，我的小学离家近，所以我过去常和父母一起走路上学。" },
            { en: "Now my junior high school is farther from home.", cn: "现在我的初中离家更远。" },
            { en: "I take a bus every day with my friends.", cn: "我每天和朋友们一起乘公交车。" },
            { en: "My home has changed too.", cn: "我的家也变了。" },
            { en: "My family used to live in a small flat, but now we have moved to a much larger one.", cn: "我家过去住在一套小公寓里，现在搬进了大得多的房子。" },
            { en: "My grandma lives with us now as well.", cn: "我奶奶现在也和我们一起住。" },
            { en: "She has her own room and her own TV set.", cn: "她有自己的房间和自己的电视机。" },
            { en: "I am glad that I get to see her every day.", cn: "我很高兴每天都能见到她。" },
            { en: "The way I study is also different.", cn: "我学习的方式也不同了。" },
            { en: "I have become more confident in my studies and often attend group discussions.", cn: "我在学习上变得更自信，经常参加小组讨论。" },
            { en: "I enjoy studying with my friends.", cn: "我喜欢和朋友们一起学习。" },
            { en: "It's amazing how much we have achieved together.", cn: "我们一起取得的进步令人惊叹。" },
            { en: "My life has changed in many ways, but one thing stays the same: the feeling of love and happiness shared by my family.", cn: "我的生活在许多方面发生了变化，但有一件事始终不变：家人共享的爱与幸福的感觉。" },
          ]
        },
        {
          heading: "Reading Plus · Love My Hometown, Build My Hometown",
          sentences: [
            { en: "With a deep love for their hometown, people of different ages and professions are contributing to its development and growing along with it.", cn: "怀着对家乡的深厚感情，不同年龄和职业的人们都在为家乡的发展作贡献，并与家乡一起成长。" },
            { en: "Today, let us explore three such stories.", cn: "今天，让我们来了解三个这样的故事。" },
            { en: "The watermelon farmer", cn: "西瓜种植者" },
            { en: "Liu Guanghui is an agricultural technology expert in watermelon farming.", cn: "刘光辉是西瓜种植方面的农业技术专家。" },
            { en: "Although he is more than 70 years old, he still spends most of his days working in the sun on the farmland.", cn: "虽然他七十多岁了，但仍把大部分时间花在田间地头。" },
            { en: "He wears a wide hat, and his skin is brown from the sun.", cn: "他戴着宽檐帽，皮肤被太阳晒得黝黑。" },
            { en: "He loves farming and has spent his life researching ways to improve it.", cn: "他热爱农业，一生都在研究改良种植的方法。" },
            { en: "On his days off, Guanghui provides local farmers with technical training and guidance for free.", cn: "休息日，光辉免费为当地农民提供技术培训和指导。" },
            { en: "With joint efforts of the government, farmers, and experts like him, the farming economy in the province has grown by more than one billion yuan over the years.", cn: "在政府、农民和他这样的专家的共同努力下，全省的农业经济多年来增长超过十亿元。" },
            { en: "The flower live-streamer", cn: "花卉主播" },
            { en: "Jiang Hui's friends and fellow villagers call her the \"flower girl\".", cn: "江慧的朋友和乡亲们叫她“花姑娘”。" },
            { en: "When she was young, Hui often visited her aunt's flower field after school, where she learnt how to grow flowers.", cn: "小时候，慧常常放学后去姑姑的花田，在那里学会了种花。" },
            { en: "She also showed great talent in putting different flowers together beautifully.", cn: "她还展现出把不同花搭配得漂亮的天赋。" },
            { en: "After graduating from university, Hui decided to return to her hometown and start her own flower business.", cn: "大学毕业后，慧决定回乡创办自己的花卉生意。" },
            { en: "To promote sales, she started to sell her flowers online.", cn: "为了促进销售，她开始在网上卖花。" },
            { en: "It was hard at first, but she didn't give up.", cn: "起初很难，但她没有放弃。" },
            { en: "She always patiently explained and offered practical advice to customers.", cn: "她总是耐心解释，并向顾客提供实用建议。" },
            { en: "Gradually, her online shop became more popular.", cn: "渐渐地，她的网店变得更受欢迎。" },
            { en: "She also helped and taught other villagers how to sell agricultural products online.", cn: "她还帮助并教其他村民如何在网上销售农产品。" },
            { en: "\"Many people now know about the agricultural products from our town,\" Hui said with a big smile.", cn: "慧笑着说：“现在很多人知道了我们镇的农产品。”" },
            { en: "\"This makes all the hard work worthwhile!\"", cn: "“这让所有的努力都值得！”" },
            { en: "The village teacher", cn: "乡村教师" },
            { en: "When Yuan Bailing was a little girl, it took her almost an hour to get to school each day, but she loved school so much that she never missed it.", cn: "袁白玲小时候每天上学要花将近一小时，但她非常喜欢上学，从没缺过课。" },
            { en: "As she grew up, she witnessed how her village changed greatly over the years.", cn: "长大后，她见证了村子多年来发生的巨大变化。" },
            { en: "Better roads and bridges have been built.", cn: "更好的道路和桥梁建成了。" },
            { en: "Now it takes only ten minutes for children to get to school.", cn: "现在孩子们上学只需要十分钟。" },
            { en: "As the first person from her village to graduate from university, Bailing decided to return to her hometown to become a teacher.", cn: "作为村里第一个大学毕业生，白玲决定回乡当老师。" },
            { en: "She wants to help more children get a good education and be part of her hometown's growth and development.", cn: "她想帮助更多孩子接受良好教育，并参与家乡的发展。" },
            { en: "Though the area still needs further development, through the courage and hard work of its people—like Bailing—it has a bright future ahead.", cn: "虽然这个地区还需要进一步发展，但凭借像白玲这样的人的勇气和努力，它有着光明的未来。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What did many young people in Mr Yan's hometown use to do?",
        options: ["Work in big cities.", "Work on farms.", "Study abroad.", "Sell products online."],
        answer: 0,
        explain: "原文：Many young people used to work in big cities. 可知许多年轻人过去在大城市工作。"
      },
      {
        type: "choice",
        question: "Which of the following is NOT a change in Ms Wu's farming?",
        options: ["She has large, high-tech greenhouses.", "She grows tons of fruit and vegetables.", "She sells vegetables only at the local market.", "She sells her products in large cities."],
        answer: 2,
        explain: "原文：Now, I have large, high-tech greenhouses ... sell them in large cities. 可知她不再只把蔬菜卖到当地市场，因此 C 项不是变化。"
      },
      {
        type: "choice",
        question: "How long did the old train take to get from Mombasa to Nairobi?",
        options: ["About 4 hours.", "10 hours.", "About 2 hours.", "More than a day."],
        answer: 1,
        explain: "原文：It took 10 hours to get to Nairobi from Mombasa by train. 可知旧火车要 10 小时。"
      },
      {
        type: "choice",
        question: "What does the new railway show according to the article?",
        options: ["China is a rich country.", "Kenya has no ports.", "Old trains are better.", "Different countries can work together to build a better world."],
        answer: 3,
        explain: "原文：Although China and Kenya are far away from each other, the railway shows how different countries can work together to build a better world."
      },
      {
        type: "choice",
        question: "What did the student's family move to?",
        options: ["A smaller flat.", "A house near the school.", "A much larger flat.", "A house in the countryside."],
        answer: 2,
        explain: "原文：My family used to live in a small flat, but now we have moved to a much larger one. 可知他们搬进了大得多的公寓。"
      },
      {
        type: "choice",
        question: "What stays the same in the student's life?",
        options: ["The feeling of love and happiness shared by the family.", "The way of going to school.", "The size of the home.", "The school."],
        answer: 0,
        explain: "原文：one thing stays the same: the feeling of love and happiness shared by my family. 可知不变的是家人共享的爱与幸福。"
      },
      {
        type: "choice",
        question: "Why did Yuan Bailing return to her hometown?",
        options: ["To build roads.", "To sell flowers.", "To grow watermelons.", "To become a teacher and help more children."],
        answer: 3,
        explain: "原文：Bailing decided to return to her hometown to become a teacher. She wants to help more children get a good education ... 可知她回乡当老师、帮助更多孩子。"
      },
      {
        type: "choice",
        question: "How does Jiang Hui help other villagers?",
        options: ["She grows watermelons for them.", "She teaches them how to sell agricultural products online.", "She builds bridges for them.", "She gives them free hats."],
        answer: 1,
        explain: "原文：She also helped and taught other villagers how to sell agricultural products online. 可知她教其他村民在网上销售农产品。"
      },
    ]
  },
  {
    id: 2,
    title: "Unit 2 Inspiring People",
    status: "ready",
    vocab: [
      { word: "admire", pos: "v.", phonetic: "/ədˈmaɪə/", meaning: "钦佩；仰慕", example: "Adam: Who is the person you admire the most?", exampleCn: "你们最钦佩的人是谁？" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "最喜欢的", example: "Yaming: My favourite person is I.M. Pei.", exampleCn: "我最喜欢的人是贝聿铭。" },
      { word: "glass pyramid", pos: "n.", phonetic: "/ɡlɑːs/", meaning: "玻璃金字塔", example: "Adam: Did he design the glass pyramid at the Louvre Museum?", exampleCn: "他设计了卢浮宫的玻璃金字塔吗？" },
      { word: "creative", pos: "adj.", phonetic: "/kɹiˈeɪtɪv/", meaning: "有创造力的", example: "Yaming: It was very creative of him to design it.", exampleCn: "他设计它，真是非常有创意。" },
      { word: "amazing", pos: "adj.", phonetic: "/əˈmeɪzɪŋ/", meaning: "令人惊叹的", example: "Yaming: The Suzhou Museum is also one of his amazing designs.", exampleCn: "苏州博物馆也是他令人惊叹的设计之一。" },
      { word: "balance", pos: "n.", phonetic: "/ˈbæləns/", meaning: "平衡", example: "Yaming: He created a beautiful balance between the East and the West.", exampleCn: "他在东西方之间创造了一种美妙的平衡。" },
      { word: "inspire", pos: "v.", phonetic: "/ɪn.ˈspaɪə(ɹ)/", meaning: "激励；鼓舞", example: "Adam: Who inspires you?", exampleCn: "谁激励着你？" },
      { word: "courage", pos: "n.", phonetic: "/ˈkʌɹɪdʒ/", meaning: "勇气", example: "Chen Jie: She is full of courage and wisdom.", exampleCn: "她充满勇气和智慧。" },
      { word: "wisdom", pos: "n.", phonetic: "/ˈwɪzdəm/", meaning: "智慧", example: "Chen Jie: She is full of courage and wisdom.", exampleCn: "她充满勇气和智慧。" },
      { word: "exchange study", pos: "n.", phonetic: "/ɛksˈtʃeɪndʒ/", meaning: "交换学习", example: "Adam: It's really very nice of him to support and encourage my exchange study here.", exampleCn: "他支持并鼓励我在这里交换学习，真是太好了。" },
      { word: "scientific", pos: "adj.", phonetic: "/ˌsaɪənˈtɪfɪk/", meaning: "科学的", example: "On 25 September 2017, the scientific world was shaken by the news that Chinese professor Zhong Yang had died in a car accident.", exampleCn: "2017 年 9 月 25 日，中国教授钟扬因车祸去世的消息震惊了科学界。" },
      { word: "professor", pos: "n.", phonetic: "/pɹəˈfɛsə/", meaning: "教授", example: "On 25 September 2017, the scientific world was shaken by the news that Chinese professor Zhong Yang had died in a car accident.", exampleCn: "2017 年 9 月 25 日，中国教授钟扬因车祸去世的消息震惊了科学界。" },
      { word: "biologist", pos: "n.", phonetic: "/baɪˈɑːlədʒɪst/", meaning: "生物学家", example: "The well-respected biologist had spent his whole life researching plants and seeds.", exampleCn: "这位备受尊敬的生物学家一生都在研究植物和种子。" },
      { word: "seed bank", pos: "n.", phonetic: "/siːd/", meaning: "种子库", example: "Over the years, he collected many important seeds for China's seed banks.", exampleCn: "多年来，他为中国的种子库收集了许多重要的种子。" },
      { word: "protect", pos: "v.", phonetic: "/pɹəˈtɛkt/", meaning: "保护", example: "These special banks protect all kinds of plant seeds, including the ones we need for food, and they make sure that important plants do not disappear from the world forever.", exampleCn: "这些特殊的种子库保护各种植物种子，包括我们需要作为食物的种子，并确保重要植物不会从世界上永远消失。" },
      { word: "disappear", pos: "v.", phonetic: "/dɪsəˈpiːɹ/", meaning: "消失", example: "These special banks protect all kinds of plant seeds, including the ones we need for food, and they make sure that important plants do not disappear from the world forever.", exampleCn: "这些特殊的种子库保护各种植物种子，包括我们需要作为食物的种子，并确保重要植物不会从世界上永远消失。" },
      { word: "curiosity", pos: "n.", phonetic: "/ˌkjʊəɹɪˈɒsɪti/", meaning: "好奇心", example: "When he was young, he showed a deep love and curiosity for the things he studied.", exampleCn: "年轻时，他对所研究的事物表现出深深的热爱和好奇。" },
      { word: "brave", pos: "v.", phonetic: "/bɹeɪv/", meaning: "勇敢面对", example: "It was very difficult for him to brave the cold weather and great heights.", exampleCn: "对他而言，勇敢面对寒冷天气和高海拔非常困难。" },
      { word: "programme", pos: "n.", phonetic: "/ˈpɹəʊɡɹæm/", meaning: "项目", example: "He began a programme to find and train local students in field research to become scientists.", exampleCn: "他启动了一个项目，寻找并培养当地学生做野外研究，使他们成为科学家。" },
      { word: "exploration", pos: "n.", phonetic: "/ˌɛkspləˈɹeɪʃən/", meaning: "探索", example: "He once said, \"My students will continue on the road of scientific exploration and the seeds we have collected may grow hundreds of years from now.\"", exampleCn: "他曾说：“我的学生将继续走在科学探索的道路上，我们收集的种子也许几百年后还会生长。”" },
      { word: "inspiring", pos: "adj.", phonetic: "/ɪn.ˈspaɪ(ə)ɹɪŋ/", meaning: "鼓舞人心的", example: "To me, one of the most inspiring people in Chinese history is Mozi (about 468–376 BCE).", exampleCn: "在我看来，中国历史上最鼓舞人心的人物之一是墨子（约公元前 468—前 376 年）。" },
      { word: "thinker", pos: "n.", phonetic: "/ˈθɪŋ.kəɹ/", meaning: "思想家", example: "But in fact, above all, he was a great thinker.", exampleCn: "但实际上，最重要的是，他是一位伟大的思想家。" },
      { word: "kingdom", pos: "n.", phonetic: "/ˈkɪŋdəm/", meaning: "王国；诸侯国", example: "Back then, many kingdoms were fighting against each other.", exampleCn: "那时，许多诸侯国互相攻伐。" },
      { word: "peace", pos: "n.", phonetic: "/piːs/", meaning: "和平", example: "To Mozi, this had to stop, so he spent his life trying to bring peace.", exampleCn: "在墨子看来，这种情况必须停止，因此他一生都在努力带来和平。" },
      { word: "kindness", pos: "n.", phonetic: "/ˈkaɪndnəs/", meaning: "善意", example: "It was important to him that everyone should show the same kindness and care to everyone else, whether they were family, friends, or strangers.", exampleCn: "对他而言，每个人都应该对他人表现出同样的善意和关怀，无论对方是家人、朋友还是陌生人，这一点很重要。" },
      { word: "stranger", pos: "n.", phonetic: "/ˈstɹeɪndʒə/", meaning: "陌生人", example: "It was important to him that everyone should show the same kindness and care to everyone else, whether they were family, friends, or strangers.", exampleCn: "对他而言，每个人都应该对他人表现出同样的善意和关怀，无论对方是家人、朋友还是陌生人，这一点很重要。" },
      { word: "avoid", pos: "v.", phonetic: "/əˈvɔɪd/", meaning: "避免", example: "He also believed states should avoid attacking one another.", exampleCn: "他还认为各诸侯国应该避免互相攻击。" },
      { word: "attack", pos: "v.", phonetic: "/əˈtæk/", meaning: "攻击", example: "He also believed states should avoid attacking one another.", exampleCn: "他还认为各诸侯国应该避免互相攻击。" },
      { word: "inspiration", pos: "n.", phonetic: "/ɪnspɨˈɹeɪʃən/", meaning: "激励；灵感", example: "Adam: My biggest inspiration is not a famous person.", exampleCn: "我最大的激励者不是名人。" },
      { word: "mankind", pos: "n.", phonetic: "/mænˈkaɪnd/", meaning: "人类", example: "Now, more than ever, people around the world need to hear the message of peace and love, and work together to build a community of a shared future for mankind.", exampleCn: "现在，世界各国人民比以往任何时候都更需要听到和平与爱的信息，并携手共建人类命运共同体。" },
      { word: "smallpox", pos: "n.", phonetic: "/ˈsmɔːlpɒks/", meaning: "天花", example: "Smallpox used to be one of the worst global diseases.", exampleCn: "天花曾是全球最严重的疾病之一。" },
      { word: "disease", pos: "n.", phonetic: "/dɪˈziːz/", meaning: "疾病", example: "Smallpox used to be one of the worst global diseases.", exampleCn: "天花曾是全球最严重的疾病之一。" },
      { word: "global", pos: "adj.", phonetic: "/ˈɡləʊbəl/", meaning: "全球的", example: "Smallpox used to be one of the worst global diseases.", exampleCn: "天花曾是全球最严重的疾病之一。" },
      { word: "vaccine", pos: "n.", phonetic: "/vækˈsaɪn/", meaning: "疫苗", example: "Jenner invented a new word to describe what he had created: \"vaccine\".", exampleCn: "詹纳发明了一个新词来描述他所创造的东西：“疫苗”。" },
      { word: "apprentice", pos: "n.", phonetic: "/əˈpɹɛntɪs/", meaning: "学徒", example: "At 13, he became an apprentice to a doctor for eight years.", exampleCn: "13 岁时，他成为一位医生的学徒，为期八年。" },
      { word: "passion", pos: "n.", phonetic: "/ˈpæʃn/", meaning: "热情；热爱", example: "It was difficult for him to do well in school, but he had a passion for nature.", exampleCn: "他很难在学校表现出色，但他对大自然充满热情。" },
      { word: "medicine", pos: "n.", phonetic: "/ˈmed(ɪ).sn̩/", meaning: "医学；药", example: "It was hard for doctors to be well-respected at that time because modern medicine had not fully developed.", exampleCn: "那时医生很难受到尊重，因为现代医学还没有充分发展。" },
      { word: "countryside", pos: "n.", phonetic: "/ˈkʌn.tɹiˌsaɪd/", meaning: "乡下；农村", example: "After he finished his studies, Jenner went back to his home in the countryside because he liked it more.", exampleCn: "完成学业后，詹纳回到乡下的家，因为他更喜欢那里。" },
      { word: "milkmaid", pos: "n.", phonetic: "/ˈmɪlkmeɪd/", meaning: "挤奶女工", example: "It was while working as a doctor that Jenner discovered that milkmaids—women who milk cows—rarely got smallpox.", exampleCn: "正是在做医生期间，詹纳发现挤奶女工——为奶牛挤奶的妇女——很少得天花。" },
      { word: "cowpox", pos: "n.", phonetic: "/ˈkaʊpɑːks/", meaning: "牛痘", example: "They often got cowpox, a disease like smallpox, but these milkmaids did not get very sick and they did not die.", exampleCn: "她们常得牛痘，一种类似天花的疾病，但这些挤奶女工病得不重，也没有死亡。" },
    ],
    sentences: [
      { en: "Adam: Hi, everyone.", cn: "大家好。" },
      { en: "Adam: Who is the person you admire the most?", cn: "你们最钦佩的人是谁？" },
      { en: "Yaming: My favourite person is I.M. Pei.", cn: "我最喜欢的人是贝聿铭。" },
      { en: "Adam: Did he design the glass pyramid at the Louvre Museum?", cn: "他设计了卢浮宫的玻璃金字塔吗？" },
      { en: "Yaming: Yes.", cn: "是的。" },
      { en: "Yaming: It was very creative of him to design it.", cn: "他设计它，真是非常有创意。" },
      { en: "Yaming: The Suzhou Museum is also one of his amazing designs.", cn: "苏州博物馆也是他令人惊叹的设计之一。" },
      { en: "Yaming: He created a beautiful balance between the East and the West.", cn: "他在东西方之间创造了一种美妙的平衡。" },
      { en: "Adam: Wow, you really know a lot about him!", cn: "哇，你真的很了解他！" },
      { en: "Yaming: I read books and reports about him.", cn: "我读过关于他的书和报道。" },
      { en: "Yaming: I want to be a creative person like him.", cn: "我想成为一个像他一样有创造力的人。" },
      { en: "Adam: What about you, Chen Jie?", cn: "你呢，陈洁？" },
      { en: "Adam: Who inspires you?", cn: "谁激励着你？" },
      { en: "Chen Jie: Wang Yaping, of course, China's first woman to walk in space.", cn: "当然是王亚平，中国第一位进行太空行走的女性。" },
      { en: "Chen Jie: She is full of courage and wisdom.", cn: "她充满勇气和智慧。" },
      { en: "Chen Jie: She was also the first woman to teach a live class from space.", cn: "她也是第一位从太空进行直播授课的女性。" },
      { en: "Chen Jie: What about you, Adam?", cn: "你呢，亚当？" },
      { en: "Chen Jie: Who do you look up to?", cn: "你钦佩谁？" },
      { en: "Adam: Me?", cn: "我？" },
      { en: "Adam: My biggest inspiration is not a famous person.", cn: "我最大的激励者不是名人。" },
      { en: "Adam: It's my father.", cn: "是我的父亲。" },
      { en: "Adam: It's really very nice of him to support and encourage my exchange study here.", cn: "他支持并鼓励我在这里交换学习，真是太好了。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Inspiring People</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Who is the person you admire the most?</b><br>the person 后接省略关系代词的定语从句 you admire。</li>
          <li><b>My favourite person is I.M. Pei.</b><br>主系表结构；favourite 作定语。</li>
          <li><b>Did he design the glass pyramid at the Louvre Museum?</b><br>Did + 主语 + 动词原形? 一般过去时一般疑问句。</li>
          <li><b>It was very creative of him to design it.</b><br>It was + adj. + of sb. + to do sth.；creative 描述人的品质，用 of。</li>
          <li><b>The Suzhou Museum is also one of his amazing designs.</b><br>one of + 形容词 + 复数名词，表示“……之一”。</li>
          <li><b>He created a beautiful balance between the East and the West.</b><br>between...and... 表示“在……和……之间”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>I read books and reports about him.</b><br>一般过去时 read；about him 作后置定语。</li>
          <li><b>I want to be a creative person like him.</b><br>want to be；like him 作后置定语。</li>
          <li><b>What about you, Chen Jie?</b><br>What about...? 承上启下，询问对方。</li>
          <li><b>Who inspires you?</b><br>who 作主语；一般现在时。</li>
          <li><b>Wang Yaping, of course, China's first woman to walk in space.</b><br>同位语；the first + 名词 + to do 结构。</li>
          <li><b>She is full of courage and wisdom.</b><br>be full of + 名词；and 连接并列名词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>She was also the first woman to teach a live class from space.</b><br>the first + 名词 + to do 作后置定语。</li>
          <li><b>Who do you look up to?</b><br>look up to sb. 钦佩某人；who 作介词宾语。</li>
          <li><b>It's really very nice of him to support and encourage my exchange study here.</b><br>It is + adj. + of sb. + to do sth.；support 与 encourage 并列。</li>
          <li><b>the scientific world was shaken by the news that Chinese professor Zhong Yang had died in a car accident</b><br>一般过去时被动语态 was shaken by；that 引导同位语从句；had died 是过去完成时。</li>
          <li><b>The well-respected biologist had spent his whole life researching plants and seeds.</b><br>过去完成时 had spent；spend one's life doing sth. 表示“一生从事……”。</li>
          <li><b>These special banks protect all kinds of plant seeds, including the ones we need for food.</b><br>protect + 名词；including 是介词，表示“包括”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>they make sure that important plants do not disappear from the world forever</b><br>make sure that... 引导宾语从句；do not disappear 是否定谓语。</li>
          <li><b>When he was young, he showed a deep love and curiosity for the things he studied.</b><br>when 引导时间状语从句；he studied 是省略关系代词的定语从句。</li>
          <li><b>He was an excellent student, entering university at the early age of 15.</b><br>entering... 是现在分词短语作伴随状语；at the early age of 15。</li>
          <li><b>There, he studied radio engineering and later became interested in plants.</b><br>and 连接并列谓语；be interested in 是固定搭配。</li>
          <li><b>The research and study of plants, especially the seeds, became the focus of his life after he became a professor at Fudan University.</b><br>after 引导时间状语从句；especially the seeds 是插入语。</li>
          <li><b>It is important for seed banks to include many different kinds of seeds.</b><br>It is + adj. + for sb./sth. + to do sth.；it 是形式主语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>When Zhong Yang discovered that there was not enough research of the seeds from Xizang, he went there to collect seeds himself.</b><br>when 引导时间状语从句；that 引导宾语从句；to collect 作目的状语。</li>
          <li><b>It was very difficult for him to brave the cold weather and great heights.</b><br>It was + adj. + for sb. + to do sth.；brave 在这里是动词“勇敢面对”。</li>
          <li><b>He sometimes fell sick, but he always continued with his work.</b><br>but 连接转折；fell 是 fall 的过去式。</li>
          <li><b>Zhong Yang knew it was better to include more people when doing important work.</b><br>knew 后接宾语从句；when doing 是省略主语的时间状语。</li>
          <li><b>Their hard work provided the world with lots of new information about the plants in China.</b><br>provide sb. with sth. 表示“为某人提供某物”。</li>
          <li><b>His love for his job and research lives on in his students.</b><br>live on 是固定短语，表示“继续存在”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>To me, one of the most inspiring people in Chinese history is Mozi (about 468–376 BCE).</b><br>one of + the most + 形容词 + 复数名词，作主语时谓语用单数 is。</li>
          <li><b>It is said that Mozi was a soldier, good at woodwork, and was the inventor of the kite.</b><br>It is said that... 是固定句型，it 是形式主语。</li>
          <li><b>But in fact, above all, he was a great thinker.</b><br>above all 作插入语，表示“最重要的是”。</li>
          <li><b>Mozi lived during the Warring States Period.</b><br>during + 名词表示时间；一般过去时。</li>
          <li><b>Back then, many kingdoms were fighting against each other.</b><br>过去进行时 were fighting 表示当时持续的动作。</li>
          <li><b>In these wars, the common people were always hurt.</b><br>一般过去时被动语态 were hurt。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>To Mozi, this had to stop, so he spent his life trying to bring peace.</b><br>had to 表示“必须”；spend one's life doing sth.；so 表结果。</li>
          <li><b>His idea of love was one reason that Mozi wanted peace.</b><br>that 引导定语从句，说明 reason 的内容。</li>
          <li><b>It was important to him that everyone should show the same kindness and care to everyone else, whether they were family, friends, or strangers.</b><br>It was + adj. + that 从句；whether...or... 引导让步状语从句。</li>
          <li><b>He also believed states should avoid attacking one another.</b><br>believed 后接宾语从句；avoid + 动名词。</li>
          <li><b>Though Mozi lived more than 2,000 years ago, his ideas live on.</b><br>though 引导让步状语从句；live on 表示“继续存在”。</li>
          <li><b>I think he is still a great inspiration to many people.</b><br>I think 后接宾语从句；inspiration to sb. 表示“对某人的激励”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Now, more than ever, people around the world need to hear the message of peace and love, and work together to build a community of a shared future for mankind.</b><br>need to do sth.；and 连接两个不定式；more than ever 作插入语。</li>
          <li><b>To me, one of the most inspiring people in Chinese history is Mozi (about 468–376 BCE).</b><br>to me 表示“在我看来”，常置于句首作状语。</li>
          <li><b>Smallpox used to be one of the worst global diseases.</b><br>used to be 表示“过去曾经是”。</li>
          <li><b>It killed millions of people in history.</b><br>millions of 表示“数百万的”；一般过去时。</li>
          <li><b>However, we do not hear much about it anymore.</b><br>however 表转折；not...anymore 表示“不再”。</li>
          <li><b>This happened mainly because of the work of Edward Jenner (1749–1823), an English doctor and scientist.</b><br>because of + 名词；同位语说明 Jenner。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>His parents died when he was young, and his elder brother raised him.</b><br>when 引导时间状语从句；and 连接并列分句。</li>
          <li><b>It was difficult for him to do well in school, but he had a passion for nature.</b><br>It was + adj. + for sb. + to do sth.；but 表转折。</li>
          <li><b>At 13, he became an apprentice to a doctor for eight years.</b><br>at + 年龄；become an apprentice to 表示“成为……的学徒”。</li>
          <li><b>An apprentice is a young person who learns a job by working for someone else.</b><br>who 引导定语从句修饰 a young person。</li>
          <li><b>It was hard for doctors to be well-respected at that time because modern medicine had not fully developed.</b><br>It was + adj. + for sb. + to do sth.；because 引导原因状语从句；过去完成时。</li>
          <li><b>After he finished his studies, Jenner went back to his home in the countryside because he liked it more.</b><br>after 引导时间状语从句；because 引导原因状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 10</h3>
        <ul>
          <li><b>It was while working as a doctor that Jenner discovered that milkmaids—women who milk cows—rarely got smallpox.</b><br>强调句型 It was ... that ...；while working 省略主语。</li>
          <li><b>To test this, Jenner came up with the idea of first giving some people cowpox, then giving them smallpox.</b><br>不定式表目的；come up with；of doing 作定语。</li>
          <li><b>After many other tests, he realized that cowpox could actually be used to protect people from getting smallpox.</b><br>宾语从句；be used to do sth.。</li>
          <li><b>The word comes from the Latin word for "cow".</b><br>come from 表示“来自”；引号表示引用。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>the person you admire the most 你最钦佩的人</li>
          <li>one of his amazing designs 他令人惊叹的设计之一</li>
          <li>create a balance between ... and ... 在……和……之间创造平衡</li>
          <li>know a lot about 对……了解很多</li>
          <li>read books and reports about 阅读关于……的书和报道</li>
          <li>want to be ... 想成为……</li>
          <li>what about ... ……呢</li>
          <li>be full of courage and wisdom 充满勇气和智慧</li>
          <li>the first woman to do sth. 第一位做某事的女性</li>
          <li>look up to sb. 钦佩某人</li>
          <li>support and encourage 支持并鼓励</li>
          <li>exchange study 交换学习</li>
          <li>walk in space 太空行走</li>
          <li>of course 当然</li>
          <li>be shaken by 被……震惊</li>
          <li>spend one's life doing sth. 一生做某事</li>
          <li>over the years 多年来</li>
          <li>all kinds of 各种各样的</li>
          <li>make sure 确保</li>
          <li>be born 出生</li>
          <li>at the age of 15 在 15 岁</li>
          <li>become interested in 对……产生兴趣</li>
          <li>the focus of one's life 生活的重心</li>
          <li>brave the cold weather 勇敢面对寒冷天气</li>
          <li>continue with 继续</li>
          <li>train sb. to do sth. 培养某人做某事</li>
          <li>provide sb. with sth. 为某人提供某物</li>
          <li>leave behind 留下</li>
          <li>one of the most inspiring people 最鼓舞人心的人物之一</li>
          <li>in Chinese history 在中国历史上</li>
          <li>It is said that ... 据说……</li>
          <li>be good at 擅长</li>
          <li>the inventor of the kite 风筝的发明者</li>
          <li>in fact 事实上</li>
          <li>above all 最重要的是</li>
          <li>the Warring States Period 战国时期</li>
          <li>fight against 与……作战</li>
          <li>the common people 普通百姓</li>
          <li>spend one's life doing sth. 一生做某事</li>
          <li>bring peace 带来和平</li>
          <li>avoid doing sth. 避免做某事</li>
          <li>live on 继续存在</li>
          <li>used to be 过去曾经是</li>
          <li>millions of 数百万的</li>
          <li>in history 历史上</li>
          <li>no longer 不再</li>
          <li>because of 因为；由于</li>
          <li>have a passion for 对……充满热情</li>
          <li>at the age of 13 在 13 岁时</li>
          <li>in one's free time 在某人的空闲时间</li>
          <li>come up with 想出</li>
          <li>be used to do sth. 被用来做某事</li>
          <li>protect sb. from sth. 保护某人免受……</li>
          <li>die from 死于</li>
          <li>pioneering research 开创性研究</li>
          <li>protect people from getting smallpox 保护人们不得天花</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Inspiring People · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · Who do we admire?",
          sentences: [
            { en: "Adam: Hi, everyone.", cn: "大家好。" },
            { en: "Adam: Who is the person you admire the most?", cn: "你们最钦佩的人是谁？" },
            { en: "Yaming: My favourite person is I.M. Pei.", cn: "我最喜欢的人是贝聿铭。" },
            { en: "Adam: Did he design the glass pyramid at the Louvre Museum?", cn: "他设计了卢浮宫的玻璃金字塔吗？" },
            { en: "Yaming: Yes.", cn: "是的。" },
            { en: "Yaming: It was very creative of him to design it.", cn: "他设计它，真是非常有创意。" },
            { en: "Yaming: The Suzhou Museum is also one of his amazing designs.", cn: "苏州博物馆也是他令人惊叹的设计之一。" },
            { en: "Yaming: He created a beautiful balance between the East and the West.", cn: "他在东西方之间创造了一种美妙的平衡。" },
            { en: "Adam: Wow, you really know a lot about him!", cn: "哇，你真的很了解他！" },
            { en: "Yaming: I read books and reports about him.", cn: "我读过关于他的书和报道。" },
            { en: "Yaming: I want to be a creative person like him.", cn: "我想成为一个像他一样有创造力的人。" },
            { en: "Adam: What about you, Chen Jie?", cn: "你呢，陈洁？" },
            { en: "Adam: Who inspires you?", cn: "谁激励着你？" },
            { en: "Chen Jie: Wang Yaping, of course, China's first woman to walk in space.", cn: "当然是王亚平，中国第一位进行太空行走的女性。" },
            { en: "Chen Jie: She is full of courage and wisdom.", cn: "她充满勇气和智慧。" },
            { en: "Chen Jie: She was also the first woman to teach a live class from space.", cn: "她也是第一位从太空进行直播授课的女性。" },
            { en: "Chen Jie: What about you, Adam?", cn: "你呢，亚当？" },
            { en: "Chen Jie: Who do you look up to?", cn: "你钦佩谁？" },
            { en: "Adam: Me?", cn: "我？" },
            { en: "Adam: My biggest inspiration is not a famous person.", cn: "我最大的激励者不是名人。" },
            { en: "Adam: It's my father.", cn: "是我的父亲。" },
            { en: "Adam: It's really very nice of him to support and encourage my exchange study here.", cn: "他支持并鼓励我在这里交换学习，真是太好了。" },
          ]
        },
        {
          heading: "Section B 1b · The Inspiring Seed Scientist",
          sentences: [
            { en: "On 25 September 2017, the scientific world was shaken by the news that Chinese professor Zhong Yang had died in a car accident.", cn: "2017 年 9 月 25 日，中国教授钟扬因车祸去世的消息震惊了科学界。" },
            { en: "The well-respected biologist had spent his whole life researching plants and seeds.", cn: "这位备受尊敬的生物学家一生都在研究植物和种子。" },
            { en: "Over the years, he collected many important seeds for China's seed banks.", cn: "多年来，他为中国的种子库收集了许多重要的种子。" },
            { en: "These special banks protect all kinds of plant seeds, including the ones we need for food, and they make sure that important plants do not disappear from the world forever.", cn: "这些特殊的种子库保护各种植物种子，包括我们需要作为食物的种子，并确保重要植物不会从世界上永远消失。" },
            { en: "Zhong Yang was born in 1964.", cn: "钟扬出生于 1964 年。" },
            { en: "When he was young, he showed a deep love and curiosity for the things he studied.", cn: "年轻时，他对所研究的事物表现出深深的热爱和好奇。" },
            { en: "He was an excellent student, entering university at the early age of 15.", cn: "他是个优秀的学生，15 岁就上了大学。" },
            { en: "There, he studied radio engineering and later became interested in plants.", cn: "在那里，他学习无线电工程，后来对植物产生了兴趣。" },
            { en: "The research and study of plants, especially the seeds, became the focus of his life after he became a professor at Fudan University.", cn: "植物研究，尤其是种子研究，在他成为复旦大学教授后成为他生活的重心。" },
            { en: "It is important for seed banks to include many different kinds of seeds.", cn: "种子库包含许多不同种类的种子是很重要的。" },
            { en: "When Zhong Yang discovered that there was not enough research of the seeds from Xizang, he went there to collect seeds himself.", cn: "钟扬发现对西藏种子的研究不足时，便亲自去那里收集种子。" },
            { en: "In 2001, he began his travels across Xizang.", cn: "2001 年，他开始穿越西藏的考察之旅。" },
            { en: "It was very difficult for him to brave the cold weather and great heights.", cn: "对他而言，勇敢面对寒冷天气和高海拔非常困难。" },
            { en: "He sometimes fell sick, but he always continued with his work.", cn: "他有时会生病，但总是继续工作。" },
            { en: "Zhong Yang knew it was better to include more people when doing important work.", cn: "钟扬知道做重要工作时，让更多人参与更好。" },
            { en: "He began a programme to find and train local students in field research to become scientists.", cn: "他启动了一个项目，寻找并培养当地学生做野外研究，使他们成为科学家。" },
            { en: "Together, he and his team collected more than 40 million seeds from around 1,000 plants.", cn: "他和团队一起从约 1,000 种植物中收集了超过 4,000 万粒种子。" },
            { en: "Their hard work provided the world with lots of new information about the plants in China.", cn: "他们的辛勤工作为世界提供了大量关于中国植物的新信息。" },
            { en: "Zhong Yang left behind more than just a huge collection of seeds.", cn: "钟扬留下的不仅仅是一大批种子。" },
            { en: "His love for his job and research lives on in his students.", cn: "他对工作和研究的热爱在学生身上延续。" },
            { en: "He once said, \"My students will continue on the road of scientific exploration and the seeds we have collected may grow hundreds of years from now.\"", cn: "他曾说：“我的学生将继续走在科学探索的道路上，我们收集的种子也许几百年后还会生长。”" },
          ]
        },
        {
          heading: "Section B · 3a · Mozi",
          sentences: [
            { en: "To me, one of the most inspiring people in Chinese history is Mozi (about 468–376 BCE).", cn: "在我看来，中国历史上最鼓舞人心的人物之一是墨子（约公元前 468—前 376 年）。" },
            { en: "It is said that Mozi was a soldier, good at woodwork, and was the inventor of the kite.", cn: "相传墨子是一名士兵，擅长木工，还是风筝的发明者。" },
            { en: "But in fact, above all, he was a great thinker.", cn: "但实际上，最重要的是，他是一位伟大的思想家。" },
            { en: "Mozi lived during the Warring States Period.", cn: "墨子生活在战国时期。" },
            { en: "Back then, many kingdoms were fighting against each other.", cn: "那时，许多诸侯国互相攻伐。" },
            { en: "In these wars, the common people were always hurt.", cn: "在这些战争中，普通百姓总是受到伤害。" },
            { en: "To Mozi, this had to stop, so he spent his life trying to bring peace.", cn: "在墨子看来，这种情况必须停止，因此他一生都在努力带来和平。" },
            { en: "His idea of love was one reason that Mozi wanted peace.", cn: "他的“爱”的思想是墨子想要和平的一个原因。" },
            { en: "It was important to him that everyone should show the same kindness and care to everyone else, whether they were family, friends, or strangers.", cn: "对他而言，每个人都应该对他人表现出同样的善意和关怀，无论对方是家人、朋友还是陌生人，这一点很重要。" },
            { en: "He also believed states should avoid attacking one another.", cn: "他还认为各诸侯国应该避免互相攻击。" },
            { en: "Though Mozi lived more than 2,000 years ago, his ideas live on.", cn: "虽然墨子生活在两千多年前，但他的思想仍然存在。" },
            { en: "I think he is still a great inspiration to many people.", cn: "我认为他仍然是许多人的巨大激励。" },
            { en: "Now, more than ever, people around the world need to hear the message of peace and love, and work together to build a community of a shared future for mankind.", cn: "现在，世界各国人民比以往任何时候都更需要听到和平与爱的信息，并携手共建人类命运共同体。" },
          ]
        },
        {
          heading: "Reading Plus · Edward Jenner and the Battle Against Smallpox",
          sentences: [
            { en: "Smallpox used to be one of the worst global diseases.", cn: "天花曾是全球最严重的疾病之一。" },
            { en: "It killed millions of people in history.", cn: "它在历史上夺去了数百万人的生命。" },
            { en: "However, we do not hear much about it anymore.", cn: "然而，我们已经很少听到它了。" },
            { en: "Why?", cn: "为什么呢？" },
            { en: "Because it is no longer around in nature.", cn: "因为它在自然界中已经不存在了。" },
            { en: "This happened mainly because of the work of Edward Jenner (1749–1823), an English doctor and scientist.", cn: "这主要归功于英国医生、科学家爱德华·詹纳（1749—1823）的工作。" },
            { en: "Jenner did not have an easy childhood.", cn: "詹纳的童年并不轻松。" },
            { en: "His parents died when he was young, and his elder brother raised him.", cn: "他年幼时父母就去世了，由哥哥抚养长大。" },
            { en: "It was difficult for him to do well in school, but he had a passion for nature.", cn: "他很难在学校表现出色，但他对大自然充满热情。" },
            { en: "At 13, he became an apprentice to a doctor for eight years.", cn: "13 岁时，他成为一位医生的学徒，为期八年。" },
            { en: "An apprentice is a young person who learns a job by working for someone else.", cn: "学徒是通过为别人工作来学习一门职业的年轻人。" },
            { en: "It was hard for doctors to be well-respected at that time because modern medicine had not fully developed.", cn: "那时医生很难受到尊重，因为现代医学还没有充分发展。" },
            { en: "When he was 21, he studied at a hospital in London.", cn: "21 岁时，他在伦敦的一家医院学习。" },
            { en: "After he finished his studies, Jenner went back to his home in the countryside because he liked it more.", cn: "完成学业后，詹纳回到乡下的家，因为他更喜欢那里。" },
            { en: "There, he became a family doctor and people started to hear about his good work.", cn: "在那里，他成为家庭医生，人们开始听说他出色的工作。" },
            { en: "In his free time, he continued to do research and study nature.", cn: "在空闲时间，他继续做研究、研究自然。" },
            { en: "It was while working as a doctor that Jenner discovered that milkmaids—women who milk cows—rarely got smallpox.", cn: "正是在做医生期间，詹纳发现挤奶女工——为奶牛挤奶的妇女——很少得天花。" },
            { en: "They often got cowpox, a disease like smallpox, but these milkmaids did not get very sick and they did not die.", cn: "她们常得牛痘，一种类似天花的疾病，但这些挤奶女工病得不重，也没有死亡。" },
            { en: "He wondered: Do milkmaids get protected from smallpox just because they often get cowpox?", cn: "他想知道：挤奶女工不得天花，仅仅是因为她们常得牛痘吗？" },
            { en: "To test this, Jenner came up with the idea of first giving some people cowpox, then giving them smallpox.", cn: "为了验证这一点，詹纳想到一个办法：先让一些人得牛痘，再让他们接触天花。" },
            { en: "These people did not get the smallpox!", cn: "这些人没有得天花！" },
            { en: "After many other tests, he realized that cowpox could actually be used to protect people from getting smallpox.", cn: "经过许多其他试验后，他意识到牛痘实际上可以用来保护人们不得天花。" },
            { en: "Jenner invented a new word to describe what he had created: \"vaccine\".", cn: "詹纳发明了一个新词来描述他所创造的东西：“疫苗”。" },
            { en: "The word comes from the Latin word for \"cow\".", cn: "这个词来自拉丁语中表示“牛”的单词。" },
            { en: "It was wonderful that, because of Jenner's work, smallpox is not around anymore and people no longer die from it.", cn: "奇妙的是，多亏詹纳的工作，天花不再存在，人们也不再因它而死。" },
            { en: "His pioneering research has been used to create vaccines for other diseases.", cn: "他的开创性研究已被用于研制其他疾病的疫苗。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Who is Yaming's favourite person?",
        options: ["I.M. Pei.", "Wang Yaping.", "Adam's father.", "Mozi."],
        answer: 0,
        explain: "原文：My favourite person is I.M. Pei. 可知 Yaming 最钦佩的是建筑师贝聿铭。"
      },
      {
        type: "choice",
        question: "Why does Adam look up to his father?",
        options: ["His father is a famous architect.", "His father supports and encourages his exchange study.", "His father designed the Suzhou Museum.", "His father is a scientist."],
        answer: 1,
        explain: "原文：It's really very nice of him to support and encourage my exchange study here. 可知父亲支持并鼓励他来交换学习。"
      },
      {
        type: "choice",
        question: "Why did Zhong Yang go to Xizang?",
        options: ["To travel for fun.", "To become a teacher there.", "Because there was not enough research on seeds from Xizang.", "Because he was born there."],
        answer: 2,
        explain: "原文：When Zhong Yang discovered that there was not enough research of the seeds from Xizang, he went there to collect seeds himself. 可知因西藏种子研究不足。"
      },
      {
        type: "choice",
        question: "What did Zhong Yang's team achieve?",
        options: ["They built a new university.", "They invented the kite.", "They wrote a book about Mozi.", "They collected more than 40 million seeds from around 1,000 plants."],
        answer: 3,
        explain: "原文：Together, he and his team collected more than 40 million seeds from around 1,000 plants. 可知团队收集了 4,000 多万粒种子。"
      },
      {
        type: "choice",
        question: "What did Mozi spend his life trying to do?",
        options: ["To bring peace.", "To make kites.", "To become a soldier.", "To build kingdoms."],
        answer: 0,
        explain: "原文：so he spent his life trying to bring peace. 可知墨子一生努力带来和平。"
      },
      {
        type: "choice",
        question: "What did Mozi believe states should do?",
        options: ["They should attack one another.", "They should avoid attacking one another.", "They should only care for their family.", "They should stop trading."],
        answer: 1,
        explain: "原文：He also believed states should avoid attacking one another. 可知他主张国家之间避免互相攻击。"
      },
      {
        type: "choice",
        question: "What did Jenner notice about milkmaids?",
        options: ["They never got any disease.", "They were usually very sick.", "They rarely got smallpox because they often got cowpox.", "They worked in hospitals."],
        answer: 2,
        explain: "原文：milkmaids—women who milk cows—rarely got smallpox. They often got cowpox... 可知挤奶女工因常得牛痘而很少得天花。"
      },
      {
        type: "choice",
        question: "Where does the word \"vaccine\" come from?",
        options: ["From a milkmaid's name.", "From the name of a hospital.", "From the Latin word for \"doctor\".", "From the Latin word for \"cow\"."],
        answer: 3,
        explain: "原文：The word comes from the Latin word for \"cow\". 可知 vaccine 来自拉丁语中“牛”的词。"
      },
    ]
  },
  {
    id: 3,
    title: "Unit 3 Smart Learning",
    status: "ready",
    vocab: [
      { word: "podcast", pos: "n.", phonetic: "/ˈpɑːdkæst/", meaning: "播客", example: "Ella: Hi, this is Ella's podcast.", exampleCn: "大家好，这里是埃拉的播客。" },
      { word: "guest", pos: "n.", phonetic: "/ɡɛst/", meaning: "嘉宾", example: "Ella: Today's guest is Binbin.", exampleCn: "今天的嘉宾是彬彬。" },
      { word: "active", pos: "adj.", phonetic: "/ˈæk.tɪv/", meaning: "主动的；积极的", example: "Binbin: For learning English, I think first you need to become an active learner.", exampleCn: "学英语的话，我觉得首先得做一个主动学习者。" },
      { word: "learner", pos: "n.", phonetic: "/ˈlɜɹnəɹ/", meaning: "学习者", example: "Binbin: For learning English, I think first you need to become an active learner.", exampleCn: "学英语的话，我觉得首先得做一个主动学习者。" },
      { word: "practise", pos: "v.", phonetic: "/ˈpɹæktɪs/", meaning: "练习", example: "Binbin: Well, because I want to speak English well, I practise English all the time.", exampleCn: "嗯，因为我想把英语说好，所以一直都在练英语。" },
      { word: "repeat", pos: "v.", phonetic: "/rɪˈpiːt/", meaning: "重复；跟读", example: "Binbin: I repeat the dialogues from the films I like.", exampleCn: "我跟读我喜欢电影里的对话。" },
      { word: "dialogue", pos: "n.", phonetic: "/ˈdaɪəlɑɡ/", meaning: "对话", example: "Binbin: I repeat the dialogues from the films I like.", exampleCn: "我跟读我喜欢电影里的对话。" },
      { word: "diary", pos: "n.", phonetic: "/ˈdaɪəɹi/", meaning: "日记", example: "Binbin: I read English books, and sometimes I write my diary in English.", exampleCn: "我读英文书，有时还用英语写日记。" },
      { word: "step", pos: "n.", phonetic: "/stɛp/", meaning: "步；步骤", example: "Binbin: I mean you just have to take things step by step.", exampleCn: "我的意思是，得循序渐进。" },
      { word: "language", pos: "n.", phonetic: "/ˈlæŋɡwɪdʒ/", meaning: "语言", example: "Binbin: You need to spend time using the language.", exampleCn: "你要花时间去“用”这门语言。" },
      { word: "ability", pos: "n.", phonetic: "/əˈ.bɪl.ɪ.ti/", meaning: "能力", example: "Everyone has the ability to learn.", exampleCn: "每个人都有学习的能力。" },
      { word: "expert", pos: "n.", phonetic: "/ˈɛkspəːt/", meaning: "专家", example: "Experts on the science of learning will tell you that anyone can become a successful learner.", exampleCn: "学习科学领域的专家会告诉你，任何人都能成为成功的学习者。" },
      { word: "realize", pos: "v.", phonetic: "/ˈɹɪə.laɪz/", meaning: "意识到", example: "However, many students do not realize this, and they have trouble learning.", exampleCn: "然而，许多学生没有意识到这一点，在学习上遇到困难。" },
      { word: "growth mindset", pos: "n.", phonetic: "/ɡɹəʊθ/", meaning: "成长型思维", example: "Studies show that the first key to becoming a successful learner is to have a growth mindset.", exampleCn: "研究表明，成为成功学习者的首要关键是拥有成长型思维。" },
      { word: "goal", pos: "n.", phonetic: "/ɡɒʊl/", meaning: "目标", example: "It also means setting goals, taking action, and meeting challenges.", exampleCn: "它也意味着设定目标、采取行动、迎接挑战。" },
      { word: "challenge", pos: "n. / v.", phonetic: "/ˈtʃæl.əndʒ/", meaning: "挑战", example: "It also means setting goals, taking action, and meeting challenges.", exampleCn: "它也意味着设定目标、采取行动、迎接挑战。" },
      { word: "mistake", pos: "n.", phonetic: "/mɪˈsteɪk/", meaning: "错误", example: "People with a growth mindset see mistakes as chances for learning, as they teach us how to improve.", exampleCn: "拥有成长型思维的人把错误看作学习的机会，因为错误教会我们如何进步。" },
      { word: "improve", pos: "v.", phonetic: "/ɪmˈpɹuːv/", meaning: "进步；改善", example: "People with a growth mindset see mistakes as chances for learning, as they teach us how to improve.", exampleCn: "拥有成长型思维的人把错误看作学习的机会，因为错误教会我们如何进步。" },
      { word: "guidance", pos: "n.", phonetic: "/ˈɡaɪdəns/", meaning: "指导", example: "Sometimes it is also important to get guidance from a teacher or a coach.", exampleCn: "有时从老师或教练那里获得指导也很重要。" },
      { word: "feedback", pos: "n.", phonetic: "/ˈfiːdˌbæk/", meaning: "反馈", example: "They can show us the right way to practise and give us important feedback and advice.", exampleCn: "他们能告诉我们正确的练习方法，并给出重要反馈和建议。" },
      { word: "love of books", pos: "n.", phonetic: "/lʊv/", meaning: "对书的热爱", example: "Ella: Oh, you must spend a lot of time studying!", exampleCn: "哦，那你一定花了很多时间学习吧！" },
      { word: "come from", pos: "phr.", phonetic: "/kʌm/", meaning: "来自", example: "Binbin: I repeat the dialogues from the films I like.", exampleCn: "我跟读我喜欢电影里的对话。" },
      { word: "full of", pos: "phr.", phonetic: "/fʊl/", meaning: "充满", example: "Ella: Oh, you must spend a lot of time studying!", exampleCn: "哦，那你一定花了很多时间学习吧！" },
      { word: "subject", pos: "n.", phonetic: "/ˈsʌb.dʒɪkt/", meaning: "主题；题材", example: "Because of my mother's love of reading, our home is full of books on different subjects.", exampleCn: "因为母亲爱读书，我们家到处是不同题材的书。" },
      { word: "knee", pos: "n.", phonetic: "/niː/", meaning: "膝盖", example: "When I was a child, my mother sat me on her knee, told me stories, and taught me how to read.", exampleCn: "小时候，母亲让我坐在她的膝上，给我讲故事，教我识字。" },
      { word: "by oneself", pos: "phr.", phonetic: "/baɪ/", meaning: "独自", example: "Ella: What do you mean by that?", exampleCn: "你这话是什么意思？" },
      { word: "no longer", pos: "phr.", phonetic: "/nəʊ/", meaning: "不再", example: "Soon, I was reading by myself, and I found children's books no longer kept me interested.", exampleCn: "很快，我就能自己阅读了；我发现儿童读物不再能引起我的兴趣。" },
      { word: "popular science", pos: "n.", phonetic: "/ˈpɒpjʊlə/", meaning: "科普", example: "Experts on the science of learning will tell you that anyone can become a successful learner.", exampleCn: "学习科学领域的专家会告诉你，任何人都能成为成功的学习者。" },
      { word: "shelf", pos: "n.", phonetic: "/ʃɛlf/", meaning: "书架", example: "After dinner, I would just pick out a book from the shelf to read in my room.", exampleCn: "晚饭后，我总会从书架上挑一本书回房间读。" },
      { word: "confident", pos: "adj.", phonetic: "/ˈkɒn.fɪ.dənt/", meaning: "自信的", example: "I believe that reading has helped me a lot with my schoolwork and made me more confident about my future.", exampleCn: "我相信，阅读对我的学业帮助很大，也让我对未来更加自信。" },
      { word: "procrastination", pos: "n.", phonetic: "/pɹəʊˌkɹæs.tɪˈneɪ.ʃən/", meaning: "拖延", example: "The Problem of Procrastination", exampleCn: "拖延的问题" },
      { word: "essay", pos: "n.", phonetic: "/ˈɛˌseɪ/", meaning: "文章；论文", example: "Cathy knows that she has an essay due on Monday.", exampleCn: "凯西知道她周一要交一篇论文。" },
      { word: "due", pos: "adj.", phonetic: "/dʒʉː/", meaning: "到期的；应付的", example: "Cathy knows that she has an essay due on Monday.", exampleCn: "凯西知道她周一要交一篇论文。" },
      { word: "deadline", pos: "n.", phonetic: "/ˈdɛdˌlaɪn/", meaning: "截止日期", example: "Second, break large projects into small parts, each with their own smaller deadline.", exampleCn: "第二，把大项目拆成小块，每块设定更小的截止时间。" },
      { word: "negative", pos: "adj.", phonetic: "/ˈnɛ(e)ɡəˌɾɪv/", meaning: "消极的", example: "Some research shows that we procrastinate because of negative feelings, such as fear or worry.", exampleCn: "一些研究显示，我们拖延是因为负面情绪，比如害怕或担忧。" },
      { word: "fail", pos: "v.", phonetic: "/feɪl/", meaning: "失败", example: "We think that we might fail.", exampleCn: "我们觉得自己可能会失败。" },
      { word: "forgive", pos: "v.", phonetic: "/fɚˈɡɪv/", meaning: "原谅", example: "We need to forgive ourselves for failing.", exampleCn: "我们需要原谅自己失败。" },
      { word: "temptation", pos: "n.", phonetic: "/tɛmpˈteɪʃən/", meaning: "诱惑", example: "Finally, remove temptation.", exampleCn: "最后，消除诱惑。" },
      { word: "distraction", pos: "n.", phonetic: "/dɪsˈtɹækʃən/", meaning: "分心的事物；干扰", example: "Find a place to work that does not have such distractions.", exampleCn: "找一个没有这类干扰的地方工作。" },
      { word: "overcome", pos: "v.", phonetic: "/ˌəʊvəˈkʌm/", meaning: "克服", example: "In the end, it is up to you and the actions you take to overcome procrastination.", exampleCn: "归根结底，克服拖延取决于你和你采取的行动。" },
    ],
    sentences: [
      { en: "Ella: Hi, this is Ella's podcast.", cn: "大家好，这里是埃拉的播客。" },
      { en: "Ella: Today's guest is Binbin.", cn: "今天的嘉宾是彬彬。" },
      { en: "Ella: He's going to give us some ideas for learning English.", cn: "他会给我们分享一些学英语的方法。" },
      { en: "Binbin: Hi, Ella.", cn: "你好，埃拉。" },
      { en: "Binbin: Thanks for having me!", cn: "谢谢邀请我！" },
      { en: "Binbin: For learning English, I think first you need to become an active learner.", cn: "学英语的话，我觉得首先得做一个主动学习者。" },
      { en: "Ella: What do you mean by that?", cn: "你这话是什么意思？" },
      { en: "Binbin: Well, because I want to speak English well, I practise English all the time.", cn: "嗯，因为我想把英语说好，所以一直都在练英语。" },
      { en: "Ella: Oh, you must spend a lot of time studying!", cn: "哦，那你一定花了很多时间学习吧！" },
      { en: "Binbin: Well, it doesn't mean you have to study all the time.", cn: "其实这不代表你得一直“学”。" },
      { en: "Binbin: You need to spend time using the language.", cn: "你要花时间去“用”这门语言。" },
      { en: "Binbin: For example, I speak English with friends.", cn: "比如，我和朋友用英语聊天。" },
      { en: "Binbin: I repeat the dialogues from the films I like.", cn: "我跟读我喜欢电影里的对话。" },
      { en: "Binbin: I read English books, and sometimes I write my diary in English.", cn: "我读英文书，有时还用英语写日记。" },
      { en: "Ella: Wow!", cn: "哇！" },
      { en: "Ella: I guess you really enjoy learning.", cn: "看来你真的很享受学习。" },
      { en: "Binbin: Yes, it's true!", cn: "对，确实是！" },
      { en: "Binbin: But you see, I started out at zero and came across problems.", cn: "不过你看，我也是从零开始，中途碰到过很多问题。" },
      { en: "Binbin: I mean you just have to take things step by step.", cn: "我的意思是，得循序渐进。" },
      { en: "Binbin: Start simple and build up.", cn: "从简单的入手，一点点积累。" },
      { en: "Ella: That's so true.", cn: "太对了。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Smart Learning</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Hi, this is Ella's podcast.</b><br>this is... 用于介绍；Ella's 是名词所有格。</li>
          <li><b>Today's guest is Binbin.</b><br>名词所有格 today's 作定语；guest 作主语。</li>
          <li><b>He's going to give us some ideas for learning English.</b><br>be going to do 表示计划；give sb. sth. 双宾语；for learning English 作后置定语。</li>
          <li><b>Thanks for having me!</b><br>Thanks for doing sth. 表示“感谢做某事”；having 是动名词。</li>
          <li><b>For learning English, I think first you need to become an active learner.</b><br>For learning English 作状语；I think 后接宾语从句；need to do sth.。</li>
          <li><b>What do you mean by that?</b><br>What do you mean by ...? 是固定问法，by 表示方式。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>because I want to speak English well, I practise English all the time.</b><br>because 引导原因状语从句；want to do sth.。</li>
          <li><b>Oh, you must spend a lot of time studying!</b><br>must 表示肯定推测；spend time doing sth.。</li>
          <li><b>Well, it doesn't mean you have to study all the time.</b><br>mean 后接宾语从句；have to do sth.。</li>
          <li><b>You need to spend time using the language.</b><br>need to do sth.；spend time doing sth.，using 是动名词。</li>
          <li><b>I repeat the dialogues from the films I like.</b><br>the films I like 是省略关系代词的定语从句，修饰 films。</li>
          <li><b>But you see, I started out at zero and came across problems.</b><br>you see 是插入语；start out / come across 是固定短语；and 连接并列谓语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Experts on the science of learning will tell you that anyone can become a successful learner.</b><br>that 引导宾语从句；anyone 作主语，谓语用 can become。</li>
          <li><b>However, many students do not realize this, and they have trouble learning.</b><br>have trouble doing sth. 表示“做某事有困难”。</li>
          <li><b>Studies show that the first key to becoming a successful learner is to have a growth mindset.</b><br>the key to doing sth.；to have 作表语。</li>
          <li><b>This means, in part, believing in yourself. It also means setting goals, taking action, and meeting challenges.</b><br>mean doing sth.；三个动名词并列作宾语。</li>
          <li><b>People with a growth mindset see mistakes as chances for learning, as they teach us how to improve.</b><br>see ... as ...；as 引导原因状语从句；how to improve 作宾语。</li>
          <li><b>The more we practise, the better we learn.</b><br>“the + 比较级..., the + 比较级...”表示“越……越……”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Sometimes it is also important to get guidance from a teacher or a coach.</b><br>It is + 形容词 + to do sth.；it 是形式主语。</li>
          <li><b>In addition, studies show that students learn more when they hang out with other students who are serious about study.</b><br>when 引导时间状语从句；who are serious about study 是定语从句。</li>
          <li><b>This has been proven to encourage learner growth.</b><br>现在完成时被动语态 has been proven；be proven to do sth.。</li>
          <li><b>Successful learners also use the best learning materials they can find.</b><br>they can find 是省略关系代词的定语从句，修饰 materials。</li>
          <li><b>Since there are so many learning materials on the internet, it is important to think carefully and choose wisely what and how you study.</b><br>since 引导原因状语从句；it is + 形容词 + to do sth.；what and how 引导宾语从句。</li>
          <li><b>As you continue on your learning journey, you should try to walk at your own speed and enjoy the trip.</b><br>as 引导时间状语从句；try to do sth.；at one's own speed。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>My love of books comes from my mother.</b><br>一般现在时；come from 表示来源。</li>
          <li><b>Books are her classroom and teacher, and through books she has become the wise and smart person I know.</b><br>and 连接并列分句；through 表示“通过”；现在完成时 has become。</li>
          <li><b>Because of my mother's love of reading, our home is full of books on different subjects.</b><br>because of + 名词短语；be full of。</li>
          <li><b>When I was a child, my mother sat me on her knee, told me stories, and taught me how to read.</b><br>when 引导时间状语从句；三个动词并列；teach sb. how to do sth.。</li>
          <li><b>Soon, I was reading by myself, and I found children's books no longer kept me interested.</b><br>过去进行时；find + 宾语 + 宾语补足语；keep sb. interested。</li>
          <li><b>So I started reading my books and magazines—especially popular science books and books about the lives of famous people.</b><br>start doing sth.；破折号后补充说明；about the lives of 作后置定语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>After dinner, I would just pick out a book from the shelf to read in my room.</b><br>would do 表示过去习惯；pick out；不定式 to read 作目的状语。</li>
          <li><b>Reading opened up new worlds and allowed me to discover new things for myself.</b><br>动名词 Reading 作主语；allow sb. to do sth.。</li>
          <li><b>I think that reading is great fun.</b><br>that 引导宾语从句；fun 是不可数名词。</li>
          <li><b>Now that I am older, I can always find time to read in the school library.</b><br>now that 引导原因/时间状语从句；find time to do sth.。</li>
          <li><b>I believe that reading has helped me a lot with my schoolwork and made me more confident about my future.</b><br>that 引导宾语从句；现在完成时 has helped / made；make sb. + adj.。</li>
          <li><b>Chen Lei, age 15</b><br>作者署名；age 15 是同位语，补充说明年龄。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Cathy knows that she has an essay due on Monday.</b><br>that 引导宾语从句；due on Monday 作后置定语。</li>
          <li><b>However, instead of beginning work on it today, she waits until the last minute, and starts work on Sunday night.</b><br>instead of doing sth.；until 表示“直到”。</li>
          <li><b>Of course, it is impossible to do a good job writing an essay in one night, so she gets a bad grade.</b><br>It is impossible to do sth.；so 表示结果。</li>
          <li><b>She then kicks herself for not starting earlier and promises to do better next time, but she doesn't.</b><br>kick oneself for doing sth.；promise to do sth.；but 表示转折。</li>
          <li><b>Some research shows that we procrastinate because of negative feelings, such as fear or worry.</b><br>that 引导宾语从句；because of + 名词短语；such as 列举。</li>
          <li><b>We are afraid of doing a poor job or getting bad grades.</b><br>be afraid of doing sth.；or 连接两个并列动名词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>We put off doing the work in order to avoid having these bad feelings.</b><br>put off doing sth.；in order to do sth. 表目的。</li>
          <li><b>Sadly, we are more likely to fail or do poorly when we procrastinate.</b><br>be likely to do sth.；when 引导时间状语从句。</li>
          <li><b>This creates even more negative feelings and makes it more likely that we will procrastinate the next time.</b><br>make it + 形容词 + that 从句（形式宾语）。</li>
          <li><b>It is through difficulty that we learn and grow.</b><br>It is ... that ... 强调句型。</li>
          <li><b>First, realize that once we face our fears and get started, our fears often go away, and we start to enjoy the work.</b><br>once 引导时间状语从句；祈使句 realize。</li>
          <li><b>Second, break large projects into small parts, each with their own smaller deadline.</b><br>break ... into ...；each with ... 是独立主格结构。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>This means if you watch TV to put off work, then work at the library.</b><br>means 后接宾语从句；if 引导条件状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>this is... 这是……</li>
          <li>be going to do sth. 打算做某事</li>
          <li>give sb. some ideas 给某人一些方法</li>
          <li>thanks for doing sth. 感谢做某事</li>
          <li>become an active learner 成为主动学习者</li>
          <li>what do you mean by...? 你……是什么意思？</li>
          <li>all the time 一直</li>
          <li>spend time doing sth. 花时间做某事</li>
          <li>for example 例如</li>
          <li>start out at zero 从零开始</li>
          <li>come across problems 遇到问题</li>
          <li>step by step 一步一步地</li>
          <li>start simple and build up 从简单开始，逐步积累</li>
          <li>have the ability to do sth. 有做某事的能力</li>
          <li>have trouble doing sth. 做某事有困难</li>
          <li>the key to doing sth. 做某事的关键</li>
          <li>have a growth mindset 拥有成长型思维</li>
          <li>believe in yourself 相信自己</li>
          <li>set goals 设定目标</li>
          <li>take action 采取行动</li>
          <li>meet challenges 迎接挑战</li>
          <li>see ... as ... 把……看作……</li>
          <li>get guidance from 从……获得指导</li>
          <li>in addition 此外</li>
          <li>hang out with 和……相处</li>
          <li>take advantage of 充分利用</li>
          <li>lose heart 灰心</li>
          <li>come from 来自</li>
          <li>because of 因为</li>
          <li>be full of 充满</li>
          <li>books on different subjects 不同题材的书</li>
          <li>sit sb. on one's knee 让某人坐在膝盖上</li>
          <li>teach sb. how to read 教某人识字</li>
          <li>by oneself 独自</li>
          <li>no longer 不再</li>
          <li>keep sb. interested 使某人保持兴趣</li>
          <li>pick out 挑选出</li>
          <li>open up new worlds 打开新世界</li>
          <li>allow sb. to do sth. 允许某人做某事</li>
          <li>find time to read 抽时间阅读</li>
          <li>be confident about 对……自信</li>
          <li>be due on 在……到期</li>
          <li>start work on 开始做</li>
          <li>until the last minute 直到最后一刻</li>
          <li>kick oneself 自责；懊恼</li>
          <li>put off 推迟</li>
          <li>because of 因为</li>
          <li>be afraid of 害怕</li>
          <li>in order to 为了</li>
          <li>be likely to do sth. 可能做某事</li>
          <li>deal with 处理</li>
          <li>meet the mark 达到标准</li>
          <li>break ... into small parts 把……拆成小部分</li>
          <li>step by step 一步一步地</li>
          <li>remove temptation 消除诱惑</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Smart Learning · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · Ella's Podcast: Learning English",
          sentences: [
            { en: "Ella: Hi, this is Ella's podcast.", cn: "大家好，这里是埃拉的播客。" },
            { en: "Ella: Today's guest is Binbin.", cn: "今天的嘉宾是彬彬。" },
            { en: "Ella: He's going to give us some ideas for learning English.", cn: "他会给我们分享一些学英语的方法。" },
            { en: "Binbin: Hi, Ella.", cn: "你好，埃拉。" },
            { en: "Binbin: Thanks for having me!", cn: "谢谢邀请我！" },
            { en: "Binbin: For learning English, I think first you need to become an active learner.", cn: "学英语的话，我觉得首先得做一个主动学习者。" },
            { en: "Ella: What do you mean by that?", cn: "你这话是什么意思？" },
            { en: "Binbin: Well, because I want to speak English well, I practise English all the time.", cn: "嗯，因为我想把英语说好，所以一直都在练英语。" },
            { en: "Ella: Oh, you must spend a lot of time studying!", cn: "哦，那你一定花了很多时间学习吧！" },
            { en: "Binbin: Well, it doesn't mean you have to study all the time.", cn: "其实这不代表你得一直“学”。" },
            { en: "Binbin: You need to spend time using the language.", cn: "你要花时间去“用”这门语言。" },
            { en: "Binbin: For example, I speak English with friends.", cn: "比如，我和朋友用英语聊天。" },
            { en: "Binbin: I repeat the dialogues from the films I like.", cn: "我跟读我喜欢电影里的对话。" },
            { en: "Binbin: I read English books, and sometimes I write my diary in English.", cn: "我读英文书，有时还用英语写日记。" },
            { en: "Ella: Wow!", cn: "哇！" },
            { en: "Ella: I guess you really enjoy learning.", cn: "看来你真的很享受学习。" },
            { en: "Binbin: Yes, it's true!", cn: "对，确实是！" },
            { en: "Binbin: But you see, I started out at zero and came across problems.", cn: "不过你看，我也是从零开始，中途碰到过很多问题。" },
            { en: "Binbin: I mean you just have to take things step by step.", cn: "我的意思是，得循序渐进。" },
            { en: "Binbin: Start simple and build up.", cn: "从简单的入手，一点点积累。" },
            { en: "Ella: That's so true.", cn: "太对了。" },
          ]
        },
        {
          heading: "Section B 1b · How to Become a Successful Learner",
          sentences: [
            { en: "How to Become a Successful Learner", cn: "如何成为成功的学习者" },
            { en: "Everyone has the ability to learn.", cn: "每个人都有学习的能力。" },
            { en: "Experts on the science of learning will tell you that anyone can become a successful learner.", cn: "学习科学领域的专家会告诉你，任何人都能成为成功的学习者。" },
            { en: "However, many students do not realize this, and they have trouble learning.", cn: "然而，许多学生没有意识到这一点，在学习上遇到困难。" },
            { en: "Studies show that the first key to becoming a successful learner is to have a growth mindset.", cn: "研究表明，成为成功学习者的首要关键是拥有成长型思维。" },
            { en: "This means, in part, believing in yourself.", cn: "这在某种程度上意味着相信自己。" },
            { en: "It also means setting goals, taking action, and meeting challenges.", cn: "它也意味着设定目标、采取行动、迎接挑战。" },
            { en: "People with a growth mindset see mistakes as chances for learning, as they teach us how to improve.", cn: "拥有成长型思维的人把错误看作学习的机会，因为错误教会我们如何进步。" },
            { en: "Research also shows that practice is important for learning.", cn: "研究还表明，练习对学习很重要。" },
            { en: "The more we practise, the better we learn.", cn: "我们练习得越多，学得就越好。" },
            { en: "We learn best by practising new and difficult things.", cn: "练习新的、有难度的内容，学习效果最佳。" },
            { en: "Sometimes it is also important to get guidance from a teacher or a coach.", cn: "有时从老师或教练那里获得指导也很重要。" },
            { en: "They can show us the right way to practise and give us important feedback and advice.", cn: "他们能告诉我们正确的练习方法，并给出重要反馈和建议。" },
            { en: "In addition, studies show that students learn more when they hang out with other students who are serious about study.", cn: "此外，研究表明，和认真学习的学生相处，会学到更多。" },
            { en: "First, by being together, students can easily learn from each other.", cn: "第一，在一起时，学生可以轻松地互相学习。" },
            { en: "Second, students are challenged to do better by each other.", cn: "第二，彼此会激励对方做得更好。" },
            { en: "This has been proven to encourage learner growth.", cn: "这已被证明能促进学习者成长。" },
            { en: "Successful learners also use the best learning materials they can find.", cn: "成功的学习者也会使用能找到的优质学习材料。" },
            { en: "In the 21st century, this means using new technology and resources, not just textbooks.", cn: "在 21 世纪，这意味着运用新技术和资源，而不只是课本。" },
            { en: "Since there are so many learning materials on the internet, it is important to think carefully and choose wisely what and how you study.", cn: "因为网上学习材料很多，认真思考、明智选择“学什么、怎么学”很重要。" },
            { en: "Take advantage of the best tools and resources to learn wisely and efficiently.", cn: "充分利用优质工具和资源，做到明智、高效地学习。" },
            { en: "Finally, successful learners see learning as part of daily life.", cn: "最后，成功的学习者把学习看作日常生活的一部分。" },
            { en: "It is something they will do even after they leave school, even when they are old.", cn: "即使毕业、即使年老，他们仍会学习。" },
            { en: "As you continue on your learning journey, you should try to walk at your own speed and enjoy the trip.", cn: "在你的学习旅程中，你应该按自己的节奏前行，享受过程。" },
            { en: "Never lose heart.", cn: "永远不要灰心。" },
            { en: "The road ahead of you may be long and may have many mountains and valleys, but it also has great treasure.", cn: "前路可能很长，也会有高山低谷，但也藏着重大的收获。" },
            { en: "You will find more joy in living a life with learning!", cn: "你会在终身学习的生活里找到更多快乐！" },
          ]
        },
        {
          heading: "Section B · 3a · Chen Lei's Love of Reading",
          sentences: [
            { en: "My love of books comes from my mother.", cn: "我对书籍的热爱源于我的母亲。" },
            { en: "Books are her classroom and teacher, and through books she has become the wise and smart person I know.", cn: "书是她的课堂和老师，通过读书，她成了我所认识的最睿智、最聪慧的人。" },
            { en: "Because of my mother's love of reading, our home is full of books on different subjects.", cn: "因为母亲爱读书，我们家到处是不同题材的书。" },
            { en: "When I was a child, my mother sat me on her knee, told me stories, and taught me how to read.", cn: "小时候，母亲让我坐在她的膝上，给我讲故事，教我识字。" },
            { en: "Soon, I was reading by myself, and I found children's books no longer kept me interested.", cn: "很快，我就能自己阅读了；我发现儿童读物不再能引起我的兴趣。" },
            { en: "So I started reading my books and magazines—especially popular science books and books about the lives of famous people.", cn: "于是我开始读自己的书和杂志，尤其是科普读物和名人传记。" },
            { en: "After dinner, I would just pick out a book from the shelf to read in my room.", cn: "晚饭后，我总会从书架上挑一本书回房间读。" },
            { en: "Reading opened up new worlds and allowed me to discover new things for myself.", cn: "阅读为我打开了新世界的大门，让我自己去发现新事物。" },
            { en: "I think that reading is great fun.", cn: "我觉得阅读非常有趣。" },
            { en: "Now that I am older, I can always find time to read in the school library.", cn: "如今我长大了，总能抽出时间在学校图书馆里看书。" },
            { en: "I believe that reading has helped me a lot with my schoolwork and made me more confident about my future.", cn: "我相信，阅读对我的学业帮助很大，也让我对未来更加自信。" },
            { en: "Chen Lei, age 15", cn: "陈磊，15 岁" },
          ]
        },
        {
          heading: "Reading Plus · The Problem of Procrastination",
          sentences: [
            { en: "The Problem of Procrastination", cn: "拖延的问题" },
            { en: "Cathy knows that she has an essay due on Monday.", cn: "凯西知道她周一要交一篇论文。" },
            { en: "However, instead of beginning work on it today, she waits until the last minute, and starts work on Sunday night.", cn: "可是，她今天不开始写，一直拖到最后一刻，周日晚上才动笔。" },
            { en: "Of course, it is impossible to do a good job writing an essay in one night, so she gets a bad grade.", cn: "当然，一个晚上不可能写好论文，所以她得了低分。" },
            { en: "She then kicks herself for not starting earlier and promises to do better next time, but she doesn't.", cn: "接着她为自己没早点开始而懊恼，还答应下次会改进，但并没有做到。" },
            { en: "Does Cathy's story sound familiar?", cn: "凯西的故事听起来是不是很熟悉？" },
            { en: "Like Cathy, many of us procrastinate—we put off doing something important until the last moment.", cn: "像凯西一样，我们很多人都会拖延——把重要的事情一直推到最后一刻才做。" },
            { en: "But why do we do this?", cn: "但我们为什么会这样？" },
            { en: "Some research shows that we procrastinate because of negative feelings, such as fear or worry.", cn: "一些研究显示，我们拖延是因为负面情绪，比如害怕或担忧。" },
            { en: "We are afraid of doing a poor job or getting bad grades.", cn: "我们怕做得差，怕得低分。" },
            { en: "We think that we might fail.", cn: "我们觉得自己可能会失败。" },
            { en: "We put off doing the work in order to avoid having these bad feelings.", cn: "为了避开这些不舒服的感觉，我们就把工作往后推。" },
            { en: "Sadly, we are more likely to fail or do poorly when we procrastinate.", cn: "可惜的是，我们一拖延反而更容易失败或做得差。" },
            { en: "This creates even more negative feelings and makes it more likely that we will procrastinate the next time.", cn: "这又会制造更多负面情绪，使我们下次更可能继续拖延。" },
            { en: "The long-term solution to this problem is to deal with our negative feelings.", cn: "这个问题的长久解决办法是处理我们的负面情绪。" },
            { en: "We need to forgive ourselves for failing.", cn: "我们需要原谅自己失败。" },
            { en: "We need to accept that sometimes we will not meet the mark.", cn: "我们需要接受有时我们达不到标准。" },
            { en: "We also need to realize that difficult work isn't always a bad thing.", cn: "我们也需要明白，困难的工作并不总是坏事。" },
            { en: "It is through difficulty that we learn and grow.", cn: "正是在困难中，我们学习并成长。" },
            { en: "So what can we do?", cn: "那么我们能做什么呢？" },
            { en: "Here are some tips.", cn: "这里有一些建议。" },
            { en: "First, realize that once we face our fears and get started, our fears often go away, and we start to enjoy the work.", cn: "第一，要明白：一旦我们面对恐惧、开始动手，害怕往往会消失，我们也会渐渐享受做事。" },
            { en: "Second, break large projects into small parts, each with their own smaller deadline.", cn: "第二，把大项目拆成小块，每块设定更小的截止时间。" },
            { en: "Take each thing step by step.", cn: "一件事一件事循序渐进。" },
            { en: "Third, reward yourself for getting a step done.", cn: "第三，每完成一步就奖励自己。" },
            { en: "Relax or do something fun, then get back to work.", cn: "放松一下或做点开心的事，然后回到工作。" },
            { en: "Finally, remove temptation.", cn: "最后，消除诱惑。" },
            { en: "This means if you watch TV to put off work, then work at the library.", cn: "也就是说，如果看电视让你拖延工作，那就去图书馆工作。" },
            { en: "If you chat with friends to put off work, then work alone and turn off your phone.", cn: "如果和朋友聊天让你拖延工作，那就单独工作并关掉手机。" },
            { en: "Find a place to work that does not have such distractions.", cn: "找一个没有这类干扰的地方工作。" },
            { en: "In the end, it is up to you and the actions you take to overcome procrastination.", cn: "归根结底，克服拖延取决于你和你采取的行动。" },
            { en: "So what are you waiting for?", cn: "那你还在等什么呢？" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Why did Ella invite Binbin to her podcast?",
        options: ["To give ideas for learning English.", "To talk about his new film.", "To discuss his travel plans.", "To share his favourite music."],
        answer: 0,
        explain: "原文：He's going to give us some ideas for learning English. 可知 Ella 请 Binbin 来分享学英语的方法。"
      },
      {
        type: "choice",
        question: "What is the first key to becoming a successful learner?",
        options: ["A big vocabulary.", "A growth mindset.", "A good memory.", "A quiet classroom."],
        answer: 1,
        explain: "原文：Studies show that the first key to becoming a successful learner is to have a growth mindset. 可知首要关键是成长型思维。"
      },
      {
        type: "choice",
        question: "How did Chen Lei's love of books begin?",
        options: ["From his teacher.", "From a school library.", "From his mother.", "From his classmates."],
        answer: 2,
        explain: "原文：My love of books comes from my mother. 可知陈磊对书的热爱源于母亲。"
      },
      {
        type: "choice",
        question: "According to the text, why do people procrastinate?",
        options: ["Because they are lazy.", "Because they have no time.", "Because they dislike the work.", "Because of negative feelings such as fear or worry."],
        answer: 3,
        explain: "原文：Some research shows that we procrastinate because of negative feelings, such as fear or worry. 可知拖延源于负面情绪。"
      },
      {
        type: "choice",
        question: "What does Binbin mean by being an active learner?",
        options: ["Spending time using the language.", "Studying all the time.", "Only reading textbooks.", "Never making mistakes."],
        answer: 0,
        explain: "原文：It doesn't mean you have to study all the time. You need to spend time using the language. 可知主动学习是花时间使用语言。"
      },
      {
        type: "choice",
        question: "What kind of practice is the most useful for learners?",
        options: ["Practising only easy things.", "Practising new and difficult things.", "Reading only textbooks.", "Studying alone all the time."],
        answer: 1,
        explain: "原文：We learn best by practising new and difficult things. 可知练习新的、有难度的内容效果最好。"
      },
      {
        type: "choice",
        question: "What does Chen Lei do after dinner?",
        options: ["He watches TV with his family.", "He writes his diary.", "He picks out a book from the shelf to read.", "He reads e-books on his phone."],
        answer: 2,
        explain: "原文：After dinner, I would just pick out a book from the shelf to read in my room. 可知晚饭后他从书架上挑一本书读。"
      },
      {
        type: "choice",
        question: "What does the text advise us to do about procrastination?",
        options: ["To wait until the last minute.", "To avoid difficult work.", "To blame ourselves for failing.", "To face our fears, start work and remove temptation."],
        answer: 3,
        explain: "原文给出的建议包括：realize that once we face our fears and get started, our fears often go away；remove temptation ... 可知要面对恐惧、开始行动并消除诱惑。"
      },
    ]
  },
  {
    id: 4,
    title: "Unit 4 Our Memory",
    status: "ready",
    vocab: [
      { word: "worried", pos: "adj.", phonetic: "/ˈwʌɹid/", meaning: "担心的", example: "Chen Jie: Why do you look worried, Rick?", exampleCn: "你为什么看起来很担心，Rick？" },
      { word: "memory", pos: "n.", phonetic: "/ˈmɛm(ə)ɹi/", meaning: "记忆", example: "Chen Jie: Well, you know how some people's memory gets worse as they get older.", exampleCn: "嗯，你知道有些人的记忆会随着年龄增长而变差。" },
      { word: "sign", pos: "n.", phonetic: "/saɪn/", meaning: "迹象；兆头", example: "Chen Jie: Well, that's not a good sign.", exampleCn: "嗯，这可不是好兆头。" },
      { word: "special", pos: "adj.", phonetic: "/ˈspɛ.ʃəl/", meaning: "特殊的", example: "Chen Jie: She may need special care.", exampleCn: "她可能需要特殊的照料。" },
      { word: "care", pos: "n.", phonetic: "/kɛə/", meaning: "照料", example: "Chen Jie: She may need special care.", exampleCn: "她可能需要特殊的照料。" },
      { word: "understand", pos: "v.", phonetic: "/ˌɞndəɹˈstand/", meaning: "理解", example: "Rick: I don't understand what she's going through.", exampleCn: "我不明白她正在经历什么。" },
      { word: "happen", pos: "v.", phonetic: "/ˈhæpən/", meaning: "发生", example: "Chen Jie: It happened to my grandpa too.", exampleCn: "我爷爷也是这样。" },
      { word: "forget", pos: "v.", phonetic: "/fəˈɡɛt/", meaning: "忘记", example: "Chen Jie: But now he forgets how to reach the park.", exampleCn: "但现在他忘了怎么去公园。" },
      { word: "reach", pos: "v.", phonetic: "/ɹiːt͡ʃ/", meaning: "到达", example: "Chen Jie: But now he forgets how to reach the park.", exampleCn: "但现在他忘了怎么去公园。" },
      { word: "sweet", pos: "adj.", phonetic: "/swiːt/", meaning: "贴心的", example: "Rick: That's sweet!", exampleCn: "真贴心！" },
      { word: "improve", pos: "v.", phonetic: "/ɪmˈpɹuːv/", meaning: "改善", example: "Would you like to improve your memory?", exampleCn: "你想改善自己的记忆吗？" },
      { word: "short-term", pos: "adj.", phonetic: "/ʃoːt/", meaning: "短期的", example: "There are two main kinds of memory: short-term memory and long-term memory.", exampleCn: "记忆主要有两种：短时记忆和长时记忆。" },
      { word: "long-term", pos: "adj.", phonetic: "/ˈlɔːŋ/", meaning: "长期的", example: "There are two main kinds of memory: short-term memory and long-term memory.", exampleCn: "记忆主要有两种：短时记忆和长时记忆。" },
      { word: "ability", pos: "n.", phonetic: "/əˈ.bɪl.ɪ.ti/", meaning: "能力", example: "Long-term memory is the ability to remember things for days, years, or even a lifetime.", exampleCn: "长时记忆是把事情记住几天、几年甚至一生的能力。" },
      { word: "technique", pos: "n.", phonetic: "/tɛkˈniːk/", meaning: "技巧", example: "By using some clever memory techniques and leading a healthy life, you will see some great results.", exampleCn: "通过使用一些巧妙的记忆技巧并保持健康的生活，你会看到很好的效果。" },
      { word: "review", pos: "v.", phonetic: "/ɹɪˈvjuː/", meaning: "复习", example: "The more you review what you learn, the more likely you will remember it.", exampleCn: "你复习所学内容越多，就越可能记住它。" },
      { word: "detail", pos: "n.", phonetic: "/ˈdiːteɪl/", meaning: "细节", example: "However, you might fail to remember all the details.", exampleCn: "然而，你可能记不住所有细节。" },
      { word: "organize", pos: "v.", phonetic: "/ˈɔːɡənaɪz/", meaning: "组织；整理", example: "Create images by using tables, graphs, and mind maps to organize information.", exampleCn: "通过使用表格、图表和思维导图来组织信息，创造视觉图像。" },
      { word: "effective", pos: "adj.", phonetic: "/əˈfɛktɪv/", meaning: "有效的", example: "For example, listening to recorded information can be very effective.", exampleCn: "例如，听录制好的信息可能非常有效。" },
      { word: "stressed", pos: "adj.", phonetic: "/stɹɛst/", meaning: "紧张的", example: "In the past, I always felt stressed when I had to give a speech.", exampleCn: "过去，每当我必须发表演讲时，我总是感到紧张。" },
      { word: "speech", pos: "n.", phonetic: "/ˈspiːtʃ/", meaning: "演讲", example: "In the past, I always felt stressed when I had to give a speech.", exampleCn: "过去，每当我必须发表演讲时，我总是感到紧张。" },
      { word: "memorize", pos: "v.", phonetic: "/ˈmɛm.əɹˌaɪ̯z/", meaning: "记忆", example: "I used to spend lots of time trying to memorize my speech, but I still forgot some parts.", exampleCn: "我过去常花很多时间努力背演讲稿，但仍会忘掉一些部分。" },
      { word: "outline", pos: "n.", phonetic: "/ˈaʊtlaɪn/", meaning: "提纲", example: "I learnt how to create a speech outline.", exampleCn: "我学会了如何列演讲提纲。" },
      { word: "divide", pos: "v.", phonetic: "/dɪˈvaɪd/", meaning: "分开", example: "Another method is to divide the speech into short sections.", exampleCn: "另一种方法是将演讲分成短的段落。" },
      { word: "section", pos: "n.", phonetic: "/ˈsɛkʃən/", meaning: "部分", example: "Another method is to divide the speech into short sections.", exampleCn: "另一种方法是将演讲分成短的段落。" },
      { word: "recall", pos: "v.", phonetic: "/rɪˈkɔːl/", meaning: "回想", example: "I practised the first section until I could fully recall it.", exampleCn: "我练习第一部分，直到能完全回想起来。" },
      { word: "confidence", pos: "n.", phonetic: "/ˈkɒnfɪdəns/", meaning: "信心", example: "Finally, a friend told me that I should have confidence in myself.", exampleCn: "最后，一位朋友告诉我，我应该对自己有信心。" },
      { word: "nobody", pos: "pron.", phonetic: "/ˈnəʊ.bɒ.di/", meaning: "没有人", example: "Nobody knows my speech except me.", exampleCn: "除了我自己，没有人了解我的演讲。" },
      { word: "panic", pos: "v.", phonetic: "/ˈpænɪk/", meaning: "惊慌", example: "If I do forget some words, I shouldn't panic.", exampleCn: "如果我真的忘记一些词，我也不应该慌张。" },
      { word: "order", pos: "n.", phonetic: "/ˈɔːdə/", meaning: "顺序", example: "Then I formed images of these key words in my mind, and linked them in order.", exampleCn: "然后我在脑海中形成这些关键词的图像，并按顺序把它们联系起来。" },
      { word: "competition", pos: "n.", phonetic: "/ˌkɒmpəˈtɪʃən/", meaning: "比赛", example: "Just as there are sports competitions using our bodies, there are also sports competitions using our minds, such as the World Memory Championships.", exampleCn: "正如有使用身体的体育比赛一样，也有使用大脑的“体育比赛”，例如世界记忆锦标赛。" },
      { word: "championship", pos: "n.", phonetic: "/ˈtʃæmpi.ənʃɪp/", meaning: "锦标赛", example: "Just as there are sports competitions using our bodies, there are also sports competitions using our minds, such as the World Memory Championships.", exampleCn: "正如有使用身体的体育比赛一样，也有使用大脑的“体育比赛”，例如世界记忆锦标赛。" },
      { word: "athlete", pos: "n.", phonetic: "/ˈæθ.lit/", meaning: "运动员", example: "For instance, the \"brain athletes\" had to remember as many names and faces as they could or as many words as possible in 15 minutes.", exampleCn: "例如，“脑力运动员”必须在 15 分钟内尽可能多地记住姓名和面孔，或者尽可能多地记住单词。" },
      { word: "competitor", pos: "n.", phonetic: "/kəmˈpetɪtər/", meaning: "参赛者", example: "While you might think that these competitors were all born with a strong memory, this is often not true.", exampleCn: "虽然你可能认为这些参赛者天生就有很强的记忆力，但这往往不是真的。" },
      { word: "average", pos: "adj.", phonetic: "/ˈævəɹɪd͡ʒ/", meaning: "普通的；平均的", example: "For example, one champion has an average memory, but he makes full use of memory techniques.", exampleCn: "例如，一位冠军的记忆力很普通，但他充分利用记忆技巧。" },
      { word: "champion", pos: "n.", phonetic: "/ˈtʃæmpiən/", meaning: "冠军", example: "For example, one champion has an average memory, but he makes full use of memory techniques.", exampleCn: "例如，一位冠军的记忆力很普通，但他充分利用记忆技巧。" },
      { word: "palace", pos: "n.", phonetic: "/ˈpæləs/", meaning: "宫殿", example: "Many competitors use what is called a \"memory palace\" to remember things.", exampleCn: "许多参赛者使用所谓的“记忆宫殿”来记住东西。" },
    ],
    sentences: [
      { en: "Chen Jie: Why do you look worried, Rick?", cn: "你为什么看起来很担心，Rick？" },
      { en: "Rick: Yesterday I visited my grandma, but she kept calling me Johnny.", cn: "昨天我去看望奶奶，可她却一直叫我 Johnny。" },
      { en: "Chen Jie: Who's Johnny?", cn: "Johnny 是谁？" },
      { en: "Rick: My dad!", cn: "我爸爸！" },
      { en: "Chen Jie: Oh, dear!", cn: "哦，天哪！" },
      { en: "Rick: And then she told me not to eat the cookies because she was saving them for her grandson.", cn: "然后她让我别吃那些饼干，因为她要把饼干留给她的孙子。" },
      { en: "Chen Jie: Who's that?", cn: "那是谁？" },
      { en: "Rick: Me!", cn: "就是我！" },
      { en: "Chen Jie: Well, that's not a good sign.", cn: "嗯，这可不是好兆头。" },
      { en: "Rick: No.", cn: "是的（不是好兆头）。" },
      { en: "Rick: My parents are taking her to hospital tomorrow.", cn: "我父母明天要带她去医院。" },
      { en: "Chen Jie: Good.", cn: "很好。" },
      { en: "Chen Jie: Follow what the doctor says.", cn: "要听医生的话。" },
      { en: "Chen Jie: She may need special care.", cn: "她可能需要特殊的照料。" },
      { en: "Rick: Yeah.", cn: "是的。" },
      { en: "Rick: I just feel so sad.", cn: "我只是感到很难过。" },
      { en: "Rick: I don't understand what she's going through.", cn: "我不明白她正在经历什么。" },
      { en: "Chen Jie: Well, you know how some people's memory gets worse as they get older.", cn: "嗯，你知道有些人的记忆会随着年龄增长而变差。" },
      { en: "Chen Jie: It happened to my grandpa too.", cn: "我爷爷也是这样。" },
      { en: "Rick: Oh, no.", cn: "哦，不。" },
      { en: "Rick: What happened?", cn: "发生了什么？" },
      { en: "Chen Jie: We used to fly kites in the park.", cn: "我们过去常在公园里放风筝。" },
      { en: "Chen Jie: But now he forgets how to reach the park.", cn: "但现在他忘了怎么去公园。" },
      { en: "Chen Jie: So, I walk him there every weekend.", cn: "所以，我每个周末都陪他走到那里。" },
      { en: "Rick: That's sweet!", cn: "真贴心！" },
      { en: "Chen Jie: Thanks.", cn: "谢谢。" },
      { en: "Chen Jie: Instead of what he forgets, I keep in mind what he remembers.", cn: "我不去想他忘了什么，而是记住他记得什么。" },
      { en: "Chen Jie: In your case, your grandma still remembers that you love cookies!", cn: "在你奶奶的情况下，她还记得你爱吃饼干！" },
      { en: "Rick: You're right!", cn: "你说得对！" },
      { en: "Rick: Thanks, Chen Jie!", cn: "谢谢你，Chen Jie！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Our Memory</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Why do you look worried, Rick?</b><br>Why + do + 主语 + 动词原形? 询问原因；look 是系动词。</li>
          <li><b>Yesterday I visited my grandma, but she kept calling me Johnny.</b><br>一般过去时；keep doing sth. 表示“反复、一直做某事”。</li>
          <li><b>And then she told me not to eat the cookies because she was saving them for her grandson.</b><br>tell sb. (not) to do sth.；because 引导原因状语从句；过去进行时 was saving。</li>
          <li><b>Well, that's not a good sign.</b><br>that's = that is；a good sign 表示“好兆头”。</li>
          <li><b>My parents are taking her to hospital tomorrow.</b><br>现在进行时表示按计划即将发生的动作。</li>
          <li><b>Follow what the doctor says.</b><br>祈使句；what the doctor says 是宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>She may need special care.</b><br>may + 动词原形表示可能性。</li>
          <li><b>I don't understand what she's going through.</b><br>what she's going through 是宾语从句；go through 表示“经历”。</li>
          <li><b>Well, you know how some people's memory gets worse as they get older.</b><br>as 引导时间状语从句，表示“随着”；get worse 表示“变差”。</li>
          <li><b>It happened to my grandpa too.</b><br>happen to sb. 表示“发生在某人身上”。</li>
          <li><b>We used to fly kites in the park.</b><br>used to do sth. 表示“过去常常做某事”。</li>
          <li><b>But now he forgets how to reach the park.</b><br>how to reach the park 是“疑问词 + 不定式”结构。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>So, I walk him there every weekend.</b><br>so 表示结果；walk sb. there 表示“陪某人走到那里”。</li>
          <li><b>Instead of what he forgets, I keep in mind what he remembers.</b><br>instead of 表示“而不是”；keep sth. in mind 表示“记住”。</li>
          <li><b>In your case, your grandma still remembers that you love cookies!</b><br>in one's case 表示“在……情况下”；that 引导宾语从句。</li>
          <li><b>Would you like to improve your memory?</b><br>Would you like to do sth.? 礼貌地询问意愿。</li>
          <li><b>To start with, it is important to understand how memory works.</b><br>it is + 形容词 + to do sth.；how 引导宾语从句。</li>
          <li><b>There are two main kinds of memory: short-term memory and long-term memory.</b><br>There are + 复数名词；冒号后解释说明。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Short-term memory helps you remember things that you may only need for a short time, like phone numbers when you need to make a phone call.</b><br>that 引导定语从句；like 表示“例如”；when 引导时间状语从句。</li>
          <li><b>Long-term memory is the ability to remember things for days, years, or even a lifetime.</b><br>the ability to do sth. 表示“做某事的能力”。</li>
          <li><b>So the real question is: How do you make sure what you learn enters your long-term memory?</b><br>make sure + 从句；what you learn 是宾语从句。</li>
          <li><b>By using some clever memory techniques and leading a healthy life, you will see some great results.</b><br>by doing sth. 表示方式；and 连接两个动名词。</li>
          <li><b>First, pay attention.</b><br>祈使句，用动词原形开头。</li>
          <li><b>However, you might fail to remember all the details.</b><br>might + 动词原形表示可能性；fail to do sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>So, try taking notes and writing down key points.</b><br>try doing sth. 表示“尝试做某事”。</li>
          <li><b>After all, it is easier to remember a summary than every word in a passage.</b><br>it is + 形容词比较级 + to do sth.；than 表示比较。</li>
          <li><b>The more you review what you learn, the more likely you will remember it.</b><br>the more ... the more ... 表示“越……越……”。</li>
          <li><b>However, you should not wear out your brain.</b><br>should not + 动词原形表示建议。</li>
          <li><b>Try studying for 40 minutes, and then take a break.</b><br>try doing sth.；and then 表示先后顺序。</li>
          <li><b>You can also review information by discussing it with others or by teaching others.</b><br>by doing sth. 表示方式；or 连接两个并列方式。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>In the past, I always felt stressed when I had to give a speech.</b><br>when 引导时间状语从句；feel 的过去式 felt。</li>
          <li><b>I used to spend lots of time trying to memorize my speech, but I still forgot some parts.</b><br>used to do sth.；spend time doing sth.；but 表转折。</li>
          <li><b>Last week, I decided to find out what the right way is to memorize a speech.</b><br>decide to do sth.；what the right way is 是宾语从句。</li>
          <li><b>I looked online and asked friends, and I found many useful methods.</b><br>and 连接三个并列动作。</li>
          <li><b>I learnt how to create a speech outline.</b><br>how to do sth. 是“疑问词 + 不定式”结构。</li>
          <li><b>Instead of trying to remember every word of my speech, I remembered the key words first.</b><br>instead of doing sth. 表示“而不是做某事”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Then I formed images of these key words in my mind, and linked them in order.</b><br>and 连接并列谓语；them 指代 images。</li>
          <li><b>Another method is to divide the speech into short sections.</b><br>divide A into B 表示“把 A 分成 B”。</li>
          <li><b>I practised the first section until I could fully recall it.</b><br>until 引导时间状语从句；could 是 can 的过去式。</li>
          <li><b>Then I moved on to the next.</b><br>move on to sth. 表示“继续（进行下一项）”。</li>
          <li><b>This helped me to find out which parts of the speech I needed to work on the most.</b><br>help sb. to do sth.；which 引导宾语从句。</li>
          <li><b>Finally, a friend told me that I should have confidence in myself.</b><br>have confidence in sb. 表示“对某人有信心”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>If I do forget some words, I shouldn't panic.</b><br>if 引导条件状语从句；do 表示强调。</li>
          <li><b>I followed all these great methods and my speech today was a great success!</b><br>and 连接并列分句；a great success 表示“巨大的成功”。</li>
          <li><b>How good is your memory?</b><br>How + 形容词 + is ...? 询问程度。</li>
          <li><b>How many words can you memorize in 15 minutes?</b><br>How many + 可数名词复数 + can you ...? 询问数量。</li>
          <li><b>For example, someone once memorized the order of 2,530 playing cards in just one hour!</b><br>for example 引出例子；in just one hour 表示时间。</li>
          <li><b>Just as there are sports competitions using our bodies, there are also sports competitions using our minds, such as the World Memory Championships.</b><br>just as 引导方式状语从句；such as 用于举例。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>These were held in Wuhan, China, in 2019.</b><br>一般过去时的被动语态 were held。</li>
          <li><b>For instance, the "brain athletes" had to remember as many names and faces as they could or as many words as possible in 15 minutes.</b><br>have to 不得不；as ... as one can 表示“尽可能……”。</li>
          <li><b>While you might think that these competitors were all born with a strong memory, this is often not true.</b><br>while 表示“虽然”；might 表示可能性；be born with 表示“天生具有”。</li>
          <li><b>For example, one champion has an average memory, but he makes full use of memory techniques.</b><br>for example 引出例子；but 表转折。</li>
          <li><b>So, if he wants to remember the names of the Great Lakes in the US, he thinks of HOMES, because each letter in HOMES stands for a different lake.</b><br>if 引导条件状语从句；because 引导原因状语从句；stand for 表示“代表”。</li>
          <li><b>Many competitors use what is called a "memory palace" to remember things.</b><br>what is called ... 表示“所谓的……”；to remember 表示目的。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 10</h3>
        <ul>
          <li><b>While most people are terrible at remembering lists, they are quite good at remembering where things are.</b><br>while 表示“虽然”；where things are 是宾语从句。</li>
          <li><b>Now, picture in your mind the things on the list in different places in your bedroom.</b><br>祈使句；in different places 表示位置。</li>
          <li><b>Later, if you want to remember the words, all you need to do is to remember the picture.</b><br>all you need to do is (to) do sth. 句型。</li>
          <li><b>Memory competitions are not for everyone, and not everyone is a brain athlete.</b><br>not everyone 表示部分否定。</li>
          <li><b>On the other hand, some of their memory techniques may be useful for you in your studies.</b><br>on the other hand 表示转折；be useful for 对……有用。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>keep doing sth. 一直做某事</li>
          <li>tell sb. not to do sth. 告诉某人不要做某事</li>
          <li>save sth. for sb. 为某人留着某物</li>
          <li>a good sign 好兆头</li>
          <li>take sb. to hospital 带某人去医院</li>
          <li>follow what the doctor says 听医生的话</li>
          <li>special care 特殊照料</li>
          <li>go through 经历</li>
          <li>get worse 变差</li>
          <li>happen to sb. 发生在某人身上</li>
          <li>used to do sth. 过去常常做某事</li>
          <li>fly kites 放风筝</li>
          <li>keep in mind 记住</li>
          <li>in one's case 在某人情况下</li>
          <li>to start with 首先</li>
          <li>short-term memory 短时记忆</li>
          <li>long-term memory 长时记忆</li>
          <li>make sure 确保</li>
          <li>lead a healthy life 过健康的生活</li>
          <li>pay attention 集中注意力</li>
          <li>take notes 记笔记</li>
          <li>key points 要点</li>
          <li>use it or lose it 不用就会忘</li>
          <li>take a break 休息一下</li>
          <li>make use of 利用</li>
          <li>in addition 此外</li>
          <li>last but not least 最后但同样重要的是</li>
          <li>be sure to do sth. 一定做某事</li>
          <li>in the past 过去</li>
          <li>give a speech 发表演讲</li>
          <li>used to do sth. 过去常常做某事</li>
          <li>spend time doing sth. 花时间做某事</li>
          <li>find out 找出</li>
          <li>look online 上网查找</li>
          <li>create an outline 列提纲</li>
          <li>instead of 而不是</li>
          <li>key words 关键词</li>
          <li>in one's mind 在脑海中</li>
          <li>in order 按顺序</li>
          <li>divide ... into ... 把……分成……</li>
          <li>move on to 继续到</li>
          <li>work on 致力于</li>
          <li>such as 例如</li>
          <li>the World Memory Championships 世界记忆锦标赛</li>
          <li>be held 举行</li>
          <li>for instance 例如</li>
          <li>as many ... as one can 尽可能多地……</li>
          <li>be born with 天生具有</li>
          <li>make full use of 充分利用</li>
          <li>stand for 代表</li>
          <li>a memory palace 记忆宫殿</li>
          <li>be terrible at 不擅长</li>
          <li>picture in one's mind 在脑海中想象</li>
          <li>all you need to do is ... 你只需要做的是……</li>
          <li>on the other hand 另一方面</li>
          <li>give it a try 试一试</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Our Memory · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · Talking About Memory",
          sentences: [
            { en: "Chen Jie: Why do you look worried, Rick?", cn: "你为什么看起来很担心，Rick？" },
            { en: "Rick: Yesterday I visited my grandma, but she kept calling me Johnny.", cn: "昨天我去看望奶奶，可她却一直叫我 Johnny。" },
            { en: "Chen Jie: Who's Johnny?", cn: "Johnny 是谁？" },
            { en: "Rick: My dad!", cn: "我爸爸！" },
            { en: "Chen Jie: Oh, dear!", cn: "哦，天哪！" },
            { en: "Rick: And then she told me not to eat the cookies because she was saving them for her grandson.", cn: "然后她让我别吃那些饼干，因为她要把饼干留给她的孙子。" },
            { en: "Chen Jie: Who's that?", cn: "那是谁？" },
            { en: "Rick: Me!", cn: "就是我！" },
            { en: "Chen Jie: Well, that's not a good sign.", cn: "嗯，这可不是好兆头。" },
            { en: "Rick: No.", cn: "是的（不是好兆头）。" },
            { en: "Rick: My parents are taking her to hospital tomorrow.", cn: "我父母明天要带她去医院。" },
            { en: "Chen Jie: Good.", cn: "很好。" },
            { en: "Chen Jie: Follow what the doctor says.", cn: "要听医生的话。" },
            { en: "Chen Jie: She may need special care.", cn: "她可能需要特殊的照料。" },
            { en: "Rick: Yeah.", cn: "是的。" },
            { en: "Rick: I just feel so sad.", cn: "我只是感到很难过。" },
            { en: "Rick: I don't understand what she's going through.", cn: "我不明白她正在经历什么。" },
            { en: "Chen Jie: Well, you know how some people's memory gets worse as they get older.", cn: "嗯，你知道有些人的记忆会随着年龄增长而变差。" },
            { en: "Chen Jie: It happened to my grandpa too.", cn: "我爷爷也是这样。" },
            { en: "Rick: Oh, no.", cn: "哦，不。" },
            { en: "Rick: What happened?", cn: "发生了什么？" },
            { en: "Chen Jie: We used to fly kites in the park.", cn: "我们过去常在公园里放风筝。" },
            { en: "Chen Jie: But now he forgets how to reach the park.", cn: "但现在他忘了怎么去公园。" },
            { en: "Chen Jie: So, I walk him there every weekend.", cn: "所以，我每个周末都陪他走到那里。" },
            { en: "Rick: That's sweet!", cn: "真贴心！" },
            { en: "Chen Jie: Thanks.", cn: "谢谢。" },
            { en: "Chen Jie: Instead of what he forgets, I keep in mind what he remembers.", cn: "我不去想他忘了什么，而是记住他记得什么。" },
            { en: "Chen Jie: In your case, your grandma still remembers that you love cookies!", cn: "在你奶奶的情况下，她还记得你爱吃饼干！" },
            { en: "Rick: You're right!", cn: "你说得对！" },
            { en: "Rick: Thanks, Chen Jie!", cn: "谢谢你，Chen Jie！" },
          ]
        },
        {
          heading: "Section B 1b · How to Boost Your Memory",
          sentences: [
            { en: "Would you like to improve your memory?", cn: "你想改善自己的记忆吗？" },
            { en: "To start with, it is important to understand how memory works.", cn: "首先，理解记忆是如何运作的很重要。" },
            { en: "There are two main kinds of memory: short-term memory and long-term memory.", cn: "记忆主要有两种：短时记忆和长时记忆。" },
            { en: "Short-term memory helps you remember things that you may only need for a short time, like phone numbers when you need to make a phone call.", cn: "短时记忆帮助你记住那些你可能只需要很短时间的东西，比如打电话时需要的电话号码。" },
            { en: "Long-term memory is the ability to remember things for days, years, or even a lifetime.", cn: "长时记忆是把事情记住几天、几年甚至一生的能力。" },
            { en: "So the real question is: How do you make sure what you learn enters your long-term memory?", cn: "所以真正的问题是：你如何确保所学的东西进入长时记忆？" },
            { en: "By using some clever memory techniques and leading a healthy life, you will see some great results.", cn: "通过使用一些巧妙的记忆技巧并保持健康的生活，你会看到很好的效果。" },
            { en: "Let's take a look.", cn: "我们来看看。" },
            { en: "First, pay attention.", cn: "第一，要集中注意力。" },
            { en: "However, you might fail to remember all the details.", cn: "然而，你可能记不住所有细节。" },
            { en: "So, try taking notes and writing down key points.", cn: "所以，试着记笔记并写下要点。" },
            { en: "After all, it is easier to remember a summary than every word in a passage.", cn: "毕竟，记住一份摘要比记住一篇文章里的每个词更容易。" },
            { en: "Second, use it or lose it.", cn: "第二，不用就会忘。" },
            { en: "The more you review what you learn, the more likely you will remember it.", cn: "你复习所学内容越多，就越可能记住它。" },
            { en: "However, you should not wear out your brain.", cn: "然而，你不应该让大脑过度疲劳。" },
            { en: "Try studying for 40 minutes, and then take a break.", cn: "试着学习 40 分钟，然后休息一下。" },
            { en: "You can also review information by discussing it with others or by teaching others.", cn: "你也可以通过与他人讨论或教别人来复习信息。" },
            { en: "A third way is to make use of senses.", cn: "第三种方法是利用感官。" },
            { en: "Create images by using tables, graphs, and mind maps to organize information.", cn: "通过使用表格、图表和思维导图来组织信息，创造视觉图像。" },
            { en: "You can also create a story with information and view it in your mind like a film.", cn: "你也可以用信息编一个故事，在脑海中像看电影一样观看它。" },
            { en: "In addition, make use of your other senses.", cn: "此外，还要利用你的其他感官。" },
            { en: "For example, listening to recorded information can be very effective.", cn: "例如，听录制好的信息可能非常有效。" },
            { en: "Last but not least, boost your memory by staying healthy.", cn: "最后但同样重要的是，通过保持健康来增强记忆。" },
            { en: "Sleep well.", cn: "睡得好。" },
            { en: "While you sleep, your brain organizes your memories.", cn: "在你睡觉时，大脑会整理你的记忆。" },
            { en: "Bad sleep makes it harder for new information to enter your long-term memory.", cn: "睡眠不好会让新信息更难进入你的长时记忆。" },
            { en: "Eat well.", cn: "吃得好。" },
            { en: "Your brain needs food like an engine needs fuel.", cn: "你大脑需要食物，就像发动机需要燃料一样。" },
            { en: "Healthy food and drink will help your brain work much better.", cn: "健康的食物和饮料会帮助你的大脑更好地工作。" },
            { en: "Exercise.", cn: "锻炼。" },
            { en: "A healthy and active body boosts both your memory and your mind.", cn: "健康而活跃的身体既能增强记忆力，也有益于头脑。" },
            { en: "Many more memory techniques can be found in books or online.", cn: "在书本或网络上可以找到更多记忆技巧。" },
            { en: "Try some different methods to see which ones work best for you.", cn: "尝试一些不同的方法，看看哪些对你最有效。" },
            { en: "You are sure to improve your memory!", cn: "你一定能改善自己的记忆！" },
          ]
        },
        {
          heading: "Section B · 3a · Billy's Diary",
          sentences: [
            { en: "Friday, 20 November", cn: "11 月 20 日，星期五" },
            { en: "In the past, I always felt stressed when I had to give a speech.", cn: "过去，每当我必须发表演讲时，我总是感到紧张。" },
            { en: "I used to spend lots of time trying to memorize my speech, but I still forgot some parts.", cn: "我过去常花很多时间努力背演讲稿，但仍会忘掉一些部分。" },
            { en: "Last week, I decided to find out what the right way is to memorize a speech.", cn: "上周，我决定找出背演讲稿的正确方法。" },
            { en: "I looked online and asked friends, and I found many useful methods.", cn: "我上网查找、询问朋友，找到了许多有用的方法。" },
            { en: "I learnt how to create a speech outline.", cn: "我学会了如何列演讲提纲。" },
            { en: "Instead of trying to remember every word of my speech, I remembered the key words first.", cn: "我没有试图记住演讲稿的每一个词，而是先记住关键词。" },
            { en: "Then I formed images of these key words in my mind, and linked them in order.", cn: "然后我在脑海中形成这些关键词的图像，并按顺序把它们联系起来。" },
            { en: "Another method is to divide the speech into short sections.", cn: "另一种方法是将演讲分成短的段落。" },
            { en: "I practised the first section until I could fully recall it.", cn: "我练习第一部分，直到能完全回想起来。" },
            { en: "Then I moved on to the next.", cn: "然后我继续下一部分。" },
            { en: "This helped me to find out which parts of the speech I needed to work on the most.", cn: "这帮助我找出演讲中哪些部分最需要下功夫。" },
            { en: "Finally, a friend told me that I should have confidence in myself.", cn: "最后，一位朋友告诉我，我应该对自己有信心。" },
            { en: "Nobody knows my speech except me.", cn: "除了我自己，没有人了解我的演讲。" },
            { en: "If I do forget some words, I shouldn't panic.", cn: "如果我真的忘记一些词，我也不应该慌张。" },
            { en: "Just remember the key words and continue!", cn: "只要记住关键词，继续讲下去！" },
            { en: "I followed all these great methods and my speech today was a great success!", cn: "我运用了所有这些好方法，我今天的演讲非常成功！" },
          ]
        },
        {
          heading: "Reading Plus · Brain Sports",
          sentences: [
            { en: "How good is your memory?", cn: "你的记忆有多好？" },
            { en: "How many words can you memorize in 15 minutes?", cn: "你 15 分钟能记住多少个单词？" },
            { en: "Well, some people can memorize 335 words.", cn: "有些人能记住 335 个单词。" },
            { en: "Some people are even more amazing.", cn: "有些人更了不起。" },
            { en: "For example, someone once memorized the order of 2,530 playing cards in just one hour!", cn: "例如，有人曾在一小时内记住了 2,530 张扑克牌的顺序！" },
            { en: "Just as there are sports competitions using our bodies, there are also sports competitions using our minds, such as the World Memory Championships.", cn: "正如有使用身体的体育比赛一样，也有使用大脑的“体育比赛”，例如世界记忆锦标赛。" },
            { en: "These were held in Wuhan, China, in 2019.", cn: "这些比赛于 2019 年在中国武汉举行。" },
            { en: "There were many different events.", cn: "比赛项目有很多。" },
            { en: "For instance, the \"brain athletes\" had to remember as many names and faces as they could or as many words as possible in 15 minutes.", cn: "例如，“脑力运动员”必须在 15 分钟内尽可能多地记住姓名和面孔，或者尽可能多地记住单词。" },
            { en: "While you might think that these competitors were all born with a strong memory, this is often not true.", cn: "虽然你可能认为这些参赛者天生就有很强的记忆力，但这往往不是真的。" },
            { en: "For example, one champion has an average memory, but he makes full use of memory techniques.", cn: "例如，一位冠军的记忆力很普通，但他充分利用记忆技巧。" },
            { en: "So, if he wants to remember the names of the Great Lakes in the US, he thinks of HOMES, because each letter in HOMES stands for a different lake.", cn: "所以，如果他想记住美国五大湖的名字，他就想到 HOMES，因为 HOMES 中的每个字母代表一个不同的湖。" },
            { en: "Many competitors use what is called a \"memory palace\" to remember things.", cn: "许多参赛者使用所谓的“记忆宫殿”来记住东西。" },
            { en: "While most people are terrible at remembering lists, they are quite good at remembering where things are.", cn: "虽然大多数人不擅长记清单，却很擅长记住东西放在哪里。" },
            { en: "Think about your bedroom.", cn: "想想你的卧室。" },
            { en: "You can probably picture in your mind where everything in your bedroom is.", cn: "你大概能在脑海中想象出卧室里每样东西的位置。" },
            { en: "Now, picture in your mind the things on the list in different places in your bedroom.", cn: "现在，在脑海中想象把清单上的东西放在卧室的不同位置。" },
            { en: "Later, if you want to remember the words, all you need to do is to remember the picture.", cn: "之后，如果你想记住这些词，你只需要记住那幅画面。" },
            { en: "Memory competitions are not for everyone, and not everyone is a brain athlete.", cn: "记忆比赛并不适合所有人，也不是每个人都是脑力运动员。" },
            { en: "On the other hand, some of their memory techniques may be useful for you in your studies.", cn: "另一方面，他们的一些记忆技巧可能对你的学习有用。" },
            { en: "You should give them a try!", cn: "你应该试一试！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Why does Rick look worried?",
        options: ["Because he lost his cookies.", "Because his grandma's memory is getting worse.", "Because he failed an exam.", "Because his father is ill."],
        answer: 1,
        explain: "原文：Rick 说奶奶一直叫他 Johnny，还让他别吃留给孙子的饼干；Chen Jie 说“that's not a good sign”。可知 Rick 担心奶奶的记忆变差。"
      },
      {
        type: "choice",
        question: "What happened to Chen Jie's grandpa?",
        options: ["He forgot how to reach the park, so she walks him there.", "He moved to another city.", "He stopped flying kites forever.", "He forgot Chen Jie's name."],
        answer: 0,
        explain: "原文：We used to fly kites in the park. But now he forgets how to reach the park. So, I walk him there every weekend. 可知她爷爷忘了怎么去公园，她每周末陪他走过去。"
      },
      {
        type: "choice",
        question: "What are the two main kinds of memory?",
        options: ["Good memory and bad memory.", "Body memory and mind memory.", "Short-term memory and long-term memory.", "Old memory and new memory."],
        answer: 2,
        explain: "原文：There are two main kinds of memory: short-term memory and long-term memory. 可知记忆分短时记忆和长时记忆。"
      },
      {
        type: "choice",
        question: "According to the article, how long should you study before taking a break?",
        options: ["For 10 minutes.", "For 20 minutes.", "For 30 minutes.", "For 40 minutes."],
        answer: 3,
        explain: "原文：Try studying for 40 minutes, and then take a break. 可知学习 40 分钟后应休息。"
      },
      {
        type: "choice",
        question: "What is Billy's problem in the past?",
        options: ["He couldn't give a speech without forgetting parts.", "He didn't like his speech topic.", "He had no friends to help him.", "He couldn't write a speech."],
        answer: 0,
        explain: "原文：I used to spend lots of time trying to memorize my speech, but I still forgot some parts. 可知他过去背演讲稿仍会忘词。"
      },
      {
        type: "choice",
        question: "What does Billy do with the key words?",
        options: ["He writes them on his hand.", "He forms images of them and links them in order.", "He asks his friend to read them.", "He divides them into short sections."],
        answer: 1,
        explain: "原文：I remembered the key words first. Then I formed images of these key words in my mind, and linked them in order. 可知他把关键词形成图像并按顺序联系。"
      },
      {
        type: "choice",
        question: "Where were the World Memory Championships held in 2019?",
        options: ["In New York, the US.", "In London, the UK.", "In Wuhan, China.", "In Tokyo, Japan."],
        answer: 2,
        explain: "原文：These were held in Wuhan, China, in 2019. 可知 2019 年世界记忆锦标赛在中国武汉举行。"
      },
      {
        type: "choice",
        question: "What is a \"memory palace\" used for?",
        options: ["To have a good sleep.", "To organize a competition.", "To remember phone numbers only.", "To memorize things by picturing them in different places."],
        answer: 3,
        explain: "原文：Many competitors use what is called a \"memory palace\" to remember things. ... picture in your mind the things on the list in different places in your bedroom. 可知记忆宫殿是把要记的东西想象在熟悉空间的不同位置。"
      },
    ]
  },
  {
    id: 5,
    title: "Unit 5 Power of Ideas",
    status: "ready",
    vocab: [
      { word: "invention", pos: "n.", phonetic: "/ɪnˈvɛnʃən/", meaning: "发明", example: "Fu Xing: What do you think is the most useful invention of all time, Peter?", exampleCn: "彼得，你认为有史以来最有用的发明是什么？" },
      { word: "useful", pos: "adj.", phonetic: "/ˈjuːsfəl/", meaning: "有用的", example: "Fu Xing: What do you think is the most useful invention of all time, Peter?", exampleCn: "彼得，你认为有史以来最有用的发明是什么？" },
      { word: "radio", pos: "n.", phonetic: "/ˈɹeɪdiˌəʊ/", meaning: "收音机；无线电", example: "Peter: It has to be the radio.", exampleCn: "肯定是收音机。" },
      { word: "information", pos: "n.", phonetic: "/ˌɪnfəˈmeɪʃən/", meaning: "信息", example: "Peter: Before the radio was invented, information travelled very slowly.", exampleCn: "在收音机发明之前，信息传播非常缓慢。" },
      { word: "spread", pos: "v.", phonetic: "/spɹɛd/", meaning: "传播", example: "Peter: Suddenly, news could be spread around the world in seconds.", exampleCn: "突然间，新闻能在几秒钟内传遍全世界。" },
      { word: "inventor", pos: "n.", phonetic: "/ɪnˈvɛntə/", meaning: "发明者", example: "Fu Xing: Right. Who was the inventor?", exampleCn: "没错。发明者是谁？" },
      { word: "develop", pos: "v.", phonetic: "/dɛˈvɛ.ləp/", meaning: "发展；提出", example: "For years, Farnsworth worked to develop his idea, but he faced many challenges along the way.", exampleCn: "多年来，法恩斯沃思一直努力发展他的想法，但一路上遇到了许多挑战。" },
      { word: "message", pos: "n.", phonetic: "/ˈmɛsɪd͡ʒ/", meaning: "信息；消息", example: "Peter: In 1901, a radio message was sent across the Atlantic Ocean for the first time.", exampleCn: "1901 年，无线电信息首次横跨大西洋发送成功。" },
      { word: "distance", pos: "n.", phonetic: "/ˈdɪs.təns/", meaning: "距离", example: "Fu Xing: Wow! That was quite a distance at that time.", exampleCn: "哇！这在当时可是相当远的距离。" },
      { word: "effect", pos: "n.", phonetic: "/ɪˈfɛkt/", meaning: "影响", example: "Peter: It also had a big effect on music.", exampleCn: "它还对音乐产生了巨大影响。" },
      { word: "papermaking", pos: "n.", phonetic: "/ˈpeɪpərmeɪkɪŋ/", meaning: "造纸术", example: "All of these things depend on one invention — papermaking.", exampleCn: "所有这些事物都依赖于一项发明——造纸术。" },
      { word: "ancient", pos: "adj.", phonetic: "/ˈeɪn.ʃənt/", meaning: "古代的", example: "In ancient China, many different materials were used to write on, such as animal bones, bronze wares, stones, wood, bamboo, and even silk.", exampleCn: "在中国古代，人们使用许多不同的材料来书写，例如兽骨、青铜器、石头、木头、竹子，甚至丝绸。" },
      { word: "material", pos: "n.", phonetic: "/məˈtɪəɹɪəl/", meaning: "材料", example: "In ancient China, many different materials were used to write on, such as animal bones, bronze wares, stones, wood, bamboo, and even silk.", exampleCn: "在中国古代，人们使用许多不同的材料来书写，例如兽骨、青铜器、石头、木头、竹子，甚至丝绸。" },
      { word: "fibre", pos: "n.", phonetic: "/ˈfaɪ.bə(ɹ)/", meaning: "纤维", example: "In the Western Han Dynasty, there was also a very early form of paper made from jute — a fibre that comes from plants.", exampleCn: "西汉时期，也出现过一种用黄麻（一种来自植物的纤维）制成的非常早期的纸。" },
      { word: "expensive", pos: "adj.", phonetic: "/ɛkˈspɛnsɪv/", meaning: "昂贵的", example: "However, all of these materials were either difficult to use and store or very expensive.", exampleCn: "然而，所有这些材料要么难以使用和存放，要么价格昂贵。" },
      { word: "emperor", pos: "n.", phonetic: "/ˈempɘɹɘ/", meaning: "皇帝", example: "As the head officer of the palace workshop for the emperor in the Eastern Han Dynasty, Cai Lun became interested in trying to solve the problem.", exampleCn: "作为东汉时期皇家作坊的主管，蔡伦开始对解决这一问题产生兴趣。" },
      { word: "bark", pos: "n.", phonetic: "/bɑːk/", meaning: "树皮", example: "In his times, some kinds of bark — the outside part of trees — were used to make clothes.", exampleCn: "在蔡伦所处的时代，某些种类的树皮——树木的外部部分——被用来制作衣服。" },
      { word: "ingredient", pos: "n.", phonetic: "/ɪnˈɡɹiːdi.ənt/", meaning: "原料", example: "In the first step of Cai Lun's experiment, all the ingredients were mixed and boiled in water.", exampleCn: "在蔡伦实验的第一步，所有的原料被混合后在水中煮沸。" },
      { word: "civilization", pos: "n.", phonetic: "/ˌsɪv.ɪ.laɪˈzeɪ.ʃən/", meaning: "文明", example: "Later on, the papermaking technique did not only speed up the development of Chinese culture, but also changed civilizations around the world.", exampleCn: "后来，造纸术不仅加速了中国文化的发展，也改变了世界各地的文明。" },
      { word: "plane", pos: "n.", phonetic: "/pleɪn/", meaning: "飞机", example: "The invention of the plane has greatly changed the world.", exampleCn: "飞机的发明极大地改变了世界。" },
      { word: "solve", pos: "v.", phonetic: "/sɒlv/", meaning: "解决", example: "As the head officer of the palace workshop for the emperor in the Eastern Han Dynasty, Cai Lun became interested in trying to solve the problem.", exampleCn: "作为东汉时期皇家作坊的主管，蔡伦开始对解决这一问题产生兴趣。" },
      { word: "flight", pos: "n.", phonetic: "/flaɪt/", meaning: "飞行", example: "To solve the problem of heavier-than-air flight, the Wright brothers began working with gliders.", exampleCn: "为了解决比空气重的飞行问题，莱特兄弟开始研究滑翔机。" },
      { word: "glider", pos: "n.", phonetic: "/ˈɡlaɪdə(ɹ)/", meaning: "滑翔机", example: "To solve the problem of heavier-than-air flight, the Wright brothers began working with gliders.", exampleCn: "为了解决比空气重的飞行问题，莱特兄弟开始研究滑翔机。" },
      { word: "challenge", pos: "n.", phonetic: "/ˈtʃæl.əndʒ/", meaning: "挑战", example: "There were two main challenges.", exampleCn: "他们面临两个主要挑战。" },
      { word: "control", pos: "v.", phonetic: "/kənˈtɹəʊl/", meaning: "控制", example: "The second was how to control it once it was flying.", exampleCn: "第二个是飞行中如何控制它。" },
      { word: "solution", pos: "n.", phonetic: "/səˈl(j)uːʃən/", meaning: "解决办法", example: "For both problems, they found their solution by looking at how birds flew.", exampleCn: "对这两个问题，他们通过观察鸟如何飞行找到了解决办法。" },
      { word: "engine", pos: "n.", phonetic: "/end͡ʒən/", meaning: "发动机", example: "After they solved these problems, they added an engine to the glider.", exampleCn: "解决这些问题后，他们给滑翔机装上了发动机。" },
      { word: "blind", pos: "adj.", phonetic: "/blaɪnd/", meaning: "失明的", example: "Helping the blind to read", exampleCn: "帮助盲人阅读" },
      { word: "raised", pos: "adj.", phonetic: "/ɹeɪzd/", meaning: "凸起的", example: "At a school for the blind, he was taught to read using books with raised letters.", exampleCn: "在一所盲人学校里，人们教他用凸起字母的书来阅读。" },
      { word: "code", pos: "n.", phonetic: "/kəʊd/", meaning: "代码；密码", example: "To solve these problems, a system was invented where letters were replaced with a code of raised dots.", exampleCn: "为了解决这些问题，人们发明了一种系统，用凸点代码代替字母。" },
      { word: "improvement", pos: "n.", phonetic: "/ɪmˈpɹuːvmənt/", meaning: "改进", example: "At the age of 15, Braille made important improvements to the raised dot system.", exampleCn: "15 岁时，布莱叶对凸点系统做出了重要改进。" },
      { word: "entertainment", pos: "n.", phonetic: "/ˈɛn.tɚˈteɪn.mənt/", meaning: "娱乐", example: "Bringing entertainment to our homes", exampleCn: "把娱乐带进我们的家" },
      { word: "electric", pos: "adj.", phonetic: "/əˈlɛktɹɪk/", meaning: "电的；电动的", example: "In 1921, Philo Farnsworth was 14 years old when he read about the problem of creating an electric television in a science magazine and became interested in it.", exampleCn: "1921 年，菲洛·法恩斯沃思 14 岁，他在一本科学杂志上读到了制造电视的难题，并对此产生了兴趣。" },
      { word: "signal", pos: "n.", phonetic: "/ˈsɪɡnəl/", meaning: "信号", example: "Perhaps an image could be broken down into lines, changed into electronic signals, and then sent through the airwaves.", exampleCn: "也许图像可以分解成线条，转换成电子信号，然后通过电波传送出去。" },
      { word: "breakthrough", pos: "n.", phonetic: "/ˈbɹeɪkθɹuː/", meaning: "突破", example: "This breakthrough was an important step in creating the modern televisions that we use for entertainment today.", exampleCn: "这一突破是制造我们今天用来娱乐的现代电视的重要一步。" },
      { word: "passion", pos: "n.", phonetic: "/ˈpæʃn/", meaning: "热情", example: "These stories show that with a passion for solving problems, anyone can make a difference in the world, no matter how old they are.", exampleCn: "这些故事表明，只要对解决问题充满热情，任何人都能在世界上有所作为，无论年龄多大。" },
    ],
    sentences: [
      { en: "Fu Xing: What do you think is the most useful invention of all time, Peter?", cn: "彼得，你认为有史以来最有用的发明是什么？" },
      { en: "Peter: It has to be the radio.", cn: "肯定是收音机。" },
      { en: "Fu Xing: The radio? Why?", cn: "收音机？为什么？" },
      { en: "Peter: Before the radio was invented, information travelled very slowly.", cn: "在收音机发明之前，信息传播非常缓慢。" },
      { en: "Peter: The world was made much smaller by the radio.", cn: "收音机让世界变得小多了。" },
      { en: "Peter: Suddenly, news could be spread around the world in seconds.", cn: "突然间，新闻能在几秒钟内传遍全世界。" },
      { en: "Fu Xing: Right. Who was the inventor?", cn: "没错。发明者是谁？" },
      { en: "Peter: An Italian inventor called Guglielmo Marconi.", cn: "一位名叫古列尔莫·马可尼的意大利发明家。" },
      { en: "Peter: He developed the idea in the 1890s.", cn: "他在 19 世纪 90 年代提出了这一构想。" },
      { en: "Peter: In 1901, a radio message was sent across the Atlantic Ocean for the first time.", cn: "1901 年，无线电信息首次横跨大西洋发送成功。" },
      { en: "Fu Xing: Wow! That was quite a distance at that time.", cn: "哇！这在当时可是相当远的距离。" },
      { en: "Peter: Yeah. And because of the radio, some other important inventions were developed as well.", cn: "是啊。而且因为有了收音机，其他一些重要发明也随之被研发出来。" },
      { en: "Fu Xing: Like the television?", cn: "比如电视？" },
      { en: "Peter: That's right.", cn: "没错。" },
      { en: "Peter: It also had a big effect on music.", cn: "它还对音乐产生了巨大影响。" },
      { en: "Peter: The radio made it much easier for people to enjoy music from artists around the world.", cn: "收音机让人们更容易欣赏到来自世界各地艺术家的音乐。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Power of Ideas</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>What do you think is the most useful invention of all time?</b><br>do you think 是插入语；后面用陈述语序；the most useful 是最高级。</li>
          <li><b>It has to be the radio.</b><br>have to be 表示肯定推测；it 指最有用的发明。</li>
          <li><b>Before the radio was invented, information travelled very slowly.</b><br>before 引导时间状语从句；was invented 是一般过去时被动语态。</li>
          <li><b>The world was made much smaller by the radio.</b><br>make + 宾语 + 形容词作宾补；much 修饰比较级 smaller；by the radio 表示方式。</li>
          <li><b>Suddenly, news could be spread around the world in seconds.</b><br>could be spread 是情态动词的被动语态；in seconds 表示“在几秒钟内”。</li>
          <li><b>An Italian inventor called Guglielmo Marconi.</b><br>called... 是过去分词短语作后置定语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>He developed the idea in the 1890s.</b><br>in the 1890s 表示“在 19 世纪 90 年代”。</li>
          <li><b>In 1901, a radio message was sent across the Atlantic Ocean for the first time.</b><br>一般过去时被动语态 was sent；across 表示“横跨”。</li>
          <li><b>some other important inventions were developed as well</b><br>were developed 是一般过去时被动语态；as well 表示“也”。</li>
          <li><b>The radio made it much easier for people to enjoy music from artists around the world.</b><br>make + it + adj. + for sb. + to do sth.；it 是形式宾语。</li>
          <li><b>The radio? Why?</b><br>省略问句，完整为 Do you think so? Why do you think so?</li>
          <li><b>That's right.</b><br>口语中表示赞同。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>It also had a big effect on music.</b><br>have a big effect on 表示“对……有巨大影响”。</li>
          <li><b>All of these things depend on one invention — papermaking.</b><br>depend on 是固定搭配；破折号后解释 one invention。</li>
          <li><b>It, more than any other invention, was responsible for the rapid spread of information that shaped our modern world.</b><br>more than any other invention 是插入语；that shaped... 是定语从句。</li>
          <li><b>many different materials were used to write on</b><br>被动语态 be used to do sth.；write on 后省略 materials。</li>
          <li><b>In the Western Han Dynasty, there was also a very early form of paper made from jute — a fibre that comes from plants.</b><br>made from jute 是过去分词短语作后置定语；that comes from plants 是定语从句。</li>
          <li><b>all of these materials were either difficult to use and store or very expensive</b><br>either...or... 连接并列表语；be difficult to do。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Cai Lun became interested in trying to solve the problem.</b><br>become interested in + 动名词；try to do sth.。</li>
          <li><b>Different methods ... were tried, but none were ideal.</b><br>被动语态 were tried；none 作主语，谓语用 were。</li>
          <li><b>Cai Lun got the idea that bark, certain plants, and old clothes could be used to make a special material suitable to write on.</b><br>that 引导同位语从句；be used to make；be suitable to do。</li>
          <li><b>all the ingredients were mixed and boiled in water</b><br>一般过去时被动语态 were mixed and boiled。</li>
          <li><b>the liquid was poured over a bamboo screen, leaving just the fibre</b><br>被动语态 was poured；leaving... 是现在分词作结果状语。</li>
          <li><b>the papermaking technique did not only speed up the development of Chinese culture, but also changed civilizations around the world</b><br>not only...but also... 连接并列谓语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>When the use of paper and printing came together in later centuries, it led to a rapid increase in the number of books.</b><br>when 引导时间状语从句；lead to + 名词。</li>
          <li><b>This resulted in a new birth of knowledge, creating the world we have today.</b><br>result in；creating... 是现在分词作结果状语；we have today 是省略关系代词的定语从句。</li>
          <li><b>The invention of the plane has greatly changed the world.</b><br>现在完成时 has changed；the invention of... 作主语。</li>
          <li><b>it seems that its inventors ... were not looking to change the world at all</b><br>it seems that... 是固定句型；were not looking to do 是过去进行时；at all 加强否定。</li>
          <li><b>Rather, they just wanted to fly like birds.</b><br>rather 表示转折；want to do。</li>
          <li><b>To solve the problem of heavier-than-air flight, the Wright brothers began working with gliders.</b><br>to solve 作目的状语；begin doing sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>The first was how to get the glider into the air.</b><br>how to do 作表语；get + 宾语 + 介词短语。</li>
          <li><b>The second was how to control it once it was flying.</b><br>how to do 作表语；once 引导时间状语从句。</li>
          <li><b>they found their solution by looking at how birds flew</b><br>by + 动名词作方式状语；how birds flew 是宾语从句。</li>
          <li><b>After they solved these problems, they added an engine to the glider.</b><br>after 引导时间状语从句；add...to...。</li>
          <li><b>the world's first plane flights were made</b><br>一般过去时被动语态 were made。</li>
          <li><b>The invention of the plane has made our travels ... much easier and faster.</b><br>make + 宾语 + 形容词作宾补；much 修饰比较级。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Journeys that once took days, weeks, or even months, can now be made in only a few hours.</b><br>that once took... 是定语从句；can be made 是情态动词被动语态。</li>
          <li><b>As a result, communication among people in different countries is now much easier, and the world has become a much smaller place.</b><br>as a result 作结果状语；and 连接并列分句；现在完成时 has become。</li>
          <li><b>You may think that all inventors are adults with rich experience and university degrees, but you would be wrong.</b><br>may 表推测；that 引导宾语从句；but 表转折。</li>
          <li><b>In fact, many famous inventions have been created by teenagers, just like you.</b><br>in fact 表示“事实上”；现在完成时被动语态 have been created。</li>
          <li><b>At the age of three, Louis Braille became blind as a result of an accident.</b><br>at the age of + 年龄；as a result of + 名词。</li>
          <li><b>At a school for the blind, he was taught to read using books with raised letters.</b><br>一般过去时被动语态 was taught；using... 作方式状语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Blind people would run their fingers over the letters and guess their shapes.</b><br>would 表示过去习惯性动作；and 连接并列谓语。</li>
          <li><b>However, sometimes it was confusing because letters like "Q" and "O" were very similar...</b><br>because 引导原因状语从句；like 表示“像……这样的”。</li>
          <li><b>To solve these problems, a system was invented where letters were replaced with a code of raised dots.</b><br>不定式表目的；被动语态；where 引导定语从句。</li>
          <li><b>At the age of 15, Braille made important improvements to the raised dot system.</b><br>make improvements to 表示“对……做出改进”。</li>
          <li><b>He made the code simpler and reduced the number of raised dots.</b><br>make + 宾语 + 形容词；reduce 减少。</li>
          <li><b>In 1921, Philo Farnsworth was 14 years old when he read about the problem of creating an electric television in a science magazine and became interested in it.</b><br>when 引导时间状语从句；become interested in。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>One day, while he was working on a farm, he noticed the straight rows of crops, and it gave him an idea.</b><br>while 引导时间状语从句；and 连接并列分句。</li>
          <li><b>For years, Farnsworth worked to develop his idea, but he faced many challenges along the way.</b><br>but 转折；不定式 to develop 表目的。</li>
          <li><b>When he was 21, he eventually succeeded in sending a simple image using his invention.</b><br>when 引导时间状语从句；succeed in doing sth.。</li>
          <li><b>These stories show that with a passion for solving problems, anyone can make a difference in the world, no matter how old they are.</b><br>that 引导宾语从句；no matter how 引导让步状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>the most useful invention 最有用的发明</li>
          <li>of all time 有史以来</li>
          <li>before the radio was invented 在收音机被发明之前</li>
          <li>make the world much smaller 让世界小得多</li>
          <li>spread around the world 传遍全世界</li>
          <li>in seconds 在几秒钟内</li>
          <li>the inventor of ... ……的发明者</li>
          <li>develop the idea 提出构想</li>
          <li>in the 1890s 在 19 世纪 90 年代</li>
          <li>across the Atlantic Ocean 横跨大西洋</li>
          <li>for the first time 首次</li>
          <li>quite a distance 相当远的距离</li>
          <li>have a big effect on 对……有巨大影响</li>
          <li>make it easier for sb. to do sth. 使某人更容易做某事</li>
          <li>depend on 依赖</li>
          <li>be responsible for 是……的原因；对……负责</li>
          <li>the rapid spread of information 信息的快速传播</li>
          <li>in ancient China 在古代中国</li>
          <li>be used to write on 被用来书写</li>
          <li>such as 例如</li>
          <li>be made from 由……制成</li>
          <li>either ... or ... 要么……要么……</li>
          <li>become interested in 对……产生兴趣</li>
          <li>get the idea 萌生想法</li>
          <li>to one's surprise 令某人惊讶的是</li>
          <li>show sth. to sb. 向某人展示某物</li>
          <li>speed up 加速</li>
          <li>lead to 导致</li>
          <li>the invention of the plane 飞机的发明</li>
          <li>change the world 改变世界</li>
          <li>not ... at all 根本不</li>
          <li>fly like birds 像鸟一样飞</li>
          <li>solve the problem of ... 解决……的问题</li>
          <li>heavier-than-air flight 比空气重的飞行</li>
          <li>work with gliders 研究滑翔机</li>
          <li>get the glider into the air 让滑翔机升空</li>
          <li>control it in flight 飞行中控制它</li>
          <li>by looking at 通过观察</li>
          <li>add an engine to 给……装上发动机</li>
          <li>the world's first plane flights 世界首次飞机飞行</li>
          <li>in only a few hours 仅用几小时</li>
          <li>as a result 结果</li>
          <li>at the age of three 三岁时</li>
          <li>as a result of 由于</li>
          <li>at a school for the blind 在盲人学校</li>
          <li>run one's fingers over 用手指摸过</li>
          <li>guess their shapes 猜它们的形状</li>
          <li>take up too much space 占太多空间</li>
          <li>a code of raised dots 凸点代码</li>
          <li>make important improvements to 对……做出重要改进</li>
          <li>become interested in 对……产生兴趣</li>
          <li>break down into 分解成</li>
          <li>never give up 从不放弃</li>
          <li>make a difference 带来改变</li>
          <li>go for it 放手去做</li>
          <li>no matter how 无论多么</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Power of Ideas · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · The Most Useful Invention",
          sentences: [
            { en: "Fu Xing: What do you think is the most useful invention of all time, Peter?", cn: "彼得，你认为有史以来最有用的发明是什么？" },
            { en: "Peter: It has to be the radio.", cn: "肯定是收音机。" },
            { en: "Fu Xing: The radio? Why?", cn: "收音机？为什么？" },
            { en: "Peter: Before the radio was invented, information travelled very slowly.", cn: "在收音机发明之前，信息传播非常缓慢。" },
            { en: "Peter: The world was made much smaller by the radio.", cn: "收音机让世界变得小多了。" },
            { en: "Peter: Suddenly, news could be spread around the world in seconds.", cn: "突然间，新闻能在几秒钟内传遍全世界。" },
            { en: "Fu Xing: Right. Who was the inventor?", cn: "没错。发明者是谁？" },
            { en: "Peter: An Italian inventor called Guglielmo Marconi.", cn: "一位名叫古列尔莫·马可尼的意大利发明家。" },
            { en: "Peter: He developed the idea in the 1890s.", cn: "他在 19 世纪 90 年代提出了这一构想。" },
            { en: "Peter: In 1901, a radio message was sent across the Atlantic Ocean for the first time.", cn: "1901 年，无线电信息首次横跨大西洋发送成功。" },
            { en: "Fu Xing: Wow! That was quite a distance at that time.", cn: "哇！这在当时可是相当远的距离。" },
            { en: "Peter: Yeah. And because of the radio, some other important inventions were developed as well.", cn: "是啊。而且因为有了收音机，其他一些重要发明也随之被研发出来。" },
            { en: "Fu Xing: Like the television?", cn: "比如电视？" },
            { en: "Peter: That's right.", cn: "没错。" },
            { en: "Peter: It also had a big effect on music.", cn: "它还对音乐产生了巨大影响。" },
            { en: "Peter: The radio made it much easier for people to enjoy music from artists around the world.", cn: "收音机让人们更容易欣赏到来自世界各地艺术家的音乐。" },
          ]
        },
        {
          heading: "Section B 1b · An Invention That Changed the World",
          sentences: [
            { en: "Can you imagine a world without books, newspapers, or magazines?", cn: "你能想象一个没有书籍、报纸或杂志的世界吗？" },
            { en: "All of these things depend on one invention — papermaking.", cn: "所有这些事物都依赖于一项发明——造纸术。" },
            { en: "It, more than any other invention, was responsible for the rapid spread of information that shaped our modern world.", cn: "比起其他任何发明，正是它推动了信息的快速传播，从而塑造了我们现代的世界。" },
            { en: "In ancient China, many different materials were used to write on, such as animal bones, bronze wares, stones, wood, bamboo, and even silk.", cn: "在中国古代，人们使用许多不同的材料来书写，例如兽骨、青铜器、石头、木头、竹子，甚至丝绸。" },
            { en: "In the Western Han Dynasty, there was also a very early form of paper made from jute — a fibre that comes from plants.", cn: "西汉时期，也出现过一种用黄麻（一种来自植物的纤维）制成的非常早期的纸。" },
            { en: "However, all of these materials were either difficult to use and store or very expensive.", cn: "然而，所有这些材料要么难以使用和存放，要么价格昂贵。" },
            { en: "As the head officer of the palace workshop for the emperor in the Eastern Han Dynasty, Cai Lun became interested in trying to solve the problem.", cn: "作为东汉时期皇家作坊的主管，蔡伦开始对解决这一问题产生兴趣。" },
            { en: "Different methods for creating something to write on were tried, but none were ideal.", cn: "人们尝试了各种不同的方法来制造书写材料，但没有一种是理想的。" },
            { en: "In his times, some kinds of bark — the outside part of trees — were used to make clothes.", cn: "在蔡伦所处的时代，某些种类的树皮——树木的外部部分——被用来制作衣服。" },
            { en: "From past experiences, Cai Lun got the idea that bark, certain plants, and old clothes could be used to make a special material suitable to write on.", cn: "从过往的经验中，蔡伦萌生了一个想法：树皮、特定的植物以及旧衣物，都可以用来制造一种适合书写的特殊材料。" },
            { en: "In the first step of Cai Lun's experiment, all the ingredients were mixed and boiled in water.", cn: "在蔡伦实验的第一步，所有的原料被混合后在水中煮沸。" },
            { en: "Then, this material was beaten, cut up, and mixed with water again.", cn: "接着，这种材料被打碎、切断，再次与水混合。" },
            { en: "Next, the liquid was poured over a bamboo screen, leaving just the fibre.", cn: "然后，液体被倾倒在竹筛上，只留下纤维。" },
            { en: "Finally, this fibre was dried and pressed to form paper.", cn: "最后，这些纤维经干燥和按压后形成了纸张。" },
            { en: "To everyone's surprise, this paper was soft, light, easy to make and use, and most importantly, cheap.", cn: "令所有人惊讶的是，这种纸柔软、轻便、易于制作和使用，最重要的是，价格低廉。" },
            { en: "In 105 CE, Cai Lun showed his creation to the emperor.", cn: "公元 105 年，蔡伦向皇帝展示了他的发明。" },
            { en: "The emperor was very pleased and praised Cai Lun for his great work.", cn: "皇帝非常高兴，赞扬了蔡伦的伟大功绩。" },
            { en: "Later on, the papermaking technique did not only speed up the development of Chinese culture, but also changed civilizations around the world.", cn: "后来，造纸术不仅加速了中国文化的发展，也改变了世界各地的文明。" },
            { en: "It first spread to China's neighbouring countries and finally reached Europe through Arabic countries in the 12th century.", cn: "它首先传播到中国的邻国，最终在 12 世纪经由阿拉伯国家传到欧洲。" },
            { en: "When the use of paper and printing came together in later centuries, it led to a rapid increase in the number of books.", cn: "当纸张的使用与印刷术在后来的几个世纪中结合在一起时，导致了书籍数量的迅速增长。" },
            { en: "This resulted in a new birth of knowledge, creating the world we have today.", cn: "这催生了知识的新生，造就了今天的这个世界。" },
          ]
        },
        {
          heading: "Section B · 3a · The Invention of the Plane",
          sentences: [
            { en: "The invention of the plane has greatly changed the world.", cn: "飞机的发明极大地改变了世界。" },
            { en: "However, it seems that its inventors, Orville Wright and Wilbur Wright, were not looking to change the world at all.", cn: "然而，飞机的发明者奥维尔·莱特和威尔伯·莱特似乎根本不是想改变世界。" },
            { en: "Rather, they just wanted to fly like birds.", cn: "相反，他们只是想像鸟一样飞。" },
            { en: "To solve the problem of heavier-than-air flight, the Wright brothers began working with gliders.", cn: "为了解决比空气重的飞行问题，莱特兄弟开始研究滑翔机。" },
            { en: "There were two main challenges.", cn: "他们面临两个主要挑战。" },
            { en: "The first was how to get the glider into the air.", cn: "第一个是如何让滑翔机升空。" },
            { en: "The second was how to control it once it was flying.", cn: "第二个是飞行中如何控制它。" },
            { en: "For both problems, they found their solution by looking at how birds flew.", cn: "对这两个问题，他们通过观察鸟如何飞行找到了解决办法。" },
            { en: "After they solved these problems, they added an engine to the glider.", cn: "解决这些问题后，他们给滑翔机装上了发动机。" },
            { en: "Then, in December 1903, the world's first plane flights were made.", cn: "然后，在 1903 年 12 月，世界上首次飞机飞行成功了。" },
            { en: "The invention of the plane has made our travels around the world much easier and faster.", cn: "飞机的发明让我们的环球旅行变得容易、快捷得多。" },
            { en: "Journeys that once took days, weeks, or even months, can now be made in only a few hours.", cn: "过去需要数天、数周甚至数月的旅程，现在只需几个小时。" },
            { en: "As a result, communication among people in different countries is now much easier, and the world has become a much smaller place.", cn: "结果，不同国家的人们之间的交流现在容易得多，世界也变得更小了。" },
          ]
        },
        {
          heading: "Reading Plus · Young Inventors",
          sentences: [
            { en: "You may think that all inventors are adults with rich experience and university degrees, but you would be wrong.", cn: "你可能认为所有发明家都是经验丰富、拥有大学学位的成年人，但你错了。" },
            { en: "In fact, many famous inventions have been created by teenagers, just like you.", cn: "事实上，许多著名的发明都是像你一样的青少年创造的。" },
            { en: "Helping the blind to read", cn: "帮助盲人阅读" },
            { en: "At the age of three, Louis Braille became blind as a result of an accident.", cn: "三岁时，路易·布莱叶因一场事故失明。" },
            { en: "At a school for the blind, he was taught to read using books with raised letters.", cn: "在一所盲人学校里，人们教他用凸起字母的书来阅读。" },
            { en: "Blind people would run their fingers over the letters and guess their shapes.", cn: "盲人会用手指摸过这些字母，猜出它们的形状。" },
            { en: "However, sometimes it was confusing because letters like \"Q\" and \"O\" were very similar, and they also took up too much space on a page.", cn: "然而，有时这很让人困惑，因为像“Q”和“O”这样的字母非常相似，而且它们在一页上占用了太多空间。" },
            { en: "To solve these problems, a system was invented where letters were replaced with a code of raised dots.", cn: "为了解决这些问题，人们发明了一种系统，用凸点代码代替字母。" },
            { en: "However, this new method was still too slow and difficult.", cn: "然而，这种新方法仍然太慢、太难。" },
            { en: "At the age of 15, Braille made important improvements to the raised dot system.", cn: "15 岁时，布莱叶对凸点系统做出了重要改进。" },
            { en: "He made the code simpler and reduced the number of raised dots.", cn: "他把代码变得更简单，并减少了凸点的数量。" },
            { en: "Braille's system was incredibly successful and is still used today around the world.", cn: "布莱叶的系统取得了巨大成功，至今仍在全世界使用。" },
            { en: "Bringing entertainment to our homes", cn: "把娱乐带进我们的家" },
            { en: "In 1921, Philo Farnsworth was 14 years old when he read about the problem of creating an electric television in a science magazine and became interested in it.", cn: "1921 年，菲洛·法恩斯沃思 14 岁，他在一本科学杂志上读到了制造电视的难题，并对此产生了兴趣。" },
            { en: "One day, while he was working on a farm, he noticed the straight rows of crops, and it gave him an idea.", cn: "有一天，他在农场干活时，注意到一排排笔直的庄稼，这让他有了一个想法。" },
            { en: "Perhaps an image could be broken down into lines, changed into electronic signals, and then sent through the airwaves.", cn: "也许图像可以分解成线条，转换成电子信号，然后通过电波传送出去。" },
            { en: "For years, Farnsworth worked to develop his idea, but he faced many challenges along the way.", cn: "多年来，法恩斯沃思一直努力发展他的想法，但一路上遇到了许多挑战。" },
            { en: "Many people did not believe his idea would work, and he found it difficult to get money to pay for his research.", cn: "许多人不相信他的想法能行得通，他也发现很难筹到钱来支付研究费用。" },
            { en: "However, he never gave up.", cn: "然而，他从未放弃。" },
            { en: "When he was 21, he eventually succeeded in sending a simple image using his invention.", cn: "21 岁时，他终于成功地用他的发明发送了一幅简单的图像。" },
            { en: "This breakthrough was an important step in creating the modern televisions that we use for entertainment today.", cn: "这一突破是制造我们今天用来娱乐的现代电视的重要一步。" },
            { en: "These stories show that with a passion for solving problems, anyone can make a difference in the world, no matter how old they are.", cn: "这些故事表明，只要对解决问题充满热情，任何人都能在世界上有所作为，无论年龄多大。" },
            { en: "So, if you have an idea that you believe in, do not be afraid to go for it.", cn: "所以，如果你有一个自己相信的想法，不要害怕去追求它。" },
            { en: "Who knows?", cn: "谁知道呢？" },
            { en: "You may just be the next Louis Braille or Philo Farnsworth.", cn: "你也许就是下一个路易·布莱叶或菲洛·法恩斯沃思。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Peter think is the most useful invention of all time?",
        options: ["The radio.", "The television.", "Paper.", "The plane."],
        answer: 0,
        explain: "原文：It has to be the radio. 可知彼得认为最有用的发明是收音机。"
      },
      {
        type: "choice",
        question: "Why does Peter think the radio is so useful?",
        options: ["It was invented in ancient China.", "It helped spread news around the world in seconds.", "It made planes fly faster.", "It was the first television."],
        answer: 1,
        explain: "原文：Suddenly, news could be spread around the world in seconds. 可知收音机让新闻几秒内传遍世界。"
      },
      {
        type: "choice",
        question: "What problem did Cai Lun want to solve?",
        options: ["How to fly like birds.", "How to send radio messages.", "How to make a material suitable to write on.", "How to build an engine."],
        answer: 2,
        explain: "原文：Cai Lun became interested in trying to solve the problem ... could be used to make a special material suitable to write on. 可知他想解决书写材料问题。"
      },
      {
        type: "choice",
        question: "How did papermaking spread?",
        options: ["It spread only within China.", "It reached Europe before the Han Dynasty.", "It was brought to China from Europe.", "It spread to neighbouring countries and finally reached Europe through Arabic countries."],
        answer: 3,
        explain: "原文：It first spread to China's neighbouring countries and finally reached Europe through Arabic countries in the 12th century. 可知造纸术先传到邻国，再经阿拉伯国家传到欧洲。"
      },
      {
        type: "choice",
        question: "What did the Wright brothers want to do at first?",
        options: ["Fly like birds.", "Change the world.", "Make paper.", "Send radio messages."],
        answer: 0,
        explain: "原文：Rather, they just wanted to fly like birds. 可知莱特兄弟最初只想像鸟一样飞。"
      },
      {
        type: "choice",
        question: "When were the world's first plane flights made?",
        options: ["In 1890.", "In December 1903.", "In 1901.", "In 105 CE."],
        answer: 1,
        explain: "原文：Then, in December 1903, the world's first plane flights were made. 可知世界首次飞机飞行是在 1903 年 12 月。"
      },
      {
        type: "choice",
        question: "What did Louis Braille do at the age of 15?",
        options: ["He became blind.", "He invented the television.", "He made important improvements to the raised dot system.", "He started school."],
        answer: 2,
        explain: "原文：At the age of 15, Braille made important improvements to the raised dot system. 可知他 15 岁时改进了凸点系统。"
      },
      {
        type: "choice",
        question: "What did Philo Farnsworth succeed in doing when he was 21?",
        options: ["He built a farm.", "He wrote a science magazine.", "He made paper from bark.", "He succeeded in sending a simple image using his invention."],
        answer: 3,
        explain: "原文：When he was 21, he eventually succeeded in sending a simple image using his invention. 可知他 21 岁时成功发送了一幅简单图像。"
      },
    ]
  },
  {
    id: 6,
    title: "Unit 6 Beyond Earth",
    status: "ready",
    vocab: [
      { word: "explore", pos: "v.", phonetic: "/ɪkˈsplɔː/", meaning: "探索", example: "Host: Our question today is: Why do we explore space?", exampleCn: "我们今天的问题是：我们为什么要探索太空？" },
      { word: "space", pos: "n.", phonetic: "/speɪs/", meaning: "太空", example: "Host: Our question today is: Why do we explore space?", exampleCn: "我们今天的问题是：我们为什么要探索太空？" },
      { word: "scientist", pos: "n.", phonetic: "/ˈsaɪ.ən.tɪst/", meaning: "科学家", example: "Host: Let's talk to space scientist Dr Yang.", exampleCn: "让我们来和太空科学家杨博士聊聊。" },
      { word: "improve", pos: "v.", phonetic: "/ɪmˈpɹuːv/", meaning: "增进；提高", example: "Dr Yang: First, to improve our knowledge of Earth and its place in the universe.", exampleCn: "第一，增进我们对地球及其在宇宙中位置的认识。" },
      { word: "knowledge", pos: "n.", phonetic: "/ˈnɒlɪdʒ/", meaning: "知识", example: "Dr Yang: First, to improve our knowledge of Earth and its place in the universe.", exampleCn: "第一，增进我们对地球及其在宇宙中位置的认识。" },
      { word: "universe", pos: "n.", phonetic: "/ˈjuːnɪˌvɜːs/", meaning: "宇宙", example: "Dr Yang: First, to improve our knowledge of Earth and its place in the universe.", exampleCn: "第一，增进我们对地球及其在宇宙中位置的认识。" },
      { word: "geology", pos: "n.", phonetic: "/dʒɪˈɒlədʒɪ/", meaning: "地质；地质学", example: "Dr Yang: The study of other planets helps us better understand Earth's geology, history, and relationship with other planets.", exampleCn: "对其他行星的研究帮助我们更好地理解地球的地质、历史以及它与其他行星的关系。" },
      { word: "satellite", pos: "n.", phonetic: "/ˈsætəlaɪt/", meaning: "卫星", example: "Dr Yang: Some satellites, for example, help us deal with problems caused by climate change.", exampleCn: "例如，一些卫星帮助我们处理气候变化引起的问题。" },
      { word: "resource", pos: "n.", phonetic: "/ɹɪˈsɔɹs/", meaning: "资源", example: "Dr Yang: Well, at some point in the far future, we may find new resources in outer space.", exampleCn: "嗯，在遥远的未来某一时刻，我们或许能在太空找到新的资源。" },
      { word: "human being", pos: "n.", phonetic: "/ˈhjuː.mən/", meaning: "人类", example: "Dr Yang: In that case, a new home for us human beings will be needed.", exampleCn: "那样的话，我们人类就需要一个新的家园。" },
      { word: "ancient", pos: "adj.", phonetic: "/ˈeɪn.ʃənt/", meaning: "古代的", example: "Many ancient cultures believed that these points of light were from gods or other mysterious worlds.", exampleCn: "许多古代文化认为这些光点来自神灵或其他神秘世界。" },
      { word: "mysterious", pos: "adj.", phonetic: "/mɪˈstɪəɹi.əs/", meaning: "神秘的", example: "Many ancient cultures believed that these points of light were from gods or other mysterious worlds.", exampleCn: "许多古代文化认为这些光点来自神灵或其他神秘世界。" },
      { word: "spacecraft", pos: "n.", phonetic: "/ˈspeɪskræft/", meaning: "宇宙飞船", example: "This spacecraft was launched in 1977.", exampleCn: "这艘宇宙飞船于 1977 年发射。" },
      { word: "launch", pos: "v.", phonetic: "/lɔːnt͡ʃ/", meaning: "发射", example: "The launch of Sputnik 1 also began the age of satellites.", exampleCn: "斯普特尼克 1 号的发射也开启了卫星时代。" },
      { word: "alien", pos: "adj.", phonetic: "/ˈeɪ.li.ən/", meaning: "外星的；外星人", example: "In case Voyager 1 is found by alien life, a special record with sounds and pictures from Earth is carried on board.", exampleCn: "万一旅行者 1 号被外星生命发现，船上携带了一张载有地球声音和图片的特殊唱片。" },
      { word: "astronaut", pos: "n.", phonetic: "/ˈæstɹəˌnɒt/", meaning: "宇航员", example: "What will the astronauts eat and drink during this period?", exampleCn: "在这段时间里，宇航员吃什么、喝什么呢？" },
      { word: "cooperate", pos: "v.", phonetic: "/koʊˈɒpəɹeɪt/", meaning: "合作", example: "First, it will be a good place for scientists to cooperate and do space research together.", exampleCn: "首先，它将是科学家合作、共同进行太空研究的好地方。" },
      { word: "galaxy", pos: "n.", phonetic: "/ˈɡaləksi/", meaning: "星系", example: "Humans have set foot on the moon, successfully landed rovers on Mars, and even photographed other galaxies.", exampleCn: "人类已经踏上月球，成功把探测车送上火星，甚至拍摄到了其他星系。" },
      { word: "light year", pos: "n.", phonetic: "/lʌɪt/", meaning: "光年", example: "Many ancient cultures believed that these points of light were from gods or other mysterious worlds.", exampleCn: "许多古代文化认为这些光点来自神灵或其他神秘世界。" },
      { word: "rover", pos: "n.", phonetic: "/ˈɹəʊvə(ɹ)/", meaning: "探测车", example: "Humans have set foot on the moon, successfully landed rovers on Mars, and even photographed other galaxies.", exampleCn: "人类已经踏上月球，成功把探测车送上火星，甚至拍摄到了其他星系。" },
      { word: "space station", pos: "n.", phonetic: "/speɪs/", meaning: "空间站", example: "Host: Our question today is: Why do we explore space?", exampleCn: "我们今天的问题是：我们为什么要探索太空？" },
      { word: "benefit", pos: "n.", phonetic: "/ˈbɛn.ɪ.fɪt/", meaning: "好处；益处", example: "Dr Yang: Second, technology developed for space can benefit us here on Earth.", exampleCn: "第二，为太空开发的技术也能让地球上的我们受益。" },
      { word: "research", pos: "n.", phonetic: "/ɹɪˈsɜːtʃ/", meaning: "研究", example: "First, it will be a good place for scientists to cooperate and do space research together.", exampleCn: "首先，它将是科学家合作、共同进行太空研究的好地方。" },
      { word: "technology", pos: "n.", phonetic: "/tɛkˈnɒlədʒi/", meaning: "技术", example: "Dr Yang: Second, technology developed for space can benefit us here on Earth.", exampleCn: "第二，为太空开发的技术也能让地球上的我们受益。" },
      { word: "energy", pos: "n.", phonetic: "/ˈɛnəd͡ʒi/", meaning: "能量；能源", example: "I think the moon may have some special kind of energy resources that can be useful to Earth.", exampleCn: "我认为月球上可能有一些对地球有用的特殊能源。" },
      { word: "achieve", pos: "v.", phonetic: "/əˈtʃiːv/", meaning: "实现；取得", example: "Humans have achieved many things that were once only dreams.", exampleCn: "人类已经实现了许多曾经只是梦想的事情。" },
      { word: "lifetime", pos: "n.", phonetic: "/ˈlaɪftaɪm/", meaning: "一生；有生之年", example: "I hope the space station on the moon will be built in the near future, and I hope it will happen during my lifetime.", exampleCn: "我希望月球上的空间站能在不久的将来建成，我希望它能在我的有生之年实现。" },
      { word: "radio", pos: "n.", phonetic: "/ˈɹeɪdiˌəʊ/", meaning: "收音机；无线电", example: "In October 1957, people listening to radios around the world heard something no one had ever heard before.", exampleCn: "1957 年 10 月，世界各地听收音机的人们听到了以前从未有人听到过的声音。" },
      { word: "metal", pos: "n.", phonetic: "/ˈmɛtəl/", meaning: "金属", example: "It was round, made of metal, and more than two times larger than a basketball.", exampleCn: "它是圆形的，由金属制成，比篮球大两倍多。" },
      { word: "weigh", pos: "v.", phonetic: "/weɪ/", meaning: "重；称重", example: "It weighed about 84 kilograms, travelled at 29,000 kilometres an hour, and took 96.2 minutes to circle Earth.", exampleCn: "它重约 84 公斤，以每小时 29,000 公里的速度飞行，绕地球一圈用了 96.2 分钟。" },
      { word: "battery", pos: "n.", phonetic: "/ˈbætəɹi/", meaning: "电池", example: "Sputnik 1 stopped beeping when its radio battery died on 26 October, and it burnt up when it fell back to Earth on 4 January 1958.", exampleCn: "斯普特尼克 1 号的无线电电池在 10 月 26 日耗尽，它停止发出哔声；1958 年 1 月 4 日它落回地球时烧毁了。" },
      { word: "signal", pos: "n.", phonetic: "/ˈsɪɡnəl/", meaning: "信号", example: "These allow TV and radio signals to be sent across oceans or to places thousands of kilometres away.", exampleCn: "这些卫星使电视和无线电信号能够跨越大洋，发送到数千公里之外的地方。" },
      { word: "positioning", pos: "n.", phonetic: "/pəˈzɪʃənɪŋ/", meaning: "定位", example: "One new kind of satellite that is now becoming more useful to the public is the positioning satellite.", exampleCn: "如今对公众越来越有用的一种新卫星是定位卫星。" },
      { word: "navigation", pos: "n.", phonetic: "/nævɪˈɡeɪʃən/", meaning: "导航", example: "This satellite works with a highly complicated system, like the BDS (BeiDou Navigation Satellite System), which can tell us where our car or even our mobile phone is.", exampleCn: "这种卫星与高度复杂的系统协同工作，比如北斗卫星导航系统，它能告诉我们汽车甚至手机的位置。" },
      { word: "imagination", pos: "n.", phonetic: "/ɪˌmædʒəˈneɪʃən/", meaning: "想象力", example: "The only real limit to their use is our own imagination.", exampleCn: "它们用途的唯一真正局限是我们自己的想象力。" },
    ],
    sentences: [
      { en: "Host: Our question today is: Why do we explore space?", cn: "我们今天的问题是：我们为什么要探索太空？" },
      { en: "Host: Let's talk to space scientist Dr Yang.", cn: "让我们来和太空科学家杨博士聊聊。" },
      { en: "Host: Welcome, Dr Yang!", cn: "杨博士，欢迎您！" },
      { en: "Dr Yang: Thank you very much.", cn: "非常感谢。" },
      { en: "Dr Yang: Well, there are three good reasons to explore space.", cn: "嗯，探索太空有三个很好的理由。" },
      { en: "Dr Yang: First, to improve our knowledge of Earth and its place in the universe.", cn: "第一，增进我们对地球及其在宇宙中位置的认识。" },
      { en: "Host: Could you explain that a bit more?", cn: "您能再解释一下吗？" },
      { en: "Dr Yang: Sure.", cn: "当然可以。" },
      { en: "Dr Yang: The study of other planets helps us better understand Earth's geology, history, and relationship with other planets.", cn: "对其他行星的研究帮助我们更好地理解地球的地质、历史以及它与其他行星的关系。" },
      { en: "Host: Oh, right.", cn: "哦，明白了。" },
      { en: "Dr Yang: Second, technology developed for space can benefit us here on Earth.", cn: "第二，为太空开发的技术也能让地球上的我们受益。" },
      { en: "Host: Could you give our listeners an example?", cn: "您能给听众们举个例子吗？" },
      { en: "Dr Yang: Of course.", cn: "当然。" },
      { en: "Dr Yang: Some satellites, for example, help us deal with problems caused by climate change.", cn: "例如，一些卫星帮助我们处理气候变化引起的问题。" },
      { en: "Host: Yes, that's very useful.", cn: "是的，那非常有用。" },
      { en: "Host: And the third reason?", cn: "那第三个理由呢？" },
      { en: "Dr Yang: Well, at some point in the far future, we may find new resources in outer space.", cn: "嗯，在遥远的未来某一时刻，我们或许能在太空找到新的资源。" },
      { en: "Dr Yang: It might sound crazy, but our Earth may run out of resources.", cn: "这听起来可能很疯狂，但我们的地球可能会耗尽资源。" },
      { en: "Dr Yang: In that case, a new home for us human beings will be needed.", cn: "那样的话，我们人类就需要一个新的家园。" },
      { en: "Host: Wow, interesting!", cn: "哇，真有意思！" },
      { en: "Host: Maybe Mars will be made into our new home in the future.", cn: "也许未来火星会被建设成我们的新家园。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Beyond Earth</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Our question today is: Why do we explore space?</b><br>why 引导表语从句；explore space 是固定搭配。</li>
          <li><b>Let's talk to space scientist Dr Yang.</b><br>Let's do sth. 表示建议；talk to sb. 表示“和某人交谈”。</li>
          <li><b>Well, there are three good reasons to explore space.</b><br>There be 句型；three good reasons to do sth. 中不定式作定语。</li>
          <li><b>First, to improve our knowledge of Earth and its place in the universe.</b><br>不定式 to improve 作目的状语；its 指代 Earth。</li>
          <li><b>Could you explain that a bit more?</b><br>Could you ...? 委婉请求；a bit 修饰比较级 more。</li>
          <li><b>The study of other planets helps us better understand Earth's geology, history, and relationship with other planets.</b><br>动名词短语作主语；help sb. do sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Second, technology developed for space can benefit us here on Earth.</b><br>developed for space 是过去分词短语作后置定语。</li>
          <li><b>Could you give our listeners an example?</b><br>Could you ...? 委婉请求；give sb. sth. 双宾语。</li>
          <li><b>Some satellites, for example, help us deal with problems caused by climate change.</b><br>help sb. do sth.；caused by ... 是过去分词短语作后置定语。</li>
          <li><b>It might sound crazy, but our Earth may run out of resources.</b><br>sound 是系动词；might / may 表示推测；but 表示转折。</li>
          <li><b>In that case, a new home for us human beings will be needed.</b><br>in that case 作状语；will be needed 是一般将来时被动语态。</li>
          <li><b>Maybe Mars will be made into our new home in the future.</b><br>maybe 表示“也许”；will be made 是一般将来时被动语态。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Since the beginning of human history, people have looked up at the stars and wondered what they were like.</b><br>since 引导时间状语；现在完成时；what they were like 是宾语从句。</li>
          <li><b>Many ancient cultures believed that these points of light were from gods or other mysterious worlds.</b><br>that 引导宾语从句；一般过去时。</li>
          <li><b>However, as technology and science developed, we learnt the truth about stars.</b><br>as 引导时间状语从句；learnt 是 learn 的过去式。</li>
          <li><b>They are real places like our own sun, and they are further away than anyone imagined.</b><br>further 是 far 的比较级；than 引导比较状语。</li>
          <li><b>This raises the question: Can we visit the stars one day?</b><br>raise the question 表示“提出问题”；冒号后是同位语从句。</li>
          <li><b>In case Voyager 1 is found by alien life, a special record with sounds and pictures from Earth is carried on board.</b><br>in case 引导条件状语从句；is carried 是一般现在时被动语态。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>It shows who we are and where we are from.</b><br>who / where 引导宾语从句。</li>
          <li><b>The furthest that any human has gone in space is only about 400,000 kilometres, around the other side of the moon.</b><br>that 引导定语从句修饰 The furthest；现在完成时 has gone。</li>
          <li><b>At present, even a journey to the planet Mars will take around six to nine months.</b><br>will take 表示将来；take + 时间 表示“花费时间”。</li>
          <li><b>It might take hundreds of thousands of years to get there!</b><br>might 表示推测；it 是形式主语，真正的主语是 to get there。</li>
          <li><b>One idea is to have the astronauts sleep during their journey like some animals do in winter.</b><br>have sb. do sth. 表示“让某人做某事”；like 引导方式状语从句。</li>
          <li><b>While this is not possible right now, with nations and scientists cooperating with one another, there is hope that the necessary technology will be developed.</b><br>while 引导让步状语从句；with + 宾语 + doing 是 with 复合结构；that 引导同位语从句；will be developed 是将来时被动语态。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>My space dream is that one day a space station will be built on the moon.</b><br>that 引导表语从句；will be built 是一般将来时被动语态。</li>
          <li><b>I believe there are quite a few benefits.</b><br>宾语从句；quite a few 修饰可数名词复数。</li>
          <li><b>First, it will be a good place for scientists to cooperate and do space research together.</b><br>a good place for sb. to do sth.；will be 将来时。</li>
          <li><b>New technologies can be developed, tested, and operated there.</b><br>情态动词被动语态 can be done；三个过去分词并列。</li>
          <li><b>These technologies can then be used to help build stations on Mars and other planets.</b><br>can be used to do sth.；help do sth.。</li>
          <li><b>Second, more resources will be found.</b><br>一般将来时被动语态 will be found。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>I think the moon may have some special kind of energy resources that can be useful to Earth.</b><br>think 后接宾语从句；may 表示可能性；that 引导定语从句。</li>
          <li><b>It just takes time for scientists to find it.</b><br>It takes time for sb. to do sth. 句型，it 是形式主语。</li>
          <li><b>Third, people may live and work there.</b><br>may + 动词原形表示可能。</li>
          <li><b>Tourists will also be able to visit.</b><br>will be able to do sth. 表示将来的能力。</li>
          <li><b>I hope that one day we humans can spend holidays in space and explore the universe.</b><br>hope + 宾语从句；we humans 中 humans 是同位语。</li>
          <li><b>I hope the space station on the moon will be built in the near future, and I hope it will happen during my lifetime.</b><br>两个 hope 的宾语从句；will be built 是将来时被动语态。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>In October 1957, people listening to radios around the world heard something no one had ever heard before.</b><br>现在分词短语 listening to radios 作后置定语；过去完成时 had ever heard。</li>
          <li><b>The beep itself was not all that amazing.</b><br>not all that + 形容词，表示“没那么……”。</li>
          <li><b>The amazing thing was the place where it came from—space.</b><br>where 引导定语从句；破折号补充说明。</li>
          <li><b>The beep came from the world's first man-made satellite, Sputnik 1.</b><br>man-made 是复合形容词；Sputnik 1 是同位语。</li>
          <li><b>Sputnik 1 was launched by the Soviet Union on 4 October 1957.</b><br>一般过去时被动语态 was launched；on + 具体日期。</li>
          <li><b>It weighed about 84 kilograms, travelled at 29,000 kilometres an hour, and took 96.2 minutes to circle Earth.</b><br>三个并列谓语；at + 速度；take time to do sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Sputnik 1 stopped beeping when its radio battery died on 26 October, and it burnt up when it fell back to Earth on 4 January 1958.</b><br>stop doing sth.；when 引导时间状语从句；burnt 是 burn 的过去式。</li>
          <li><b>The first satellites were used for research.</b><br>一般过去时被动语态；be used for + 名词。</li>
          <li><b>They also send back photographs that help us to make better maps of our world.</b><br>that 引导定语从句；help sb. to do sth.。</li>
          <li><b>These allow TV and radio signals to be sent across oceans or to places thousands of kilometres away.</b><br>allow sth. to be done；to be sent 是不定式的被动式。</li>
          <li><b>This is how people can watch TV across continents and oceans.</b><br>how 引导表语从句。</li>
          <li><b>This satellite works with a highly complicated system, like the BDS (BeiDou Navigation Satellite System), which can tell us where our car or even our mobile phone is.</b><br>which 引导非限制性定语从句；where 引导宾语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>The only real limit to their use is our own imagination.</b><br>the limit to ... 表示“……的局限”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>explore space 探索太空</li>
          <li>space scientist 太空科学家</li>
          <li>three good reasons to explore space 探索太空的三个好理由</li>
          <li>improve our knowledge of 增进我们对……的了解</li>
          <li>in the universe 在宇宙中</li>
          <li>explain that a bit more 再多解释一点</li>
          <li>the study of other planets 对其他行星的研究</li>
          <li>technology developed for space 为太空开发的技术</li>
          <li>deal with 处理</li>
          <li>problems caused by climate change 气候变化引起的问题</li>
          <li>in the far future 在遥远的未来</li>
          <li>run out of 用完；耗尽</li>
          <li>human beings 人类</li>
          <li>be made into 被建成</li>
          <li>look up at the stars 仰望星空</li>
          <li>ancient cultures 古代文化</li>
          <li>as technology and science developed 随着科技的发展</li>
          <li>be further away than 比……更远</li>
          <li>raise the question 提出问题</li>
          <li>the man-made object 人造物体</li>
          <li>be launched in 在……（年）发射</li>
          <li>in case 以防万一</li>
          <li>on board 在船上；在机上</li>
          <li>light years away 光年之外</li>
          <li>the other side of the moon 月球背面</li>
          <li>at present 目前</li>
          <li>set foot on 踏上</li>
          <li>in time 最终</li>
          <li>space station 空间站</li>
          <li>quite a few 相当多</li>
          <li>do space research 进行太空研究</li>
          <li>be used to do sth. 被用来做某事</li>
          <li>build stations on Mars 在火星上建站</li>
          <li>energy resources 能源</li>
          <li>spend holidays in space 在太空度假</li>
          <li>explore the universe 探索宇宙</li>
          <li>in the near future 在不久的将来</li>
          <li>during my lifetime 在我有生之年</li>
          <li>be built on the moon 建在月球上</li>
          <li>achieve many things 取得许多成就</li>
          <li>man-made satellite 人造卫星</li>
          <li>be launched by 由……发射</li>
          <li>more than two times larger than 比……大两倍多</li>
          <li>at a speed of 以……的速度</li>
          <li>take ... minutes to circle Earth 绕地球一圈花……分钟</li>
          <li>stop doing sth. 停止做某事</li>
          <li>the age of satellites 卫星时代</li>
          <li>be used for research 被用于研究</li>
          <li>send back 发回；送回</li>
          <li>make better maps 绘制更好的地图</li>
          <li>across oceans 跨越大洋</li>
          <li>thousands of kilometres away 数千公里之外</li>
          <li>weather satellite 气象卫星</li>
          <li>positioning satellite 定位卫星</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Beyond Earth · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · Why Do We Explore Space?",
          sentences: [
            { en: "Host: Our question today is: Why do we explore space?", cn: "我们今天的问题是：我们为什么要探索太空？" },
            { en: "Host: Let's talk to space scientist Dr Yang.", cn: "让我们来和太空科学家杨博士聊聊。" },
            { en: "Host: Welcome, Dr Yang!", cn: "杨博士，欢迎您！" },
            { en: "Dr Yang: Thank you very much.", cn: "非常感谢。" },
            { en: "Dr Yang: Well, there are three good reasons to explore space.", cn: "嗯，探索太空有三个很好的理由。" },
            { en: "Dr Yang: First, to improve our knowledge of Earth and its place in the universe.", cn: "第一，增进我们对地球及其在宇宙中位置的认识。" },
            { en: "Host: Could you explain that a bit more?", cn: "您能再解释一下吗？" },
            { en: "Dr Yang: Sure.", cn: "当然可以。" },
            { en: "Dr Yang: The study of other planets helps us better understand Earth's geology, history, and relationship with other planets.", cn: "对其他行星的研究帮助我们更好地理解地球的地质、历史以及它与其他行星的关系。" },
            { en: "Host: Oh, right.", cn: "哦，明白了。" },
            { en: "Dr Yang: Second, technology developed for space can benefit us here on Earth.", cn: "第二，为太空开发的技术也能让地球上的我们受益。" },
            { en: "Host: Could you give our listeners an example?", cn: "您能给听众们举个例子吗？" },
            { en: "Dr Yang: Of course.", cn: "当然。" },
            { en: "Dr Yang: Some satellites, for example, help us deal with problems caused by climate change.", cn: "例如，一些卫星帮助我们处理气候变化引起的问题。" },
            { en: "Host: Yes, that's very useful.", cn: "是的，那非常有用。" },
            { en: "Host: And the third reason?", cn: "那第三个理由呢？" },
            { en: "Dr Yang: Well, at some point in the far future, we may find new resources in outer space.", cn: "嗯，在遥远的未来某一时刻，我们或许能在太空找到新的资源。" },
            { en: "Dr Yang: It might sound crazy, but our Earth may run out of resources.", cn: "这听起来可能很疯狂，但我们的地球可能会耗尽资源。" },
            { en: "Dr Yang: In that case, a new home for us human beings will be needed.", cn: "那样的话，我们人类就需要一个新的家园。" },
            { en: "Host: Wow, interesting!", cn: "哇，真有意思！" },
            { en: "Host: Maybe Mars will be made into our new home in the future.", cn: "也许未来火星会被建设成我们的新家园。" },
          ]
        },
        {
          heading: "Section B 1b · To the Stars and Beyond",
          sentences: [
            { en: "To the Stars and Beyond", cn: "飞向星辰，超越星辰" },
            { en: "Since the beginning of human history, people have looked up at the stars and wondered what they were like.", cn: "自人类历史开始以来，人们就一直仰望星空，想知道星星是什么样子。" },
            { en: "Many ancient cultures believed that these points of light were from gods or other mysterious worlds.", cn: "许多古代文化认为这些光点来自神灵或其他神秘世界。" },
            { en: "However, as technology and science developed, we learnt the truth about stars.", cn: "然而，随着科技的发展，我们了解到了关于星星的真相。" },
            { en: "They are real places like our own sun, and they are further away than anyone imagined.", cn: "它们是像我们太阳一样的真实天体，而且比任何人想象的都要遥远。" },
            { en: "This raises the question: Can we visit the stars one day?", cn: "这引出了一个问题：我们有一天能访问那些恒星吗？" },
            { en: "The man-made object which has travelled furthest from Earth is Voyager 1.", cn: "距离地球最远的人造物体是旅行者 1 号。" },
            { en: "This spacecraft was launched in 1977.", cn: "这艘宇宙飞船于 1977 年发射。" },
            { en: "In case Voyager 1 is found by alien life, a special record with sounds and pictures from Earth is carried on board.", cn: "万一旅行者 1 号被外星生命发现，船上携带了一张载有地球声音和图片的特殊唱片。" },
            { en: "It shows who we are and where we are from.", cn: "它展示了我们是谁、来自哪里。" },
            { en: "Now, Voyager 1 is an amazing 23.5 billion kilometres from Earth, but that is still a long way from Earth's nearest star, Proxima Centauri.", cn: "如今，旅行者 1 号距离地球已有惊人的 235 亿公里，但这距离地球最近的恒星比邻星仍然很远。" },
            { en: "That star is 4.2 light years away—about 40 trillion kilometres!", cn: "那颗恒星距离我们 4.2 光年——约 40 万亿公里！" },
            { en: "The challenge of visiting the stars gets even bigger for space flights with humans.", cn: "对于载人太空飞行来说，访问恒星的挑战就更大了。" },
            { en: "The furthest that any human has gone in space is only about 400,000 kilometres, around the other side of the moon.", cn: "人类在太空中到过的最远距离只有约 40 万公里，即月球背面的附近。" },
            { en: "Time is a big problem.", cn: "时间是个大问题。" },
            { en: "At present, even a journey to the planet Mars will take around six to nine months.", cn: "目前，即使去火星的旅程也需要大约六到九个月。" },
            { en: "What will the astronauts eat and drink during this period?", cn: "在这段时间里，宇航员吃什么、喝什么呢？" },
            { en: "And how about their health and safety?", cn: "他们的健康和安全又怎么办呢？" },
            { en: "These problems grow when we talk about visiting another star.", cn: "当我们谈到访问另一颗恒星时，这些问题会更多。" },
            { en: "It might take hundreds of thousands of years to get there!", cn: "到那里可能要花数十万年！" },
            { en: "Scientists, however, believe that visiting the stars is not a completely wild dream.", cn: "然而，科学家们相信，访问恒星并非完全不切实际的幻想。" },
            { en: "One idea is to have the astronauts sleep during their journey like some animals do in winter.", cn: "一个想法是让宇航员在旅途中像一些动物在冬天那样睡觉。" },
            { en: "Another is to develop much faster spacecraft.", cn: "另一个想法是研制快得多的宇宙飞船。" },
            { en: "While this is not possible right now, with nations and scientists cooperating with one another, there is hope that the necessary technology will be developed.", cn: "虽然目前这还不可能，但随着各国和科学家齐心协力，有希望开发出必要的技术。" },
            { en: "Humans have set foot on the moon, successfully landed rovers on Mars, and even photographed other galaxies.", cn: "人类已经踏上月球，成功把探测车送上火星，甚至拍摄到了其他星系。" },
            { en: "In time, it seems likely that one day we may reach the stars as people once dreamt.", cn: "最终，似乎有一天我们可能会像人们曾经梦想的那样抵达星辰。" },
          ]
        },
        {
          heading: "Section B · 3a · My Space Dream",
          sentences: [
            { en: "My Space Dream", cn: "我的太空梦" },
            { en: "My space dream is that one day a space station will be built on the moon.", cn: "我的太空梦是：有一天，月球上会建成一座空间站。" },
            { en: "I believe there are quite a few benefits.", cn: "我相信这会带来不少好处。" },
            { en: "First, it will be a good place for scientists to cooperate and do space research together.", cn: "首先，它将是科学家合作、共同进行太空研究的好地方。" },
            { en: "New technologies can be developed, tested, and operated there.", cn: "在那里可以开发、测试和运行新技术。" },
            { en: "These technologies can then be used to help build stations on Mars and other planets.", cn: "这些技术随后可以用来帮助在火星和其他行星上建站。" },
            { en: "Second, more resources will be found.", cn: "第二，将会发现更多资源。" },
            { en: "I think the moon may have some special kind of energy resources that can be useful to Earth.", cn: "我认为月球上可能有一些对地球有用的特殊能源。" },
            { en: "It just takes time for scientists to find it.", cn: "只是科学家找到它需要时间。" },
            { en: "Third, people may live and work there.", cn: "第三，人们可能在那里生活和工作。" },
            { en: "Tourists will also be able to visit.", cn: "游客也将能够去参观。" },
            { en: "I want to be one of the first visitors.", cn: "我想成为第一批参观者之一。" },
            { en: "I hope that one day we humans can spend holidays in space and explore the universe.", cn: "我希望有一天我们人类能在太空度假，探索宇宙。" },
            { en: "Humans have achieved many things that were once only dreams.", cn: "人类已经实现了许多曾经只是梦想的事情。" },
            { en: "I hope the space station on the moon will be built in the near future, and I hope it will happen during my lifetime.", cn: "我希望月球上的空间站能在不久的将来建成，我希望它能在我的有生之年实现。" },
          ]
        },
        {
          heading: "Reading Plus · All about Satellites",
          sentences: [
            { en: "All about Satellites", cn: "关于卫星的一切" },
            { en: "In October 1957, people listening to radios around the world heard something no one had ever heard before.", cn: "1957 年 10 月，世界各地听收音机的人们听到了以前从未有人听到过的声音。" },
            { en: "For three weeks, there was just \"Beep, beep, beep.\"", cn: "有三个星期，只有“哔，哔，哔”的声音。" },
            { en: "About one beep a second.", cn: "大约每秒一声哔。" },
            { en: "Millions of people sat round their radios just listening for this beep.", cn: "数百万人坐在收音机旁，就为了听这声哔。" },
            { en: "The beep itself was not all that amazing.", cn: "这哔声本身并没有那么了不起。" },
            { en: "The amazing thing was the place where it came from—space.", cn: "令人惊奇的是它来自的地方——太空。" },
            { en: "The beep came from the world's first man-made satellite, Sputnik 1.", cn: "这声哔来自世界上第一颗人造卫星——斯普特尼克 1 号。" },
            { en: "Sputnik 1 was launched by the Soviet Union on 4 October 1957.", cn: "斯普特尼克 1 号由苏联于 1957 年 10 月 4 日发射。" },
            { en: "It was round, made of metal, and more than two times larger than a basketball.", cn: "它是圆形的，由金属制成，比篮球大两倍多。" },
            { en: "It weighed about 84 kilograms, travelled at 29,000 kilometres an hour, and took 96.2 minutes to circle Earth.", cn: "它重约 84 公斤，以每小时 29,000 公里的速度飞行，绕地球一圈用了 96.2 分钟。" },
            { en: "Sputnik 1 stopped beeping when its radio battery died on 26 October, and it burnt up when it fell back to Earth on 4 January 1958.", cn: "斯普特尼克 1 号的无线电电池在 10 月 26 日耗尽，它停止发出哔声；1958 年 1 月 4 日它落回地球时烧毁了。" },
            { en: "The launch of Sputnik 1 also began the age of satellites.", cn: "斯普特尼克 1 号的发射也开启了卫星时代。" },
            { en: "The first satellites were used for research.", cn: "最早的卫星被用于研究。" },
            { en: "Through them, we can better understand the world we live in.", cn: "通过它们，我们能更好地了解我们所生活的世界。" },
            { en: "They also send back photographs that help us to make better maps of our world.", cn: "它们还会发回照片，帮助我们绘制更准确的世界地图。" },
            { en: "Communication satellites were also soon developed.", cn: "通信卫星也很快被开发出来。" },
            { en: "These allow TV and radio signals to be sent across oceans or to places thousands of kilometres away.", cn: "这些卫星使电视和无线电信号能够跨越大洋，发送到数千公里之外的地方。" },
            { en: "This is how people can watch TV across continents and oceans.", cn: "这就是人们能够跨洲跨洋收看电视的原因。" },
            { en: "Weather satellites soon followed.", cn: "气象卫星很快也随之出现。" },
            { en: "These can tell us when a storm is coming or whether it will snow next week.", cn: "它们能告诉我们暴风雨何时来临，或者下周是否会下雪。" },
            { en: "One new kind of satellite that is now becoming more useful to the public is the positioning satellite.", cn: "如今对公众越来越有用的一种新卫星是定位卫星。" },
            { en: "This satellite works with a highly complicated system, like the BDS (BeiDou Navigation Satellite System), which can tell us where our car or even our mobile phone is.", cn: "这种卫星与高度复杂的系统协同工作，比如北斗卫星导航系统，它能告诉我们汽车甚至手机的位置。" },
            { en: "It seems that there is no end to the possible uses of satellites.", cn: "看来卫星的可能用途是没有止境的。" },
            { en: "The only real limit to their use is our own imagination.", cn: "它们用途的唯一真正局限是我们自己的想象力。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What is the first reason Dr Yang gives for exploring space?",
        options: ["To improve our knowledge of Earth and its place in the universe.", "To find new homes for animals.", "To build more satellites for TV.", "To travel to the moon for holidays."],
        answer: 0,
        explain: "原文：First, to improve our knowledge of Earth and its place in the universe. 可知第一个理由是增进对地球及其在宇宙中位置的认识。"
      },
      {
        type: "choice",
        question: "Which spacecraft has travelled furthest from Earth?",
        options: ["Shenzhou.", "Voyager 1.", "Sputnik 1.", "Chang'e."],
        answer: 1,
        explain: "原文：The man-made object which has travelled furthest from Earth is Voyager 1. 可知是旅行者 1 号。"
      },
      {
        type: "choice",
        question: "What does the writer of My Space Dream want to be?",
        options: ["A space scientist.", "A teacher.", "One of the first visitors to the moon space station.", "An astronaut on Mars."],
        answer: 2,
        explain: "原文：I want to be one of the first visitors. 可知作者想成为第一批参观者之一。"
      },
      {
        type: "choice",
        question: "When and by whom was Sputnik 1 launched?",
        options: ["In October 1957 by the USA.", "In January 1958 by the Soviet Union.", "In October 1957 by China.", "In October 1957 by the Soviet Union."],
        answer: 3,
        explain: "原文：Sputnik 1 was launched by the Soviet Union on 4 October 1957. 可知是 1957 年 10 月由苏联发射。"
      },
      {
        type: "choice",
        question: "Which technology does Dr Yang mention as an example of space technology helping us on Earth?",
        options: ["Satellites that help deal with problems caused by climate change.", "Rockets that carry tourists.", "Space stations on the moon.", "Telescopes that photograph galaxies."],
        answer: 0,
        explain: "原文：Some satellites, for example, help us deal with problems caused by climate change. 可知卫星是太空技术服务地球的例子。"
      },
      {
        type: "choice",
        question: "Why is visiting the stars difficult for humans?",
        options: ["Because stars are too bright.", "Because the distances are huge and the journeys would take a very long time.", "Because there is no air in space.", "Because astronauts cannot sleep in space."],
        answer: 1,
        explain: "原文：Time is a big problem. ... even a journey to the planet Mars will take around six to nine months ... It might take hundreds of thousands of years to get there! 可知距离远、耗时极长是主要困难。"
      },
      {
        type: "choice",
        question: "What is the second benefit in My Space Dream?",
        options: ["More tourists can visit the moon.", "New technologies can be tested there.", "More resources will be found.", "People can live and work there."],
        answer: 2,
        explain: "原文：Second, more resources will be found. 可知第二个好处是会发现更多资源。"
      },
      {
        type: "choice",
        question: "What can weather satellites tell us?",
        options: ["Where our car is.", "How to make better maps of the world.", "When TV signals are sent.", "When a storm is coming or whether it will snow next week."],
        answer: 3,
        explain: "原文：These can tell us when a storm is coming or whether it will snow next week. 可知气象卫星能预报暴风雨和降雪。"
      },
    ]
  },
  {
    id: 7,
    title: "Unit 7 Feel the Rhythm",
    status: "ready",
    vocab: [
      { word: "concert", pos: "n.", phonetic: "/ˈkɒnsət/", meaning: "音乐会", example: "Clarice: That was a great concert!", exampleCn: "那真是一场很棒的音乐会！" },
      { word: "performance", pos: "n.", phonetic: "/pərˈfɔːrməns/", meaning: "表演", example: "Clarice: Which performance did you like the best, Jack?", exampleCn: "Jack，你最喜欢哪个表演？" },
      { word: "energetic", pos: "adj.", phonetic: "/ˌɛnəˈdʒɛtɪk/", meaning: "充满活力的", example: "Debbie: I love music which is energetic!", exampleCn: "我喜欢充满活力的音乐！" },
      { word: "keyboard", pos: "n.", phonetic: "/ˈkiːbɔːd/", meaning: "键盘", example: "Debbie: Their use of the keyboard and erhu made me imagine horses running down a track.", exampleCn: "他们对键盘和二胡的运用让我想象马在跑道上奔跑。" },
      { word: "erhu", pos: "n.", phonetic: "/ˈɜːhuː/", meaning: "二胡", example: "Debbie: Their use of the keyboard and erhu made me imagine horses running down a track.", exampleCn: "他们对键盘和二胡的运用让我想象马在跑道上奔跑。" },
      { word: "imagine", pos: "v.", phonetic: "/ɪˈmædʒ.ɪn/", meaning: "想象", example: "Debbie: Their use of the keyboard and erhu made me imagine horses running down a track.", exampleCn: "他们对键盘和二胡的运用让我想象马在跑道上奔跑。" },
      { word: "celebration", pos: "n.", phonetic: "/ˌsɛlɪˈbɹeiʃən/", meaning: "庆祝", example: "Clarice: Yes, but for me, I really like music which is full of joy and celebration, such as Dance of the Golden Snake.", exampleCn: "是的，但对我来说，我真的很喜欢充满欢乐和庆典气氛的音乐，比如《金蛇狂舞》。" },
      { word: "instrument", pos: "n.", phonetic: "/ˈɪnstɹəmənt/", meaning: "乐器", example: "Jack: Yeah, and it's interesting that the performers used both Chinese and Western instruments.", exampleCn: "是的，而且有趣的是，演奏者既用了中国乐器，也用了西方乐器。" },
      { word: "realize", pos: "v.", phonetic: "/ˈɹɪə.laɪz/", meaning: "意识到", example: "Teng Fei: I never realized that you could dance to it!", exampleCn: "我从没意识到还可以跟着它跳舞！" },
      { word: "romantic", pos: "adj.", phonetic: "/ɹə-/", meaning: "浪漫的", example: "Teng Fei: The music tells a sad and romantic story.", exampleCn: "这首音乐讲述了一个悲伤而浪漫的故事。" },
      { word: "composer", pos: "n.", phonetic: "/kəmˈpoʊzər/", meaning: "作曲家", example: "When the great composer Robert Schumann first heard a work which was written by young Chopin, he said, \"Hats off, gentlemen! A genius!\"", exampleCn: "当伟大的作曲家罗伯特·舒曼第一次听到年轻的肖邦创作的作品时，他说：“脱帽致敬吧，先生们！一个天才！”" },
      { word: "genius", pos: "n.", phonetic: "/ˈdʒiː.nɪəs/", meaning: "天才", example: "When the great composer Robert Schumann first heard a work which was written by young Chopin, he said, \"Hats off, gentlemen! A genius!\"", exampleCn: "当伟大的作曲家罗伯特·舒曼第一次听到年轻的肖邦创作的作品时，他说：“脱帽致敬吧，先生们！一个天才！”" },
      { word: "musician", pos: "n.", phonetic: "/mjuˈzɪʃən/", meaning: "音乐家", example: "Frédéric Chopin (1810–1849) was one of the greatest musicians in history.", exampleCn: "弗雷德里克·肖邦（1810—1849）是历史上最伟大的音乐家之一。" },
      { word: "pianist", pos: "n.", phonetic: "/piˈænɪst/", meaning: "钢琴家", example: "During his short lifetime, he was celebrated as one of the world's greatest pianists—even though he only gave around 30 concerts!", exampleCn: "在他短暂的一生中，他被誉为世界上最伟大的钢琴家之一——尽管他只举办了大约 30 场音乐会！" },
      { word: "gifted", pos: "adj.", phonetic: "/ˈɡɪftɪd/", meaning: "有天赋的", example: "He was also a gifted composer who left behind more than 200 musical works.", exampleCn: "他也是一位有天赋的作曲家，留下了 200 多部音乐作品。" },
      { word: "attend", pos: "v.", phonetic: "/əˈtɛnd/", meaning: "上（学）；出席", example: "He didn't attend music school until he was 16, but soon outdid his teachers.", exampleCn: "他直到 16 岁才上音乐学校，但很快就超过了老师。" },
      { word: "respected", pos: "adj.", phonetic: "/ɹɪˈspɛktɪd/", meaning: "受尊敬的", example: "Chopin was not only a great pianist, but also a respected piano teacher.", exampleCn: "肖邦不仅是一位伟大的钢琴家，也是一位受人尊敬的钢琴教师。" },
      { word: "characteristic", pos: "n.", phonetic: "/ˌkæɹəktəˈɹɪstɪk/", meaning: "特征", example: "But it became an important characteristic in Chopin's music.", exampleCn: "但它成了肖邦音乐中的一个重要特征。" },
      { word: "valuable", pos: "adj.", phonetic: "/ˈvæljuəbl̩/", meaning: "有价值的", example: "His use of Polish folk music caused people to see it as a valuable art form.", exampleCn: "他对波兰民间音乐的运用让人们把它看作一种有价值的艺术形式。" },
      { word: "funeral", pos: "n.", phonetic: "/ˈfjuːnəɹəl/", meaning: "葬礼", example: "When Chopin died from ill health at 39, thousands of people travelled from faraway countries to attend his funeral.", exampleCn: "肖邦 39 岁因健康不佳去世时，成千上万的人从遥远的国家赶来参加他的葬礼。" },
      { word: "present", pos: "n.", phonetic: "/pɹəˈzɛnt/", meaning: "礼物", example: "The present that changed my life was the guitar my father bought me for my eighth birthday.", exampleCn: "改变我人生的礼物是父亲给我买的八岁生日吉他。" },
      { word: "guitar", pos: "n.", phonetic: "/ɡɪˈtɑː(ɹ)/", meaning: "吉他", example: "The present that changed my life was the guitar my father bought me for my eighth birthday.", exampleCn: "改变我人生的礼物是父亲给我买的八岁生日吉他。" },
      { word: "practise", pos: "v.", phonetic: "/ˈpɹæktɪs/", meaning: "练习", example: "Then I went to my room and practised until my fingers hurt.", exampleCn: "然后我回到房间练习，直到手指都疼了。" },
      { word: "finger", pos: "n.", phonetic: "/ˈfɪŋəɹ/", meaning: "手指", example: "Then I went to my room and practised until my fingers hurt.", exampleCn: "然后我回到房间练习，直到手指都疼了。" },
      { word: "gradually", pos: "adv.", phonetic: "/ˈɡɹædʒuəli/", meaning: "逐渐地", example: "But gradually, I became good at playing the guitar.", exampleCn: "但渐渐地，我变得擅长弹吉他了。" },
      { word: "schoolmate", pos: "n.", phonetic: "/ˈskuːlmeɪt/", meaning: "同学", example: "Some of my schoolmates invited me to join their band.", exampleCn: "一些同学邀请我加入他们的乐队。" },
      { word: "band", pos: "n.", phonetic: "/bænd/", meaning: "乐队", example: "Some of my schoolmates invited me to join their band.", exampleCn: "一些同学邀请我加入他们的乐队。" },
      { word: "shy", pos: "adj.", phonetic: "/ʃaɪ/", meaning: "害羞的", example: "At first, I was too shy to play in front of people.", exampleCn: "起初，我太害羞了，不敢在人们面前演奏。" },
      { word: "popular", pos: "adj.", phonetic: "/ˈpɒpjʊlə/", meaning: "受欢迎的", example: "Nowadays, our band is getting more and more popular.", exampleCn: "如今，我们的乐队越来越受欢迎。" },
      { word: "stressed", pos: "adj.", phonetic: "/stɹɛst/", meaning: "紧张的；有压力的", example: "Music makes me happy when I am feeling sad, and relaxes me when I am stressed.", exampleCn: "当我难过时，音乐让我快乐；当我紧张时，音乐让我放松。" },
      { word: "traditional", pos: "adj.", phonetic: "/tɹəˈdɪʃnəl/", meaning: "传统的", example: "Last night, one of my Chinese friends took me to a traditional Chinese music concert.", exampleCn: "昨晚，我的一位中国朋友带我去听了一场中国传统音乐会。" },
      { word: "recognize", pos: "v.", phonetic: "/ˈɹɛkənaɪz/", meaning: "认出", example: "The most common Chinese instruments that I recognized were the erhu, pipa, guzheng, and dizi.", exampleCn: "我认出的最常见的中国乐器是二胡、琵琶、古筝和笛子。" },
      { word: "audience", pos: "n.", phonetic: "/ˈɔːdi.əns/", meaning: "观众", example: "As a foreign audience member, I felt the legacy and continuation of traditional Chinese music in China, and deeply felt the charm of traditional Chinese music.", exampleCn: "作为一名外国观众，我感受到了中国传统音乐在中国的传承与延续，也深深感受到了中国传统音乐的魅力。" },
      { word: "legacy", pos: "n.", phonetic: "/ˈleɪɡəsi/", meaning: "传承", example: "As a foreign audience member, I felt the legacy and continuation of traditional Chinese music in China, and deeply felt the charm of traditional Chinese music.", exampleCn: "作为一名外国观众，我感受到了中国传统音乐在中国的传承与延续，也深深感受到了中国传统音乐的魅力。" },
      { word: "charm", pos: "n.", phonetic: "/tʃɑːm/", meaning: "魅力", example: "As a foreign audience member, I felt the legacy and continuation of traditional Chinese music in China, and deeply felt the charm of traditional Chinese music.", exampleCn: "作为一名外国观众，我感受到了中国传统音乐在中国的传承与延续，也深深感受到了中国传统音乐的魅力。" },
      { word: "familiar", pos: "adj.", phonetic: "/fəˈmɪl.i.ə/", meaning: "熟悉的", example: "The first song that was performed was a familiar tune, Molihua (Jasmine Flower).", exampleCn: "第一首演奏的歌曲是一首熟悉的曲调——《茉莉花》。" },
      { word: "masterpiece", pos: "n.", phonetic: "/ˈmɑːstəˌpiːs/", meaning: "杰作", example: "The piece is considered one of the masterpieces of Chinese string music and most famous piece by Chinese musician Abing.", exampleCn: "这首曲子被认为是中国弦乐的代表作之一，也是中国音乐家阿炳最著名的作品。" },
      { word: "optimism", pos: "n.", phonetic: "/ˈɒptɪmɪzəm/", meaning: "乐观", example: "Its sad beauty reminded me of the hardships in Abing's life, but under the sadness, I sensed the musician's optimism and deep love for life.", exampleCn: "它忧伤的美让我想起阿炳生活中的艰辛，但在忧伤之下，我感受到了这位音乐家的乐观和对生活的深爱。" },
      { word: "melody", pos: "n.", phonetic: "/ˈmel.ə.di/", meaning: "旋律", example: "As the melody played, I felt as though I was among the crowd celebrating the Spring Festival in Shaanxi back then, sharing the people's uplifting spirit and their hopes for a bright future.", exampleCn: "随着旋律奏响，我感觉自己仿佛置身于当年陕北庆祝春节的人群中，分享着人们昂扬的精神和对美好未来的希望。" },
    ],
    sentences: [
      { en: "Clarice: That was a great concert!", cn: "那真是一场很棒的音乐会！" },
      { en: "Clarice: Which performance did you like the best, Jack?", cn: "Jack，你最喜欢哪个表演？" },
      { en: "Jack: I thought Horse Racing was especially good.", cn: "我觉得《赛马》特别好。" },
      { en: "Jack: It really gave me the feeling of a horse race.", cn: "它真的给了我赛马的感觉。" },
      { en: "Debbie: I love music which is energetic!", cn: "我喜欢充满活力的音乐！" },
      { en: "Debbie: Their use of the keyboard and erhu made me imagine horses running down a track.", cn: "他们对键盘和二胡的运用让我想象马在跑道上奔跑。" },
      { en: "Clarice: Yes, but for me, I really like music which is full of joy and celebration, such as Dance of the Golden Snake.", cn: "是的，但对我来说，我真的很喜欢充满欢乐和庆典气氛的音乐，比如《金蛇狂舞》。" },
      { en: "Teng Fei: The use of the erhu, pipa, and drums was exciting, but I prefer music that touches me—that's why I liked Butterfly Lovers more.", cn: "二胡、琵琶和鼓的运用很令人兴奋，但我更喜欢打动我的音乐——这就是我更喜欢《梁祝》的原因。" },
      { en: "Teng Fei: The music tells a sad and romantic story.", cn: "这首音乐讲述了一个悲伤而浪漫的故事。" },
      { en: "Jack: Yeah, and it's interesting that the performers used both Chinese and Western instruments.", cn: "是的，而且有趣的是，演奏者既用了中国乐器，也用了西方乐器。" },
      { en: "Jack: I have never heard the erhu played together with the violin.", cn: "我从没听过二胡和小提琴一起演奏。" },
      { en: "Teng Fei: I also liked Voices of Spring.", cn: "我也喜欢《春之声》。" },
      { en: "Teng Fei: I never realized that you could dance to it!", cn: "我从没意识到还可以跟着它跳舞！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Feel the Rhythm</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>That was a great concert!</b><br>That was + 名词，对过去的事情作评价。</li>
          <li><b>Which performance did you like the best, Jack?</b><br>Which + 名词 + did you like the best? 询问最喜欢哪一个。</li>
          <li><b>I thought Horse Racing was especially good.</b><br>I thought + 宾语从句；was 是系动词。</li>
          <li><b>I love music which is energetic!</b><br>which is energetic 是定语从句，修饰 music。</li>
          <li><b>Their use of the keyboard and erhu made me imagine horses running down a track.</b><br>make sb. do sth. 使某人做某事；imagine sb. doing sth.。</li>
          <li><b>I really like music which is full of joy and celebration, such as Dance of the Golden Snake.</b><br>which 引导定语从句；such as 用于举例。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>The use of the erhu, pipa, and drums was exciting, but I prefer music that touches me.</b><br>that touches me 是定语从句；but 表转折。</li>
          <li><b>that's why I liked Butterfly Lovers more</b><br>that's why ... 表示“这就是……的原因”。</li>
          <li><b>The music tells a sad and romantic story.</b><br>tells a story 表示“讲述故事”。</li>
          <li><b>it's interesting that the performers used both Chinese and Western instruments</b><br>it is interesting that ... 句型；both ... and ... 连接并列成分。</li>
          <li><b>I have never heard the erhu played together with the violin.</b><br>现在完成时 have never heard；hear sth. done 表示“听到某物被演奏”。</li>
          <li><b>I also liked Voices of Spring.</b><br>also 放在实义动词前表示“也”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>I never realized that you could dance to it!</b><br>realize + 宾语从句；dance to music 表示“跟着音乐跳舞”。</li>
          <li><b>Horse Racing was Jack's favourite performance.</b><br>主语 + was + 名词；favourite 作定语。</li>
          <li><b>Butterfly Lovers tells a sad and romantic story.</b><br>一般现在时描述作品内容。</li>
          <li><b>When the great composer Robert Schumann first heard a work which was written by young Chopin, he said, "Hats off, gentlemen! A genius!"</b><br>when 引导时间状语从句；which 引导定语从句修饰 work；直接引语。</li>
          <li><b>Frédéric Chopin (1810–1849) was one of the greatest musicians in history.</b><br>one of + 形容词最高级 + 复数名词。</li>
          <li><b>During his short lifetime, he was celebrated as one of the world's greatest pianists—even though he only gave around 30 concerts!</b><br>during 表示时间；even though 引导让步状语从句；被动语态 was celebrated。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>He was also a gifted composer who left behind more than 200 musical works.</b><br>who 引导定语从句；more than 表示“超过”。</li>
          <li><b>He didn't attend music school until he was 16, but soon outdid his teachers.</b><br>not ... until ... 表示“直到……才……”；but 表转折。</li>
          <li><b>His parents sent him to Vienna in 1829 to widen his musical experience.</b><br>send sb. to 派某人去；to widen 表示目的。</li>
          <li><b>By 1832, he had made his way to Paris, the city that he would call home for the rest of his life.</b><br>by + 时间与过去完成时连用；that 引导定语从句。</li>
          <li><b>Chopin was not only a great pianist, but also a respected piano teacher.</b><br>not only ... but also ... 表示“不但……而且……”。</li>
          <li><b>He often told his students, "Put all your soul into it! Play the way you feel!"</b><br>直接引语；祈使句；the way you feel 表示“你感觉的方式”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>This is advice that is still followed by musicians today.</b><br>that 引导定语从句；被动语态 is followed。</li>
          <li><b>Polish folk music was a kind of music that some people looked down on at the time.</b><br>that 引导定语从句；look down on 表示“看不起”。</li>
          <li><b>His use of Polish folk music caused people to see it as a valuable art form.</b><br>cause sb. to do sth.；see ... as ... 表示“把……看作……”。</li>
          <li><b>His music also helped build a nation which was divided up by other countries.</b><br>help sb. do sth.；which 引导定语从句。</li>
          <li><b>By using Polish folk music, Chopin seemed to be saying to the world ...</b><br>by doing sth. 表示方式；seem to do sth. 表示“似乎……”。</li>
          <li><b>When Chopin died from ill health at 39, thousands of people travelled from faraway countries to attend his funeral.</b><br>when 引导时间状语从句；thousands of 表示“数千”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>The present that changed my life was the guitar my father bought me for my eighth birthday.</b><br>that 引导定语从句；my father bought me 是省略关系词的定语从句。</li>
          <li><b>I spent the next several months learning to play the guitar.</b><br>spend + 时间 + doing sth.。</li>
          <li><b>I often sat next to my father while he showed me how to play a song.</b><br>while 引导时间状语从句；show sb. how to do sth.。</li>
          <li><b>Then I went to my room and practised until my fingers hurt.</b><br>until 引导时间状语从句。</li>
          <li><b>I had a lot of trouble at first.</b><br>have trouble 表示“遇到困难”。</li>
          <li><b>But gradually, I became good at playing the guitar.</b><br>become + 形容词表示变化；be good at doing sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Some of my schoolmates invited me to join their band.</b><br>invite sb. to do sth. 邀请某人做某事。</li>
          <li><b>At first, I was too shy to play in front of people.</b><br>too ... to ... 表示“太……而不能……”。</li>
          <li><b>Then I realized that I enjoyed music more when I shared it with others.</b><br>realize + 宾语从句；when 引导时间状语从句。</li>
          <li><b>We had great fun playing music and I made good friends with those in the band.</b><br>have fun doing sth.；make friends with sb.。</li>
          <li><b>Nowadays, our band is getting more and more popular.</b><br>get + 比较级 and 比较级 表示“越来越……”。</li>
          <li><b>We often take part in performances both inside and outside our school.</b><br>take part in 表示“参加”；both ... and ... 连接并列成分。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Although I have become busier this year, I still love playing the guitar and manage to find time for it.</b><br>although 引导让步状语从句；manage to do sth. 表示“设法做某事”。</li>
          <li><b>Music makes me happy when I am feeling sad, and relaxes me when I am stressed.</b><br>make sb. + 形容词；when 引导时间状语从句。</li>
          <li><b>It will always be part of my life.</b><br>will always be 表示“将永远是”。</li>
          <li><b>Last night, one of my Chinese friends took me to a traditional Chinese music concert.</b><br>take sb. to 带某人去；one of ... 表示“……之一”。</li>
          <li><b>I have always wanted to see traditional Chinese music performed live.</b><br>现在完成时 have wanted；see sth. performed 表示“看到某物被表演”。</li>
          <li><b>The most common Chinese instruments that I recognized were the erhu, pipa, guzheng, and dizi.</b><br>that 引导定语从句；were 与复数主语一致。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>The concert was a superb performance by Chinese artists, attended by both the elderly and the young.</b><br>过去分词短语 attended by ... 作后置定语。</li>
          <li><b>As a foreign audience member, I felt the legacy and continuation of traditional Chinese music in China.</b><br>as 表示“作为”；and 连接并列宾语。</li>
          <li><b>The first song that was performed was a familiar tune, Molihua (Jasmine Flower).</b><br>that 引导定语从句；Molihua 是汉语拼音。</li>
          <li><b>It is one of the first Chinese folk songs to become popular outside of China.</b><br>one of + 复数名词；to become 作后置定语。</li>
          <li><b>The romantic song, played in a simple five-note scale that is characteristic of Chinese music, expressed the love for natural beauty.</b><br>played ... 是过去分词短语作后置定语；that 引导定语从句。</li>
          <li><b>It was adapted into an Italian opera by Puccini.</b><br>一般过去时的被动语态 was adapted into。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 10</h3>
        <ul>
          <li><b>It was also played during the 2008 Beijing Olympic Games, the opening ceremony for the 2010 Shanghai Expo, and the opening ceremony of the Youth Olympics in Nanjing in 2014.</b><br>被动语态 was played；during 表示时间。</li>
          <li><b>No wonder it sounded so familiar!</b><br>No wonder + 从句，表示“难怪……”。</li>
          <li><b>The piece has a poetic name, which means Moon Reflected on Second Spring.</b><br>which 引导非限制性定语从句。</li>
          <li><b>The gifted performer was so expressive that I almost cried along with it as I listened.</b><br>so ... that ... 引导结果状语从句；as 引导时间状语从句。</li>
          <li><b>The piece is considered one of the masterpieces of Chinese string music.</b><br>be considered + 名词，表示“被认为”。</li>
          <li><b>Its sad beauty reminded me of the hardships in Abing's life, but under the sadness, I sensed the musician's optimism and deep love for life.</b><br>remind sb. of sth.；but 表转折。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>a great concert 一场很棒的音乐会</li>
          <li>like the best 最喜欢</li>
          <li>especially good 特别好</li>
          <li>give sb. the feeling of 给某人……的感觉</li>
          <li>be full of joy 充满欢乐</li>
          <li>such as 例如</li>
          <li>prefer music that touches me 更喜欢打动我的音乐</li>
          <li>tell a story 讲述故事</li>
          <li>both ... and ... ……和……都</li>
          <li>play together with 和……一起演奏</li>
          <li>dance to music 跟着音乐跳舞</li>
          <li>Voices of Spring 《春之声》</li>
          <li>Dance of the Golden Snake 《金蛇狂舞》</li>
          <li>Horse Racing 《赛马》</li>
          <li>hats off 脱帽致敬</li>
          <li>one of the greatest musicians 最伟大的音乐家之一</li>
          <li>be celebrated as 被誉为</li>
          <li>leave behind 留下</li>
          <li>be born in 出生于</li>
          <li>not ... until ... 直到……才……</li>
          <li>make one's way to 前往</li>
          <li>not only ... but also ... 不仅……而且……</li>
          <li>look down on 看不起</li>
          <li>be seen as 被视为</li>
          <li>divide up 瓜分</li>
          <li>keep going 坚持下去</li>
          <li>die from 死于</li>
          <li>thousands of 数千</li>
          <li>change one's life 改变某人的生活</li>
          <li>for one's eighth birthday 作为某人八岁生日礼物</li>
          <li>learn to play the guitar 学弹吉他</li>
          <li>sit next to 坐在……旁边</li>
          <li>show sb. how to do sth. 教某人如何做某事</li>
          <li>practise until ... 练习到……</li>
          <li>have trouble 遇到困难</li>
          <li>be good at 擅长</li>
          <li>invite sb. to do sth. 邀请某人做某事</li>
          <li>too shy to do sth. 太害羞而不敢做某事</li>
          <li>share sth. with sb. 与某人分享某物</li>
          <li>make friends with 与……交朋友</li>
          <li>take part in 参加</li>
          <li>inside and outside school 校内外</li>
          <li>a traditional Chinese music concert 一场中国传统音乐会</li>
          <li>perform live 现场表演</li>
          <li>the most common 最常见的</li>
          <li>both the elderly and the young 老少皆宜</li>
          <li>as a foreign audience member 作为一名外国观众</li>
          <li>outside of China 中国之外</li>
          <li>a five-note scale 五声音阶</li>
          <li>be adapted into 被改编成</li>
          <li>the opening ceremony 开幕式</li>
          <li>no wonder 难怪</li>
          <li>an erhu solo 二胡独奏</li>
          <li>remind sb. of 使某人想起</li>
          <li>end with 以……结束</li>
          <li>be based on 以……为基础</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Feel the Rhythm · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · Talking About a Concert",
          sentences: [
            { en: "Clarice: That was a great concert!", cn: "那真是一场很棒的音乐会！" },
            { en: "Clarice: Which performance did you like the best, Jack?", cn: "Jack，你最喜欢哪个表演？" },
            { en: "Jack: I thought Horse Racing was especially good.", cn: "我觉得《赛马》特别好。" },
            { en: "Jack: It really gave me the feeling of a horse race.", cn: "它真的给了我赛马的感觉。" },
            { en: "Debbie: I love music which is energetic!", cn: "我喜欢充满活力的音乐！" },
            { en: "Debbie: Their use of the keyboard and erhu made me imagine horses running down a track.", cn: "他们对键盘和二胡的运用让我想象马在跑道上奔跑。" },
            { en: "Clarice: Yes, but for me, I really like music which is full of joy and celebration, such as Dance of the Golden Snake.", cn: "是的，但对我来说，我真的很喜欢充满欢乐和庆典气氛的音乐，比如《金蛇狂舞》。" },
            { en: "Teng Fei: The use of the erhu, pipa, and drums was exciting, but I prefer music that touches me—that's why I liked Butterfly Lovers more.", cn: "二胡、琵琶和鼓的运用很令人兴奋，但我更喜欢打动我的音乐——这就是我更喜欢《梁祝》的原因。" },
            { en: "Teng Fei: The music tells a sad and romantic story.", cn: "这首音乐讲述了一个悲伤而浪漫的故事。" },
            { en: "Jack: Yeah, and it's interesting that the performers used both Chinese and Western instruments.", cn: "是的，而且有趣的是，演奏者既用了中国乐器，也用了西方乐器。" },
            { en: "Jack: I have never heard the erhu played together with the violin.", cn: "我从没听过二胡和小提琴一起演奏。" },
            { en: "Teng Fei: I also liked Voices of Spring.", cn: "我也喜欢《春之声》。" },
            { en: "Teng Fei: I never realized that you could dance to it!", cn: "我从没意识到还可以跟着它跳舞！" },
          ]
        },
        {
          heading: "Section B 1b · Chopin: A Great Inspiration",
          sentences: [
            { en: "When the great composer Robert Schumann first heard a work which was written by young Chopin, he said, \"Hats off, gentlemen! A genius!\"", cn: "当伟大的作曲家罗伯特·舒曼第一次听到年轻的肖邦创作的作品时，他说：“脱帽致敬吧，先生们！一个天才！”" },
            { en: "Frédéric Chopin (1810–1849) was one of the greatest musicians in history.", cn: "弗雷德里克·肖邦（1810—1849）是历史上最伟大的音乐家之一。" },
            { en: "During his short lifetime, he was celebrated as one of the world's greatest pianists—even though he only gave around 30 concerts!", cn: "在他短暂的一生中，他被誉为世界上最伟大的钢琴家之一——尽管他只举办了大约 30 场音乐会！" },
            { en: "He was also a gifted composer who left behind more than 200 musical works.", cn: "他也是一位有天赋的作曲家，留下了 200 多部音乐作品。" },
            { en: "Chopin was born in a village in Poland.", cn: "肖邦出生在波兰的一个村庄里。" },
            { en: "He didn't attend music school until he was 16, but soon outdid his teachers.", cn: "他直到 16 岁才上音乐学校，但很快就超过了老师。" },
            { en: "His parents sent him to Vienna in 1829 to widen his musical experience.", cn: "1829 年，父母送他去维也纳，以拓宽他的音乐视野。" },
            { en: "By 1832, he had made his way to Paris, the city that he would call home for the rest of his life.", cn: "到 1832 年，他已来到巴黎，这座城市将成为他余生称为家的地方。" },
            { en: "Chopin was not only a great pianist, but also a respected piano teacher.", cn: "肖邦不仅是一位伟大的钢琴家，也是一位受人尊敬的钢琴教师。" },
            { en: "He often told his students, \"Put all your soul into it! Play the way you feel!\"", cn: "他常对学生说：“把全部心灵投入其中！按你的感觉去演奏！”" },
            { en: "This is advice that is still followed by musicians today.", cn: "这是至今仍被音乐家们遵循的建议。" },
            { en: "Polish folk music was a kind of music that some people looked down on at the time—it was seen as too simple and common.", cn: "波兰民间音乐是当时有些人看不起的一种音乐——它被视为过于简单、普通。" },
            { en: "But it became an important characteristic in Chopin's music.", cn: "但它成了肖邦音乐中的一个重要特征。" },
            { en: "His use of Polish folk music caused people to see it as a valuable art form.", cn: "他对波兰民间音乐的运用让人们把它看作一种有价值的艺术形式。" },
            { en: "His music also helped build a nation which was divided up by other countries.", cn: "他的音乐还帮助建设一个被其他国家瓜分的民族。" },
            { en: "By using Polish folk music, Chopin seemed to be saying to the world, \"We are our own country with our own culture! We are our own people!\"", cn: "通过运用波兰民间音乐，肖邦似乎在向世界说：“我们是有自己文化的自己的国家！我们是我们自己的人民！”" },
            { en: "Chopin's music encouraged his people and helped them keep going through years of difficulty.", cn: "肖邦的音乐鼓舞了他的人民，帮助他们在艰难的岁月里坚持下去。" },
            { en: "Today, the Polish people proudly think of Poland as the country of Chopin.", cn: "今天，波兰人民自豪地把波兰看作肖邦的祖国。" },
            { en: "When Chopin died from ill health at 39, thousands of people travelled from faraway countries to attend his funeral.", cn: "肖邦 39 岁因健康不佳去世时，成千上万的人从遥远的国家赶来参加他的葬礼。" },
            { en: "Today, people around the world still listen to his moving and often sad music.", cn: "今天，世界各地的人们仍在听他那动人而常常悲伤的音乐。" },
            { en: "It is studied in music schools, played by pianists, heard in films and on TV, and loved by listeners young and old.", cn: "它被音乐学校研究、被钢琴家演奏、在电影和电视中被听到，并受到老少听众的喜爱。" },
          ]
        },
        {
          heading: "Section B · 3a · My Music Story",
          sentences: [
            { en: "The present that changed my life was the guitar my father bought me for my eighth birthday.", cn: "改变我人生的礼物是父亲给我买的八岁生日吉他。" },
            { en: "I spent the next several months learning to play the guitar.", cn: "接下来的几个月，我都在学弹吉他。" },
            { en: "I often sat next to my father while he showed me how to play a song.", cn: "我常坐在父亲旁边，看他教我如何弹一首歌。" },
            { en: "Then I went to my room and practised until my fingers hurt.", cn: "然后我回到房间练习，直到手指都疼了。" },
            { en: "I had a lot of trouble at first.", cn: "一开始我遇到了很多困难。" },
            { en: "But gradually, I became good at playing the guitar.", cn: "但渐渐地，我变得擅长弹吉他了。" },
            { en: "Some of my schoolmates invited me to join their band.", cn: "一些同学邀请我加入他们的乐队。" },
            { en: "At first, I was too shy to play in front of people.", cn: "起初，我太害羞了，不敢在人们面前演奏。" },
            { en: "Then I realized that I enjoyed music more when I shared it with others.", cn: "后来我意识到，当我与他人分享音乐时，我更喜欢音乐。" },
            { en: "We had great fun playing music and I made good friends with those in the band.", cn: "我们一起演奏音乐非常开心，我还和乐队里的人成了好朋友。" },
            { en: "Nowadays, our band is getting more and more popular.", cn: "如今，我们的乐队越来越受欢迎。" },
            { en: "We often take part in performances both inside and outside our school.", cn: "我们经常参加校内外的演出。" },
            { en: "Although I have become busier this year, I still love playing the guitar and manage to find time for it.", cn: "虽然今年我更忙了，但我仍然喜欢弹吉他，并设法为它腾出时间。" },
            { en: "Music makes me happy when I am feeling sad, and relaxes me when I am stressed.", cn: "当我难过时，音乐让我快乐；当我紧张时，音乐让我放松。" },
            { en: "It will always be part of my life.", cn: "它将永远是我生活的一部分。" },
            { en: "Jack, age 15", cn: "Jack，15 岁" },
          ]
        },
        {
          heading: "Reading Plus · The Beauty of Chinese Music",
          sentences: [
            { en: "Last night, one of my Chinese friends took me to a traditional Chinese music concert.", cn: "昨晚，我的一位中国朋友带我去听了一场中国传统音乐会。" },
            { en: "I have always wanted to see traditional Chinese music performed live.", cn: "我一直想现场观看中国传统音乐的表演。" },
            { en: "The most common Chinese instruments that I recognized were the erhu, pipa, guzheng, and dizi.", cn: "我认出的最常见的中国乐器是二胡、琵琶、古筝和笛子。" },
            { en: "The concert was a superb performance by Chinese artists, attended by both the elderly and the young.", cn: "这场音乐会是中国艺术家们的精彩演出，老年人和年轻人都来观看。" },
            { en: "As a foreign audience member, I felt the legacy and continuation of traditional Chinese music in China, and deeply felt the charm of traditional Chinese music.", cn: "作为一名外国观众，我感受到了中国传统音乐在中国的传承与延续，也深深感受到了中国传统音乐的魅力。" },
            { en: "The first song that was performed was a familiar tune, Molihua (Jasmine Flower).", cn: "第一首演奏的歌曲是一首熟悉的曲调——《茉莉花》。" },
            { en: "It is one of the first Chinese folk songs to become popular outside of China.", cn: "它是最早在中国之外流行起来的中国民歌之一。" },
            { en: "The romantic song, played in a simple five-note scale that is characteristic of Chinese music, expressed the love for natural beauty.", cn: "这首浪漫的歌曲用中国音乐特有的简单五声音阶演奏，表达了对自然美的热爱。" },
            { en: "It was adapted into an Italian opera by Puccini.", cn: "它被普契尼改编成一部意大利歌剧。" },
            { en: "It was also played during the 2008 Beijing Olympic Games, the opening ceremony for the 2010 Shanghai Expo, and the opening ceremony of the Youth Olympics in Nanjing in 2014.", cn: "它还在 2008 年北京奥运会、2010 年上海世博会开幕式和 2014 年南京青奥会开幕式上被演奏。" },
            { en: "No wonder it sounded so familiar!", cn: "难怪它听起来如此熟悉！" },
            { en: "My favourite performance was the erhu solo of Er Quan Ying Yue.", cn: "我最喜欢的表演是二胡独奏《二泉映月》。" },
            { en: "The piece has a poetic name, which means Moon Reflected on Second Spring.", cn: "这首曲子有一个诗意的名字，意思是“月光映照在第二泉上”。" },
            { en: "The gifted performer was so expressive that I almost cried along with it as I listened.", cn: "这位有天赋的演奏者如此富有表现力，以至于我听着几乎跟着哭了起来。" },
            { en: "The piece is considered one of the masterpieces of Chinese string music and most famous piece by Chinese musician Abing.", cn: "这首曲子被认为是中国弦乐的代表作之一，也是中国音乐家阿炳最著名的作品。" },
            { en: "Its sad beauty reminded me of the hardships in Abing's life, but under the sadness, I sensed the musician's optimism and deep love for life.", cn: "它忧伤的美让我想起阿炳生活中的艰辛，但在忧伤之下，我感受到了这位音乐家的乐观和对生活的深爱。" },
            { en: "The concert ended with Chunjie Xuqu (the Spring Festival Overture), the first movement of the Spring Festival Suite by Li Huanzhi.", cn: "音乐会以《春节序曲》结束，这是李焕之《春节组曲》的第一乐章。" },
            { en: "Composed in the 1950s, the piece was based on folk music of northern Shaanxi.", cn: "这首创作于 20 世纪 50 年代的曲子以陕北民间音乐为基础。" },
            { en: "It depicts the Spring Festival celebrated in northern Shaanxi Province in China during the Chinese People's War of Resistance against Japanese Aggression.", cn: "它描绘了中国人民抗日战争时期陕北地区庆祝春节的场景。" },
            { en: "The piece had a lively beginning, and then slowed down to a soothing tune.", cn: "这首曲子开头活泼，然后放慢成舒缓的曲调。" },
            { en: "As the melody played, I felt as though I was among the crowd celebrating the Spring Festival in Shaanxi back then, sharing the people's uplifting spirit and their hopes for a bright future.", cn: "随着旋律奏响，我感觉自己仿佛置身于当年陕北庆祝春节的人群中，分享着人们昂扬的精神和对美好未来的希望。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Which performance did Jack like best?",
        options: ["Horse Racing.", "Dance of the Golden Snake.", "Butterfly Lovers.", "Voices of Spring."],
        answer: 0,
        explain: "原文：Jack: I thought Horse Racing was especially good. 可知 Jack 最喜欢《赛马》。"
      },
      {
        type: "choice",
        question: "What kind of music does Clarice like?",
        options: ["Music that is energetic.", "Music full of joy and celebration.", "Music that tells sad stories.", "Music played on Western instruments."],
        answer: 1,
        explain: "原文：I really like music which is full of joy and celebration, such as Dance of the Golden Snake. 可知 Clarice 喜欢充满欢乐和庆典气氛的音乐。"
      },
      {
        type: "choice",
        question: "What did Schumann say when he heard young Chopin's work?",
        options: ["\"What a pity!\"", "\"How boring!\"", "\"Hats off, gentlemen! A genius!\"", "\"I don't like it.\""],
        answer: 2,
        explain: "原文：he said, \"Hats off, gentlemen! A genius!\" 可知舒曼称赞肖邦是天才。"
      },
      {
        type: "choice",
        question: "How many concerts did Chopin give during his lifetime?",
        options: ["Around 200.", "Around 300.", "Around 3,000.", "Around 30."],
        answer: 3,
        explain: "原文：even though he only gave around 30 concerts! 可知肖邦一生只举办了约 30 场音乐会。"
      },
      {
        type: "choice",
        question: "What was the present that changed Jack's life?",
        options: ["A guitar.", "A piano.", "A band.", "A song."],
        answer: 0,
        explain: "原文：The present that changed my life was the guitar my father bought me for my eighth birthday. 可知改变 Jack 人生的礼物是吉他。"
      },
      {
        type: "choice",
        question: "Why did Jack become good at playing the guitar?",
        options: ["Because he took lessons at school.", "Because he practised until his fingers hurt.", "Because his father played for him.", "Because he bought a new guitar."],
        answer: 1,
        explain: "原文：Then I went to my room and practised until my fingers hurt. ... gradually, I became good at playing the guitar. 可知他刻苦练习。"
      },
      {
        type: "choice",
        question: "Which Chinese instrument was NOT mentioned as recognized by the writer?",
        options: ["The erhu.", "The pipa.", "The guitar.", "The dizi."],
        answer: 2,
        explain: "原文：The most common Chinese instruments that I recognized were the erhu, pipa, guzheng, and dizi. 可知吉他不是文中提到的中国乐器。"
      },
      {
        type: "choice",
        question: "Why did Molihua sound familiar to the writer?",
        options: ["Because he had heard it in Italy.", "Because it was his favourite song as a child.", "Because it was written by his friend.", "Because it was played at many big events, such as the 2008 Beijing Olympic Games."],
        answer: 3,
        explain: "原文：It was also played during the 2008 Beijing Olympic Games ... No wonder it sounded so familiar! 可知它曾在许多大型活动中演奏，所以作者觉得熟悉。"
      },
    ]
  },
  {
    id: 8,
    title: "Unit 8 More than a Game",
    status: "ready",
    vocab: [
      { word: "Olympics", pos: "n.", phonetic: "/əˈlɪmpɪks/", meaning: "奥运会", example: "Ella: The Winter Olympics start next month.", exampleCn: "冬奥会下个月就要开始了。" },
      { word: "event", pos: "n.", phonetic: "/əˈvɛnt/", meaning: "比赛项目；事件", example: "Ella: What event would you like to watch?", exampleCn: "你想看哪个项目？" },
      { word: "athlete", pos: "n.", phonetic: "/ˈæθ.lit/", meaning: "运动员", example: "Teng Fei: I just love seeing the athletes fly through the air!", exampleCn: "我就是喜欢看运动员在空中飞跃！" },
      { word: "strength", pos: "n.", phonetic: "/stɹɛŋkθ/", meaning: "力量", example: "Teng Fei: I'm always amazed by their strength and technique.", exampleCn: "我总是惊叹于他们的力量和技巧。" },
      { word: "technique", pos: "n.", phonetic: "/tɛkˈniːk/", meaning: "技巧", example: "Teng Fei: I'm always amazed by their strength and technique.", exampleCn: "我总是惊叹于他们的力量和技巧。" },
      { word: "figure skating", pos: "n.", phonetic: "/ˈfɪɡjɚ/", meaning: "花样滑冰", example: "Teng Fei: My parents and I also enjoy watching figure skating.", exampleCn: "我和父母也喜欢看花样滑冰。" },
      { word: "ski jumping", pos: "n.", phonetic: "/ʃiː/", meaning: "跳台滑雪", example: "Teng Fei: Ski jumping is at the top of my list.", exampleCn: "跳台滑雪是我最想看的。" },
      { word: "speed skating", pos: "n.", phonetic: "/spiːd/", meaning: "速度滑冰", example: "Teng Fei: My parents and I also enjoy watching figure skating.", exampleCn: "我和父母也喜欢看花样滑冰。" },
      { word: "volleyball", pos: "n.", phonetic: "/ˈvɒlibɔ(ː)l/", meaning: "排球", example: "Teng Fei: My family also watch team sports together, like women's volleyball.", exampleCn: "我们家人也一起看团队项目，比如女排。" },
      { word: "ceremony", pos: "n.", phonetic: "/ˈsɛɹɪməni/", meaning: "仪式；典礼", example: "Ella: Oh, don't forget to watch the opening ceremony.", exampleCn: "哦，别忘了看开幕式。" },
      { word: "competition", pos: "n.", phonetic: "/ˌkɒmpəˈtɪʃən/", meaning: "比赛", example: "Nearly the whole world watched the fantastic figure skating and ski jumping competitions.", exampleCn: "全世界几乎都观看了精彩的花样滑冰和跳台滑雪比赛。" },
      { word: "mascot", pos: "n.", phonetic: "/ˈmæsˌkɒt/", meaning: "吉祥物", example: "I also became a huge fan of the mascot, Bing Dwen Dwen.", exampleCn: "我还成了吉祥物冰墩墩的超级粉丝。" },
      { word: "medal", pos: "n.", phonetic: "/ˈmedl/", meaning: "奖牌", example: "Du Li won her second Olympic gold medal, after the first one in 2004.", exampleCn: "杜丽赢得了她的第二枚奥运金牌，第一枚是在 2004 年。" },
      { word: "achievement", pos: "n.", phonetic: "/əˈtʃiːvmənt/", meaning: "成就", example: "And we shall not forget the amazing achievements in the 2008 Summer Olympics.", exampleCn: "我们也不会忘记 2008 年夏季奥运会上那些惊人的成就。" },
      { word: "volunteer", pos: "n.", phonetic: "/vɒl.ənˈtɪə/", meaning: "志愿者", example: "In both events, many volunteers and citizens helped out.", exampleCn: "在两届赛事中，许多志愿者和市民都伸出了援手。" },
      { word: "motto", pos: "n.", phonetic: "/ˈmɒtəʊ/", meaning: "格言；口号", example: "This is shown in both the motto of the 2008 Olympics, \"One World, One Dream\", and the motto of the 2022 Olympics, \"Together for a Shared Future\".", exampleCn: "这体现在 2008 年奥运会口号“同一个世界，同一个梦想”和 2022 年奥运会口号“一起向未来”中。" },
      { word: "harmony", pos: "n.", phonetic: "/ˈhɑːməni/", meaning: "和谐", example: "The purpose of the Olympics is to build relationships between people, to celebrate the Olympic spirit, and to bring people together for peace and harmony.", exampleCn: "奥运会的目的是建立人与人之间的关系、弘扬奥林匹克精神，并把人们团结在一起，追求和平与和谐。" },
      { word: "swimmer", pos: "n.", phonetic: "/ˈswɪm.ə(ɹ)/", meaning: "游泳者", example: "Ella: You must be a good swimmer.", exampleCn: "那你一定是个游泳好手。" },
      { word: "freestyle", pos: "n.", phonetic: "/ˈfɹiːˌstaɪl/", meaning: "自由泳", example: "I watched the freestyle skiing, and like everyone else, I fell in love with those brave and talented athletes.", exampleCn: "我看了自由式滑雪，而且和大家一样，爱上了那些勇敢而有天赋的运动员。" },
      { word: "drown", pos: "v.", phonetic: "/dɹaʊn/", meaning: "溺水；淹死", example: "In fact, it looked like he was going to drown!", exampleCn: "事实上，他看上去快要溺水了！" },
      { word: "pool", pos: "n.", phonetic: "/pul/", meaning: "游泳池", example: "The only swimming pool for him was a hotel pool about 13 metres long, and even then he could only use it for an hour every morning.", exampleCn: "他唯一的泳池是一个约 13 米长的酒店泳池，即便如此，他每天早上也只能用一小时。" },
      { word: "record", pos: "n.", phonetic: "/ˈɹɛkɔːd/", meaning: "纪录", example: "I watched in wonder as Usain Bolt smiled his way across the finish line in the 100 metres, setting a new world record.", exampleCn: "我惊叹地看着尤塞恩·博尔特在 100 米比赛中笑着冲过终点线，创造了新的世界纪录。" },
      { word: "crowd", pos: "n.", phonetic: "/kɹaʊd/", meaning: "人群；观众", example: "But he tried hard to finish the race and won loud cheers from the crowd.", exampleCn: "但他努力游完全程，赢得了观众热烈的欢呼。" },
      { word: "coach", pos: "n.", phonetic: "/kəʊtʃ/", meaning: "教练", example: "He later became the coach of the national swimming team for Equatorial Guinea, and he is a true example of the Olympic spirit.", exampleCn: "他后来成为赤道几内亚国家游泳队教练，是奥林匹克精神的真正典范。" },
      { word: "spirit", pos: "n.", phonetic: "/ˈspɪɹɪt/", meaning: "精神", example: "The purpose of the Olympics is to build relationships between people, to celebrate the Olympic spirit, and to bring people together for peace and harmony.", exampleCn: "奥运会的目的是建立人与人之间的关系、弘扬奥林匹克精神，并把人们团结在一起，追求和平与和谐。" },
      { word: "Paralympics", pos: "n.", phonetic: "/ˌperəˈlɪmpɪks/", meaning: "残奥会", example: "The Paralympics is an international sports event for athletes with physical disabilities.", exampleCn: "残奥会是面向身体残疾运动员的国际体育赛事。" },
      { word: "disability", pos: "n.", phonetic: "/dɪsəˈbɪlɪti/", meaning: "残疾", example: "The Paralympics is an international sports event for athletes with physical disabilities.", exampleCn: "残奥会是面向身体残疾运动员的国际体育赛事。" },
      { word: "wheelchair", pos: "n.", phonetic: "/ˈwiːlt͡ʃɛə(ɹ)/", meaning: "轮椅", example: "Guttmann was interested in improving the lives of soldiers dependent on wheelchairs.", exampleCn: "古特曼关心如何改善依赖轮椅的士兵的生活。" },
      { word: "champion", pos: "n.", phonetic: "/ˈtʃæmpiən/", meaning: "冠军", example: "Like the Olympics, the Paralympics have also produced many great heroes and champions, including Natalia Partyka, who was born without a right hand.", exampleCn: "与奥运会一样，残奥会也产生了许多伟大的英雄和冠军，包括天生没有右手的娜塔莉亚·帕蒂卡。" },
      { word: "guide", pos: "n.", phonetic: "/ɡaɪd/", meaning: "向导；领跑员", example: "Some Paralympians are blind and need a guide to help them in racing events.", exampleCn: "一些残奥选手失明，需要领跑员在比赛中帮助他们。" },
      { word: "venue", pos: "n.", phonetic: "/ˈvɛnjuː/", meaning: "场馆", example: "Nowadays, the Paralympic Games take place in the same cities as the Olympics and use the same venues a short time later.", exampleCn: "如今，残奥会在与奥运会相同的城市举行，并在稍后使用相同的场馆。" },
      { word: "international", pos: "adj.", phonetic: "/ˌɪntəˈnæʃ(ə)n(ə)l/", meaning: "国际的", example: "The Paralympics is an international sports event for athletes with physical disabilities.", exampleCn: "残奥会是面向身体残疾运动员的国际体育赛事。" },
      { word: "compete", pos: "v.", phonetic: "/kəm.ˈpiːt/", meaning: "竞争；参赛", example: "Generally, athletes at the Paralympics only compete against others with the same kind of disability.", exampleCn: "一般来说，残奥会运动员只与患有同类残疾的选手同场竞技。" },
    ],
    sentences: [
      { en: "Ella: The Winter Olympics start next month.", cn: "冬奥会下个月就要开始了。" },
      { en: "Ella: What event would you like to watch?", cn: "你想看哪个项目？" },
      { en: "Teng Fei: Ski jumping is at the top of my list.", cn: "跳台滑雪是我最想看的。" },
      { en: "Ella: Same here!", cn: "我也是！" },
      { en: "Teng Fei: Really?", cn: "真的吗？" },
      { en: "Teng Fei: I just love seeing the athletes fly through the air!", cn: "我就是喜欢看运动员在空中飞跃！" },
      { en: "Ella: I agree.", cn: "我同意。" },
      { en: "Ella: It's not easy to do what they do.", cn: "做到他们做的事并不容易。" },
      { en: "Teng Fei: My parents and I also enjoy watching figure skating.", cn: "我和父母也喜欢看花样滑冰。" },
      { en: "Teng Fei: I'm always amazed by their strength and technique.", cn: "我总是惊叹于他们的力量和技巧。" },
      { en: "Ella: Like you, my family watch sports together, especially speed skating.", cn: "和你家一样，我们一家人也一起看比赛，尤其是速度滑冰。" },
      { en: "Ella: It's truly amazing.", cn: "真是太精彩了。" },
      { en: "Ella: What about the summer games?", cn: "夏季奥运会呢？" },
      { en: "Ella: Do you have a favourite event?", cn: "你有最喜欢的项目吗？" },
      { en: "Teng Fei: Oh yes!", cn: "哦，有！" },
      { en: "Teng Fei: I especially like the men's swimming.", cn: "我特别喜欢男子游泳。" },
      { en: "Ella: You must be a good swimmer.", cn: "那你一定是个游泳好手。" },
      { en: "Teng Fei: Not really, but I love watching it anyway.", cn: "其实不是，但我还是很喜欢看。" },
      { en: "Teng Fei: For me, the swimming events are so exciting because swimmers often win by just 0.01 seconds.", cn: "对我来说，游泳比赛非常刺激，因为选手们常常仅以 0.01 秒之差获胜。" },
      { en: "Teng Fei: My family also watch team sports together, like women's volleyball.", cn: "我们家人也一起看团队项目，比如女排。" },
      { en: "Teng Fei: That's my mum's favourite.", cn: "那是我妈妈的最爱。" },
      { en: "Ella: Cool!", cn: "太酷了！" },
      { en: "Ella: Oh, don't forget to watch the opening ceremony.", cn: "哦，别忘了看开幕式。" },
      { en: "Teng Fei: Yeah.", cn: "是啊。" },
      { en: "Teng Fei: That's always exciting!", cn: "那总是很激动人心！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>More than a Game</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>The Winter Olympics start next month.</b><br>一般现在时表按计划将发生；start 作不及物动词。</li>
          <li><b>What event would you like to watch?</b><br>would like to do sth.；what event 作 watch 的宾语。</li>
          <li><b>Ski jumping is at the top of my list.</b><br>at the top of one's list 表示“最想看/最想要”。</li>
          <li><b>I just love seeing the athletes fly through the air!</b><br>love doing sth.；see sb. do sth.。</li>
          <li><b>It's not easy to do what they do.</b><br>It's + adj. + to do sth. 句型；what they do 是宾语从句。</li>
          <li><b>My parents and I also enjoy watching figure skating.</b><br>My parents and I 作主语；enjoy doing sth.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>I'm always amazed by their strength and technique.</b><br>be amazed by 表示“对……感到惊叹”。</li>
          <li><b>Like you, my family watch sports together, especially speed skating.</b><br>like you 作状语；family 是集合名词。</li>
          <li><b>What about the summer games?</b><br>What about...? 用于引出话题。</li>
          <li><b>You must be a good swimmer.</b><br>must be 表示肯定推测。</li>
          <li><b>For me, the swimming events are so exciting because swimmers often win by just 0.01 seconds.</b><br>for me 表示“在我看来”；because 引导原因状语从句；by 表示差距。</li>
          <li><b>My family also watch team sports together, like women's volleyball.</b><br>like 用于举例。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>That's my mum's favourite.</b><br>That's = That is；my mum's 是名词所有格。</li>
          <li><b>Oh, don't forget to watch the opening ceremony.</b><br>否定祈使句 Don't + 动词原形；forget to do sth.。</li>
          <li><b>Today, I'd like to talk about my favourite sports event.</b><br>I'd = I would；would like to do sth.；talk about。</li>
          <li><b>when I used the word "event", it means two events</b><br>when 引导时间状语从句；it 指 the word "event"。</li>
          <li><b>They were held in Beijing—the first city ever to host both the Summer and the Winter Olympics.</b><br>一般过去时被动语态 were held；the first + 名词 + to do。</li>
          <li><b>A total of nearly 2,900 athletes attended and competed in 109 events in seven Olympic winter sports.</b><br>a total of 作主语；and 连接并列谓语；compete in。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Nearly the whole world watched the fantastic figure skating and ski jumping competitions.</b><br>nearly 修饰 the whole world；一般过去时。</li>
          <li><b>I watched the freestyle skiing, and like everyone else, I fell in love with those brave and talented athletes.</b><br>and 连接并列分句；like everyone else 是插入语。</li>
          <li><b>I also became a huge fan of the mascot, Bing Dwen Dwen.</b><br>become a fan of 表示“成为……的粉丝”。</li>
          <li><b>And we shall not forget the amazing achievements in the 2008 Summer Olympics.</b><br>shall 用于正式语气；not forget。</li>
          <li><b>I watched in wonder as Usain Bolt smiled his way across the finish line in the 100 metres, setting a new world record.</b><br>as 引导时间状语从句；setting... 是现在分词作结果状语。</li>
          <li><b>Hosting two Olympics brought challenges but also opportunities to Beijing.</b><br>动名词作主语；bring sth. to sb.；but also。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Both Games showed China's success in its reform and opening-up on the world stage.</b><br>show sth.；on the world stage 作状语。</li>
          <li><b>Events like the Olympic Games build bridges between countries and form friendships between people.</b><br>like 表示“像……这样的”；and 连接并列谓语。</li>
          <li><b>The purpose of the Olympics is to build relationships between people, to celebrate the Olympic spirit, and to bring people together for peace and harmony.</b><br>三个不定式短语并列作表语。</li>
          <li><b>This is shown in both the motto of the 2008 Olympics, "One World, One Dream", and the motto of the 2022 Olympics, "Together for a Shared Future".</b><br>被动语态 is shown；both...and... 连接并列成分。</li>
          <li><b>You may have never heard of my favourite athlete, Eric Moussambani...</b><br>may have done 表示对过去的推测；hear of 表示“听说”。</li>
          <li><b>Eric swam in the 100-metre freestyle at the 2000 Sydney Olympics.</b><br>一般过去时；at + 赛事表示参加。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>However, he had just begun swimming only six months before the games!</b><br>过去完成时 had begun；before 表示时间先后。</li>
          <li><b>The only swimming pool for him was a hotel pool about 13 metres long...</b><br>about 13 metres long 作后置定语。</li>
          <li><b>In fact, the first time he ever saw an Olympic-sized 50-metre swimming pool was at the Olympics.</b><br>the first time 引导时间状语；ever 加强语气。</li>
          <li><b>During his race, he swam well for the first 50 metres, but the last 15 metres of the race were especially difficult for him.</b><br>during + 名词；but 表转折。</li>
          <li><b>In fact, it looked like he was going to drown!</b><br>look like + 从句；be going to 表将要。</li>
          <li><b>But he tried hard to finish the race and won loud cheers from the crowd.</b><br>try hard to do sth.；win cheers from。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Though Eric Moussambani is not an Olympic medal winner, he is still my favourite athlete.</b><br>though 引导让步状语从句。</li>
          <li><b>He never gave up no matter how hard it was.</b><br>no matter how 引导让步状语从句。</li>
          <li><b>With hard work and practice, Eric later became quite fast at the 100 metres.</b><br>with 短语作状语；become fast at。</li>
          <li><b>His time for the 100-metre event improved from 1 minute 52 seconds, his Olympic record, to under 57 seconds!</b><br>improve from...to...；his Olympic record 是同位语。</li>
          <li><b>He later became the coach of the national swimming team for Equatorial Guinea, and he is a true example of the Olympic spirit.</b><br>and 连接并列分句；a true example of。</li>
          <li><b>In fact, the first time he ever saw an Olympic-sized 50-metre swimming pool was at the Olympics.</b><br>Olympic-sized 是复合形容词，作定语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Every two years, millions of people from around the world turn on their TVs to watch the Summer or Winter Olympic Games.</b><br>every two years 表频率；不定式 to watch 表目的。</li>
          <li><b>However, did you know that a few weeks later, the same city hosts another major sports event—the Paralympic Games?</b><br>that 引导宾语从句；破折号引出解释。</li>
          <li><b>The Paralympics is an international sports event for athletes with physical disabilities.</b><br>主系表结构；with 短语作后置定语。</li>
          <li><b>The original idea came from a doctor named Ludwig Guttmann in England shortly after World War II.</b><br>come from；shortly after 表示时间。</li>
          <li><b>Guttmann was interested in improving the lives of soldiers dependent on wheelchairs.</b><br>be interested in doing；dependent on 作后置定语。</li>
          <li><b>He therefore decided to arrange a sports competition between a small group of patients on the same day as the opening of the 1948 Olympic Games.</b><br>decide to do；on the same day as。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 9</h3>
        <ul>
          <li><b>This small event slowly grew, and in 1960 it became known as the first Paralympic Games.</b><br>become known as 表示“被称为”。</li>
          <li><b>It was decided that from then on the Paralympics would be held in the same year and country as the Olympic Games.</b><br>It was decided that...；would be held 是过去将来时被动语态。</li>
          <li><b>Nowadays, the Paralympic Games take place in the same cities as the Olympics and use the same venues a short time later.</b><br>take place；the same ... as。</li>
          <li><b>At the beginning, the Paralympics were open only to people in wheelchairs.</b><br>be open to 表示“向……开放”。</li>
          <li><b>However, in 1976, athletes with visual and other physical disabilities were included.</b><br>一般过去时被动语态 were included。</li>
          <li><b>Generally, athletes at the Paralympics only compete against others with the same kind of disability.</b><br>compete against；only 强调“只”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 10</h3>
        <ul>
          <li><b>Like the Olympics, the Paralympics have also produced many great heroes and champions...</b><br>like 表示“像……一样”；现在完成时。</li>
          <li><b>The motto for the Olympic movement is "Faster, Higher, Stronger—Together".</b><br>the motto for 表示“……的口号”；引号表引用。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>the Winter Olympics 冬奥会</li>
          <li>next month 下个月</li>
          <li>would like to do sth. 想要做某事</li>
          <li>at the top of my list 在我名单的最前面</li>
          <li>same here 我也是</li>
          <li>fly through the air 在空中飞跃</li>
          <li>figure skating 花样滑冰</li>
          <li>be amazed by 对……感到惊叹</li>
          <li>speed skating 速度滑冰</li>
          <li>watch sports together 一起看比赛</li>
          <li>the summer games 夏季奥运会</li>
          <li>men's swimming 男子游泳</li>
          <li>by just 0.01 seconds 仅以 0.01 秒之差</li>
          <li>the opening ceremony 开幕式</li>
          <li>sports event 体育赛事</li>
          <li>the Summer Olympics 夏季奥运会</li>
          <li>the Winter Olympics 冬季奥运会</li>
          <li>host both the Summer and the Winter Olympics 同时举办夏奥会和冬奥会</li>
          <li>a total of 总共</li>
          <li>compete in 参加（比赛）</li>
          <li>figure skating and ski jumping 花样滑冰和跳台滑雪</li>
          <li>fall in love with 爱上</li>
          <li>a huge fan of ……的超级粉丝</li>
          <li>set a new world record 创造新的世界纪录</li>
          <li>come-from-behind victory 逆转胜利</li>
          <li>reform and opening-up 改革开放</li>
          <li>build bridges between countries 在国与国之间搭建桥梁</li>
          <li>peace and harmony 和平与和谐</li>
          <li>hear of 听说</li>
          <li>the first Olympic swimmer 第一位奥运游泳选手</li>
          <li>the 100-metre freestyle 100 米自由泳</li>
          <li>a hotel pool about 13 metres long 一个约 13 米长的酒店泳池</li>
          <li>an Olympic-sized pool 奥运规格泳池</li>
          <li>during his race 在比赛中</li>
          <li>the last 15 metres 最后 15 米</li>
          <li>be going to drown 快要溺水</li>
          <li>try hard to do sth. 努力做某事</li>
          <li>win loud cheers from the crowd 赢得观众热烈的欢呼</li>
          <li>never give up 从不放弃</li>
          <li>no matter how hard 无论多么艰难</li>
          <li>the national swimming team 国家游泳队</li>
          <li>a true example of the Olympic spirit 奥林匹克精神的真正典范</li>
          <li>turn on one's TV 打开电视</li>
          <li>the Paralympic Games 残奥会</li>
          <li>athletes with physical disabilities 身体残疾的运动员</li>
          <li>shortly after 在……之后不久</li>
          <li>be interested in 对……感兴趣</li>
          <li>be dependent on 依赖</li>
          <li>arrange a sports competition 组织体育比赛</li>
          <li>on the same day as 与……同一天</li>
          <li>become known as 被称为</li>
          <li>from then on 从那时起</li>
          <li>take place 举行</li>
          <li>be open to 向……开放</li>
          <li>compete against 与……竞争</li>
          <li>a true example of ……的真正典范</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "More than a Game · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A · 3a · Watching the Winter Olympics",
          sentences: [
            { en: "Ella: The Winter Olympics start next month.", cn: "冬奥会下个月就要开始了。" },
            { en: "Ella: What event would you like to watch?", cn: "你想看哪个项目？" },
            { en: "Teng Fei: Ski jumping is at the top of my list.", cn: "跳台滑雪是我最想看的。" },
            { en: "Ella: Same here!", cn: "我也是！" },
            { en: "Teng Fei: Really?", cn: "真的吗？" },
            { en: "Teng Fei: I just love seeing the athletes fly through the air!", cn: "我就是喜欢看运动员在空中飞跃！" },
            { en: "Ella: I agree.", cn: "我同意。" },
            { en: "Ella: It's not easy to do what they do.", cn: "做到他们做的事并不容易。" },
            { en: "Teng Fei: My parents and I also enjoy watching figure skating.", cn: "我和父母也喜欢看花样滑冰。" },
            { en: "Teng Fei: I'm always amazed by their strength and technique.", cn: "我总是惊叹于他们的力量和技巧。" },
            { en: "Ella: Like you, my family watch sports together, especially speed skating.", cn: "和你家一样，我们一家人也一起看比赛，尤其是速度滑冰。" },
            { en: "Ella: It's truly amazing.", cn: "真是太精彩了。" },
            { en: "Ella: What about the summer games?", cn: "夏季奥运会呢？" },
            { en: "Ella: Do you have a favourite event?", cn: "你有最喜欢的项目吗？" },
            { en: "Teng Fei: Oh yes!", cn: "哦，有！" },
            { en: "Teng Fei: I especially like the men's swimming.", cn: "我特别喜欢男子游泳。" },
            { en: "Ella: You must be a good swimmer.", cn: "那你一定是个游泳好手。" },
            { en: "Teng Fei: Not really, but I love watching it anyway.", cn: "其实不是，但我还是很喜欢看。" },
            { en: "Teng Fei: For me, the swimming events are so exciting because swimmers often win by just 0.01 seconds.", cn: "对我来说，游泳比赛非常刺激，因为选手们常常仅以 0.01 秒之差获胜。" },
            { en: "Teng Fei: My family also watch team sports together, like women's volleyball.", cn: "我们家人也一起看团队项目，比如女排。" },
            { en: "Teng Fei: That's my mum's favourite.", cn: "那是我妈妈的最爱。" },
            { en: "Ella: Cool!", cn: "太酷了！" },
            { en: "Ella: Oh, don't forget to watch the opening ceremony.", cn: "哦，别忘了看开幕式。" },
            { en: "Teng Fei: Yeah.", cn: "是啊。" },
            { en: "Teng Fei: That's always exciting!", cn: "那总是很激动人心！" },
          ]
        },
        {
          heading: "Section B 1b · A Speech about Beijing's Two Olympic Games",
          sentences: [
            { en: "Good morning, everyone!", cn: "大家早上好！" },
            { en: "Today, I'd like to talk about my favourite sports event.", cn: "今天，我想谈谈我最喜欢的体育赛事。" },
            { en: "Actually, when I used the word \"event\", it means two events: the 2008 Summer Olympics and the 2022 Winter Olympics.", cn: "其实，我用“event”这个词时，它指的是两件事：2008 年夏季奥运会和 2022 年冬季奥运会。" },
            { en: "They were held in Beijing—the first city ever to host both the Summer and the Winter Olympics.", cn: "它们都在北京举办——北京是第一个同时举办过夏季奥运会和冬季奥运会的城市。" },
            { en: "The most recent was the 2022 Winter Olympics.", cn: "最近的一届是 2022 年冬奥会。" },
            { en: "A total of nearly 2,900 athletes attended and competed in 109 events in seven Olympic winter sports.", cn: "共有近 2,900 名运动员参加 7 个冬奥大项中的 109 个小项。" },
            { en: "There were many exciting moments.", cn: "有许多激动人心的时刻。" },
            { en: "Nearly the whole world watched the fantastic figure skating and ski jumping competitions.", cn: "全世界几乎都观看了精彩的花样滑冰和跳台滑雪比赛。" },
            { en: "I watched the freestyle skiing, and like everyone else, I fell in love with those brave and talented athletes.", cn: "我看了自由式滑雪，而且和大家一样，爱上了那些勇敢而有天赋的运动员。" },
            { en: "I also became a huge fan of the mascot, Bing Dwen Dwen.", cn: "我还成了吉祥物冰墩墩的超级粉丝。" },
            { en: "And we shall not forget the amazing achievements in the 2008 Summer Olympics.", cn: "我们也不会忘记 2008 年夏季奥运会上那些惊人的成就。" },
            { en: "I watched in wonder as Usain Bolt smiled his way across the finish line in the 100 metres, setting a new world record.", cn: "我惊叹地看着尤塞恩·博尔特在 100 米比赛中笑着冲过终点线，创造了新的世界纪录。" },
            { en: "Then I watched the drama of the shooting event.", cn: "接着我看了射击比赛的戏剧性场面。" },
            { en: "Du Li won her second Olympic gold medal, after the first one in 2004.", cn: "杜丽赢得了她的第二枚奥运金牌，第一枚是在 2004 年。" },
            { en: "Both were dramatic come-from-behind victories.", cn: "两场都是戏剧性的逆转胜利。" },
            { en: "Hosting two Olympics brought challenges but also opportunities to Beijing.", cn: "举办两届奥运会给北京带来了挑战，也带来了机遇。" },
            { en: "Both Games showed China's success in its reform and opening-up on the world stage.", cn: "两届奥运会都展示了中国改革开放在世界舞台上的成功。" },
            { en: "China's great achievements have gained worldwide attention.", cn: "中国的伟大成就引起了全世界的关注。" },
            { en: "In both events, many volunteers and citizens helped out.", cn: "在两届赛事中，许多志愿者和市民都伸出了援手。" },
            { en: "They worked with pride to make sure that people from around the world had a pleasant stay.", cn: "他们自豪地工作，确保来自世界各地的人们过得愉快。" },
            { en: "Events like the Olympic Games build bridges between countries and form friendships between people.", cn: "像奥运会这样的赛事在国与国之间搭建桥梁，在人与人之间建立友谊。" },
            { en: "The purpose of the Olympics is to build relationships between people, to celebrate the Olympic spirit, and to bring people together for peace and harmony.", cn: "奥运会的目的是建立人与人之间的关系、弘扬奥林匹克精神，并把人们团结在一起，追求和平与和谐。" },
            { en: "This is shown in both the motto of the 2008 Olympics, \"One World, One Dream\", and the motto of the 2022 Olympics, \"Together for a Shared Future\".", cn: "这体现在 2008 年奥运会口号“同一个世界，同一个梦想”和 2022 年奥运会口号“一起向未来”中。" },
            { en: "These mottos touch my heart quite deeply, as I'm sure they touch yours.", cn: "这些口号深深打动了我的心，我相信也打动了你们的心。" },
            { en: "Thank you for listening!", cn: "感谢大家的聆听！" },
          ]
        },
        {
          heading: "Section B · 3a · An Olympic Swimmer Who Nearly Drowned",
          sentences: [
            { en: "You may have never heard of my favourite athlete, Eric Moussambani, the first Olympic swimmer from Equatorial Guinea.", cn: "你可能从未听说过我最喜欢的运动员埃里克·穆桑巴尼——赤道几内亚第一位奥运游泳选手。" },
            { en: "Eric swam in the 100-metre freestyle at the 2000 Sydney Olympics.", cn: "埃里克参加了 2000 年悉尼奥运会 100 米自由泳比赛。" },
            { en: "However, he had just begun swimming only six months before the games!", cn: "然而，他在奥运会开始前仅仅六个月才开始学游泳！" },
            { en: "The only swimming pool for him was a hotel pool about 13 metres long, and even then he could only use it for an hour every morning.", cn: "他唯一的泳池是一个约 13 米长的酒店泳池，即便如此，他每天早上也只能用一小时。" },
            { en: "In fact, the first time he ever saw an Olympic-sized 50-metre swimming pool was at the Olympics.", cn: "事实上，他第一次见到奥运规格的 50 米泳池，就是在奥运会上。" },
            { en: "During his race, he swam well for the first 50 metres, but the last 15 metres of the race were especially difficult for him.", cn: "比赛中，他前 50 米游得很好，但最后 15 米对他尤其艰难。" },
            { en: "In fact, it looked like he was going to drown!", cn: "事实上，他看上去快要溺水了！" },
            { en: "But he tried hard to finish the race and won loud cheers from the crowd.", cn: "但他努力游完全程，赢得了观众热烈的欢呼。" },
            { en: "Though Eric Moussambani is not an Olympic medal winner, he is still my favourite athlete.", cn: "虽然埃里克·穆桑巴尼不是奥运奖牌得主，他仍是我最喜欢的运动员。" },
            { en: "He never gave up no matter how hard it was.", cn: "无论多么艰难，他从未放弃。" },
            { en: "With hard work and practice, Eric later became quite fast at the 100 metres.", cn: "通过刻苦训练，埃里克后来在 100 米项目上变得相当快。" },
            { en: "His time for the 100-metre event improved from 1 minute 52 seconds, his Olympic record, to under 57 seconds!", cn: "他在 100 米项目上的成绩从 1 分 52 秒（他的奥运纪录）提高到 57 秒以内！" },
            { en: "He later became the coach of the national swimming team for Equatorial Guinea, and he is a true example of the Olympic spirit.", cn: "他后来成为赤道几内亚国家游泳队教练，是奥林匹克精神的真正典范。" },
          ]
        },
        {
          heading: "Reading Plus · The Paralympics—Strength and Spirit",
          sentences: [
            { en: "Every two years, millions of people from around the world turn on their TVs to watch the Summer or Winter Olympic Games.", cn: "每两年，全世界数百万人打开电视观看夏季或冬季奥运会。" },
            { en: "However, did you know that a few weeks later, the same city hosts another major sports event—the Paralympic Games?", cn: "然而，你知道吗？几周后，同一个城市还会举办另一项大型赛事——残奥会。" },
            { en: "The Paralympics is an international sports event for athletes with physical disabilities.", cn: "残奥会是面向身体残疾运动员的国际体育赛事。" },
            { en: "The original idea came from a doctor named Ludwig Guttmann in England shortly after World War II.", cn: "最初的设想来自二战后不久英国一位名叫路德维希·古特曼的医生。" },
            { en: "Guttmann was interested in improving the lives of soldiers dependent on wheelchairs.", cn: "古特曼关心如何改善依赖轮椅的士兵的生活。" },
            { en: "He therefore decided to arrange a sports competition between a small group of patients on the same day as the opening of the 1948 Olympic Games.", cn: "因此，他决定在 1948 年奥运会开幕的同一天，为一小群病人组织一场体育比赛。" },
            { en: "This small event slowly grew, and in 1960 it became known as the first Paralympic Games.", cn: "这项小型赛事慢慢发展，1960 年被称为第一届残奥会。" },
            { en: "It was decided that from then on the Paralympics would be held in the same year and country as the Olympic Games.", cn: "后来决定，从那时起，残奥会将在与奥运会相同的年份和国家举办。" },
            { en: "Nowadays, the Paralympic Games take place in the same cities as the Olympics and use the same venues a short time later.", cn: "如今，残奥会在与奥运会相同的城市举行，并在稍后使用相同的场馆。" },
            { en: "At the beginning, the Paralympics were open only to people in wheelchairs.", cn: "起初，残奥会只向轮椅使用者开放。" },
            { en: "However, in 1976, athletes with visual and other physical disabilities were included.", cn: "然而，1976 年起，视障和其他身体残疾的运动员也被纳入。" },
            { en: "Generally, athletes at the Paralympics only compete against others with the same kind of disability.", cn: "一般来说，残奥会运动员只与患有同类残疾的选手同场竞技。" },
            { en: "Like the Olympics, the Paralympics have also produced many great heroes and champions, including Natalia Partyka, who was born without a right hand.", cn: "与奥运会一样，残奥会也产生了许多伟大的英雄和冠军，包括天生没有右手的娜塔莉亚·帕蒂卡。" },
            { en: "She has competed in table tennis in the Olympics, and also in the Paralympics, where she has won gold medals.", cn: "她既参加过奥运会乒乓球比赛，也参加过残奥会，并在残奥会上赢得金牌。" },
            { en: "Some Paralympians are blind and need a guide to help them in racing events.", cn: "一些残奥选手失明，需要领跑员在比赛中帮助他们。" },
            { en: "For example, Chinese Paralympian Liu Cuiqing has won three gold medals with her guide Xu Donglin.", cn: "例如，中国残奥选手刘翠青和领跑员徐冬林一起赢得了三枚金牌。" },
            { en: "She won gold in the 400 metres and 4×100-metre relay in 2016, and the 400 metres again in 2021.", cn: "她在 2016 年夺得 400 米和 4×100 米接力金牌，2021 年再次夺得 400 米金牌。" },
            { en: "The Paralympics' goal has always been to help those with disabilities to improve their physical health and bring them joy and purpose.", cn: "残奥会的目标一直是帮助残障人士改善身体健康，并给他们带来快乐和目标。" },
            { en: "The motto for the Olympic movement is \"Faster, Higher, Stronger—Together\".", cn: "奥林匹克运动的口号是“更快、更高、更强——更团结”。" },
            { en: "The Paralympic Games follow this motto, showing the amazing strength and spirit of athletes with physical disabilities.", cn: "残奥会遵循这一口号，展现了身体残疾运动员惊人的力量与精神。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Teng Fei most want to watch?",
        options: ["Ski jumping.", "Figure skating.", "Speed skating.", "Women's volleyball."],
        answer: 0,
        explain: "原文：Ski jumping is at the top of my list. 可知腾飞最想看跳台滑雪。"
      },
      {
        type: "choice",
        question: "Why does Teng Fei find the swimming events exciting?",
        options: ["Because his mother is a swimmer.", "Because swimmers often win by just 0.01 seconds.", "Because he is a good swimmer.", "Because they are at the Summer Games."],
        answer: 1,
        explain: "原文：the swimming events are so exciting because swimmers often win by just 0.01 seconds. 可知因为选手常仅以 0.01 秒之差获胜。"
      },
      {
        type: "choice",
        question: "Which city hosted both the 2008 Summer and 2022 Winter Olympics?",
        options: ["London.", "Tokyo.", "Beijing.", "Sydney."],
        answer: 2,
        explain: "原文：They were held in Beijing—the first city ever to host both the Summer and the Winter Olympics. 可知是北京。"
      },
      {
        type: "choice",
        question: "What is the motto of the 2022 Olympics?",
        options: ["One World, One Dream", "Faster, Higher, Stronger", "Together We Can", "Together for a Shared Future"],
        answer: 3,
        explain: "原文：the motto of the 2022 Olympics, \"Together for a Shared Future\". 可知 2022 年冬奥口号是“一起向未来”。"
      },
      {
        type: "choice",
        question: "What sport did Eric Moussambani compete in?",
        options: ["The 100-metre freestyle.", "Figure skating.", "Table tennis.", "The 400 metres."],
        answer: 0,
        explain: "原文：Eric swam in the 100-metre freestyle at the 2000 Sydney Olympics. 可知他参加 100 米自由泳。"
      },
      {
        type: "choice",
        question: "How did Eric improve his 100-metre time?",
        options: ["From 57 seconds to 1 minute 52 seconds.", "From 1 minute 52 seconds to under 57 seconds.", "From 13 metres to 50 metres.", "From 2000 to 2021."],
        answer: 1,
        explain: "原文：His time ... improved from 1 minute 52 seconds ... to under 57 seconds! 可知成绩从 1 分 52 秒提高到 57 秒以内。"
      },
      {
        type: "choice",
        question: "Who first came up with the idea of the Paralympics?",
        options: ["Natalia Partyka.", "Liu Cuiqing.", "Ludwig Guttmann.", "Xu Donglin."],
        answer: 2,
        explain: "原文：The original idea came from a doctor named Ludwig Guttmann 可知最初设想来自古特曼医生。"
      },
      {
        type: "choice",
        question: "What is the goal of the Paralympics?",
        options: ["To replace the Olympic Games.", "To make money for hospitals.", "To find new Olympic champions.", "To help those with disabilities improve their physical health and bring them joy and purpose."],
        answer: 3,
        explain: "原文：The Paralympics' goal has always been to help those with disabilities to improve their physical health and bring them joy and purpose. 可知残奥会目标是帮助残障人士并带来快乐与目标。"
      },
    ]
  },
  ];
  window.__registerBook('g9', UNITS);
})();
