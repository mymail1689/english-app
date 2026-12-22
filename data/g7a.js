(function(){
  var UNITS = [
  {
    id: "s1",
    title: "Starter Unit 1 Hello!",
    status: "ready",
    writing: {
      patterns: [
        { en: "Hello! My name is ___.", cn: "你好！我的名字是___。" },
        { en: "Hi! I'm ___. Nice to meet you.", cn: "嗨！我是___。很高兴认识你。" },
        { en: "I am ___ years old.", cn: "我今年___岁。" },
        { en: "This is my new friend, ___.", cn: "这是我的新朋友，___。" },
        { en: "Can you spell your name, please? It's ___.", cn: "你能拼一下你的名字吗？是___。" },
        { en: "You can call me ___.", cn: "你可以叫我___。" },
        { en: "I'm fine, thank you. And you, ___?", cn: "我很好，谢谢。你呢，___？" },
        { en: "Good morning, ___! Nice to see you again.", cn: "早上好，___！很高兴再次见到你。" }
      ],
      groupA: [
        {
          title: "A New Friend at School",
          text: "Hello! My name is Li Hua. I am twelve years old. Today is my first day at a new school, and I am a little nervous. In the morning, I meet a friendly boy at the school gate. He says, \"Hi! My name is Chen Jie. Nice to meet you.\" I say, \"Nice to meet you too, Chen Jie.\" Then he asks, \"How do you spell your name?\" I say, \"L-I, Li, H-U-A, Hua.\" Chen Jie smiles and says, \"That's easy to remember.\" He takes me to our classroom and says, \"This is my good friend, Wang Fang.\" Wang Fang waves and says, \"Hello, Li Hua! Welcome to our class.\" I feel happy and say, \"Thank you! I'm glad to meet you both.\" By lunchtime, I already have two new friends. I think this school is going to be great.",
          cn: "你好！我的名字是李华。我今年十二岁。今天是我在新学校的第一天，我有点紧张。早上，我在校门口遇到一个友好的男孩。他说：“嗨！我叫陈杰，很高兴认识你。”我说：“我也很高兴认识你，陈杰。”接着他问：“你的名字怎么拼？”我说：“L-I，李，H-U-A，华。”陈杰笑着说：“这个很好记。”他带我去教室，说：“这是我的好朋友王芳。”王芳挥挥手说：“你好，李华！欢迎来到我们班。”我很开心，说：“谢谢！很高兴认识你们俩。”到午饭时间，我已经交到了两个新朋友。我觉得这所学校会很棒。",
          html: "<p>Hello! My name is Li Hua. I am twelve years old. Today is my first day at a new school, and I am a little nervous.</p><p>In the morning, I meet a friendly boy at the school gate. He says, \"Hi! My name is Chen Jie. Nice to meet you.\" I say, \"Nice to meet you too, Chen Jie.\" <mark data-n=\"1\">Then he asks, \"How do you spell your name?\"</mark> I say, \"L-I, Li, H-U-A, Hua.\" Chen Jie smiles and says, \"That's easy to remember.\"</p><p>He takes me to our classroom and says, <mark data-n=\"2\">\"This is my good friend, Wang Fang.\"</mark> Wang Fang waves and says, \"Hello, Li Hua! Welcome to our class.\" <mark data-n=\"3\">I feel happy and say, \"Thank you! I'm glad to meet you both.\"</mark></p><p>By lunchtime, I already have two new friends. I think this school is going to be great.</p>",
          notes: [
            { n: 1, text: "用一般现在时描述动作并直接引用对话内容（间接转为直接引语的写法），使叙述更生动、更真实。" },
            { n: 2, text: "This is my good friend, ___. 是介绍他人的经典句型，可直接套用在自我介绍类作文中。" },
            { n: 3, text: "两个简单句用 and 连接，表达情绪和致谢，是初一写作中最常用、最安全的并列句结构。" }
          ]
        },
        {
          title: "Saying Hello to Peter",
          text: "Hi there! I'm Wang Fang, and I'm thirteen years old. This morning, a new student named Peter comes to our classroom. He looks shy, so I walk up to him and say, \"Hello! My name is Wang Fang. What's your name?\" He says, \"Hi, I'm Peter.\" I ask, \"Can you spell your name, please?\" He says, \"P-E-T-E-R, Peter.\" I say, \"Nice name! You can call me Fang.\" Peter smiles for the first time. Then our teacher comes in and says, \"Good morning, class!\" We all say, \"Good morning!\" After class, I ask Peter, \"How are you feeling now?\" He says, \"I'm fine, thank you. I feel much better.\" I am happy that a simple hello can make a new friend feel welcome. I hope Peter and I can be close friends this year.",
          cn: "嗨！我是王芳，今年十三岁。今天早上，一个叫彼得的新同学来到我们班。他看起来有点害羞，所以我走过去对他说：“你好！我叫王芳，你叫什么名字？”他说：“嗨，我是彼得。”我问：“你能拼一下你的名字吗？”他说：“P-E-T-E-R，彼得。”我说：“名字真好听！你可以叫我芳。”彼得第一次露出了笑容。接着老师走进来说：“同学们早上好！”我们都说：“老师早上好！”下课后，我问彼得：“你现在感觉怎么样？”他说：“我很好，谢谢，感觉好多了。”我很开心，一句简单的问候能让新朋友感到被欢迎。我希望彼得和我今年能成为好朋友。",
          html: "<p>Hi there! I'm Wang Fang, and I'm thirteen years old. This morning, a new student named Peter comes to our classroom. He looks shy, so I walk up to him and say, \"Hello! My name is Wang Fang. What's your name?\" He says, \"Hi, I'm Peter.\"</p><p><mark data-n=\"1\">I ask, \"Can you spell your name, please?\"</mark> He says, \"P-E-T-E-R, Peter.\" I say, \"Nice name! You can call me Fang.\" Peter smiles for the first time.</p><p>Then our teacher comes in and says, \"Good morning, class!\" We all say, \"Good morning!\" <mark data-n=\"2\">After class, I ask Peter, \"How are you feeling now?\"</mark> He says, \"I'm fine, thank you. I feel much better.\"</p><p><mark data-n=\"3\">I am happy that a simple hello can make a new friend feel welcome.</mark> I hope Peter and I can be close friends this year.</p>",
          notes: [
            { n: 1, text: "Can you ...? 句型表示礼貌请求，比直接命令更有礼貌，适合用在与新朋友的对话中。" },
            { n: 2, text: "用 After class 作时间状语开头，交代动作发生的时间顺序，使记叙更有条理。" },
            { n: 3, text: "that 引导宾语从句，表达自己的感受和看法，是提升句子层次的常用写法。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My First Week at School",
          en: "Hello! My name is Chen Jie. I am twelve years old. I am a student at No. 1 Middle School. This is my first week here, and I am meeting many new classmates every day. Yesterday, I met a boy named Tony. He said, \"Hi! Nice to meet you.\" I said, \"Nice to meet you too.\" Then he asked me how to spell my name, and I told him C-H-E-N, Chen, J-I-E, Jie. He told me his name too, and we talked about our hobbies and our families. We both laughed a lot and became friends very quickly. I think saying hello with a smile is the easiest way to make new friends at a new school.",
          cn: "你好！我叫陈杰，今年十二岁。我是一中的学生。这是我来这里的第一周，我每天都在认识许多新同学。昨天，我认识了一个叫托尼的男孩。他说：“嗨！很高兴认识你。”我说：“我也很高兴认识你。”接着他问我名字怎么拼，我告诉他C-H-E-N，陈，J-I-E，杰。他也告诉了我他的名字，我们聊了彼此的爱好和家人。我们俩都笑了很多次，很快就成了朋友。我觉得带着微笑说你好，是在新学校交新朋友最简单的方法。"
        },
        {
          title: "Say Hello First!",
          en: "Hi! I'm Helen. I'm thirteen years old, and I study in Class Two at a new middle school. Every morning, I say, \"Good morning!\" to my classmates and teachers, and most of them say it back with a smile. On my first day, Yaming said, \"Hi, Helen. How are you?\" I said, \"I'm fine, thank you. And you?\" He said, \"I'm great, thanks!\" Then we talked about our favourite subjects and sports, and soon we became best friends. Now I always remind new students, \"Don't be shy. Just say hello first, and you will make a friend in no time!\"",
          cn: "嗨！我是海伦。我十三岁，在一所新中学的二班学习。每天早上，我都会对同学和老师说：“早上好！”他们中大多数人也会微笑着回应我。在我第一天来的时候，亚明说：“嗨，海伦，你好吗？”我说：“我很好，谢谢，你呢？”他说：“我很好，谢谢！”接着我们聊了各自最喜欢的科目和运动，很快就成了最好的朋友。现在我总是提醒新同学：“别害羞，先打个招呼，你很快就会交到朋友！”"
        }
      ]
    },
    vocab: [
      { word: "morning", pos: "n.", phonetic: "/ˈmɔːnɪŋ/", meaning: "早晨；上午", example: "Teng Fei: Good morning.", exampleCn: "早上好。" },
      { word: "name", pos: "n.", phonetic: "/neɪm/", meaning: "名字", example: "Teng Fei: May I have your name?", exampleCn: "请问你叫什么名字？" },
      { word: "spell", pos: "v.", phonetic: "/spɛl/", meaning: "拼写", example: "Teng Fei: How do you spell your name?", exampleCn: "你的名字怎么拼写？" },
      { word: "call", pos: "v.", phonetic: "/kɔːɫ/", meaning: "叫；称呼", example: "Emma: You can call me Emma.", exampleCn: "你可以叫我埃玛。" },
      { word: "meet", pos: "v.", phonetic: "/miːt/", meaning: "遇见；见到", example: "Teng Fei: Nice to meet you, Emma.", exampleCn: "很高兴见到你，埃玛。" },
      { word: "nice", pos: "adj.", phonetic: "/naɪs/", meaning: "令人愉快的；友好的", example: "Teng Fei: Nice to meet you, Emma.", exampleCn: "很高兴见到你，埃玛。" },
      { word: "may", pos: "modal v.", phonetic: "/meɪ/", meaning: "可以（用于礼貌请求）", example: "Teng Fei: May I have your name?", exampleCn: "请问你叫什么名字？" },
      { word: "too", pos: "adv.", phonetic: "/tuː/", meaning: "也", example: "Emma: Nice to meet you too, Teng Fei.", exampleCn: "我也很高兴见到你，滕飞。" },
      { word: "hello", pos: "int.", phonetic: "/həˈləʊ/", meaning: "你好", example: "Helen: Hello, Wang Yaming!", exampleCn: "你好，王亚明！" },
      { word: "hi", pos: "int.", phonetic: "/haɪ/", meaning: "嗨；你好（更随意）", example: "Yaming: Hi, Helen.", exampleCn: "嗨，海伦。" },
      { word: "fine", pos: "adj.", phonetic: "/fæːn/", meaning: "好的；健康的", example: "Yaming: I'm fine, thank you.", exampleCn: "我很好，谢谢。" },
      { word: "great", pos: "adj.", phonetic: "/ɡɹeɪt/", meaning: "很好的；很棒的", example: "Helen: I'm great, thanks.", exampleCn: "我很好，谢谢。" },
      { word: "thanks", pos: "int.", phonetic: "/θæŋks/", meaning: "谢谢（口语）", example: "Helen: I'm great, thanks.", exampleCn: "我很好，谢谢。" },
      { word: "bell", pos: "n.", phonetic: "/bɛl/", meaning: "铃；铃声", example: "Yaming: Oh, that's the bell.", exampleCn: "哦，铃响了。" },
      { word: "class", pos: "n.", phonetic: "/klas/", meaning: "课；班级", example: "Yaming: Let's go to class.", exampleCn: "我们去上课吧。" },
      { word: "goodbye", pos: "int.", phonetic: "/ɡədˈbaɪ/", meaning: "再见", example: "Helen: Goodbye!", exampleCn: "再见！" },
      { word: "bye", pos: "int.", phonetic: "/baɪ/", meaning: "再见（口语）", example: "Yaming: Bye!", exampleCn: "拜拜！" },
    ],
    sentences: [
      { en: "Teng Fei: Good morning.", cn: "早上好。" },
      { en: "Teng Fei: May I have your name?", cn: "请问你叫什么名字？" },
      { en: "Emma: Good morning.", cn: "早上好。" },
      { en: "Emma: My name is Emma Miller.", cn: "我叫埃玛·米勒。" },
      { en: "Teng Fei: How do you spell your name?", cn: "你的名字怎么拼写？" },
      { en: "Emma: E-M-M-A, Emma.", cn: "E-M-M-A，埃玛。" },
      { en: "Emma: M-I-L-L-E-R, Miller.", cn: "M-I-L-L-E-R，米勒。" },
      { en: "Emma: You can call me Emma.", cn: "你可以叫我埃玛。" },
      { en: "Teng Fei: Nice to meet you, Emma.", cn: "很高兴见到你，埃玛。" },
      { en: "Teng Fei: My name is Teng Fei.", cn: "我叫滕飞。" },
      { en: "Emma: Nice to meet you too, Teng Fei.", cn: "我也很高兴见到你，滕飞。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Hello!</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Good morning.</b><br>早晨到中午之间的问候语；回答时说 Good morning. 即可。</li>
          <li><b>May I have your name?</b><br>May I...? 是礼貌的请求句式，后接动词原形；比直接问名字更委婉。</li>
          <li><b>My name is Emma Miller.</b><br>My name is + 姓名，用于介绍自己的全名；my 是形容词性物主代词。</li>
          <li><b>How do you spell your name?</b><br>特殊疑问句：How + do + 主语 + 动词原形? 用来询问方式；spell 意为“拼写”。</li>
          <li><b>E-M-M-A, Emma.</b><br>拼写单词时字母大写，字母之间用连字符“-”，再读出完整单词。</li>
          <li><b>You can call me Emma.</b><br>call sb. + 名字 表示“叫某人……”；can 后接动词原形。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Nice to meet you, Emma.</b><br>Nice to meet you. 是初次见面的礼貌用语；nice 表示“令人愉快的”。</li>
          <li><b>My name is Teng Fei.</b><br>介绍自己名字的常用句式；中文姓名在英语中用拼音书写。</li>
          <li><b>Nice to meet you too, Teng Fei.</b><br>回答 Nice to meet you. 时用 Nice to meet you too.；too 表示“也”，放在句末。</li>
          <li><b>Good morning. My name is Emma Miller.</b><br>先问候、再介绍名字，是初次见面时常见的开场方式。</li>
          <li><b>Hello, Wang Yaming!</b><br>Hello! 是最常用的问候语，后面可以加上对方的名字。</li>
          <li><b>How are you?</b><br>How are you? 询问对方的近况；回答常用 I'm fine, thank you. 或 I'm great, thanks.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Hi, Helen.</b><br>Hi! 比 Hello! 更随意，多用于熟人或朋友之间。</li>
          <li><b>I'm fine, thank you.</b><br>I'm = I am；fine 表示身体或状态好；thank you 表示感谢。</li>
          <li><b>And you?</b><br>And you? 是省略句，完整意思是 And how are you?，用来反问对方的情况。</li>
          <li><b>I'm great, thanks.</b><br>great 表示“很好、很棒”，语气比 fine 更积极；thanks 是 thank you 的口语形式。</li>
          <li><b>Oh, that's the bell.</b><br>that's = that is；the bell 指上课铃声，that 指铃声。</li>
          <li><b>Let's go to class.</b><br>Let's + 动词原形，表示建议；go to class 表示“去上课”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Goodbye!</b><br>Goodbye! 是较正式的道别语，用于分别时。</li>
          <li><b>Bye!</b><br>Bye! 是 Goodbye! 的口语形式，更随意，多用于熟人之间。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>good morning 早上好</li>
          <li>May I ...? 我可以……吗？</li>
          <li>have your name 知道你的名字</li>
          <li>my name is ... 我叫……</li>
          <li>spell your name 拼写你的名字</li>
          <li>call me Emma 叫我埃玛</li>
          <li>call sb. ... 称呼某人为……</li>
          <li>nice to meet you 很高兴见到你</li>
          <li>nice to meet you too 我也很高兴见到你</li>
          <li>How do you spell ...? ……怎么拼写？</li>
          <li>How are you? 你好吗</li>
          <li>I'm fine, thank you. 我很好，谢谢你</li>
          <li>And you? 你呢</li>
          <li>I'm great, thanks. 我很好，谢谢</li>
          <li>that's the bell 铃响了</li>
          <li>go to class 去上课</li>
          <li>let's go 我们走吧</li>
          <li>say hello 问好</li>
          <li>say goodbye 道别</li>
          <li>thank you 谢谢你</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Hello! · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section B 1b · Conversation 1: Greeting and Spelling Names",
          sentences: [
            { en: "Teng Fei: Good morning.", cn: "早上好。" },
            { en: "Teng Fei: May I have your name?", cn: "请问你叫什么名字？" },
            { en: "Emma: Good morning.", cn: "早上好。" },
            { en: "Emma: My name is Emma Miller.", cn: "我叫埃玛·米勒。" },
            { en: "Teng Fei: How do you spell your name?", cn: "你的名字怎么拼写？" },
            { en: "Emma: E-M-M-A, Emma.", cn: "E-M-M-A，埃玛。" },
            { en: "Emma: M-I-L-L-E-R, Miller.", cn: "M-I-L-L-E-R，米勒。" },
            { en: "Emma: You can call me Emma.", cn: "你可以叫我埃玛。" },
            { en: "Teng Fei: Nice to meet you, Emma.", cn: "很高兴见到你，埃玛。" },
            { en: "Teng Fei: My name is Teng Fei.", cn: "我叫滕飞。" },
            { en: "Emma: Nice to meet you too, Teng Fei.", cn: "我也很高兴见到你，滕飞。" },
          ]
        },
        {
          heading: "Section B 1b · Conversation 2: Greeting and Saying Goodbye",
          sentences: [
            { en: "Helen: Hello, Wang Yaming!", cn: "你好，王亚明！" },
            { en: "Helen: How are you?", cn: "你好吗？" },
            { en: "Yaming: Hi, Helen.", cn: "嗨，海伦。" },
            { en: "Yaming: I'm fine, thank you.", cn: "我很好，谢谢。" },
            { en: "Yaming: And you?", cn: "你呢？" },
            { en: "Helen: I'm great, thanks.", cn: "我很好，谢谢。" },
            { en: "Yaming: Oh, that's the bell.", cn: "哦，铃响了。" },
            { en: "Yaming: Let's go to class.", cn: "我们去上课吧。" },
            { en: "Helen: Goodbye!", cn: "再见！" },
            { en: "Yaming: Bye!", cn: "拜拜！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Teng Fei want to know when he says \"May I have your name?\"?",
        options: ["Emma's age.", "Emma's name.", "Emma's class.", "Emma's phone number."],
        answer: 1,
        explain: "原文：Teng Fei: Good morning. May I have your name? 可知腾飞想礼貌地问埃玛的名字。"
      },
      {
        type: "choice",
        question: "How does Emma spell her first name?",
        options: ["E-M-M-A.", "E-M-A.", "A-M-M-E.", "E-M-M-E."],
        answer: 0,
        explain: "原文：Emma: E-M-M-A, Emma. 可知埃玛的名字 Emma 拼作 E-M-M-A。"
      },
      {
        type: "choice",
        question: "What does Emma say Teng Fei can call her?",
        options: ["Miss Miller.", "Emma Miller.", "Emma.", "Emma Brown."],
        answer: 2,
        explain: "原文：You can call me Emma. 可知埃玛让腾飞直接叫她 Emma。"
      },
      {
        type: "choice",
        question: "What does Teng Fei say after learning Emma's name?",
        options: ["\"Goodbye, Emma.\"", "\"How are you, Emma?\"", "\"How do you spell your name?\"", "\"Nice to meet you, Emma.\""],
        answer: 3,
        explain: "原文：Teng Fei: Nice to meet you, Emma. My name is Teng Fei. 可知腾飞说“很高兴见到你，埃玛”。"
      },
      {
        type: "choice",
        question: "How does Helen greet Wang Yaming?",
        options: ["\"Good morning.\"", "\"Hello, Wang Yaming!\"", "\"Goodbye, Wang Yaming!\"", "\"Nice to meet you.\""],
        answer: 1,
        explain: "原文：Helen: Hello, Wang Yaming! How are you? 可知海伦用 Hello 向王亚明问好。"
      },
      {
        type: "choice",
        question: "How is Yaming?",
        options: ["He is great.", "He is tired.", "He is not fine.", "He is fine, thank you."],
        answer: 3,
        explain: "原文：Yaming: Hi, Helen. I'm fine, thank you. 可知王亚明说自己很好，并谢谢海伦。"
      },
      {
        type: "choice",
        question: "What does Helen say when Yaming asks \"And you?\"?",
        options: ["\"I'm great, thanks.\"", "\"I'm fine, thank you.\"", "\"Nice to meet you.\"", "\"Goodbye!\""],
        answer: 0,
        explain: "原文：Yaming: And you? Helen: I'm great, thanks. 可知海伦回答自己很好，并谢谢王亚明。"
      },
      {
        type: "choice",
        question: "Why do Helen and Yaming say goodbye?",
        options: ["Because it is lunch time.", "Because Helen wants to go home.", "Because the bell rings and they go to class.", "Because Yaming is late for a club."],
        answer: 2,
        explain: "原文：Yaming: Oh, that's the bell. Let's go to class. Helen: Goodbye! Yaming: Bye! 可知铃响了，他们要去上课，所以互相道别。"
      },
    ]
  },
  {
    id: "s2",
    title: "Starter Unit 2 Keep Tidy!",
    status: "ready",
    writing: {
      patterns: [
        { en: "Look at my ___. It's ___ (colour).", cn: "看我的___。它是___色的。" },
        { en: "Where is my ___? Is it on the ___?", cn: "我的___在哪里？它在___上面吗？" },
        { en: "Please keep your room tidy and put your ___ away.", cn: "请保持房间整洁，把你的___收好。" },
        { en: "My ___ is red, and my ___ is blue.", cn: "我的___是红色的，我的___是蓝色的。" },
        { en: "I can't find my ___. Can you help me look for it?", cn: "我找不到我的___了。你能帮我找找吗？" },
        { en: "Every evening, I put my things in the right place.", cn: "每天晚上，我都把东西放在正确的位置。" },
        { en: "A tidy room makes me feel happy and relaxed.", cn: "整洁的房间让我感到开心和放松。" },
        { en: "From now on, I will keep my things in good order.", cn: "从现在起，我会把我的东西整理得井井有条。" }
      ],
      groupA: [
        {
          title: "How I Learned to Keep My Room Tidy",
          text: "Last Sunday, my room was very messy. My books, my pens, and my bags were everywhere. I could not find my green schoolbag, and I was late for school. My mother said, \"Please keep your room tidy.\" I felt a little sad, so I decided to make a change. First, I put my black pens and my blue ruler into a small box. Then I put my red notebook and my yellow schoolbag on the shelf. Next, I put my white shoes under the bed in a neat row. It took me thirty minutes, but my room looked much better after that. Now every evening before I go to bed, I spend five minutes putting things back in the right place. My mother says my room is tidy now, and I feel proud of myself. I never lose my things anymore, and I am never late for school again.",
          cn: "上周日，我的房间非常乱。我的书、笔和书包到处都是。我找不到我的绿色书包，上学迟到了。妈妈说：“请把房间整理整洁。”我感到有点难过，于是决定做出改变。首先，我把黑色的笔和蓝色的尺子放进一个小盒子里。然后我把红色笔记本和黄色书包放在架子上。接着，我把白色的鞋子整齐地放在床底下排成一排。虽然花了三十分钟，但之后我的房间看起来好多了。现在每天晚上睡觉前，我都会花五分钟把东西放回原处。妈妈说我的房间现在整洁了，我为自己感到骄傲。我再也不会丢东西了，也再也没有上学迟到过。",
          html: "<p>Last Sunday, my room was very messy. My books, my pens, and my bags were everywhere. I could not find my green schoolbag, and I was late for school. My mother said, \"Please keep your room tidy.\" I felt a little sad, so I decided to make a change.</p><p>First, I put my black pens and my blue ruler into a small box. Then I put my red notebook and my yellow schoolbag on the shelf. <mark data-n=\"1\">Next, I put my white shoes under the bed in a neat row.</mark> It took me thirty minutes, but my room looked much better after that.</p><p><mark data-n=\"2\">Now every evening before I go to bed, I spend five minutes putting things back in the right place.</mark> My mother says my room is tidy now, and I feel proud of myself.</p><p><mark data-n=\"3\">I never lose my things anymore, and I am never late for school again.</mark></p>",
          notes: [
            { n: 1, text: "用 next 连接动作顺序，把整理房间的几个步骤有条理地呈现，是说明文常用的衔接词。" },
            { n: 2, text: "before 引导时间状语从句，说明动作发生的具体时间点，句子更完整、更具体。" },
            { n: 3, text: "两个由 and 连接的否定句并列，强调改变带来的两个好结果，结构工整。" }
          ]
        },
        {
          title: "A Plan for My Tidy Desk",
          text: "My desk used to be a big problem for me. There were orange pencils, a purple eraser, and many pieces of paper all mixed together on it. One day, I could not find my black pen before an English test, and I felt very worried. After that day, I made a simple plan to keep my desk tidy. Every morning, I put my pens and pencils in a small box on the left side of the desk. I put my books in a pile on the right side, from big to small. I also clean my desk every Friday afternoon after class. With this plan, I can always find my things quickly, and I never worry about being late again. My classmates often say that my desk looks the neatest in the whole class, and I am always happy to hear that.",
          cn: "我的书桌以前一直是个大问题。上面混着橙色的铅笔、紫色的橡皮和许多张纸。有一天，英语考试前我找不到我的黑色钢笔，感到非常担心。那天以后，我制定了一个简单的计划来保持书桌整洁。每天早上，我把钢笔和铅笔放进书桌左边的一个小盒子里。我把书从大到小摞在右边。我还会在每周五放学后打扫一次书桌。有了这个计划，我总能很快找到东西，再也不用担心迟到了。同学们常说我的书桌是全班最整洁的，听到这话我总是很开心。",
          html: "<p>My desk used to be a big problem for me. There were orange pencils, a purple eraser, and many pieces of paper all mixed together on it. One day, I could not find my black pen before an English test, and I felt very worried.</p><p>After that day, I made a simple plan to keep my desk tidy. <mark data-n=\"1\">Every morning, I put my pens and pencils in a small box on the left side of the desk.</mark> I put my books in a pile on the right side, from big to small. I also clean my desk every Friday afternoon after class.</p><p><mark data-n=\"2\">With this plan, I can always find my things quickly, and I never worry about being late again.</mark> <mark data-n=\"3\">My classmates often say that my desk looks the neatest in the whole class, and I am always happy to hear that.</mark></p>",
          notes: [
            { n: 1, text: "every morning + 动作，表示习惯性动作，用一般现在时，体现规律的整理习惯。" },
            { n: 2, text: "with this plan 作状语开头，说明方法带来的结果；用 and 连接两个结果句，层次清楚。" },
            { n: 3, text: "that 引导宾语从句，转述同学的评价，使表达更客观、更有说服力。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My Tidy School Bag",
          en: "My name is Wu Jun, and I want to tell you how I keep my school bag tidy. In my bag, I have a blue pencil case, a green notebook, a black water bottle, and a small bag for my gym clothes. Every evening, I check my bag and take out things I do not need for tomorrow. Then I put in my homework and my books for the next day, and I check my timetable to make sure I do not forget anything important. I always put my pencil case in the front pocket, so I can find my pens quickly in class. This small habit saves me a lot of time every morning and helps me feel ready for school.",
          cn: "我叫吴军，我想告诉你我是怎么保持书包整洁的。我的书包里有一个蓝色铅笔盒、一个绿色笔记本、一个黑色水壶，还有一个装体育服的小袋子。每天晚上，我都会检查书包，把明天不需要的东西拿出来，然后放进第二天要用的作业和书本，并且检查课程表，确保没有忘记任何重要的东西。我总是把铅笔盒放在前面的口袋里，这样我在课堂上就能很快找到我的笔。这个小习惯每天早上都能帮我节省很多时间，也让我感觉为上学做好了准备。"
        },
        {
          title: "A Tidy Classroom for Everyone",
          en: "I am Lily. My classroom used to be very untidy after lunch, with desks, chairs, and rubbish everywhere. Our teacher asked us to keep the classroom tidy, so our class made some simple rules together. We put our chairs under the desks after class, and we put rubbish in the grey bin by the door. We also take turns to clean the blackboard and water the plants every day. Boys and girls both help with the work, so no one feels tired, and our teacher is very pleased with us. Now our classroom always looks neat and comfortable, and everyone enjoys studying here every single day.",
          cn: "我是莉莉。我们的教室以前午饭后总是很乱，桌子、椅子和垃圾到处都是。老师要求我们保持教室整洁，于是我们班一起制定了一些简单的规则。下课后，我们把椅子放回桌子下面，把垃圾放进门边的灰色垃圾桶。我们还每天轮流擦黑板和给植物浇水。男生女生都一起帮忙，所以没有人觉得累，老师也对我们感到非常满意。现在我们的教室总是看起来整洁舒适，大家每天都喜欢在这里学习。"
        }
      ]
    },
    vocab: [
      { word: "cap", pos: "n.", phonetic: "/kæp/", meaning: "帽子（便帽）", example: "Ella: Mum, I can't find my new cap.", exampleCn: "妈妈，我找不到我的新帽子了。" },
      { word: "find", pos: "v.", phonetic: "/faɪnd/", meaning: "找到；发现", example: "Ella: Mum, I can't find my new cap.", exampleCn: "妈妈，我找不到我的新帽子了。" },
      { word: "new", pos: "adj.", phonetic: "/njʉː/", meaning: "新的", example: "Ella: Mum, I can't find my new cap.", exampleCn: "妈妈，我找不到我的新帽子了。" },
      { word: "colour", pos: "n.", phonetic: "/ˈkʌlər/", meaning: "颜色", example: "Mum: What colour is it?", exampleCn: "它是什么颜色的？" },
      { word: "red", pos: "adj./n.", phonetic: "/ɹɛd/", meaning: "红色的；红色", example: "Ella: It's red.", exampleCn: "它是红色的。" },
      { word: "schoolbag", pos: "n.", phonetic: "/ˈskuːlbæɡ/", meaning: "书包", example: "Mum: Is it in your schoolbag?", exampleCn: "它在你的书包里吗？" },
      { word: "desk", pos: "n.", phonetic: "/dɛsk/", meaning: "书桌", example: "Mum: It's under your desk.", exampleCn: "它在你的书桌下面。" },
      { word: "under", pos: "prep.", phonetic: "/ˈʊndə/", meaning: "在……下面", example: "Mum: It's under your desk.", exampleCn: "它在你的书桌下面。" },
      { word: "room", pos: "n.", phonetic: "/ɹuːm/", meaning: "房间", example: "Mum: You need to keep your room tidy.", exampleCn: "你需要保持你的房间整洁。" },
      { word: "tidy", pos: "adj.", phonetic: "/ˈtaɪdi/", meaning: "整洁的；井井有条的", example: "Mum: You need to keep your room tidy.", exampleCn: "你需要保持你的房间整洁。" },
      { word: "glasses", pos: "n.", phonetic: "/ˈɡlasɪz/", meaning: "眼镜", example: "Dad: I can't find my new glasses.", exampleCn: "我找不到我的新眼镜了。" },
      { word: "brown", pos: "adj./n.", phonetic: "/bɹaʊn/", meaning: "棕色的；棕色", example: "Dad: They're brown.", exampleCn: "它们是棕色的。" },
      { word: "see", pos: "v.", phonetic: "/siː/", meaning: "看见", example: "Dad: Do you see them, Emma?", exampleCn: "你看见它们了吗，艾玛？" },
      { word: "them", pos: "pron.", phonetic: "/ðʌm/", meaning: "它们（they 的宾格）", example: "Dad: Do you see them, Emma?", exampleCn: "你看见它们了吗，艾玛？" },
      { word: "wait", pos: "v.", phonetic: "/weɪt/", meaning: "等待", example: "Emma: Oh, wait a minute.", exampleCn: "哦，等一下。" },
      { word: "minute", pos: "n.", phonetic: "/ˈmɪnɪt/", meaning: "分钟；一会儿", example: "Emma: Oh, wait a minute.", exampleCn: "哦，等一下。" },
      { word: "on", pos: "prep.", phonetic: "/ɒn/", meaning: "在……上面", example: "Emma: Dad, they're on your head!", exampleCn: "爸爸，它们在你的头上！" },
      { word: "head", pos: "n.", phonetic: "/hɛd/", meaning: "头", example: "Emma: Dad, they're on your head!", exampleCn: "爸爸，它们在你的头上！" },
      { word: "welcome", pos: "adj.", phonetic: "/ˈwɛlkəm/", meaning: "受欢迎的（You're welcome. 不客气）", example: "Emma: You're welcome.", exampleCn: "不客气。" },
      { word: "wake", pos: "v.", phonetic: "/ˈweɪk/", meaning: "醒来；叫醒（wake up）", example: "Wake up, little Kate!", exampleCn: "醒醒，小凯特！" },
      { word: "late", pos: "adj./adv.", phonetic: "/leɪt/", meaning: "晚的；晚地", example: "Don't get up too late!", exampleCn: "别起得太晚！" },
      { word: "weather", pos: "n.", phonetic: "/ˈwɛðə/", meaning: "天气", example: "The weather is fine,", exampleCn: "天气很好，" },
      { word: "fine", pos: "adj.", phonetic: "/fæːn/", meaning: "好的；晴朗的", example: "The weather is fine,", exampleCn: "天气很好，" },
      { word: "meet", pos: "v.", phonetic: "/miːt/", meaning: "遇见；见面", example: "So meet me at nine.", exampleCn: "所以九点来见我。" },
      { word: "nine", pos: "num.", phonetic: "/naɪn/", meaning: "九", example: "So meet me at nine.", exampleCn: "所以九点来见我。" },
      { word: "fly", pos: "v.", phonetic: "/flaɪ/", meaning: "放飞；飞", example: "We can fly my kite,", exampleCn: "我们可以放我的风筝，" },
      { word: "kite", pos: "n.", phonetic: "/kaɪt/", meaning: "风筝", example: "We can fly my kite,", exampleCn: "我们可以放我的风筝，" },
      { word: "ride", pos: "v.", phonetic: "/ɹaɪd/", meaning: "骑（车、马等）", example: "And ride my cute bike.", exampleCn: "还可以骑我可爱的自行车。" },
      { word: "cute", pos: "adj.", phonetic: "/kjuːt/", meaning: "可爱的", example: "And ride my cute bike.", exampleCn: "还可以骑我可爱的自行车。" },
    ],
    sentences: [
      { en: "Ella: Mum, I can't find my new cap.", cn: "妈妈，我找不到我的新帽子了。" },
      { en: "Mum: Your new cap?", cn: "你的新帽子？" },
      { en: "Mum: What colour is it?", cn: "它是什么颜色的？" },
      { en: "Ella: It's red.", cn: "它是红色的。" },
      { en: "Mum: Is it in your schoolbag?", cn: "它在你的书包里吗？" },
      { en: "Ella: No, it isn't.", cn: "不，它不在。" },
      { en: "Mum: Oh, here it is.", cn: "哦，它在这儿。" },
      { en: "Mum: It's under your desk.", cn: "它在你的书桌下面。" },
      { en: "Mum: You need to keep your room tidy.", cn: "你需要保持你的房间整洁。" },
      { en: "Ella: OK.", cn: "好的。" },
      { en: "Ella: Sorry, Mum.", cn: "对不起，妈妈。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Keep Tidy!</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Mum, I can't find my new cap.</b><br>can't = cannot；can 是情态动词，后接动词原形 find。</li>
          <li><b>Your new cap?</b><br>口语中的省略问句，重复关键词并读升调，表示追问。</li>
          <li><b>What colour is it?</b><br>What colour is + 单数主语? 询问颜色；it 指代前文的 cap。</li>
          <li><b>It's red.</b><br>It's = It is；颜色形容词作表语。</li>
          <li><b>Is it in your schoolbag?</b><br>Is + 主语 + 方位短语? 一般疑问句，询问位置。</li>
          <li><b>No, it isn't.</b><br>否定简答；isn't = is not。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Oh, here it is.</b><br>Here it is. 是倒装句，表示“找到了”；主语是代词时用 here it is。</li>
          <li><b>It's under your desk.</b><br>under 是方位介词，表示“在……下面”。</li>
          <li><b>You need to keep your room tidy.</b><br>need to do sth. 需要做某事；keep sth. + 形容词表示“保持……的状态”。</li>
          <li><b>Sorry, Mum.</b><br>道歉用语 Sorry；称呼语 Mum 置于句末，前面用逗号。</li>
          <li><b>I can't find my new glasses.</b><br>glasses 作“眼镜”讲时用复数；can't = cannot。</li>
          <li><b>Do you see them, Emma?</b><br>Do + 主语 + 动词原形? 一般疑问句；them 是宾格代词，指代 glasses。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>What colour are they, Dad?</b><br>What colour are + 复数主语? 询问颜色；称呼语 Dad 放句末。</li>
          <li><b>They're brown.</b><br>They're = They are；颜色形容词作表语。</li>
          <li><b>No, I don't see them …</b><br>否定简答用 don't；省略号表示停顿。</li>
          <li><b>Oh, wait a minute.</b><br>祈使句 Wait a minute. 表示“等一下”。</li>
          <li><b>Now I see them!</b><br>一般现在时表示说话时的状态；Now 放在句首强调。</li>
          <li><b>Dad, they're on your head!</b><br>on 表示位置；your head 作介词宾语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Oh, thank you, Emma!</b><br>Thank you. 是感谢用语。</li>
          <li><b>You're welcome.</b><br>You're welcome. 是回答感谢的固定用语。</li>
          <li><b>Wake up, little Kate!</b><br>祈使句以动词原形开头；称呼语 little Kate 放句末。</li>
          <li><b>Don't get up too late!</b><br>否定祈使句：Don't + 动词原形；too 修饰 late。</li>
          <li><b>The weather is fine,</b><br>主系表结构；weather 是不可数名词。</li>
          <li><b>So meet me at nine.</b><br>祈使句；at + 钟点表示时间；me 是宾格。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>We can fly my kite,</b><br>can 是情态动词，后接动词原形。</li>
          <li><b>And ride my cute bike.</b><br>and 连接两个并列的动作；ride + 交通工具。</li>
          <li><b>So don't say no.</b><br>否定祈使句；say no 表示“说不”。</li>
          <li><b>Come on, let's go!</b><br>Come on 是口语短语；Let's + 动词原形表示建议。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>find my new cap 找到我的新帽子</li>
          <li>what colour 什么颜色</li>
          <li>in your schoolbag 在你的书包里</li>
          <li>here it is 它在这儿；找到了</li>
          <li>under your desk 在你的书桌下面</li>
          <li>keep your room tidy 保持房间整洁</li>
          <li>need to do sth. 需要做某事</li>
          <li>your new cap 你的新帽子</li>
          <li>I can't find ... 我找不到……</li>
          <li>Sorry, Mum. 对不起，妈妈。</li>
          <li>find my new glasses 找到我的新眼镜</li>
          <li>do you see them 你看见它们了吗</li>
          <li>what colour are they 它们是什么颜色</li>
          <li>wait a minute 等一下</li>
          <li>on your head 在你的头上</li>
          <li>thank you 谢谢你</li>
          <li>you're welcome 不客气</li>
          <li>a pair of glasses 一副眼镜</li>
          <li>see them 看见它们</li>
          <li>I can't find ... 我找不到……</li>
          <li>wake up 醒来；叫醒</li>
          <li>get up 起床</li>
          <li>too late 太晚</li>
          <li>the weather is fine 天气很好</li>
          <li>meet me at nine 九点来见我</li>
          <li>fly my kite 放我的风筝</li>
          <li>ride my cute bike 骑我可爱的自行车</li>
          <li>come on 来吧；加油</li>
          <li>let's go 我们走吧</li>
          <li>say no 说不</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Keep Tidy! · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section B 1b · Conversation 1: Ella's New Cap",
          sentences: [
            { en: "Ella: Mum, I can't find my new cap.", cn: "妈妈，我找不到我的新帽子了。" },
            { en: "Mum: Your new cap?", cn: "你的新帽子？" },
            { en: "Mum: What colour is it?", cn: "它是什么颜色的？" },
            { en: "Ella: It's red.", cn: "它是红色的。" },
            { en: "Mum: Is it in your schoolbag?", cn: "它在你的书包里吗？" },
            { en: "Ella: No, it isn't.", cn: "不，它不在。" },
            { en: "Mum: Oh, here it is.", cn: "哦，它在这儿。" },
            { en: "Mum: It's under your desk.", cn: "它在你的书桌下面。" },
            { en: "Mum: You need to keep your room tidy.", cn: "你需要保持你的房间整洁。" },
            { en: "Ella: OK.", cn: "好的。" },
            { en: "Ella: Sorry, Mum.", cn: "对不起，妈妈。" },
          ]
        },
        {
          heading: "Section B 1b · Conversation 2: Dad's Glasses",
          sentences: [
            { en: "Dad: I can't find my new glasses.", cn: "我找不到我的新眼镜了。" },
            { en: "Dad: Do you see them, Emma?", cn: "你看见它们了吗，艾玛？" },
            { en: "Emma: What colour are they, Dad?", cn: "爸爸，它们是什么颜色的？" },
            { en: "Dad: They're brown.", cn: "它们是棕色的。" },
            { en: "Emma: No, I don't see them …", cn: "没有，我没看见它们……" },
            { en: "Emma: Oh, wait a minute.", cn: "哦，等一下。" },
            { en: "Emma: Now I see them!", cn: "现在我看见它们了！" },
            { en: "Emma: Dad, they're on your head!", cn: "爸爸，它们在你的头上！" },
            { en: "Dad: Oh, thank you, Emma!", cn: "哦，谢谢你，艾玛！" },
            { en: "Emma: You're welcome.", cn: "不客气。" },
          ]
        },
        {
          heading: "Pronunciation · Chant: Wake up, little Kate!",
          sentences: [
            { en: "Wake up, little Kate!", cn: "醒醒，小凯特！" },
            { en: "Don't get up too late!", cn: "别起得太晚！" },
            { en: "The weather is fine,", cn: "天气很好，" },
            { en: "So meet me at nine.", cn: "所以九点来见我。" },
            { en: "We can fly my kite,", cn: "我们可以放我的风筝，" },
            { en: "And ride my cute bike.", cn: "还可以骑我可爱的自行车。" },
            { en: "So don't say no.", cn: "所以别说“不”。" },
            { en: "Come on, let's go!", cn: "来吧，我们走吧！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What colour is Ella's new cap?",
        options: ["Red.", "Brown.", "Blue.", "Yellow."],
        answer: 0,
        explain: "原文：What colour is it? — It's red. 可知埃拉的新帽子是红色的。"
      },
      {
        type: "choice",
        question: "Where is Ella's cap?",
        options: ["In her schoolbag.", "Under her desk.", "On her chair.", "On her head."],
        answer: 1,
        explain: "原文：It's under your desk. 可知帽子在埃拉的书桌下面。"
      },
      {
        type: "choice",
        question: "What does Mum tell Ella to do?",
        options: ["Find her glasses.", "Say sorry to Dad.", "Keep her room tidy.", "Get up early."],
        answer: 2,
        explain: "原文：You need to keep your room tidy. 可知妈妈让埃拉保持房间整洁。"
      },
      {
        type: "choice",
        question: "What colour are Dad's new glasses?",
        options: ["Red.", "Blue.", "Green.", "Brown."],
        answer: 3,
        explain: "原文：What colour are they, Dad? — They're brown. 可知爸爸的新眼镜是棕色的。"
      },
      {
        type: "choice",
        question: "Where are Dad's glasses?",
        options: ["On his head.", "On his desk.", "In his schoolbag.", "Under his chair."],
        answer: 0,
        explain: "原文：Dad, they're on your head! 可知眼镜就在爸爸的头上。"
      },
      {
        type: "choice",
        question: "What does Emma say at the end of Conversation 2?",
        options: ["Sorry.", "You're welcome.", "OK.", "Thank you."],
        answer: 1,
        explain: "原文：Dad: Oh, thank you, Emma! — Emma: You're welcome. 可知艾玛最后说“不客气”。"
      },
      {
        type: "choice",
        question: "What is the weather like in the chant?",
        options: ["Cold.", "Rainy.", "Fine.", "Windy."],
        answer: 2,
        explain: "原文：The weather is fine, 可知韵文中天气很好。"
      },
      {
        type: "choice",
        question: "What can they do in the chant?",
        options: ["Swim and run.", "Read and write.", "Sing and dance.", "Fly a kite and ride a bike."],
        answer: 3,
        explain: "原文：We can fly my kite, And ride my cute bike. 可知他们可以放风筝、骑自行车。"
      },
    ]
  },
  {
    id: "s3",
    title: "Starter Unit 3 Welcome!",
    status: "ready",
    writing: {
      patterns: [
        { en: "Welcome to our school, ___!", cn: "欢迎来到我们学校，___！" },
        { en: "There are ___ (number) students in our class.", cn: "我们班有___个学生。" },
        { en: "Can you count from A to Z? Yes, I can.", cn: "你能从A数到Z吗？是的，我能。" },
        { en: "My phone number is ___.", cn: "我的电话号码是___。" },
        { en: "Let me show you around our classroom.", cn: "让我带你参观一下我们的教室。" },
        { en: "We have ___ (number) windows and ___ (number) doors in our room.", cn: "我们教室有___扇窗户和___扇门。" },
        { en: "If you have any questions, please ask me.", cn: "如果你有任何问题，请问我。" },
        { en: "I am sure you will enjoy your time here.", cn: "我相信你会喜欢在这里的时光。" }
      ],
      groupA: [
        {
          title: "Welcoming Jim on His First Day",
          text: "Today a new student named Jim comes to our class. Our teacher says, \"Welcome to our school, Jim!\" and all of us clap for him. I am chosen to help Jim, so I say, \"Hello, Jim! Let me show you around our classroom.\" First, I count the seats for him: \"There are forty-five students in our class, so we have forty-five seats.\" Then I point to the shelf and say, \"We have twenty-six books here, from A to Z, like the alphabet.\" Jim laughs and says that is easy to remember. Next, I give him my phone number and say, \"If you have any questions, please call me.\" Jim says, \"Thank you so much! You are very kind.\" At the end of the day, Jim says he already feels at home in our class. I am happy that I can help a new friend feel welcome on his very first day. If every student gets a warm welcome like this, our school will always feel like a big, friendly family.",
          cn: "今天一个叫吉姆的新同学来到我们班。老师说：“欢迎来到我们学校，吉姆！”我们都为他鼓掌。我被选中去帮助吉姆，于是我说：“你好，吉姆！让我带你参观一下我们的教室。”首先，我为他数了数座位：“我们班有四十五个学生，所以我们有四十五个座位。”接着我指着书架说：“我们这里有二十六本书，从A到Z，就像字母表一样。”吉姆笑着说这很好记。然后，我把我的电话号码给他，说：“如果你有任何问题，请打电话给我。”吉姆说：“非常感谢！你真好。”一天结束时，吉姆说他已经感觉在我们班很自在了。我很开心能帮助一个新朋友在他的第一天就感到受欢迎。如果每个学生都能得到这样温暖的欢迎，我们的学校就会永远像一个温馨的大家庭。",
          html: "<p>Today a new student named Jim comes to our class. Our teacher says, \"Welcome to our school, Jim!\" and all of us clap for him. I am chosen to help Jim, so I say, \"Hello, Jim! Let me show you around our classroom.\"</p><p><mark data-n=\"1\">First, I count the seats for him: \"There are forty-five students in our class, so we have forty-five seats.\"</mark> Then I point to the shelf and say, \"We have twenty-six books here, from A to Z, like the alphabet.\" Jim laughs and says that is easy to remember.</p><p>Next, I give him my phone number and say, \"If you have any questions, please call me.\" Jim says, \"Thank you so much! You are very kind.\"</p><p>At the end of the day, Jim says he already feels at home in our class. <mark data-n=\"2\">I am happy that I can help a new friend feel welcome on his very first day.</mark> <mark data-n=\"3\">If every student gets a warm welcome like this, our school will always feel like a big, friendly family.</mark></p>",
          notes: [
            { n: 1, text: "用冒号引出具体数字说明，再加上 so 表示结果，使信息表达清楚、有逻辑。" },
            { n: 2, text: "that 引导宾语从句，表达自己的感受，是常见的提升句子层次的写法。" },
            { n: 3, text: "if 引导条件状语从句，结尾用一个带比喻（like a big, friendly family）的句子总结全文，升华主题。" }
          ]
        },
        {
          title: "Showing Kate Around Our Class",
          text: "Hello! My name is Amy, and I am the class monitor. Today I welcome a new girl called Kate to our class. I say, \"Welcome to our school, Kate! Can you count from one to ten in English?\" Kate smiles and counts quickly: \"One, two, three, four, five, six, seven, eight, nine, ten.\" I say, \"Great job! Now let me tell you some facts about our class. There are six rows of desks and thirty students in total.\" Kate asks, \"How many teachers do we have?\" I answer, \"We have twelve teachers for different subjects.\" Then I write my phone number on a piece of paper and say, \"If you have any questions, please ask me.\" Kate says, \"Thank you, Amy. I am sure I will enjoy my time here.\" By the end of the morning, Kate already knows the names of five new classmates.",
          cn: "你好！我叫艾米，我是班长。今天我欢迎一个叫凯特的新女孩来到我们班。我说：“欢迎来到我们学校，凯特！你能用英语从一数到十吗？”凯特笑着很快数了起来：“一、二、三、四、五、六、七、八、九、十。”我说：“真棒！现在让我告诉你一些关于我们班的情况。我们有六排桌子，一共三十个学生。”凯特问：“我们有多少位老师？”我回答：“我们有十二位教不同科目的老师。”接着我把电话号码写在一张纸上，说：“如果你有任何问题，请问我。”凯特说：“谢谢你，艾米。我相信我会喜欢在这里的时光。”到上午结束时，凯特已经记住了五个新同学的名字。",
          html: "<p>Hello! My name is Amy, and I am the class monitor. Today I welcome a new girl called Kate to our class. I say, \"Welcome to our school, Kate! Can you count from one to ten in English?\" Kate smiles and counts quickly: \"One, two, three, four, five, six, seven, eight, nine, ten.\"</p><p>I say, \"Great job! Now let me tell you some facts about our class. <mark data-n=\"1\">There are six rows of desks and thirty students in total.\"</mark> Kate asks, \"How many teachers do we have?\" I answer, \"We have twelve teachers for different subjects.\"</p><p>Then I write my phone number on a piece of paper and say, <mark data-n=\"2\">\"If you have any questions, please ask me.\"</mark> Kate says, \"Thank you, Amy. <mark data-n=\"3\">I am sure I will enjoy my time here.\"</mark></p><p>By the end of the morning, Kate already knows the names of five new classmates.</p>",
          notes: [
            { n: 1, text: "There be 句型并列两个数量信息（desks 和 students），用 and 连接，表达简洁清晰。" },
            { n: 2, text: "if 引导条件状语从句，表示“如果……就……”，是提供帮助时的常用礼貌表达。" },
            { n: 3, text: "I am sure (that) + 从句，表达确信的语气，比单纯说 I like it 更正式、更有把握。" }
          ]
        }
      ],
      groupB: [
        {
          title: "Welcome to Sunshine Middle School",
          en: "Welcome to Sunshine Middle School! My name is Liu Tao, and I am happy to show you around. Our school has thirty classrooms and one big library, plus a large playground for sports. There are about twelve hundred students and ninety teachers here. Every classroom has forty-eight seats, four rows of windows, and two doors. If you want to join a club, you can ask the teachers in the office, because we have music clubs, art clubs, and sports clubs. If you have any questions about your classes, please feel free to ask me. I am sure you will enjoy your time at our school.",
          cn: "欢迎来到阳光中学！我叫刘涛，我很乐意带你四处看看。我们学校有三十间教室和一个大图书馆，还有一个供体育活动用的大操场。这里大约有一千二百名学生和九十位老师。每间教室有四十八个座位、四排窗户和两扇门。如果你想加入社团，可以去办公室问老师，因为我们有音乐社团、美术社团和体育社团。如果你对课程有任何疑问，请随时问我。我相信你会喜欢在我们学校的时光。"
        },
        {
          title: "Getting to Know Class Three",
          en: "Hi, new friend! My name is Mei, and I want to tell you about our class. There are forty students in Class Three: twenty-two boys and eighteen girls. Our classroom has three rows of desks and one big blackboard. We also have a small bookshelf with over sixty books on it, and most of them are about science and sport. My phone number is on the card I gave you, so you can call me if you need help with your homework. Let me show you around the playground after class. I am sure you will make many friends here very soon.",
          cn: "嗨，新朋友！我叫美，我想告诉你一些关于我们班的情况。三班有四十个学生：二十二个男生，十八个女生。我们的教室有三排桌子和一块大黑板。我们还有一个小书架，上面有六十多本书，大多是关于科学和运动的。我的电话号码在我给你的卡片上，如果你做作业需要帮助可以打给我。放学后让我带你去操场看看。我相信你很快就会在这里交到很多朋友。"
        }
      ]
    },
    vocab: [
      { word: "farm", pos: "n.", phonetic: "/fɑːɹm/", meaning: "农场", example: "This is my uncle's farm.", exampleCn: "这是我叔叔的农场。" },
      { word: "uncle", pos: "n.", phonetic: "/ˈʌŋ.kəl/", meaning: "叔叔；舅舅", example: "This is my uncle's farm.", exampleCn: "这是我叔叔的农场。" },
      { word: "grass", pos: "n.", phonetic: "/ɡræs/", meaning: "草；草地", example: "The grass is so green.", exampleCn: "草地如此绿。" },
      { word: "animal", pos: "n.", phonetic: "/ˈænɪməl/", meaning: "动物", example: "You can see many kinds of animals.", exampleCn: "你能看到许多种类的动物。" },
      { word: "pig", pos: "n.", phonetic: "/ˈpɪɡ/", meaning: "猪", example: "He has pigs, horses, cows, ducks, sheep, and chickens.", exampleCn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
      { word: "horse", pos: "n.", phonetic: "/hɔːs/", meaning: "马", example: "He has pigs, horses, cows, ducks, sheep, and chickens.", exampleCn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
      { word: "cow", pos: "n.", phonetic: "/kaʊ/", meaning: "奶牛", example: "He has pigs, horses, cows, ducks, sheep, and chickens.", exampleCn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
      { word: "duck", pos: "n.", phonetic: "/dʌk/", meaning: "鸭子", example: "He has pigs, horses, cows, ducks, sheep, and chickens.", exampleCn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
      { word: "sheep", pos: "n.", phonetic: "/ʃiːp/", meaning: "绵羊", example: "He has pigs, horses, cows, ducks, sheep, and chickens.", exampleCn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
      { word: "chicken", pos: "n.", phonetic: "/ˈt͡ʃɪkɪn/", meaning: "鸡", example: "He has pigs, horses, cows, ducks, sheep, and chickens.", exampleCn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
      { word: "lake", pos: "n.", phonetic: "/leɪk/", meaning: "湖", example: "Let's go to the lake.", exampleCn: "我们去湖边吧。" },
      { word: "dog", pos: "n.", phonetic: "/dɑɡ/", meaning: "狗", example: "Come with me and Dog,", exampleCn: "和我还有小狗一起来，" },
      { word: "fox", pos: "n.", phonetic: "/fɒks/", meaning: "狐狸", example: "And Fox and Frog!", exampleCn: "还有狐狸和青蛙！" },
      { word: "frog", pos: "n.", phonetic: "/fɹɒɡ/", meaning: "青蛙", example: "And Fox and Frog!", exampleCn: "还有狐狸和青蛙！" },
      { word: "music", pos: "n.", phonetic: "/ˈmjuːzɪk/", meaning: "音乐", example: "We will listen to music,", exampleCn: "我们要去听音乐，" },
      { word: "flower", pos: "n.", phonetic: "/ˈfləʊə/", meaning: "花", example: "And find flowers red and pink.", exampleCn: "还要找到红色和粉色的花。" },
      { word: "pink", pos: "adj.", phonetic: "/pɪŋk/", meaning: "粉色的", example: "And find flowers red and pink.", exampleCn: "还要找到红色和粉色的花。" },
      { word: "sun", pos: "n.", phonetic: "/sʌn/", meaning: "太阳", example: "We will sit in the sun,", exampleCn: "我们要坐在阳光下，" },
      { word: "joke", pos: "n.", phonetic: "/dʒəʊk/", meaning: "笑话", example: "Tell jokes and have fun.", exampleCn: "讲笑话，玩得开心。" },
      { word: "fun", pos: "n.", phonetic: "/fʊn/", meaning: "乐趣；快乐", example: "Tell jokes and have fun.", exampleCn: "讲笑话，玩得开心。" },
    ],
    sentences: [
      { en: "Look!", cn: "看！" },
      { en: "This is my uncle's farm.", cn: "这是我叔叔的农场。" },
      { en: "It's a big farm.", cn: "它是一个大农场。" },
      { en: "The grass is so green.", cn: "草地如此绿。" },
      { en: "You can see many kinds of animals.", cn: "你能看到许多种类的动物。" },
      { en: "He has pigs, horses, cows, ducks, sheep, and chickens.", cn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
      { en: "How many ducks does my uncle have?", cn: "我叔叔有多少只鸭子？" },
      { en: "Let me count.", cn: "让我数一数。" },
      { en: "One, two, three, four, five, … fourteen ducks!", cn: "一、二、三、四、五……十四只鸭子！" },
      { en: "Oh, no.", cn: "哦，不。" },
      { en: "Look there!", cn: "看那边！" },
      { en: "Another duck is behind the big tree.", cn: "还有一只鸭子在那棵大树后面。" },
      { en: "Do you see that house?", cn: "你看到那座房子了吗？" },
      { en: "That's my uncle's home.", cn: "那是我叔叔的家。" },
      { en: "It's beautiful.", cn: "它很漂亮。" },
      { en: "Do you like my uncle's farm?", cn: "你喜欢我叔叔的农场吗？" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Welcome!</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>This is my uncle's farm.</b><br>This is + 名词，用于介绍事物；uncle's 是名词所有格，表示“叔叔的”。</li>
          <li><b>It's a big farm.</b><br>It's = It is；a + 形容词 + 单数名词，it 指代上文的 farm。</li>
          <li><b>The grass is so green.</b><br>主系表结构：主语 + is + 形容词；so 修饰形容词，表示“如此、这么”。</li>
          <li><b>You can see many kinds of animals.</b><br>can + 动词原形表示能力；many kinds of + 复数名词。</li>
          <li><b>He has pigs, horses, cows, ducks, sheep, and chickens.</b><br>has 是第三人称单数形式；并列列举用逗号，最后一项前用 and。</li>
          <li><b>How many ducks does my uncle have?</b><br>How many + 可数名词复数 + does + 主语 + 动词原形? 询问数量。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Let me count.</b><br>Let me + 动词原形，表示“让我做某事”。</li>
          <li><b>Another duck is behind the big tree.</b><br>another + 单数名词；behind 是方位介词，表示“在……后面”。</li>
          <li><b>Do you see that house?</b><br>Do you + 动词原形? 是一般疑问句，询问对方是否看到某物。</li>
          <li><b>That's my uncle's home.</b><br>That's = That is；名词所有格 my uncle's 修饰 home。</li>
          <li><b>It's beautiful.</b><br>It's + 形容词，描述事物；It 指代上文的房子。</li>
          <li><b>Do you like my uncle's farm?</b><br>Do you like ...? 用于询问喜好。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Hey there, Big Cat.</b><br>Hey there 是口语招呼语；Big Cat 是称呼语，放在句中或句末时用逗号隔开。</li>
          <li><b>Let's go to the lake.</b><br>Let's = Let us + 动词原形，表示建议“我们……吧”；go to + 地点表示“去某地”。</li>
          <li><b>Come with me and Dog,</b><br>祈使句用动词原形开头；with 表示“和……一起”，me 是 I 的宾格。</li>
          <li><b>And Fox and Frog!</b><br>and 连接并列成分；Fox、Frog 首字母大写，是把动物当作名字来称呼。</li>
          <li><b>We will listen to music,</b><br>will + 动词原形表示将来；listen to + 名词表示“听……”。</li>
          <li><b>And find flowers red and pink.</b><br>这一行承接上句的 will，后面省略了 we will；red and pink 作后置定语修饰 flowers。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>We will sit in the sun,</b><br>will + 动词原形；sit in the sun 表示“坐在阳光下”，是固定搭配。</li>
          <li><b>Tell jokes and have fun.</b><br>动词原形 tell / have 与前文的 We will 并列，表示“（我们将）讲笑话、玩得开心”。</li>
          <li><b>We will listen to music, And find flowers red and pink.</b><br>will 后面接两个并列的动词短语，第二行以 And 开头承接，读起来更有节奏感。</li>
          <li><b>We will sit in the sun, Tell jokes and have fun.</b><br>sit、tell、have 三个动作并列，都是“我们”将要做的活动。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>This is my uncle's farm 这是我叔叔的农场</li>
          <li>a big farm 一个大农场</li>
          <li>so green 如此绿</li>
          <li>many kinds of animals 许多种类的动物</li>
          <li>how many 多少（后接可数名词复数）</li>
          <li>let me count 让我数一数</li>
          <li>fourteen ducks 十四只鸭子</li>
          <li>look there 看那边</li>
          <li>behind the big tree 在大树后面</li>
          <li>that house 那座房子</li>
          <li>my uncle's home 我叔叔的家</li>
          <li>like my uncle's farm 喜欢我叔叔的农场</li>
          <li>Hey there 嗨，你好</li>
          <li>Big Cat 大猫（称呼）</li>
          <li>go to the lake 去湖边</li>
          <li>come with me 跟我来</li>
          <li>listen to music 听音乐</li>
          <li>find flowers 找花</li>
          <li>red and pink 红色和粉色</li>
          <li>sit in the sun 坐在阳光下</li>
          <li>tell jokes 讲笑话</li>
          <li>have fun 玩得开心</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Welcome! · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section B 1b · Han Lin's Uncle's Farm",
          sentences: [
            { en: "Look!", cn: "看！" },
            { en: "This is my uncle's farm.", cn: "这是我叔叔的农场。" },
            { en: "It's a big farm.", cn: "它是一个大农场。" },
            { en: "The grass is so green.", cn: "草地如此绿。" },
            { en: "You can see many kinds of animals.", cn: "你能看到许多种类的动物。" },
            { en: "He has pigs, horses, cows, ducks, sheep, and chickens.", cn: "他有猪、马、奶牛、鸭子、绵羊和鸡。" },
            { en: "How many ducks does my uncle have?", cn: "我叔叔有多少只鸭子？" },
            { en: "Let me count.", cn: "让我数一数。" },
            { en: "One, two, three, four, five, … fourteen ducks!", cn: "一、二、三、四、五……十四只鸭子！" },
            { en: "Oh, no.", cn: "哦，不。" },
            { en: "Look there!", cn: "看那边！" },
            { en: "Another duck is behind the big tree.", cn: "还有一只鸭子在那棵大树后面。" },
            { en: "Do you see that house?", cn: "你看到那座房子了吗？" },
            { en: "That's my uncle's home.", cn: "那是我叔叔的家。" },
            { en: "It's beautiful.", cn: "它很漂亮。" },
            { en: "Do you like my uncle's farm?", cn: "你喜欢我叔叔的农场吗？" },
          ]
        },
        {
          heading: "Pronunciation · Hey there, Big Cat.",
          sentences: [
            { en: "Hey there, Big Cat.", cn: "嗨，大猫。" },
            { en: "Let's go to the lake.", cn: "我们去湖边吧。" },
            { en: "Come with me and Dog,", cn: "和我还有小狗一起来，" },
            { en: "And Fox and Frog!", cn: "还有狐狸和青蛙！" },
            { en: "We will listen to music,", cn: "我们要去听音乐，" },
            { en: "And find flowers red and pink.", cn: "还要找到红色和粉色的花。" },
            { en: "We will sit in the sun,", cn: "我们要坐在阳光下，" },
            { en: "Tell jokes and have fun.", cn: "讲笑话，玩得开心。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Whose farm does Han Lin introduce in the text?",
        options: ["His uncle's.", "Peter's uncle's.", "His father's.", "Peter's grandfather's."],
        answer: 0,
        explain: "原文：This is my uncle's farm. 且任务说明为 Han Lin introduces his uncle's farm to Peter. 可知介绍的是韩林叔叔的农场。"
      },
      {
        type: "choice",
        question: "How many ducks does Han Lin count at first?",
        options: ["Twelve.", "Fourteen.", "Fifteen.", "Sixteen."],
        answer: 1,
        explain: "原文：One, two, three, four, five, … fourteen ducks! 可知他先数到十四只鸭子。"
      },
      {
        type: "choice",
        question: "What colour is the grass on the farm?",
        options: ["Red.", "Yellow.", "Green.", "White."],
        answer: 2,
        explain: "原文：The grass is so green. 可知农场的草是绿色的。"
      },
      {
        type: "choice",
        question: "Where is another duck?",
        options: ["In the house.", "On the lake.", "Under the cows.", "Behind the big tree."],
        answer: 3,
        explain: "原文：Another duck is behind the big tree. 可知还有一只鸭子在大树后面。"
      },
      {
        type: "choice",
        question: "Where does the child want Big Cat to go?",
        options: ["To the lake.", "To the farm.", "To the sun.", "To the house."],
        answer: 0,
        explain: "原文：Let's go to the lake. 可知孩子邀请大猫去湖边。"
      },
      {
        type: "choice",
        question: "Who will go with the child and Big Cat?",
        options: ["Han Lin and Peter.", "Dog, Fox and Frog.", "Mum and Dad.", "Only Dog."],
        answer: 1,
        explain: "原文：Come with me and Dog, And Fox and Frog! 可知同行的还有小狗、狐狸和青蛙。"
      },
      {
        type: "choice",
        question: "What will they find?",
        options: ["Big trees.", "Cows and sheep.", "Red and pink flowers.", "A big farm."],
        answer: 2,
        explain: "原文：And find flowers red and pink. 可知他们要找到红色和粉色的花。"
      },
      {
        type: "choice",
        question: "What will they do in the sun?",
        options: ["Count ducks.", "Go to the lake.", "Listen to music.", "Tell jokes and have fun."],
        answer: 3,
        explain: "原文：We will sit in the sun, Tell jokes and have fun. 可知他们会在阳光下讲笑话、玩得开心。"
      },
    ]
  },
  {
    id: 1,
    title: "Unit 1 You and Me",
    status: "ready",
    writing: {
      patterns: [
        { en: "Hello! My name is ___, and I'm ___ years old.", cn: "你好！我叫___，今年___岁。" },
        { en: "I'm from ___, but now I live in ___ with my family.", cn: "我来自___，但现在和家人住在___。" },
        { en: "There are ___ people in my family: ___.", cn: "我家有___口人：___。" },
        { en: "My favourite subject is ___, because it's ___.", cn: "我最喜欢的科目是___，因为它___。" },
        { en: "I like ___ very much, and I'm good at it.", cn: "我非常喜欢___，并且很擅长。" },
        { en: "After school, I often ___ with my friends.", cn: "放学后，我经常和朋友们一起___。" },
        { en: "I hope we can be good friends and share our stories.", cn: "我希望我们能成为好朋友，分享彼此的故事。" },
        { en: "Please write back soon and tell me about yourself!", cn: "请尽快回信，告诉我关于你自己的事情！" }
      ],
      groupA: [
        {
          title: "A Letter to My New Pen Friend",
          text: "Dear friend, Hello! My name is Li Hua, and I'm twelve years old. I'm from Beijing, and I live there with my parents and my little sister. Not only do I love Chinese food, but I also enjoy learning about different cultures. My favourite subject is English, because it helps me make friends all over the world. In my free time, I like playing the guitar and reading storybooks. Whenever I have free time, I try to practise a new song on my guitar. I'm a little shy at first, but I become talkative once I know someone well. I would love to know more about your country and your school life. If you write back to me, I will tell you more interesting stories about my city. I hope we can be great friends and learn from each other. Looking forward to your reply! Yours, Li Hua",
          cn: "亲爱的朋友,你好!我叫李华,今年12岁。我来自北京,和父母、妹妹住在那里。我不仅喜欢中国美食,还喜欢了解不同的文化。我最喜欢的科目是英语,因为它能帮我交到世界各地的朋友。空闲时间里,我喜欢弹吉他和读故事书。只要一有空,我就会试着在吉他上练习一首新曲子。我一开始有点害羞,但熟悉之后就会变得很爱说话。我很想多了解一下你的国家和校园生活。如果你给我回信,我会告诉你更多关于我们城市的有趣故事。希望我们能成为好朋友,互相学习。期待你的回信!你的朋友,李华",
          html: "<p>Dear friend,</p><p>Hello! My name is Li Hua, and I'm twelve years old. I'm from Beijing, and I live there with my parents and my little sister. <mark data-n=\"1\">Not only do I love Chinese food, but I also enjoy learning about different cultures.</mark> My favourite subject is English, because it helps me make friends all over the world.</p><p>In my free time, I like playing the guitar and reading storybooks. <mark data-n=\"2\">Whenever I have free time, I try to practise a new song on my guitar.</mark> I'm a little shy at first, but I become talkative once I know someone well.</p><p>I would love to know more about your country and your school life. <mark data-n=\"3\">If you write back to me, I will tell you more interesting stories about my city.</mark> I hope we can be great friends and learn from each other.</p><p>Looking forward to your reply!</p><p>Yours,<br>Li Hua</p>",
          notes: [
            { n: 1, text: "用 \u201cnot only...but also...\u201d 并列结构，比简单的 \u201cI love...\u201d 更丰富、更有加分效果。" },
            { n: 2, text: "用 whenever 引导时间状语从句，表示\u201c每当……的时候\u201d，句式更灵活多变。" },
            { n: 3, text: "用 if 条件状语从句衔接，让书信更有互动感，贴合\u201c写信\u201d的交流语境。" }
          ]
        },
        {
          title: "Hi from a Music Lover",
          text: "Dear pen friend, Hi there! I'm Wang Fang, and I'm thirteen years old. I live in Shanghai with my family of four. Although my city is big and busy, my home is always warm and quiet. I'm good at singing, and my favourite sport is swimming. What I enjoy most is listening to music after a long school day. I also play in my school band, and I'm learning the guitar now. My classmates say I'm friendly and helpful, so don't be shy to ask me anything! The more we share about our lives, the closer we will become. I really hope to hear from you soon and learn about your hobbies too. Best wishes, Wang Fang",
          cn: "亲爱的笔友,你好!我是王芳,今年13岁。我和四口之家住在上海。虽然我的城市又大又繁忙,但我的家总是温暖而安静。我擅长唱歌,最喜欢的运动是游泳。我最喜欢做的事就是在一天紧张的学习后听听音乐。我还在学校乐队里演奏,现在正在学吉他。同学们都说我友好又乐于助人,所以有什么想问的都不用害羞!我们分享的生活点滴越多,我们的关系就会越亲密。我真心希望很快收到你的回信,也想了解你的爱好。祝好,王芳",
          html: "<p>Dear pen friend,</p><p>Hi there! I'm Wang Fang, and I'm thirteen years old. I live in Shanghai with my family of four. <mark data-n=\"1\">Although my city is big and busy, my home is always warm and quiet.</mark> I'm good at singing, and my favourite sport is swimming.</p><p><mark data-n=\"2\">What I enjoy most is listening to music after a long school day.</mark> I also play in my school band, and I'm learning the guitar now. My classmates say I'm friendly and helpful, so don't be shy to ask me anything!</p><p><mark data-n=\"3\">The more we share about our lives, the closer we will become.</mark> I really hope to hear from you soon and learn about your hobbies too.</p><p>Best wishes,<br>Wang Fang</p>",
          notes: [
            { n: 1, text: "用 although 引导让步状语从句，形成对比，描写更有层次感。" },
            { n: 2, text: "用 \u201cWhat I enjoy most is...\u201d 主语从句开头，比直接说 \u201cI enjoy...\u201d 更正式、更有书面语感。" },
            { n: 3, text: "用 \u201cthe more..., the more...\u201d 句式表达递进关系，是很典型的加分句型。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My Self-introduction",
          en: "Hello! My name is Zhang Wei. I'm twelve years old, and I'm from Guangzhou. There are four people in my family: my father, my mother, my brother and me. My favourite subject is maths, because it's interesting. I like playing basketball with my friends after school. I also have a pet dog. His name is Lucky. I hope we can be good friends. Please write back soon!",
          cn: "你好！我叫张伟，今年12岁，来自广州。我家有四口人：爸爸、妈妈、哥哥和我。我最喜欢的科目是数学，因为它很有趣。放学后我喜欢和朋友们一起打篮球。我还有一只宠物狗，它叫Lucky。我希望我们能成为好朋友。请尽快回信！"
        },
        {
          title: "A Letter about My School Life",
          en: "Hi! I'm Chen Jie. I'm thirteen years old, and I live in Beijing with my parents. My favourite subject is English, and my favourite sport is tennis. After school, I often read storybooks or listen to music. My best friend is Wang Fang. We are in the same class, and we always help each other. I hope you can tell me about your school and your friends too. I'm looking forward to your reply!",
          cn: "你好！我是陈杰。我今年13岁，和父母住在北京。我最喜欢的科目是英语，最喜欢的运动是网球。放学后，我经常读故事书或听音乐。我最好的朋友是王芳，我们在同一个班，总是互相帮助。我希望你也能告诉我你的学校和朋友们。我期待你的回信！"
        }
      ]
    },
    vocab: [
      { word: "class", pos: "n.", phonetic: "/klas/", meaning: "班级", example: "Mr Smith: What class are you in, Peter?", exampleCn: "彼得，你在几班？" },
      { word: "class teacher", pos: "n.", phonetic: "/klas/", meaning: "班主任", example: "Chen Jie: Peter, this is our English teacher, Mr Smith.", exampleCn: "彼得，这是我们的英语老师史密斯先生。" },
      { word: "first name", pos: "n.", phonetic: "/fɪrst/", meaning: "名字（名）", example: "Chen Jie: Hui is her first name.", exampleCn: "惠是她的名字。" },
      { word: "last name", pos: "n.", phonetic: "/last/", meaning: "姓氏", example: "Chen Jie: Hui is her first name.", exampleCn: "惠是她的名字。" },
      { word: "mistake", pos: "n.", phonetic: "/mɪˈsteɪk/", meaning: "错误；失误", example: "Peter: Oh, sorry! My mistake.", exampleCn: "哦，抱歉！是我的错。" },
      { word: "new", pos: "adj.", phonetic: "/njʉː/", meaning: "新的", example: "Chen Jie: Mr Smith, this is my new friend, Peter.", exampleCn: "史密斯老师，这是我的新朋友彼得。" },
      { word: "friend", pos: "n.", phonetic: "/fɹɛnd/", meaning: "朋友", example: "Chen Jie: Mr Smith, this is my new friend, Peter.", exampleCn: "史密斯老师，这是我的新朋友彼得。" },
      { word: "teacher", pos: "n.", phonetic: "/ˈtiːt͡ʃə/", meaning: "老师", example: "Chen Jie: Peter, this is our English teacher, Mr Smith.", exampleCn: "彼得，这是我们的英语老师史密斯先生。" },
      { word: "parrot", pos: "n.", phonetic: "/ˈpæɹət/", meaning: "鹦鹉", example: "It's a parrot.", exampleCn: "它是一只鹦鹉。" },
      { word: "pet", pos: "n.", phonetic: "/pɛt/", meaning: "宠物", example: "I have a pet bird.", exampleCn: "我有一只宠物鸟。" },
      { word: "even", pos: "adv.", phonetic: "/ˈiːvən/", meaning: "甚至；连", example: "She even speaks some Chinese!", exampleCn: "它甚至会讲一些中文！" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "最喜欢的", example: "My favourite sport is tennis.", exampleCn: "我最喜欢的运动是网球。" },
      { word: "sport", pos: "n.", phonetic: "/spɔːt/", meaning: "运动", example: "My favourite sport is tennis.", exampleCn: "我最喜欢的运动是网球。" },
      { word: "tennis", pos: "n.", phonetic: "/ˈtɛn.ɪs/", meaning: "网球运动", example: "My favourite sport is tennis.", exampleCn: "我最喜欢的运动是网球。" },
      { word: "Singapore", pos: "n.", phonetic: "/ˈsɪŋəpɔːr/", meaning: "新加坡", example: "I live in Singapore with my big family.", exampleCn: "我和我的大家庭住在新加坡。" },
      { word: "Chinese", pos: "n. &amp; adj.", phonetic: "/ˌtʃaɪˈniːz/", meaning: "中文；中国的", example: "She even speaks some Chinese!", exampleCn: "它甚至会讲一些中文！" },
      { word: "hey", pos: "interj.", phonetic: "/heɪ/", meaning: "嘿；喂", example: "Hey there!", exampleCn: "嘿，你好！" },
      { word: "London", pos: "n.", phonetic: "/ˈlʌndən/", meaning: "伦敦", example: "I'm from London, in the UK.", exampleCn: "我来自英国伦敦。" },
      { word: "the UK", pos: "n.", phonetic: "/ði/", meaning: "英国", example: "Chen Jie: He's from the US.", exampleCn: "他来自美国。" },
      { word: "roast duck", pos: "n.", phonetic: "/ɹəʊst/", meaning: "烤鸭", example: "My favourite food is Beijing roast duck, and my favourite place is the Great Wall.", exampleCn: "我最喜欢的食物是北京烤鸭，最喜欢的地方是长城。" },
      { word: "the Great Wall", pos: "n.", phonetic: "/ði/", meaning: "长城", example: "Chen Jie: He's from the US.", exampleCn: "他来自美国。" },
      { word: "band", pos: "n.", phonetic: "/bænd/", meaning: "乐队", example: "I like music, and I play the guitar in the school band.", exampleCn: "我喜欢音乐，我在校乐队弹吉他。" },
      { word: "guitar", pos: "n.", phonetic: "/ɡɪˈtɑː(ɹ)/", meaning: "吉他", example: "I like music, and I play the guitar in the school band.", exampleCn: "我喜欢音乐，我在校乐队弹吉他。" },
      { word: "would", pos: "modal v.", phonetic: "/wʊd/", meaning: "想（礼貌邀请）", example: "Would you like to be my friend?", exampleCn: "你愿意做我的朋友吗？" },
      { word: "advice", pos: "n.", phonetic: "/ədˈvaɪs/", meaning: "建议", example: "Here's some of my advice.", exampleCn: "这是我的几点建议。" },
      { word: "shy", pos: "adj.", phonetic: "/ʃaɪ/", meaning: "害羞的", example: "First, don't be shy!", exampleCn: "第一，不要害羞！" },
      { word: "smile", pos: "v.", phonetic: "/ˈsmaɪ.əl/", meaning: "微笑", example: "Smile and say, \"Hello! What's your name?\"", exampleCn: "微笑着问：“你好！你叫什么名字？”" },
      { word: "repeat", pos: "v.", phonetic: "/rɪˈpiːt/", meaning: "重复", example: "If you didn't hear the name clearly, try, \"Sorry, can you repeat that for me, please?\"", exampleCn: "如果你没听清名字，就试着问：“对不起，你能为我重复一遍吗？”" },
      { word: "clearly", pos: "adv.", phonetic: "/ˈkliːɹli/", meaning: "清楚地", example: "If you didn't hear the name clearly, try, \"Sorry, can you repeat that for me, please?\"", exampleCn: "如果你没听清名字，就试着问：“对不起，你能为我重复一遍吗？”" },
      { word: "important", pos: "adj.", phonetic: "/ɪmˈpɔːtənt/", meaning: "重要的", example: "It's important to get people's names right.", exampleCn: "把别人的名字记对很重要。" },
      { word: "listener", pos: "n.", phonetic: "/ˈlɪs(ə)nə/", meaning: "倾听者", example: "But remember, you have to be a good listener before you can ask good questions.", exampleCn: "但要记住，你得先做一个好的倾听者，才能问出好问题。" },
      { word: "share", pos: "v.", phonetic: "/ʃɛə/", meaning: "分享", example: "Last, don't forget to share!", exampleCn: "最后，别忘了分享！" },
      { word: "helpful", pos: "adj.", phonetic: "/ˈhɛlp.fəl/", meaning: "有帮助的", example: "I hope you find my advice helpful!", exampleCn: "希望你觉得我的建议有帮助！" },
    ],
    sentences: [
      { en: "Chen Jie: Hello, Mr Smith!", cn: "你好，史密斯老师！" },
      { en: "Mr Smith: Hello, Chen Jie. How are you?", cn: "你好，陈杰。你好吗？" },
      { en: "Chen Jie: I'm good, thank you.", cn: "我很好，谢谢。" },
      { en: "Chen Jie: Mr Smith, this is my new friend, Peter.", cn: "史密斯老师，这是我的新朋友彼得。" },
      { en: "Chen Jie: Peter, this is our English teacher, Mr Smith.", cn: "彼得，这是我们的英语老师史密斯先生。" },
      { en: "Chen Jie: He's from the US.", cn: "他来自美国。" },
      { en: "Mr Smith: Hi, Peter. Nice to meet you.", cn: "嗨，彼得。很高兴见到你。" },
      { en: "Peter: Nice to meet you too, Mr Smith.", cn: "我也很高兴见到您，史密斯老师。" },
      { en: "Mr Smith: What class are you in, Peter?", cn: "彼得，你在几班？" },
      { en: "Peter: I'm in Class 1.", cn: "我在一班。" },
      { en: "Mr Smith: Who's your class teacher?", cn: "你的班主任是谁？" },
      { en: "Peter: Ms Hui.", cn: "惠老师。" },
      { en: "Chen Jie: Oh, Peter, it's Ms Gao, not Ms Hui.", cn: "哦，彼得，是高老师，不是惠老师。" },
      { en: "Chen Jie: Hui is her first name.", cn: "惠是她的名字。" },
      { en: "Peter: Oh, sorry! My mistake.", cn: "哦，抱歉！是我的错。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>You and Me</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Hello, Mr Smith!</b><br>Mr + 姓氏，用于称呼男性。</li>
          <li><b>How are you?</b><br>问候健康、近况的固定句型。</li>
          <li><b>I'm good, thank you.</b><br>I'm + 形容词 回答 How are you?。</li>
          <li><b>this is my new friend, Peter</b><br>This is... 用于把某人介绍给别人。</li>
          <li><b>this is our English teacher</b><br>our 是形容词性物主代词，后接名词。</li>
          <li><b>He's from the US.</b><br>He's = He is；be from 表示“来自”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>Nice to meet you.</b><br>初次见面的问候语。</li>
          <li><b>Nice to meet you too, Mr Smith.</b><br>回应问候，too 放在句末。</li>
          <li><b>What class are you in, Peter?</b><br>What class are you in? 是 Wh- 疑问句，问所在班级。</li>
          <li><b>I'm in Class 1.</b><br>in + Class + 数字；班级首字母大写。</li>
          <li><b>Who's your class teacher?</b><br>Who's = Who is；问“是谁”用 Who。</li>
          <li><b>Ms Hui.</b><br>Ms + 姓氏，用于女性，不区分婚否。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>it's Ms Gao, not Ms Hui</b><br>it's... not... 用于纠正对方的信息。</li>
          <li><b>Hui is her first name.</b><br>her 是形容词性物主代词，修饰 first name。</li>
          <li><b>My mistake.</b><br>固定说法，意为“是我的疏忽/错”。</li>
          <li><b>I'm Pauline Lee, and I'm 14 years old.</b><br>and 连接两个并列分句；years old 表年龄。</li>
          <li><b>I live in Singapore with my big family.</b><br>live in + 地点；with + 名词表“和……一起”。</li>
          <li><b>I have a pet bird.</b><br>have 表示“拥有”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>It's a parrot.</b><br>It 指代前文的 pet bird。</li>
          <li><b>Her name is Coco.</b><br>动物可用 she / her 指代。</li>
          <li><b>She even speaks some Chinese!</b><br>speaks 第三人称单数加 -s；even 加强语气。</li>
          <li><b>My favourite sport is tennis.</b><br>主系表结构：My favourite sport is + 名词。</li>
          <li><b>I often play it with my friends after school.</b><br>often 位于实义动词前；it 指 tennis。</li>
          <li><b>Do you want to be my friend?</b><br>want to do sth.；Do you...? 一般疑问句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Hey there!</b><br>口语化的打招呼方式。</li>
          <li><b>My name is Peter Brown.</b><br>My name is... 自我介绍。</li>
          <li><b>I'm 13 years old.</b><br>I'm + 数字 + years old 表示年龄。</li>
          <li><b>I'm from London, in the UK.</b><br>be from + 地点；英文地址由小到大排列。</li>
          <li><b>Now, I live in Beijing with my parents.</b><br>Now 引出目前的居住地，与来自地形成对比。</li>
          <li><b>My favourite food is Beijing roast duck, and my favourite place is the Great Wall.</b><br>and 连接两个并列分句，句式对称。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>I like music, and I play the guitar in the school band.</b><br>play the + 乐器，乐器名词前要加 the。</li>
          <li><b>Would you like to be my friend?</b><br>Would you like to...? 是礼貌的邀请句型。</li>
          <li><b>Do you like to make new friends at school?</b><br>like to do sth.；一般疑问句。</li>
          <li><b>Here's some of my advice.</b><br>Here's = Here is；advice 是不可数名词。</li>
          <li><b>First, don't be shy!</b><br>First 引出条目；否定祈使句 Don't + 动词原形。</li>
          <li><b>Try to talk to all of your classmates.</b><br>try to do sth.；talk to sb.。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Smile and say, "Hello! What's your name?"</b><br>两个祈使句用 and 并列。</li>
          <li><b>If you didn't hear the name clearly, try...</b><br>If 引导条件状语从句，从句用一般过去时。</li>
          <li><b>It's important to get people's names right.</b><br>It's + 形容词 + to do sth. 句型。</li>
          <li><b>If you get them wrong, they might feel sad!</b><br>might + 动词原形表示推测；get sth. wrong。</li>
          <li><b>As you listen, think of more questions to ask.</b><br>As 引导时间状语从句；to ask 作后置定语。</li>
          <li><b>when your classmate stops talking, you can jump in</b><br>when 引导时间状语从句；stop doing 停止做某事。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>you have to be a good listener before you can ask good questions</b><br>have to + 动词原形；before 引导时间从句。</li>
          <li><b>don't forget to share!</b><br>forget to do sth. 忘记要做某事。</li>
          <li><b>Tell your classmates something interesting about yourself.</b><br>tell sb. sth. 双宾语；形容词修饰不定代词后置。</li>
          <li><b>Then your new friends can get to know you too!</b><br>can + 动词原形；get to know 逐渐了解。</li>
          <li><b>Soon enough, you'll be the best of friends!</b><br>you'll = you will，一般将来时。</li>
          <li><b>I hope you find my advice helpful!</b><br>hope 后接宾语从句；find sth. + 形容词作宾补。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>How are you? 你好吗</li>
          <li>I'm good, thank you. 我很好，谢谢</li>
          <li>this is... 这是……（介绍他人）</li>
          <li>my new friend 我的新朋友</li>
          <li>our English teacher 我们的英语老师</li>
          <li>be from the US 来自美国</li>
          <li>Nice to meet you. 很高兴见到你</li>
          <li>Nice to meet you too. 我也很高兴见到你</li>
          <li>What class are you in? 你在几班</li>
          <li>in Class 1 在一班</li>
          <li>Who's your class teacher? 你的班主任是谁</li>
          <li>first name 名字</li>
          <li>My mistake. 是我的错</li>
          <li>14 years old 十四岁</li>
          <li>live in Singapore 住在新加坡</li>
          <li>with my big family 和我的大家庭一起</li>
          <li>a pet bird 一只宠物鸟</li>
          <li>her name is 她叫</li>
          <li>speak some Chinese 会讲一些中文</li>
          <li>my favourite sport is 我最喜欢的运动是</li>
          <li>play it with my friends 和朋友一起打</li>
          <li>after school 放学后</li>
          <li>want to be my friend 想成为我的朋友</li>
          <li>Hey there! 嘿，你好</li>
          <li>my name is 我叫</li>
          <li>13 years old 十三岁</li>
          <li>be from London 来自伦敦</li>
          <li>in the UK 在英国</li>
          <li>live in Beijing 住在北京</li>
          <li>with my parents 和我的父母一起</li>
          <li>Beijing roast duck 北京烤鸭</li>
          <li>the Great Wall 长城</li>
          <li>play the guitar 弹吉他</li>
          <li>in the school band 在校乐队</li>
          <li>Would you like to...? 你愿意……吗</li>
          <li>make new friends 交新朋友</li>
          <li>at school 在学校</li>
          <li>Here's some of my advice. 这是我的几点建议</li>
          <li>don't be shy 不要害羞</li>
          <li>talk to your classmates 和同学交谈</li>
          <li>What's your name? 你叫什么名字</li>
          <li>hear the name clearly 听清名字</li>
          <li>repeat that for me 为我重复一遍</li>
          <li>Nice to meet you! 很高兴见到你</li>
          <li>get people's names right 把别人的名字记对</li>
          <li>feel sad 感到难过</li>
          <li>ask questions 提问</li>
          <li>think of more questions 想到更多问题</li>
          <li>jump in 插话</li>
          <li>a good listener 一个好的倾听者</li>
          <li>don't forget to share 别忘了分享</li>
          <li>something interesting about yourself 关于你自己的有趣的事</li>
          <li>get to know you 了解你</li>
          <li>the best of friends 最好的朋友</li>
          <li>find my advice helpful 觉得我的建议有帮助</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "You and Me · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Meet the English Teacher",
          sentences: [
            { en: "Chen Jie: Hello, Mr Smith!", cn: "你好，史密斯老师！" },
            { en: "Mr Smith: Hello, Chen Jie. How are you?", cn: "你好，陈杰。你好吗？" },
            { en: "Chen Jie: I'm good, thank you.", cn: "我很好，谢谢。" },
            { en: "Chen Jie: Mr Smith, this is my new friend, Peter.", cn: "史密斯老师，这是我的新朋友彼得。" },
            { en: "Chen Jie: Peter, this is our English teacher, Mr Smith.", cn: "彼得，这是我们的英语老师史密斯先生。" },
            { en: "Chen Jie: He's from the US.", cn: "他来自美国。" },
            { en: "Mr Smith: Hi, Peter. Nice to meet you.", cn: "嗨，彼得。很高兴见到你。" },
            { en: "Peter: Nice to meet you too, Mr Smith.", cn: "我也很高兴见到您，史密斯老师。" },
            { en: "Mr Smith: What class are you in, Peter?", cn: "彼得，你在几班？" },
            { en: "Peter: I'm in Class 1.", cn: "我在一班。" },
            { en: "Mr Smith: Who's your class teacher?", cn: "你的班主任是谁？" },
            { en: "Peter: Ms Hui.", cn: "惠老师。" },
            { en: "Chen Jie: Oh, Peter, it's Ms Gao, not Ms Hui.", cn: "哦，彼得，是高老师，不是惠老师。" },
            { en: "Chen Jie: Hui is her first name.", cn: "惠是她的名字。" },
            { en: "Peter: Oh, sorry! My mistake.", cn: "哦，抱歉！是我的错。" },
          ]
        },
        {
          heading: "Section B 1b · Pauline's Post",
          sentences: [
            { en: "Hi, I'm Pauline Lee, and I'm 14 years old.", cn: "嗨，我是保利娜·李，我十四岁。" },
            { en: "I live in Singapore with my big family.", cn: "我和我的大家庭住在新加坡。" },
            { en: "I have a pet bird.", cn: "我有一只宠物鸟。" },
            { en: "It's a parrot.", cn: "它是一只鹦鹉。" },
            { en: "Her name is Coco.", cn: "它叫科科。" },
            { en: "She even speaks some Chinese!", cn: "它甚至会讲一些中文！" },
            { en: "My favourite sport is tennis.", cn: "我最喜欢的运动是网球。" },
            { en: "I often play it with my friends after school.", cn: "放学后我常和朋友打网球。" },
            { en: "Do you want to be my friend?", cn: "你想成为我的朋友吗？" },
          ]
        },
        {
          heading: "Section B 1b · Peter's Post",
          sentences: [
            { en: "Hey there!", cn: "嘿，你好！" },
            { en: "My name is Peter Brown.", cn: "我叫彼得·布朗。" },
            { en: "I'm 13 years old.", cn: "我十三岁。" },
            { en: "I'm from London, in the UK.", cn: "我来自英国伦敦。" },
            { en: "Now, I live in Beijing with my parents.", cn: "现在我和父母住在北京。" },
            { en: "My favourite food is Beijing roast duck, and my favourite place is the Great Wall.", cn: "我最喜欢的食物是北京烤鸭，最喜欢的地方是长城。" },
            { en: "I like music, and I play the guitar in the school band.", cn: "我喜欢音乐，我在校乐队弹吉他。" },
            { en: "Would you like to be my friend?", cn: "你愿意做我的朋友吗？" },
          ]
        },
        {
          heading: "Reading Plus · Making New Friends at School",
          sentences: [
            { en: "Hello, boys and girls!", cn: "同学们，大家好！" },
            { en: "Do you like to make new friends at school?", cn: "你喜欢在学校交新朋友吗？" },
            { en: "Yes?", cn: "喜欢吗？" },
            { en: "Here's some of my advice.", cn: "这是我的几点建议。" },
            { en: "First, don't be shy!", cn: "第一，不要害羞！" },
            { en: "Try to talk to all of your classmates.", cn: "试着和所有同学交谈。" },
            { en: "Smile and say, \"Hello! What's your name?\"", cn: "微笑着问：“你好！你叫什么名字？”" },
            { en: "If you didn't hear the name clearly, try, \"Sorry, can you repeat that for me, please?\"", cn: "如果你没听清名字，就试着问：“对不起，你能为我重复一遍吗？”" },
            { en: "Then give your name and say, \"Nice to meet you!\"", cn: "然后说出你的名字，并说：“很高兴见到你！”" },
            { en: "It's really as simple as that!", cn: "真的就这么简单！" },
            { en: "It's important to get people's names right.", cn: "把别人的名字记对很重要。" },
            { en: "If you get them wrong, they might feel sad!", cn: "如果你把名字弄错，他们可能会难过！" },
            { en: "Second, ask questions!", cn: "第二，提问！" },
            { en: "Ask about school, sport, music, and more!", cn: "问问学校、运动、音乐等等！" },
            { en: "As you listen, think of more questions to ask.", cn: "在倾听时，多想一些可以问的问题。" },
            { en: "So when your classmate stops talking, you can jump in and ask another question!", cn: "所以当同学停下说话时，你可以插话再问一个问题！" },
            { en: "But remember, you have to be a good listener before you can ask good questions.", cn: "但要记住，你得先做一个好的倾听者，才能问出好问题。" },
            { en: "Last, don't forget to share!", cn: "最后，别忘了分享！" },
            { en: "Tell your classmates something interesting about yourself.", cn: "跟同学讲讲关于你自己的有趣的事。" },
            { en: "Then your new friends can get to know you too!", cn: "这样你的新朋友也能了解你！" },
            { en: "Soon enough, you'll be the best of friends!", cn: "很快，你们就会成为最好的朋友！" },
            { en: "I hope you find my advice helpful!", cn: "希望你觉得我的建议有帮助！" },
            { en: "Now go make some new friends!", cn: "现在就去交些新朋友吧！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Who is Mr Smith?",
        options: ["Chen Jie's father.", "Chen Jie and Peter's English teacher.", "Peter's class teacher.", "A new student."],
        answer: 1,
        explain: "原文：Chen Jie: Peter, this is our English teacher, Mr Smith. 可见史密斯先生是他们的英语老师。"
      },
      {
        type: "choice",
        question: "What class is Peter in?",
        options: ["Class 1.", "Class 2.", "Class 3.", "Class 7."],
        answer: 0,
        explain: "原文：Peter: I'm in Class 1."
      },
      {
        type: "choice",
        question: "Who is Peter's class teacher?",
        options: ["Ms Hui.", "Ms Gao.", "Mr Smith.", "Mrs Lee."],
        answer: 1,
        explain: "原文：Chen Jie 纠正说 it's Ms Gao, not Ms Hui. Hui is her first name. 所以班主任是高老师。"
      },
      {
        type: "choice",
        question: "What is Pauline's pet?",
        options: ["A dog.", "A cat.", "A parrot named Coco.", "A bird named Lee."],
        answer: 2,
        explain: "原文：I have a pet bird. It's a parrot. Her name is Coco."
      },
      {
        type: "choice",
        question: "What is Pauline's favourite sport?",
        options: ["Basketball.", "Tennis.", "Swimming.", "Ping-pong."],
        answer: 1,
        explain: "原文：My favourite sport is tennis."
      },
      {
        type: "choice",
        question: "Where does Peter live now?",
        options: ["In London.", "In Singapore.", "In Beijing.", "In New York."],
        answer: 2,
        explain: "原文：I'm from London, in the UK. Now, I live in Beijing with my parents."
      },
      {
        type: "choice",
        question: "What is Peter's favourite place?",
        options: ["Beijing roast duck.", "The school band.", "The Great Wall.", "London."],
        answer: 2,
        explain: "原文：my favourite place is the Great Wall. 注意 Beijing roast duck 是他最喜欢的食物。"
      },
      {
        type: "choice",
        question: "According to Reading Plus, what should you do if you didn't hear a name clearly?",
        options: ["Give your own name first.", "Ask the person to repeat it.", "Say goodbye and leave.", "Ask about music."],
        answer: 1,
        explain: "原文：If you didn't hear the name clearly, try, \"Sorry, can you repeat that for me, please?\""
      },
    ]
  },
  {
    id: 2,
    title: "Unit 2 We're Family!",
    status: "ready",
    writing: {
      patterns: [
        { en: "This is a photo of my family. There are ___ people in it.", cn: "这是一张我家的照片。照片里有___个人。" },
        { en: "My father's brother is my ___, and his wife is my ___.", cn: "我爸爸的兄弟是我的___，他的妻子是我的___。" },
        { en: "These are my grandparents. They are my father's parents.", cn: "这些是我的祖父母，他们是我爸爸的父母。" },
        { en: "Is this your ___? Yes, he/she is my ___.", cn: "这是你的___吗？是的，他/她是我的___。" },
        { en: "I love my family because we always help each other.", cn: "我爱我的家人，因为我们总是互相帮助。" },
        { en: "My cousin and I are the same age, and we are close friends.", cn: "我表哥（或表妹）和我同岁，我们是亲密的朋友。" },
        { en: "On weekends, my whole family gets together for dinner.", cn: "周末，我们全家人会聚在一起吃饭。" },
        { en: "I am proud of my family, especially my ___.", cn: "我为我的家庭感到骄傲，尤其是我的___。" }
      ],
      groupA: [
        {
          title: "My Family of Seven",
          text: "This is a photo of my family. There are seven people in it: my grandparents, my parents, my brother, my little sister and me. My grandfather is seventy years old, but he is still very strong. He likes growing vegetables in the garden every morning. My grandmother is kind and gentle, and she always makes delicious dumplings for us on weekends. My father is a doctor, and my mother is a teacher. They work hard every day, but they always find time to talk with us after dinner. My brother is fifteen, and he is good at playing basketball. My little sister is only five, and she loves singing and dancing around the house. As for me, I enjoy reading books and helping my grandmother in the kitchen. We are not a big family, but we are a happy one, and I feel lucky to have them all.",
          cn: "这是一张我家的照片。照片里有七个人：我的祖父母、父母、哥哥、妹妹和我。我爷爷七十岁了，但身体依然很硬朗。他喜欢每天早上在花园里种蔬菜。我奶奶和蔼可亲，周末总是给我们做美味的饺子。我爸爸是医生，我妈妈是老师。他们每天工作都很辛苦，但总会抽时间在晚饭后和我们聊天。我哥哥十五岁，擅长打篮球。我妹妹只有五岁，喜欢在家里又唱又跳。至于我，我喜欢看书，还喜欢在厨房帮奶奶的忙。我们家人不多，但我们很幸福，我觉得拥有他们所有人是一件很幸运的事。",
          html: "<p>This is a photo of my family. There are seven people in it: my grandparents, my parents, my brother, my little sister and me.</p><p>My grandfather is seventy years old, but he is still very strong. <mark data-n=\"3\">He likes growing vegetables in the garden every morning.</mark> My grandmother is kind and gentle, and she always makes delicious dumplings for us on weekends.</p><p><mark data-n=\"1\">My father is a doctor, and my mother is a teacher.</mark> They work hard every day, but they always find time to talk with us after dinner. My brother is fifteen, and he is good at playing basketball.</p><p>My little sister is only five, and she loves singing and dancing around the house. As for me, I enjoy reading books and helping my grandmother in the kitchen. <mark data-n=\"2\">We are not a big family, but we are a happy one, and I feel lucky to have them all.</mark></p>",
          notes: [
            { n: 1, text: "两个简单句用 and 连接，分别介绍父母的职业，结构对称，表达简洁清楚。" },
            { n: 2, text: "not...but... 表示转折对比，再用 and 连接一个表达感受的分句，层次丰富。" },
            { n: 3, text: "like doing sth. 表示喜欢做某事（习惯性动作），用进行时态的动名词作宾语。" }
          ]
        },
        {
          title: "My Family and Our Story",
          text: "Let me tell you about my family. We are a family of five: my parents, my twin brothers and me. My father works in a bank, and my mother is a nurse at the city hospital. Although they are busy, they never forget to join us for breakfast every morning. My twin brothers are only eight years old, but they already look very different: one is quiet and loves drawing, while the other is active and loves football. Sometimes they argue over small things, but they always make up before bedtime. My grandparents live in the countryside, and we visit them every summer holiday. Whenever we are all together, my grandmother tells us old stories about our family history. I love these moments the most, because they remind me how important family is to everyone.",
          cn: "让我来告诉你关于我家的事情。我们一家五口：父母、一对双胞胎弟弟和我。我爸爸在银行工作，我妈妈是市医院的护士。虽然他们很忙，但从不会忘记每天早上和我们一起吃早饭。我的双胞胎弟弟只有八岁，但他们看起来已经很不一样了：一个安静，喜欢画画，另一个活泼，喜欢踢足球。有时他们会因为小事争吵，但睡觉前总会和好。我的祖父母住在乡下，我们每年暑假都去看望他们。每当我们全家人在一起的时候，奶奶就会给我们讲家里过去的故事。我最喜欢这些时刻，因为它们让我明白家庭对每个人来说有多重要。",
          html: "<p>Let me tell you about my family. We are a family of five: my parents, my twin brothers and me. My father works in a bank, and my mother is a nurse at the city hospital. <mark data-n=\"1\">Although they are busy, they never forget to join us for breakfast every morning.</mark></p><p>My twin brothers are only eight years old, but they already look very different: <mark data-n=\"2\">one is quiet and loves drawing, while the other is active and loves football.</mark> Sometimes they argue over small things, but they always make up before bedtime.</p><p>My grandparents live in the countryside, and we visit them every summer holiday. Whenever we are all together, my grandmother tells us old stories about our family history. <mark data-n=\"3\">I love these moments the most, because they remind me how important family is to everyone.</mark></p>",
          notes: [
            { n: 1, text: "although 引导让步状语从句，表示“尽管……”，突出父母虽忙却仍重视陪伴家人。" },
            { n: 2, text: "one...the other... 结构用来对比两个人（双胞胎），while 连接表示对比关系。" },
            { n: 3, text: "whenever 引导时间状语从句，表示“每当……”；how 引导宾语从句，表达深刻感受。" }
          ]
        }
      ],
      groupB: [
        {
          title: "A Small but Happy Family",
          en: "I come from a small family. There are four people in my family: my parents, my elder sister and me. My father likes playing chess, and my mother enjoys cooking Chinese food, especially noodles and dumplings. My elder sister is in high school, and she often helps me with my English homework after dinner. On weekends, we like to go for a walk in the park together, and sometimes we ride bikes along the river. My family is not rich, but we are always happy because we love and support each other. I think a happy family is the most important thing in life.",
          cn: "我来自一个小家庭。我家有四口人：父母、姐姐和我。爸爸喜欢下棋，妈妈喜欢做中国菜，尤其是面条和饺子。我姐姐上高中，常常在晚饭后帮我做英语作业。周末，我们喜欢一起去公园散步，有时还会沿着河边骑自行车。我家不富裕，但我们总是很快乐，因为我们彼此相爱、互相支持。我认为幸福的家庭是人生中最重要的东西。"
        },
        {
          title: "Our Sunday Family Time",
          en: "My family has an interesting tradition. Every Sunday evening, all of us sit together and talk about our week. My mother shares news from her office, my father talks about his work, and my little brother always tells funny stories from school. I usually talk about my classes and my friends, and sometimes I show them my new drawings. After that, we watch a movie together as a family and share a big bowl of fruit. I think this simple tradition helps us stay close, even when we are all busy during the week. I hope we can keep this habit for many years.",
          cn: "我家有一个有趣的传统。每个周日晚上，我们全家人都会坐在一起聊聊这一周的事情。妈妈分享她办公室的新闻，爸爸谈谈他的工作，我的小弟弟总会讲一些学校里有趣的故事。我通常会说说我的课程和朋友，有时还会给他们看我的新画作。之后，我们会一起看一部电影，还会分享一大碗水果。我觉得这个简单的传统能帮助我们保持亲密，即使我们这一周都很忙。我希望我们能把这个习惯保持很多年。"
        }
      ]
    },
    vocab: [
      { word: "ping-pong bat", pos: "n.", phonetic: "/pɪŋ/", meaning: "乒乓球拍", example: "Peter: Thanks. Oh, these ping-pong bats are nice. Whose are they?", exampleCn: "谢谢。哦，这些乒乓球拍真不错。它们是谁的？" },
      { word: "whose", pos: "pron.", phonetic: "/huːz/", meaning: "谁的", example: "Peter: Thanks. Oh, these ping-pong bats are nice. Whose are they?", exampleCn: "谢谢。哦，这些乒乓球拍真不错。它们是谁的？" },
      { word: "grandpa", pos: "n.", phonetic: "/ˈɡɹæmpɑː/", meaning: "爷爷；外公", example: "Teng Fei: Well, this is my ping-pong bat, and the black / red one is my grandpa's.", exampleCn: "嗯，这是我的乒乓球拍，那副黑色 / 红色的（球拍）是我爷爷的。" },
      { word: "fishing rod", pos: "n.", phonetic: "/ˈfɪʃɪŋ/", meaning: "鱼竿", example: "Peter: Whose fishing rods are those?", exampleCn: "那些鱼竿是谁的？" },
      { word: "spend", pos: "v.", phonetic: "/spɛnd/", meaning: "花费（时间、金钱）", example: "Teng Fei: They're my father's. He spends a lot of / lots of time fishing.", exampleCn: "是我爸爸的。他花很多时间钓鱼。" },
      { word: "piano", pos: "n.", phonetic: "/piˈænoʊ/", meaning: "钢琴", example: "Peter: Hey, do you play the piano?", exampleCn: "嘿，你弹钢琴吗？" },
      { word: "together", pos: "adv.", phonetic: "/təˈɡɛð.ə(ɹ)/", meaning: "一起", example: "Peter: Do you often play ping-pong together?", exampleCn: "你们经常一起打乒乓球吗？" },
      { word: "sport", pos: "n.", phonetic: "/spɔːt/", meaning: "运动", example: "Teng Fei: Yes, we play every day / week. My grandpa loves sport.", exampleCn: "是的，我们每天 / 每周都打。我爷爷热爱运动。" },
      { word: "Ireland", pos: "n.", phonetic: "/ˈaɪərlənd/", meaning: "爱尔兰", example: "Hi, I'm Lily from Ireland.", exampleCn: "嗨，我是来自爱尔兰的莉莉。" },
      { word: "handsome", pos: "adj.", phonetic: "/ˈhæn.səm/", meaning: "英俊的", example: "He's very handsome.", exampleCn: "他非常英俊。" },
      { word: "knee", pos: "n.", phonetic: "/niː/", meaning: "膝盖", example: "My little brother, Sam, is on his knee.", exampleCn: "我的弟弟萨姆坐在他的膝盖上。" },
      { word: "chess", pos: "n.", phonetic: "/t͡ʃɛs/", meaning: "国际象棋", example: "Sam is seven, and he really likes chess.", exampleCn: "萨姆七岁，他真的很喜欢国际象棋。" },
      { word: "cousin", pos: "n.", phonetic: "/ˈkʌz.n̩/", meaning: "表（堂）兄弟姐妹", example: "My grandparents have three grandchildren: Sam, my cousin Lucy, and me.", exampleCn: "我的祖父母有三个孙辈：萨姆、我的表妹露西和我。" },
      { word: "grandchild", pos: "n.", phonetic: "/ˈɡrændtʃaɪld/", meaning: "孙辈（孙子、孙女等）", example: "They often say I'm their favourite grandchild, but I think they say the same thing to all of us!", exampleCn: "他们常说我是他们最喜欢的孙辈，但我觉得他们对我们所有人都这么说！" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "最喜欢的", example: "They often say I'm their favourite grandchild, but I think they say the same thing to all of us!", exampleCn: "他们常说我是他们最喜欢的孙辈，但我觉得他们对我们所有人都这么说！" },
      { word: "middle", pos: "n.", phonetic: "/ˈmɪdəl/", meaning: "中间", example: "My grandparents, Jack and Sarah, are in the middle.", exampleCn: "我的爷爷奶奶杰克和萨拉在中间。" },
      { word: "full name", pos: "n.", phonetic: "/fʊl/", meaning: "全名", example: "His name is Oscar.", exampleCn: "它叫奥斯卡。" },
      { word: "first name", pos: "n.", phonetic: "/fɪrst/", meaning: "名", example: "His name is Oscar.", exampleCn: "它叫奥斯卡。" },
      { word: "middle name", pos: "n.", phonetic: "/ˈmɪdəl/", meaning: "中间名", example: "My grandparents, Jack and Sarah, are in the middle.", exampleCn: "我的爷爷奶奶杰克和萨拉在中间。" },
      { word: "last name / surname", pos: "n.", phonetic: "/last/", meaning: "姓", example: "His name is Oscar.", exampleCn: "它叫奥斯卡。" },
      { word: "respect", pos: "n.", phonetic: "/ɹɪˈspɛkt/", meaning: "尊敬", example: "It shows great respect to my grandfather.", exampleCn: "这表达了对爷爷的极大尊敬。" },
      { word: "guess", pos: "v.", phonetic: "/ɡɛs/", meaning: "猜；猜测", example: "Can you guess why?", exampleCn: "你能猜到为什么吗？" },
      { word: "husband", pos: "n.", phonetic: "/ˈhʌz.bənd/", meaning: "丈夫", example: "Because in the UK, a woman often changes her family name to her husband's family name.", exampleCn: "因为在英国，女性常把自己的姓改成丈夫的姓。" },
      { word: "however", pos: "adv.", phonetic: "/hɑʊˈɛvə/", meaning: "然而", example: "Sometimes, however, the woman's last name and the man's last name are joined together.", exampleCn: "不过，有时女方的姓和男方的姓会合在一起。" },
      { word: "tie", pos: "n.", phonetic: "/taɪ/", meaning: "纽带；联系", example: "Names show family ties.", exampleCn: "姓名体现家庭纽带。" },
    ],
    sentences: [
      { en: "Teng Fei: Hi, Peter! Come in. / Welcome.", cn: "嗨，彼得！进来吧。/ 欢迎。" },
      { en: "Peter: Thanks. Oh, these ping-pong bats are nice. Whose are they?", cn: "谢谢。哦，这些乒乓球拍真不错。它们是谁的？" },
      { en: "Teng Fei: Well, this is my ping-pong bat, and the black / red one is my grandpa's.", cn: "嗯，这是我的乒乓球拍，那副黑色 / 红色的（球拍）是我爷爷的。" },
      { en: "Peter: Do you often play ping-pong together?", cn: "你们经常一起打乒乓球吗？" },
      { en: "Teng Fei: Yes, we play every day / week. My grandpa loves sport.", cn: "是的，我们每天 / 每周都打。我爷爷热爱运动。" },
      { en: "Peter: Whose fishing rods are those?", cn: "那些鱼竿是谁的？" },
      { en: "Teng Fei: They're my father's. He spends a lot of / lots of time fishing.", cn: "是我爸爸的。他花很多时间钓鱼。" },
      { en: "Peter: Hey, do you play the piano?", cn: "嘿，你弹钢琴吗？" },
      { en: "Teng Fei: No, I don't. It's my mother's piano. She can play it really / very well!", cn: "不，我不弹。那是我妈妈的钢琴。她弹得真的 / 非常好！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>We're Family!</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>Hi, Peter! Come in. / Welcome.</b><br>Come in. 和 Welcome. 都是迎接客人的口语表达，可单独成句。</li>
          <li><b>these ping-pong bats are nice</b><br>these 后接复数名词；nice 作表语。</li>
          <li><b>Whose are they?</b><br>Whose 引导特殊疑问句，问物品归属。</li>
          <li><b>this is my ping-pong bat</b><br>this is + 单数名词；my 是形容词性物主代词。</li>
          <li><b>the black / red one is my grandpa's</b><br>one 代替前面提到的 bat；my grandpa's 后省略 bat。</li>
          <li><b>Do you often play ping-pong together?</b><br>Do 引导一般疑问句；often 位于实义动词 play 之前。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>we play every day</b><br>every + 单数名词表示频率。</li>
          <li><b>My grandpa loves sport.</b><br>主语是第三人称单数，动词 love 加 -s。</li>
          <li><b>Whose fishing rods are those?</b><br>Whose + 复数名词 + are those? 问复数物品归属。</li>
          <li><b>They're my father's.</b><br>They're = They are；名词所有格表示归属。</li>
          <li><b>He spends a lot of time fishing.</b><br>spend time doing sth. 表示“花时间做某事”。</li>
          <li><b>do you play the piano?</b><br>play the + 乐器，乐器名词前加 the。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>She can play it really well!</b><br>can + 动词原形；well 是副词，修饰 play。</li>
          <li><b>I'm Lily from Ireland.</b><br>I'm + 名字 + from + 地点，用于自我介绍。</li>
          <li><b>Here's a photo of us.</b><br>Here's = Here is；of us 是介词短语，修饰 photo。</li>
          <li><b>I'm the one with the pink hat.</b><br>the one with... 用 with 短语限定“哪一个”。</li>
          <li><b>This is my dad, Fred, on the left.</b><br>Fred 是同位语；on the left 表示方位。</li>
          <li><b>He often plays tennis with me.</b><br>play + 球类运动，球类前不加 the；often 位于实义动词前。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>My little brother, Sam, is on his knee.</b><br>Sam 是同位语，补充说明主语；on his knee 表位置。</li>
          <li><b>Sam is seven, and he really likes chess.</b><br>and 连接两个并列分句；likes 是第三人称单数。</li>
          <li><b>She always reads me a story at night.</b><br>read sb. sth. 双宾语；always 位于实义动词前。</li>
          <li><b>My grandparents, Jack and Sarah, are in the middle.</b><br>复数主语 my grandparents 用 are。</li>
          <li><b>They're my dad's parents.</b><br>名词所有格 my dad's 表示“我爸爸的”。</li>
          <li><b>They have a dog.</b><br>have 表示“拥有”，主语是 they，用原形。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>My grandparents have three grandchildren: Sam, my cousin Lucy, and me.</b><br>冒号后列举；me 在句末作宾语，用宾格。</li>
          <li><b>but I think they say the same thing to all of us!</b><br>but 连接转折分句；think 后接宾语从句。</li>
          <li><b>My name is Alan, and I'm from the UK.</b><br>and 连接两个并列分句；be from 表示“来自”。</li>
          <li><b>Here most people have a first, middle, and last name.</b><br>Here 位于句首；三个并列名词用逗号和 and 连接。</li>
          <li><b>My full name is Alan Luke Wood.</b><br>英文姓名顺序为：名 + 中间名 + 姓。</li>
          <li><b>Alan is my first name, Luke is my middle name, and Wood is my last name.</b><br>三个并列分句，句式结构相同。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>We also call the last name a "family name" or "surname".</b><br>call + 宾语 + 宾补（名称）：call sth. sth.。</li>
          <li><b>My father's name is the same as my grandfather's.</b><br>the same as 表比较；my grandfather's 后省略 name。</li>
          <li><b>Can you guess why?</b><br>Can you...? 一般疑问句；why 引导宾语从句。</li>
          <li><b>It shows great respect to my grandfather.</b><br>show sth. to sb. 向某人表达/展示某物。</li>
          <li><b>People call my father George Charles Wood Junior</b><br>call sb. sth. 双宾语；Junior 表示同名的儿子。</li>
          <li><b>My mother's name was Linda Grant, but now her name is Linda Wood.</b><br>was 表示过去的情况；but 连接两个转折分句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Because in the UK, a woman often changes her family name to her husband's family name.</b><br>Because 引导原因状语从句；change A to B；主语三单，change 加 -s。</li>
          <li><b>Sometimes, however, the woman's last name and the man's last name are joined together.</b><br>however 作插入语；be joined 是被动语态。</li>
          <li><b>This allows both family names to live on.</b><br>allow sb./sth. to do sth. 允许……做……；live on 延续。</li>
          <li><b>Names show family ties.</b><br>主谓宾结构；tie 在此指抽象的“纽带”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>come in 进来</li>
          <li>ping-pong bat 乒乓球拍</li>
          <li>Whose are they? 它们是谁的</li>
          <li>my grandpa's 我爷爷的</li>
          <li>play ping-pong 打乒乓球</li>
          <li>every day 每天</li>
          <li>fishing rod 鱼竿</li>
          <li>a lot of / lots of time 许多时间</li>
          <li>spend time doing sth. 花时间做某事</li>
          <li>play the piano 弹钢琴</li>
          <li>play it really well 弹得非常好</li>
          <li>a photo of us 我们的一张照片</li>
          <li>the one with the pink hat 戴粉色帽子的那个人</li>
          <li>on the left 在左边</li>
          <li>on the right 在右边</li>
          <li>in the middle 在中间</li>
          <li>play tennis 打网球</li>
          <li>on his knee 在他的膝盖上</li>
          <li>read me a story 给我读故事</li>
          <li>at night 在晚上</li>
          <li>three grandchildren 三个孙辈</li>
          <li>the same thing 同样的事情</li>
          <li>all of us 我们所有人</li>
          <li>be from the UK 来自英国</li>
          <li>first name 名</li>
          <li>middle name 中间名</li>
          <li>last name / family name / surname 姓</li>
          <li>full name 全名</li>
          <li>the same as 与……一样</li>
          <li>show respect to 对……表示尊敬</li>
          <li>Junior / Senior 小 / 大（同名父子）</li>
          <li>change...to... 把……改成……</li>
          <li>be joined together 被连在一起</li>
          <li>live on 继续存在；延续下去</li>
          <li>family ties 家庭纽带</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "We're Family! · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · At Teng Fei's Home",
          sentences: [
            { en: "Teng Fei: Hi, Peter! Come in. / Welcome.", cn: "嗨，彼得！进来吧。/ 欢迎。" },
            { en: "Peter: Thanks. Oh, these ping-pong bats are nice. Whose are they?", cn: "谢谢。哦，这些乒乓球拍真不错。它们是谁的？" },
            { en: "Teng Fei: Well, this is my ping-pong bat, and the black / red one is my grandpa's.", cn: "嗯，这是我的乒乓球拍，那副黑色 / 红色的（球拍）是我爷爷的。" },
            { en: "Peter: Do you often play ping-pong together?", cn: "你们经常一起打乒乓球吗？" },
            { en: "Teng Fei: Yes, we play every day / week. My grandpa loves sport.", cn: "是的，我们每天 / 每周都打。我爷爷热爱运动。" },
            { en: "Peter: Whose fishing rods are those?", cn: "那些鱼竿是谁的？" },
            { en: "Teng Fei: They're my father's. He spends a lot of / lots of time fishing.", cn: "是我爸爸的。他花很多时间钓鱼。" },
            { en: "Peter: Hey, do you play the piano?", cn: "嘿，你弹钢琴吗？" },
            { en: "Teng Fei: No, I don't. It's my mother's piano. She can play it really / very well!", cn: "不，我不弹。那是我妈妈的钢琴。她弹得真的 / 非常好！" },
          ]
        },
        {
          heading: "Section B 1b · Lily's Family Photo",
          sentences: [
            { en: "Hi, I'm Lily from Ireland.", cn: "嗨，我是来自爱尔兰的莉莉。" },
            { en: "I love my big family.", cn: "我爱我的大家庭。" },
            { en: "Here's a photo of us.", cn: "这是我们的一张照片。" },
            { en: "I'm the one with the pink hat.", cn: "我就是戴粉色帽子的那个人。" },
            { en: "This is my dad, Fred, on the left.", cn: "这是我爸爸弗雷德，在左边。" },
            { en: "He's very handsome.", cn: "他非常英俊。" },
            { en: "He often plays tennis with me.", cn: "他经常和我打网球。" },
            { en: "My little brother, Sam, is on his knee.", cn: "我的弟弟萨姆坐在他的膝盖上。" },
            { en: "Sam is seven, and he really likes chess.", cn: "萨姆七岁，他真的很喜欢国际象棋。" },
            { en: "My mum, Jane, is on the right.", cn: "我妈妈简在右边。" },
            { en: "She's beautiful and kind.", cn: "她美丽又善良。" },
            { en: "She always reads me a story at night.", cn: "她总是在晚上给我读故事。" },
            { en: "My grandparents, Jack and Sarah, are in the middle.", cn: "我的爷爷奶奶杰克和萨拉在中间。" },
            { en: "They're my dad's parents.", cn: "他们是我爸爸的父母。" },
            { en: "They have a dog.", cn: "他们养了一只狗。" },
            { en: "His name is Oscar.", cn: "它叫奥斯卡。" },
            { en: "My grandparents have three grandchildren: Sam, my cousin Lucy, and me.", cn: "我的祖父母有三个孙辈：萨姆、我的表妹露西和我。" },
            { en: "They often say I'm their favourite grandchild, but I think they say the same thing to all of us!", cn: "他们常说我是他们最喜欢的孙辈，但我觉得他们对我们所有人都这么说！" },
          ]
        },
        {
          heading: "Reading Plus · Family Ties in Names",
          sentences: [
            { en: "Hello!", cn: "你好！" },
            { en: "My name is Alan, and I'm from the UK.", cn: "我叫艾伦，来自英国。" },
            { en: "Here most people have a first, middle, and last name.", cn: "在这里，大多数人都有名、中间名和姓。" },
            { en: "My full name is Alan Luke Wood.", cn: "我的全名是艾伦·卢克·伍德。" },
            { en: "Alan is my first name, Luke is my middle name, and Wood is my last name.", cn: "艾伦是我的名，卢克是我的中间名，伍德是我的姓。" },
            { en: "We also call the last name a \"family name\" or \"surname\".", cn: "我们也把姓叫作“family name”或“surname”。" },
            { en: "My grandfather also has three names.", cn: "我爷爷也有三个名字。" },
            { en: "His full name is George Charles Wood.", cn: "他的全名是乔治·查尔斯·伍德。" },
            { en: "My father's name is the same as my grandfather's.", cn: "我爸爸的名字和我爷爷的一样。" },
            { en: "Can you guess why?", cn: "你能猜到为什么吗？" },
            { en: "It shows great respect to my grandfather.", cn: "这表达了对爷爷的极大尊敬。" },
            { en: "People call my father George Charles Wood Junior, and they call my grandfather George Charles Wood Senior.", cn: "人们叫我爸爸乔治·查尔斯·伍德（小），叫我爷爷乔治·查尔斯·伍德（大）。" },
            { en: "My mother's name was Linda Grant, but now her name is Linda Wood.", cn: "我妈妈以前叫琳达·格兰特，但现在她叫琳达·伍德。" },
            { en: "Why is that?", cn: "为什么会这样呢？" },
            { en: "Because in the UK, a woman often changes her family name to her husband's family name.", cn: "因为在英国，女性常把自己的姓改成丈夫的姓。" },
            { en: "Sometimes, however, the woman's last name and the man's last name are joined together.", cn: "不过，有时女方的姓和男方的姓会合在一起。" },
            { en: "This allows both family names to live on.", cn: "这样两个姓氏都能延续下去。" },
            { en: "Names show family ties.", cn: "姓名体现家庭纽带。" },
            { en: "What do you think?", cn: "你怎么看？" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "Whose is the black / red ping-pong bat?",
        options: ["Teng Fei's.", "Peter's.", "Teng Fei's grandpa's.", "Teng Fei's father's."],
        answer: 2,
        explain: "原文：Well, this is my ping-pong bat, and the black / red one is my grandpa's. 所以另一副球拍是滕飞爷爷的。"
      },
      {
        type: "choice",
        question: "What does Teng Fei's father spend a lot of time doing?",
        options: ["Playing ping-pong.", "Fishing.", "Playing the piano.", "Reading."],
        answer: 1,
        explain: "原文：They're my father's. He spends a lot of / lots of time fishing. 可知滕飞的爸爸花很多时间钓鱼。"
      },
      {
        type: "choice",
        question: "Who can play the piano very well?",
        options: ["Teng Fei.", "Peter.", "Teng Fei's grandpa.", "Teng Fei's mother."],
        answer: 3,
        explain: "原文：It's my mother's piano. She can play it really / very well! 可知滕飞的妈妈钢琴弹得非常好。"
      },
      {
        type: "choice",
        question: "Where is Lily's little brother Sam in the photo?",
        options: ["On his dad's knee.", "On the left.", "In the middle.", "On the right."],
        answer: 0,
        explain: "原文：My little brother, Sam, is on his knee. his 指爸爸，所以萨姆坐在爸爸的膝盖上。"
      },
      {
        type: "choice",
        question: "What is Oscar?",
        options: ["Lily's cousin.", "Lily's dog.", "Lily's grandpa.", "Lily's brother."],
        answer: 1,
        explain: "原文：They have a dog. His name is Oscar. 可知奥斯卡是莉莉的祖父母养的狗。"
      },
      {
        type: "choice",
        question: "In the UK, what do people also call the last name?",
        options: ["First name.", "Middle name.", "Family name or surname.", "Junior."],
        answer: 2,
        explain: "原文：We also call the last name a \"family name\" or \"surname\". 可知姓也叫 family name 或 surname。"
      },
      {
        type: "choice",
        question: "Why is Alan's father's name the same as his grandfather's?",
        options: ["To show respect to his grandfather.", "Because he has no middle name.", "Because he is younger.", "Because he likes the name."],
        answer: 0,
        explain: "原文：My father's name is the same as my grandfather's. ... It shows great respect to my grandfather. 可知这是为了向爷爷表达尊敬。"
      },
      {
        type: "choice",
        question: "Why is Alan's mother's name now Linda Wood?",
        options: ["Because she likes the name Wood.", "Because in the UK a woman often changes her family name to her husband's.", "Because she has three names.", "Because her husband's first name is Wood."],
        answer: 1,
        explain: "原文：Because in the UK, a woman often changes her family name to her husband's family name. 可知英国女性婚后常随夫姓。"
      },
    ]
  },
  {
    id: 3,
    title: "Unit 3 My School",
    status: "ready",
    writing: {
      patterns: [
        { en: "Welcome to my school! It is big and beautiful.", cn: "欢迎来到我的学校！它又大又漂亮。" },
        { en: "The library is on the ___ floor, next to the ___.", cn: "图书馆在第___层，在___旁边。" },
        { en: "There is a playground behind our classroom building.", cn: "我们教学楼后面有一个操场。" },
        { en: "In front of the school gate, there is a garden with many flowers.", cn: "校门前面有一个种满鲜花的花园。" },
        { en: "My favourite place in school is the ___, because ___.", cn: "我在学校最喜欢的地方是___，因为___。" },
        { en: "Our school has ___ (number) teaching buildings and one sports hall.", cn: "我们学校有___栋教学楼和一个体育馆。" },
        { en: "Between the library and the canteen, there is a big tree.", cn: "图书馆和食堂之间有一棵大树。" },
        { en: "I love my school because it is like a second home to me.", cn: "我爱我的学校，因为它就像我的第二个家。" }
      ],
      groupA: [
        {
          title: "A Tour of My School",
          text: "Welcome to my school! It is big and beautiful, and I would like to show you around. When you walk through the school gate, you can see a garden with colourful flowers on your right. Behind the garden is our main teaching building, which has four floors. The classrooms are on the first and second floors, and the library is on the third floor, next to the computer room. There is a big, quiet reading room inside the library, and it is my favourite place in school, because I can read many interesting books there after class. Behind the teaching building, there is a large playground where we have P.E. classes and play sports games. On the left side of the playground, you can find our canteen, where we have lunch every day. I feel proud of my school, and I believe you will like it too once you see it with your own eyes.",
          cn: "欢迎来到我的学校！它又大又漂亮，我想带你四处看看。走进校门，你能看到右边有一个开满五颜六色鲜花的花园。花园后面是我们的主教学楼，一共四层。教室在一楼和二楼，图书馆在三楼，在电脑室旁边。图书馆里有一个安静的大阅览室，是我在学校最喜欢的地方，因为我课后可以在那里读很多有趣的书。教学楼后面有一个大操场，我们在那里上体育课，也在那里做运动游戏。操场左边是我们的食堂，我们每天都在那里吃午饭。我为我的学校感到骄傲，我相信你亲眼看到它以后也会喜欢它的。",
          html: "<p>Welcome to my school! It is big and beautiful, and I would like to show you around. When you walk through the school gate, you can see a garden with colourful flowers on your right.</p><p>Behind the garden is our main teaching building, which has four floors. <mark data-n=\"1\">The classrooms are on the first and second floors, and the library is on the third floor, next to the computer room.</mark> There is a big, quiet reading room inside the library, and it is my favourite place in school, because I can read many interesting books there after class.</p><p><mark data-n=\"2\">Behind the teaching building, there is a large playground where we have P.E. classes and play sports games.</mark> On the left side of the playground, you can find our canteen, where we have lunch every day.</p><p><mark data-n=\"3\">I feel proud of my school, and I believe you will like it too once you see it with your own eyes.</mark></p>",
          notes: [
            { n: 1, text: "用方位短语 on the first and second floors 并列楼层，再用 next to 具体说明图书馆的位置，信息清晰。" },
            { n: 2, text: "there be 句型 + where 引导定语从句，描述操场的位置和用途，句子信息量大且自然。" },
            { n: 3, text: "once 引导时间状语从句，表示“一旦……”，让结尾更有说服力。" }
          ]
        },
        {
          title: "Sunshine Middle School",
          text: "My school is called Sunshine Middle School, and it is not far from my home. In front of the school, there is a tall gate with our school's name on it. As soon as you enter, you will see a round garden in the middle of the school with a big tree in the centre. Our teaching buildings are on both sides of the garden: Building A is for Grade Seven, and Building B is for Grade Eight and Grade Nine. The art room and the music room are on the top floor of Building A, where we have our favourite classes every week. Near the back gate, there is a sports hall, and students often play badminton or table tennis there after school. My classroom is on the second floor, between the teachers' office and the art room, so it is very convenient for me to ask teachers questions. I really enjoy studying in such a pleasant place.",
          cn: "我的学校叫阳光中学，离我家不远。学校前面有一扇高大的校门，上面写着学校的名字。一进校门，你就会看到学校中央有一个圆形花园，花园中心有一棵大树。我们的教学楼分布在花园两侧：A楼是七年级的，B楼是八、九年级的。美术室和音乐室在A楼的顶层，我们每周都在那里上最喜欢的课。靠近后门的地方有一个体育馆，放学后同学们常常在那里打羽毛球或乒乓球。我的教室在二楼，在教师办公室和美术室之间，所以我向老师提问非常方便。我真的很喜欢在这样一个令人愉快的地方学习。",
          html: "<p>My school is called Sunshine Middle School, and it is not far from my home. In front of the school, there is a tall gate with our school's name on it. <mark data-n=\"1\">As soon as you enter, you will see a round garden in the middle of the school with a big tree in the centre.</mark></p><p>Our teaching buildings are on both sides of the garden: Building A is for Grade Seven, and Building B is for Grade Eight and Grade Nine. <mark data-n=\"2\">The art room and the music room are on the top floor of Building A, where we have our favourite classes every week.</mark></p><p>Near the back gate, there is a sports hall, and students often play badminton or table tennis there after school. <mark data-n=\"3\">My classroom is on the second floor, between the teachers' office and the art room, so it is very convenient for me to ask teachers questions.</mark> I really enjoy studying in such a pleasant place.</p>",
          notes: [
            { n: 1, text: "as soon as 引导时间状语从句，表示“一……就……”，使叙述衔接更自然流畅。" },
            { n: 2, text: "where 引导定语从句修饰 the top floor，补充说明在那里发生的活动。" },
            { n: 3, text: "between A and B 表示方位，so 引导结果状语，说明位置带来的便利，逻辑清晰。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My Comfortable School",
          en: "My school is not very big, but it is very comfortable. There is a small garden in front of the school gate, and a tall tree stands beside it. Our teaching building has three floors. My classroom is on the second floor, next to the music room. Behind the building, there is a playground where we often play basketball after class, and some students practise running there too. The library is my favourite place because it is quiet and has many interesting books about science and history. I enjoy spending my free time there every week. On rainy days, we read books in the reading corner instead of playing outside.",
          cn: "我的学校不是很大，但非常舒适。校门前面有一个小花园，旁边立着一棵高大的树。我们的教学楼有三层。我的教室在二楼，紧挨着音乐室。教学楼后面有一个操场，我们下课后经常在那里打篮球，也有些同学在那里练习跑步。图书馆是我最喜欢的地方，因为它很安静，有很多关于科学和历史的有趣的书。我每周都喜欢在那里度过我的空闲时间。下雨天的时候，我们会在阅读角看书，而不是在外面玩。"
        },
        {
          title: "Green Hill Middle School",
          en: "I study at Green Hill Middle School. The school has two teaching buildings, a library, and a big sports hall. My classroom is in Building One, on the first floor, next to the teachers' office. There is a lovely garden between the two buildings, and students like to sit there and chat during break time, especially on sunny days. The canteen is behind Building Two, and the food there is always delicious and cheap. I think my school is a wonderful place to learn and make friends. On weekends, some teachers even open the library for students who want extra study time.",
          cn: "我在青山中学读书。学校有两栋教学楼、一个图书馆和一个大体育馆。我的教室在一号楼一楼，紧挨着教师办公室。两栋楼之间有一个漂亮的花园，课间休息时同学们喜欢坐在那里聊天，尤其是在晴天。食堂在二号楼后面，那里的食物总是既好吃又便宜。我觉得我的学校是一个学习和交朋友的好地方。周末的时候，有些老师甚至会为想要额外学习时间的学生开放图书馆。"
        }
      ]
    },
    vocab: [
      { word: "classroom", pos: "n.", phonetic: "/ˈklɑːsɹʊm/", meaning: "教室", example: "Mum: What's your new classroom like, Peter?", exampleCn: "彼得，你的新教室是什么样的？" },
      { word: "large", pos: "adj.", phonetic: "/ˈlɑːd͡ʒ/", meaning: "大的", example: "Peter: It's large. There are 40 student desks in the room. And a teacher's desk in front of the blackboard.", exampleCn: "它很大。房间里摆着四十张学生课桌。黑板前面是一张讲台。" },
      { word: "special", pos: "adj.", phonetic: "/ˈspɛ.ʃəl/", meaning: "特别的；特殊的", example: "Mum: That's nice. What's special in your classroom?", exampleCn: "那真好。你们教室有什么特别的东西吗？" },
      { word: "blackboard", pos: "n.", phonetic: "/ˈblækbɔːd/", meaning: "黑板", example: "Peter: It's large. There are 40 student desks in the room. And a teacher's desk in front of the blackboard.", exampleCn: "它很大。房间里摆着四十张学生课桌。黑板前面是一张讲台。" },
      { word: "whiteboard", pos: "n.", phonetic: "/ˈwaɪtbɔːd/", meaning: "白板", example: "Peter: There's a smart whiteboard next to the blackboard. Oh, and there's another blackboard at the back of the classroom.", exampleCn: "黑板旁边有一块智能白板。哦，教室后面还有另一块黑板。" },
      { word: "notice", pos: "n.", phonetic: "/ˈnəʊtɪs/", meaning: "通知", example: "Peter: Yes, we put up important notices there.", exampleCn: "是的，我们在那里张贴重要通知。" },
      { word: "locker", pos: "n.", phonetic: "/ˈlɑːkər/", meaning: "有锁的储物柜", example: "Mum: Are there any lockers in the classroom?", exampleCn: "教室里有储物柜吗？" },
      { word: "drawer", pos: "n.", phonetic: "/dɹɔː(ɹ)/", meaning: "抽屉", example: "Peter: No, there aren't. We put our things in the desk drawers.", exampleCn: "不，没有。我们把东西放在课桌抽屉里。" },
      { word: "modern", pos: "adj.", phonetic: "/ˈmɒd(ə)n/", meaning: "现代的；当代的", example: "There are many modern buildings.", exampleCn: "那里有许多现代建筑。" },
      { word: "building", pos: "n.", phonetic: "/ˈbɪl.dɪŋ/", meaning: "建筑物；房子", example: "There are many modern buildings.", exampleCn: "那里有许多现代建筑。" },
      { word: "sports field", pos: "n.", phonetic: "/spɔːts/", meaning: "运动场", example: "There's a large sports field next to the teachers' building.", exampleCn: "教师楼旁边有一个大运动场。" },
      { word: "raise", pos: "v.", phonetic: "/ɹeɪz/", meaning: "使升高；升起", example: "Every Monday we raise the flag there.", exampleCn: "每周一我们在那里升旗。" },
      { word: "flag", pos: "n.", phonetic: "/flæɡ/", meaning: "旗；旗帜", example: "Every Monday we raise the flag there.", exampleCn: "每周一我们在那里升旗。" },
      { word: "change", pos: "v.", phonetic: "/tʃeɪndʒ/", meaning: "改变；更换", example: "Every week, we change seats.", exampleCn: "每周我们换座位。" },
      { word: "seat", pos: "n.", phonetic: "/siːt/", meaning: "座位", example: "Every week, we change seats.", exampleCn: "每周我们换座位。" },
      { word: "dining hall", pos: "n.", phonetic: "/ˈdaɪnɪŋ(ɡ)/", meaning: "餐厅；食堂", example: "The dining hall is across from the sports field.", exampleCn: "餐厅在运动场对面。" },
      { word: "delicious", pos: "adj.", phonetic: "/dɪˈlɪʃəs/", meaning: "美味的；可口的", example: "They make delicious jiaozi.", exampleCn: "他们做的饺子很好吃。" },
      { word: "yours", pos: "pron.", phonetic: "/jɔː(ɹ)z/", meaning: "你的（用于书信结尾）", example: "Yours, Peter", exampleCn: "你的朋友，彼得" },
      { word: "floating", pos: "adj.", phonetic: "/ˈfləʊtɪŋ/", meaning: "漂浮的", example: "I study on a \"floating school\".", exampleCn: "我在一所“水上学校”学习。" },
      { word: "boat", pos: "n.", phonetic: "/bəʊt/", meaning: "小船", example: "The boat picks me up early in the morning.", exampleCn: "小船一大早就来接我。" },
      { word: "river", pos: "n.", phonetic: "/ˈɹɪvə/", meaning: "河流", example: "There are several boats on the river at the same time.", exampleCn: "河上同时有好几艘船。" },
      { word: "several", pos: "adj.", phonetic: "/ˈsɛv(ə)ɹəl/", meaning: "几个；数个", example: "There are several boats on the river at the same time.", exampleCn: "河上同时有好几艘船。" },
      { word: "each", pos: "adj.", phonetic: "/iːt͡ʃ/", meaning: "每个；各自", example: "Each boat has one teacher and one class.", exampleCn: "每艘船有一位老师和一节课。" },
      { word: "subject", pos: "n.", phonetic: "/ˈsʌb.dʒɪkt/", meaning: "科目；学科", example: "The teacher teaches us all the subjects.", exampleCn: "老师教我们所有科目。" },
      { word: "wooden", pos: "adj.", phonetic: "/ˈwʊdən/", meaning: "木制的", example: "We sit at wooden desks.", exampleCn: "我们坐在木课桌前。" },
      { word: "sunlight", pos: "n.", phonetic: "/ˈsʌnˌlaɪt/", meaning: "阳光", example: "Big windows bring in lots of sunlight and fresh air.", exampleCn: "大窗户带来充足的阳光和新鲜空气。" },
      { word: "power", pos: "n.", phonetic: "/ˈpaʊ.ə(ɹ)/", meaning: "电力；动力", example: "There's a computer next to it, and it gets its power from the sun.", exampleCn: "黑板旁边有一台电脑，它的电来自太阳。" },
    ],
    sentences: [
      { en: "Mum: What's your new classroom like, Peter?", cn: "彼得，你的新教室是什么样的？" },
      { en: "Peter: It's large. There are 40 student desks in the room. And a teacher's desk in front of the blackboard.", cn: "它很大。房间里摆着四十张学生课桌。黑板前面是一张讲台。" },
      { en: "Mum: Where do you sit?", cn: "你坐在哪里？" },
      { en: "Peter: I sit in the middle of the classroom.", cn: "我坐在教室中间。" },
      { en: "Mum: That's nice. What's special in your classroom?", cn: "那真好。你们教室有什么特别的东西吗？" },
      { en: "Peter: There's a smart whiteboard next to the blackboard. Oh, and there's another blackboard at the back of the classroom.", cn: "黑板旁边有一块智能白板。哦，教室后面还有另一块黑板。" },
      { en: "Mum: Another blackboard?", cn: "还有一块黑板？" },
      { en: "Peter: Yes, we put up important notices there.", cn: "是的，我们在那里张贴重要通知。" },
      { en: "Mum: Are there any lockers in the classroom?", cn: "教室里有储物柜吗？" },
      { en: "Peter: No, there aren't. We put our things in the desk drawers.", cn: "不，没有。我们把东西放在课桌抽屉里。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>My School</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>What's your new classroom like, Peter?</b><br>What's ... like? 用于询问人或事物的特点、情况。</li>
          <li><b>It's large.</b><br>It's = It is；主语 + be + 形容词（主系表）。</li>
          <li><b>There are 40 student desks in the room.</b><br>There are + 复数名词 + 地点，表示“有……”。</li>
          <li><b>a teacher's desk in front of the blackboard</b><br>in front of 表位置；teacher's desk 用名词所有格。</li>
          <li><b>Where do you sit?</b><br>Where + do + 主语 + 动词? 询问位置。</li>
          <li><b>I sit in the middle of the classroom.</b><br>in the middle of + 名词，表示“在……中间”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>What's special in your classroom?</b><br>What's special? 询问“什么是特别的”。</li>
          <li><b>There's a smart whiteboard next to the blackboard.</b><br>There is + 单数名词；next to 表位置。</li>
          <li><b>there's another blackboard at the back of the classroom</b><br>another + 单数名词；at the back of 表位置。</li>
          <li><b>we put up important notices there</b><br>put up 表示“张贴”；there 作地点副词。</li>
          <li><b>Are there any lockers in the classroom?</b><br>Are there any + 复数名词? 一般疑问句。</li>
          <li><b>No, there aren't.</b><br>There be 句型的否定回答。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>We put our things in the desk drawers.</b><br>put sth. in... 把某物放进……。</li>
          <li><b>Hi Flora,</b><br>英文邮件的称呼语，后面用逗号。</li>
          <li><b>Thanks for your email.</b><br>Thanks for + 名词，表示感谢。</li>
          <li><b>To answer your question, my new school is great!</b><br>To answer... 不定式短语作状语，引出答语。</li>
          <li><b>There are many modern buildings.</b><br>There are + 复数名词，表示“有……”。</li>
          <li><b>There's a large sports field next to the teachers' building.</b><br>next to 表位置；teachers' 是复数名词所有格，只加 '。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>All the students go there and do exercises together in the morning.</b><br>all the + 复数名词；and 连接两个并列谓语。</li>
          <li><b>Every Monday we raise the flag there.</b><br>Every + 单数名词作时间状语，谓语用原形。</li>
          <li><b>It's a special way to start the week.</b><br>a way to do sth. 表示“做某事的方式”。</li>
          <li><b>The classroom building is behind the sports field.</b><br>behind 表位置，与 in front of 相对。</li>
          <li><b>We spend most of the time in our classroom.</b><br>spend + 时间 + 地点，表示“在某处度过时间”。</li>
          <li><b>Every week, we change seats.</b><br>change + 复数名词，表示“更换”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>This week I sit next to my best friend, Han Lin.</b><br>next to 表位置；Han Lin 是同位语。</li>
          <li><b>It's my favourite place because there are many kinds of food.</b><br>because 引导原因状语从句；many kinds of 表示“许多种”。</li>
          <li><b>How about your school?</b><br>How about...? 用于询问对方的情况或征求意见。</li>
          <li><b>Yours, Peter</b><br>英文邮件的结尾格式：Yours, + 署名。</li>
          <li><b>My name is Sadia Khatun.</b><br>My name is... 用于自我介绍。</li>
          <li><b>I'm from Bangladesh.</b><br>be from + 地点，表示“来自”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>It's difficult to walk on some roads in the rainy season here.</b><br>It's + 形容词 + to do sth. 句型；in the rainy season 是时间状语。</li>
          <li><b>So how do I go to school?</b><br>特殊疑问句：So 承接上文，how 询问方式。</li>
          <li><b>It's easy!</b><br>It's + 形容词，表示“这很……”。</li>
          <li><b>The school comes to me!</b><br>come to + 人，拟人化的表达。</li>
          <li><b>I study on a "floating school".</b><br>on + 名词表示地点；引号表示特殊名称。</li>
          <li><b>My floating school is a "school bus" and classroom all in one.</b><br>A and B all in one 表示“A 和 B 合为一体”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>The boat picks me up early in the morning.</b><br>pick sb. up 表示“接某人”；early in the morning 清晨。</li>
          <li><b>There are several boats on the river at the same time.</b><br>There are + 复数名词 + 地点；at the same time 作时间状语。</li>
          <li><b>Each boat has one teacher and one class.</b><br>each + 单数名词，谓语动词用第三人称单数。</li>
          <li><b>The teacher teaches us all the subjects.</b><br>teach sb. sth. 双宾语结构；teaches 是第三人称单数。</li>
          <li><b>Big windows bring in lots of sunlight and fresh air.</b><br>bring in + 名词；lots of 表示“许多”。</li>
          <li><b>it gets its power from the sun</b><br>get sth. from... 从……获得某物；主语 it 是第三人称单数，用 gets。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>At the end of the school day, the boat takes me home.</b><br>at the end of + 名词；take sb. home 中 home 前不加 to。</li>
          <li><b>I learn a lot at my school and have fun too.</b><br>learn a lot 学到很多；have fun 是固定搭配。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>What's ... like? ……是什么样的</li>
          <li>student desks 学生课桌</li>
          <li>in front of the blackboard 在黑板前面</li>
          <li>in the middle of the classroom 在教室中间</li>
          <li>smart whiteboard 智能白板</li>
          <li>next to the blackboard 在黑板旁边</li>
          <li>at the back of the classroom 在教室后面</li>
          <li>put up important notices 张贴重要通知</li>
          <li>in the desk drawers 在课桌抽屉里</li>
          <li>Are there any lockers? 有储物柜吗</li>
          <li>thanks for 因……而感谢</li>
          <li>to answer your question 回答你的问题</li>
          <li>modern buildings 现代建筑</li>
          <li>sports field 运动场</li>
          <li>teachers' building 教师楼</li>
          <li>do exercises 做操</li>
          <li>raise the flag 升旗</li>
          <li>a special way to start the week 开启一周的特别方式</li>
          <li>spend most of the time 花大部分时间</li>
          <li>change seats 换座位</li>
          <li>next to my best friend 在我最好的朋友旁边</li>
          <li>across from the sports field 在运动场对面</li>
          <li>many kinds of food 许多种食物</li>
          <li>How about ...? ……怎么样</li>
          <li>be from Bangladesh 来自孟加拉国</li>
          <li>in the rainy season 在雨季</li>
          <li>go to school 去上学</li>
          <li>floating school 水上学校</li>
          <li>all in one 合为一体</li>
          <li>pick me up 接我</li>
          <li>early in the morning 清晨</li>
          <li>at the same time 同时</li>
          <li>all the subjects 所有科目</li>
          <li>sit at wooden desks 坐在木课桌前</li>
          <li>bring in lots of sunlight 带来充足的阳光</li>
          <li>fresh air 新鲜空气</li>
          <li>at the front 在前面</li>
          <li>get its power from the sun 从太阳获得电力</li>
          <li>at the end of the school day 在放学时</li>
          <li>have fun 玩得开心</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "My School · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Peter's New Classroom",
          sentences: [
            { en: "Mum: What's your new classroom like, Peter?", cn: "彼得，你的新教室是什么样的？" },
            { en: "Peter: It's large. There are 40 student desks in the room. And a teacher's desk in front of the blackboard.", cn: "它很大。房间里摆着四十张学生课桌。黑板前面是一张讲台。" },
            { en: "Mum: Where do you sit?", cn: "你坐在哪里？" },
            { en: "Peter: I sit in the middle of the classroom.", cn: "我坐在教室中间。" },
            { en: "Mum: That's nice. What's special in your classroom?", cn: "那真好。你们教室有什么特别的东西吗？" },
            { en: "Peter: There's a smart whiteboard next to the blackboard. Oh, and there's another blackboard at the back of the classroom.", cn: "黑板旁边有一块智能白板。哦，教室后面还有另一块黑板。" },
            { en: "Mum: Another blackboard?", cn: "还有一块黑板？" },
            { en: "Peter: Yes, we put up important notices there.", cn: "是的，我们在那里张贴重要通知。" },
            { en: "Mum: Are there any lockers in the classroom?", cn: "教室里有储物柜吗？" },
            { en: "Peter: No, there aren't. We put our things in the desk drawers.", cn: "不，没有。我们把东西放在课桌抽屉里。" },
          ]
        },
        {
          heading: "Section B 1b · Peter's Email to Flora",
          sentences: [
            { en: "Hi Flora,", cn: "嗨，弗洛拉：" },
            { en: "Thanks for your email.", cn: "谢谢你的邮件。" },
            { en: "To answer your question, my new school is great!", cn: "回答你的问题：我的新学校很棒！" },
            { en: "It's very beautiful.", cn: "它非常美丽。" },
            { en: "There are many modern buildings.", cn: "那里有许多现代建筑。" },
            { en: "There's a large sports field next to the teachers' building.", cn: "教师楼旁边有一个大运动场。" },
            { en: "All the students go there and do exercises together in the morning.", cn: "所有学生早上都去那里一起做操。" },
            { en: "It's amazing!", cn: "太棒了！" },
            { en: "Every Monday we raise the flag there.", cn: "每周一我们在那里升旗。" },
            { en: "It's a special way to start the week.", cn: "这是开启一周的特别方式。" },
            { en: "The classroom building is behind the sports field.", cn: "教学楼在运动场后面。" },
            { en: "We spend most of the time in our classroom.", cn: "我们大部分时间都在教室里。" },
            { en: "It's big and clean.", cn: "它又大又干净。" },
            { en: "Every week, we change seats.", cn: "每周我们换座位。" },
            { en: "This week I sit next to my best friend, Han Lin.", cn: "这周我坐在我最好的朋友韩林旁边。" },
            { en: "The dining hall is across from the sports field.", cn: "餐厅在运动场对面。" },
            { en: "It's my favourite place because there are many kinds of food.", cn: "这是我最喜欢的地方，因为那里有很多种食物。" },
            { en: "I love the Chinese food there.", cn: "我喜欢那里的中餐。" },
            { en: "They make delicious jiaozi.", cn: "他们做的饺子很好吃。" },
            { en: "How about your school?", cn: "你的学校怎么样？" },
            { en: "Yours, Peter", cn: "你的朋友，彼得" },
          ]
        },
        {
          heading: "Reading Plus · My Floating School",
          sentences: [
            { en: "My name is Sadia Khatun.", cn: "我叫萨迪娅·哈通。" },
            { en: "I'm from Bangladesh.", cn: "我来自孟加拉国。" },
            { en: "It's difficult to walk on some roads in the rainy season here.", cn: "在这里的雨季，有些路很难走。" },
            { en: "So how do I go to school?", cn: "那么我怎么去上学呢？" },
            { en: "It's easy!", cn: "很简单！" },
            { en: "The school comes to me!", cn: "学校来到我身边！" },
            { en: "I study on a \"floating school\".", cn: "我在一所“水上学校”学习。" },
            { en: "My floating school is a \"school bus\" and classroom all in one.", cn: "我的水上学校是“校车”和教室合二为一。" },
            { en: "The boat picks me up early in the morning.", cn: "小船一大早就来接我。" },
            { en: "Our classroom is on the boat too.", cn: "我们的教室也在船上。" },
            { en: "There are several boats on the river at the same time.", cn: "河上同时有好几艘船。" },
            { en: "Each boat has one teacher and one class.", cn: "每艘船有一位老师和一节课。" },
            { en: "The teacher teaches us all the subjects.", cn: "老师教我们所有科目。" },
            { en: "The boat is long and wide.", cn: "船又长又宽。" },
            { en: "We sit at wooden desks.", cn: "我们坐在木课桌前。" },
            { en: "Big windows bring in lots of sunlight and fresh air.", cn: "大窗户带来充足的阳光和新鲜空气。" },
            { en: "There's a blackboard at the front.", cn: "前面有一块黑板。" },
            { en: "There's a computer next to it, and it gets its power from the sun.", cn: "黑板旁边有一台电脑，它的电来自太阳。" },
            { en: "At the end of the school day, the boat takes me home.", cn: "在放学时，小船送我回家。" },
            { en: "I learn a lot at my school and have fun too.", cn: "我在学校学到很多，也玩得很开心。" },
            { en: "I love my floating school!", cn: "我爱我的水上学校！" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "How many student desks are there in Peter's new classroom?",
        options: ["14.", "40.", "41.", "50."],
        answer: 1,
        explain: "原文：It's large. There are 40 student desks in the room. 可知新教室里有四十张学生课桌。"
      },
      {
        type: "choice",
        question: "Where is the smart whiteboard in Peter's classroom?",
        options: ["Next to the blackboard.", "In front of the blackboard.", "At the back of the classroom.", "Behind the teacher's desk."],
        answer: 0,
        explain: "原文：There's a smart whiteboard next to the blackboard. 可知智能白板在黑板旁边。"
      },
      {
        type: "choice",
        question: "What do Peter and his classmates put up on the blackboard at the back?",
        options: ["Photos.", "Maps.", "Important notices.", "Drawings."],
        answer: 2,
        explain: "原文：Oh, and there's another blackboard at the back of the classroom. ... Yes, we put up important notices there. 可知他们在后面的黑板上张贴重要通知。"
      },
      {
        type: "choice",
        question: "What do all the students do on the sports field in the morning?",
        options: ["Play football.", "Do exercises together.", "Have a meeting.", "Read books."],
        answer: 1,
        explain: "原文：All the students go there and do exercises together in the morning. 可知学生们早上在运动场一起做操。"
      },
      {
        type: "choice",
        question: "Where does Peter sit this week?",
        options: ["At the back of the classroom.", "In the middle of the classroom.", "Next to his best friend, Han Lin.", "In front of the blackboard."],
        answer: 2,
        explain: "原文：This week I sit next to my best friend, Han Lin. 可知这周彼得坐在好朋友韩林旁边。"
      },
      {
        type: "choice",
        question: "Why is the dining hall Peter's favourite place?",
        options: ["Because it is big and clean.", "Because he can see the sports field.", "Because there are many kinds of food.", "Because it is across from the classroom."],
        answer: 2,
        explain: "原文：The dining hall is across from the sports field. It's my favourite place because there are many kinds of food. 可知原因是有很多种食物。"
      },
      {
        type: "choice",
        question: "How does Sadia go to school in the rainy season?",
        options: ["By boat — the school comes to her.", "On foot.", "By bus.", "By bike."],
        answer: 0,
        explain: "原文：It's difficult to walk on some roads in the rainy season here. So how do I go to school? It's easy! The school comes to me! 可知学校用船来接她。"
      },
      {
        type: "choice",
        question: "Where does the computer on the boat get its power?",
        options: ["From the river.", "From the sun.", "From the teacher.", "From the school."],
        answer: 1,
        explain: "原文：There's a computer next to it, and it gets its power from the sun. 可知电脑的电力来自太阳。"
      },
    ]
  },
  {
    id: 4,
    title: "Unit 4 My Favourite Subject",
    status: "ready",
    writing: {
      patterns: [
        { en: "My favourite subject is ___, because it is ___.", cn: "我最喜欢的科目是___，因为它___。" },
        { en: "I think ___ is more interesting than ___.", cn: "我认为___比___更有趣。" },
        { en: "Our ___ teacher is very ___, so many students like his/her class.", cn: "我们的___老师非常___，所以很多学生都喜欢他/她的课。" },
        { en: "On Mondays, we have ___ in the morning and ___ in the afternoon.", cn: "周一，我们上午上___课，下午上___课。" },
        { en: "I am good at ___, but I am weak in ___.", cn: "我擅长___，但我不太擅长___。" },
        { en: "What is your favourite subject? Why do you like it?", cn: "你最喜欢的科目是什么？你为什么喜欢它？" },
        { en: "Studying ___ helps me understand the world better.", cn: "学习___帮助我更好地理解世界。" },
        { en: "I hope to improve my ___ in the coming term.", cn: "我希望在接下来的学期里提高我的___。" }
      ],
      groupA: [
        {
          title: "Why I Love Science",
          text: "My favourite subject is science, and I have liked it since I was in primary school. Our science teacher, Mr Li, is funny and patient, so almost every student enjoys his class. Every week, we have three science classes, and we often do small experiments in the lab. Last Friday, we learned how plants take in water, and I found it fascinating to watch the experiment with my own eyes. Although science can sometimes be difficult, I never give up when I meet a hard problem, because solving it makes me feel proud. Compared with other subjects, I think science is more interesting than maths, because it connects closely with our daily life. For example, we can use science to explain why the sky is blue or why ice melts. I hope I can become a scientist one day, so studying science hard now is very important for my future dream.",
          cn: "我最喜欢的科目是科学，从小学起我就一直喜欢它。我们的科学老师李老师风趣又耐心，所以几乎每个学生都喜欢他的课。我们每周有三节科学课，还经常在实验室做小实验。上周五，我们学习了植物如何吸收水分，我亲眼看着这个实验，觉得非常神奇。虽然科学有时会很难，但我遇到难题时从不放弃，因为解决难题让我感到自豪。和其他科目相比，我认为科学比数学更有趣，因为它和我们的日常生活紧密相连。比如，我们可以用科学知识解释天空为什么是蓝色的，或者冰为什么会融化。我希望将来能成为一名科学家，所以现在努力学习科学对我未来的梦想非常重要。",
          html: "<p>My favourite subject is science, and I have liked it since I was in primary school. Our science teacher, Mr Li, is funny and patient, so almost every student enjoys his class.</p><p>Every week, we have three science classes, and we often do small experiments in the lab. Last Friday, we learned how plants take in water, and I found it fascinating to watch the experiment with my own eyes. <mark data-n=\"1\">Although science can sometimes be difficult, I never give up when I meet a hard problem, because solving it makes me feel proud.</mark></p><p><mark data-n=\"2\">Compared with other subjects, I think science is more interesting than maths, because it connects closely with our daily life.</mark> For example, we can use science to explain why the sky is blue or why ice melts.</p><p><mark data-n=\"3\">I hope I can become a scientist one day, so studying science hard now is very important for my future dream.</mark></p>",
          notes: [
            { n: 1, text: "although 引导让步状语从句，再用 when 引导时间从句，because 补充原因，句子层层递进。" },
            { n: 2, text: "比较级 more...than... 搭配 compared with 短语开头，使对比更加有力。" },
            { n: 3, text: "so 引导结果状语从句，把梦想和现在的学习联系起来，结尾升华主题。" }
          ]
        },
        {
          title: "My Favourite Subject Is English",
          text: "Among all the subjects, I like English the best. Our English teacher, Miss Wang, is patient and always encourages us to speak in class. We have four English classes every week: two in the morning and two in the afternoon. What I enjoy most is reading English stories and learning new words from them. Although I am weak in grammar, I never stop practising, and I believe I will improve soon. Compared with Chinese, I find English more exciting, because it opens a window to a different culture. Last term, I joined an English speech competition, and I was surprised at how much progress I had made. Studying English well not only helps me get good grades, but also helps me make friends from other countries in the future. I hope to keep working hard on my English in this coming term.",
          cn: "在所有科目中，我最喜欢英语。我们的英语老师王老师很有耐心，总是鼓励我们在课堂上开口说英语。我们每周有四节英语课：上午两节，下午两节。我最喜欢的是阅读英语故事，并从中学习新单词。虽然我语法比较弱，但我从不停止练习，我相信自己很快会进步。和语文相比，我觉得英语更令人兴奋，因为它为我打开了了解不同文化的一扇窗。上学期，我参加了一次英语演讲比赛，我惊讶地发现自己进步了这么多。学好英语不仅能帮我取得好成绩，将来还能帮我结交来自其他国家的朋友。我希望在接下来的学期里继续努力学好英语。",
          html: "<p>Among all the subjects, I like English the best. Our English teacher, Miss Wang, is patient and always encourages us to speak in class. We have four English classes every week: two in the morning and two in the afternoon.</p><p>What I enjoy most is reading English stories and learning new words from them. <mark data-n=\"1\">Although I am weak in grammar, I never stop practising, and I believe I will improve soon.</mark></p><p><mark data-n=\"2\">Compared with Chinese, I find English more exciting, because it opens a window to a different culture.</mark> Last term, I joined an English speech competition, and I was surprised at how much progress I had made.</p><p><mark data-n=\"3\">Studying English well not only helps me get good grades, but also helps me make friends from other countries in the future.</mark> I hope to keep working hard on my English in this coming term.</p>",
          notes: [
            { n: 1, text: "although 引导让步状语从句，三个并列分句用 and 连接，表达坚持努力的态度。" },
            { n: 2, text: "compared with 短语 + find + 宾语 + 比较级形容词，表达个人感受和对比结论。" },
            { n: 3, text: "not only...but also... 并列结构，连接两个好处，使内容更充实、更有说服力。" }
          ]
        }
      ],
      groupB: [
        {
          title: "Why I Like History",
          en: "My favourite subject is history. I like it because the stories about the past are always exciting. Our history teacher, Mr Zhang, often tells us interesting facts that are not in the textbook. We have two history classes a week, usually on Tuesday and Thursday afternoons. I am good at remembering dates and events, but sometimes I find it hard to write long answers. I believe studying history helps me understand how our country has changed over time. I hope to read more history books in my free time this term.",
          cn: "我最喜欢的科目是历史。我喜欢它，因为关于过去的故事总是很精彩。我们的历史老师张老师常常给我们讲课本上没有的有趣知识。我们每周有两节历史课，通常在周二和周四下午。我擅长记日期和事件，但有时觉得写长篇答案有点难。我相信学习历史能帮助我理解我们国家是如何随时间变化的。我希望这学期在空闲时间多读一些历史书。"
        },
        {
          title: "My Favourite Subject Is Maths",
          en: "I like maths the most among all my subjects. Our maths teacher is strict but very helpful, and she always explains difficult problems step by step. We have maths class every day, usually in the morning. I am good at solving number problems quickly, but I am still weak in geometry. My classmates and I often discuss difficult questions together after school, and this helps us all improve. I think maths trains my brain to think clearly and logically. I hope to get a higher score in the next maths exam.",
          cn: "在我所有的科目中，我最喜欢数学。我们的数学老师很严格，但非常乐于助人，她总是一步一步地讲解难题。我们每天都有数学课，通常在上午。我擅长快速解决数字问题，但在几何方面还比较薄弱。放学后，我和同学们经常一起讨论难题，这帮助我们都有所进步。我认为数学训练了我清晰、有逻辑地思考问题的能力。我希望在下次数学考试中取得更高的分数。"
        }
      ]
    },
    vocab: [
      { word: "subject", pos: "n.", phonetic: "/ˈsʌb.dʒɪkt/", meaning: "科目；学科", example: "Emma: History. It's my favourite subject.", exampleCn: "历史。这是我最喜欢的科目。" },
      { word: "history", pos: "n.", phonetic: "/ˈhɪst(ə)ɹi/", meaning: "历史；历史课", example: "Emma: History. It's my favourite subject.", exampleCn: "历史。这是我最喜欢的科目。" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "最喜欢的", example: "Emma: History. It's my favourite subject.", exampleCn: "历史。这是我最喜欢的科目。" },
      { word: "interesting", pos: "adj.", phonetic: "/ˈɪnt(ə)ɹɛstɪŋ/", meaning: "有趣的", example: "Emma: It's interesting to learn about the past.", exampleCn: "了解过去很有趣。" },
      { word: "past", pos: "n.", phonetic: "/pɑːst/", meaning: "过去；过去的事情", example: "Emma: It's interesting to learn about the past.", exampleCn: "了解过去很有趣。" },
      { word: "useful", pos: "adj.", phonetic: "/ˈjuːsfəl/", meaning: "有用的；有益的", example: "Meimei: My favourite subject is English. It's useful, and my English teacher is really nice. How about you, Binbin?", exampleCn: "我最喜欢的科目是英语。它很有用，而且我的英语老师非常好。你呢，彬彬？" },
      { word: "maths", pos: "n.", phonetic: "/mæθs/", meaning: "数学", example: "Binbin: I like all the subjects, but my favourite is maths.", exampleCn: "我喜欢所有科目，但我最喜欢的是数学。" },
      { word: "difficult", pos: "adj.", phonetic: "/ˈdɪfɪkəlt/", meaning: "困难的", example: "Emma: Oh, it's difficult for me. Can you help me with this subject?", exampleCn: "哦，这对我来说很难。你能帮我学这门科目吗？" },
      { word: "because", pos: "conj.", phonetic: "/bɪˈkɒz/", meaning: "因为", example: "Binbin: Because I'm good with numbers.", exampleCn: "因为我擅长数字。" },
      { word: "Canada", pos: "n.", phonetic: "/ˈkænədə/", meaning: "加拿大", example: "I'm a student in Canada.", exampleCn: "我是加拿大的一个学生。" },
      { word: "busy", pos: "adj.", phonetic: "/ˈbɪzi/", meaning: "忙碌的", example: "I'm very busy this year.", exampleCn: "我今年很忙。" },
      { word: "French", pos: "n.", phonetic: "/fɹɛnt͡ʃ/", meaning: "法语", example: "I study maths, music, French, history, English, IT, science, and have gym.", exampleCn: "我学数学、音乐、法语、历史、英语、信息技术，还上体育课。" },
      { word: "science", pos: "n.", phonetic: "/ˈsaɪəns/", meaning: "科学", example: "I study maths, music, French, history, English, IT, science, and have gym.", exampleCn: "我学数学、音乐、法语、历史、英语、信息技术，还上体育课。" },
      { word: "excellent", pos: "adj.", phonetic: "/ˈɛksələnt/", meaning: "优秀的；极好的", example: "My music teacher is excellent.", exampleCn: "我的音乐老师非常优秀。" },
      { word: "instrument", pos: "n.", phonetic: "/ˈɪnstɹəmənt/", meaning: "乐器；器械", example: "He lets us play all kinds of interesting instruments.", exampleCn: "他让我们演奏各种有趣的乐器。" },
      { word: "singer", pos: "n.", phonetic: "/ˈsɪŋə/", meaning: "歌手", example: "I want to be a singer in the future.", exampleCn: "我将来想当一名歌手。" },
      { word: "future", pos: "n.", phonetic: "/ˈfjuːt͡ʃə/", meaning: "将来；未来", example: "I want to be a singer in the future.", exampleCn: "我将来想当一名歌手。" },
      { word: "term", pos: "n.", phonetic: "/tɜːm/", meaning: "学期", example: "This term, I have subjects like Chinese, history, maths, English, PE, and IT.", exampleCn: "这学期，我有语文、历史、数学、英语、体育和信息技术等科目。" },
      { word: "scientist", pos: "n.", phonetic: "/ˈsaɪ.ən.tɪst/", meaning: "科学家", example: "Maths is very useful in our life, and I want to be a scientist in the future.", exampleCn: "数学在我们的生活中很有用，我将来想当一名科学家。" },
      { word: "choir", pos: "n.", phonetic: "/kwaɪə(ɹ)/", meaning: "合唱团", example: "", exampleCn: "" },
      { word: "carpentry", pos: "n.", phonetic: "/ˈkɑːrpəntri/", meaning: "木工；木工手艺", example: "", exampleCn: "" },
      { word: "podcasting", pos: "n.", phonetic: "/ˈpɑːdkæstɪŋ/", meaning: "播客制作", example: "Podcasting is an excellent way to develop your speaking and computer skills.", exampleCn: "播客是培养口语和电脑技能的极好方式。" },
      { word: "develop", pos: "v.", phonetic: "/dɛˈvɛ.ləp/", meaning: "培养；发展", example: "Podcasting is an excellent way to develop your speaking and computer skills.", exampleCn: "播客是培养口语和电脑技能的极好方式。" },
      { word: "skill", pos: "n.", phonetic: "/skɪl/", meaning: "技能；技巧", example: "Podcasting is an excellent way to develop your speaking and computer skills.", exampleCn: "播客是培养口语和电脑技能的极好方式。" },
      { word: "tool", pos: "n.", phonetic: "/tuːl/", meaning: "工具", example: "In this class, you learn to use different tools in a safe way.", exampleCn: "在这门课上，你学习安全地使用不同的工具。" },
      { word: "safe", pos: "adj.", phonetic: "/seɪf/", meaning: "安全的", example: "In this class, you learn to use different tools in a safe way.", exampleCn: "在这门课上，你学习安全地使用不同的工具。" },
      { word: "relax", pos: "v.", phonetic: "/ɹɪˈlæks/", meaning: "放松", example: "Do you want to relax but don't know how?", exampleCn: "你想放松却不知道怎么做吗？" },
      { word: "yoga", pos: "n.", phonetic: "/ˈjoʊɡə/", meaning: "瑜伽", example: "Then join us for a yoga class.", exampleCn: "那就来参加我们的瑜伽课吧。" },
      { word: "body", pos: "n.", phonetic: "/ˈbɒdi/", meaning: "身体", example: "Yoga helps you sleep better and build a good body.", exampleCn: "瑜伽帮助你睡得更好、塑造好身体。" },
    ],
    sentences: [
      { en: "Binbin: What's your next class?", cn: "你下一节课是什么？" },
      { en: "Emma: History. It's my favourite subject.", cn: "历史。这是我最喜欢的科目。" },
      { en: "Binbin: Why do you like it?", cn: "你为什么喜欢它？" },
      { en: "Emma: It's interesting to learn about the past.", cn: "了解过去很有趣。" },
      { en: "Binbin: What's your favourite subject, Meimei?", cn: "美美，你最喜欢的科目是什么？" },
      { en: "Meimei: My favourite subject is English. It's useful, and my English teacher is really nice. How about you, Binbin?", cn: "我最喜欢的科目是英语。它很有用，而且我的英语老师非常好。你呢，彬彬？" },
      { en: "Binbin: I like all the subjects, but my favourite is maths.", cn: "我喜欢所有科目，但我最喜欢的是数学。" },
      { en: "Meimei: Why?", cn: "为什么？" },
      { en: "Binbin: Because I'm good with numbers.", cn: "因为我擅长数字。" },
      { en: "Emma: Oh, it's difficult for me. Can you help me with this subject?", cn: "哦，这对我来说很难。你能帮我学这门科目吗？" },
      { en: "Binbin: Sure!", cn: "当然！" },
      { en: "Meimei: Hey, look at the time. Let's go to class!", cn: "嘿，看看时间。我们去上课吧！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>My Favourite Subject</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>What's your next class?</b><br>What's...? 询问“是什么”。</li>
          <li><b>It's my favourite subject.</b><br>It's = It is；my favourite subject 作表语。</li>
          <li><b>Why do you like it?</b><br>Why do you...? 询问原因。</li>
          <li><b>It's interesting to learn about the past.</b><br>It's + 形容词 + to do sth. 句型。</li>
          <li><b>What's your favourite subject?</b><br>询问最喜欢的科目。</li>
          <li><b>My favourite subject is English.</b><br>My favourite subject is + 名词，主系表结构。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>It's useful, and my English teacher is really nice.</b><br>and 连接两个并列分句。</li>
          <li><b>I like all the subjects, but my favourite is maths.</b><br>but 连接两个转折分句。</li>
          <li><b>Because I'm good with numbers.</b><br>Because 引导原因；be good with 表示“善于应付……”。</li>
          <li><b>it's difficult for me</b><br>It's + 形容词 + for sb. 表示“对某人来说……”。</li>
          <li><b>Can you help me with this subject?</b><br>Can you...? 请求帮助；help sb. with sth.。</li>
          <li><b>Let's go to class!</b><br>Let's do sth. 提出建议。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>I'm a student in Canada.</b><br>I'm + 身份；in Canada 表示地点。</li>
          <li><b>I study maths, music, French, history, English, IT, science, and have gym.</b><br>并列多个科目和动词短语，用逗号和 and 连接。</li>
          <li><b>My favourite subject is music because the class is fun</b><br>because 引导原因状语从句。</li>
          <li><b>Music always makes me happy.</b><br>make + 宾语 + 形容词作宾补。</li>
          <li><b>He lets us play all kinds of interesting instruments.</b><br>let + 宾语 + 动词原形。</li>
          <li><b>I want to be a singer in the future.</b><br>want to be...；in the future 作时间状语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>What's your favourite class and why?</b><br>and 连接两个并列的疑问成分。</li>
          <li><b>I'm from China.</b><br>be from + 国家，表示“来自”。</li>
          <li><b>I have subjects like Chinese, history, maths, English, PE, and IT.</b><br>like 作介词“像……这样的”；并列科目。</li>
          <li><b>I like all the subjects, but my favourite is maths.</b><br>but 连接转折分句。</li>
          <li><b>We learn how to work out maths problems in class.</b><br>how to do sth. 作 learn 的宾语；work out 固定搭配。</li>
          <li><b>It feels like magic and is really fun.</b><br>feel like 表示“感觉像”；and 连接并列谓语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>Learn to sing and dance to fun songs.</b><br>祈使句；learn to do sth.。</li>
          <li><b>Work as a team to put on a big show at the end of the term.</b><br>祈使句；work as a team；at the end of 表时间。</li>
          <li><b>It's a great way to make new friends too!</b><br>a great way to do sth.；too 放句末表“也”。</li>
          <li><b>Are you good with your hands?</b><br>Are you...? 一般疑问句；be good with 表示“善于应付……”。</li>
          <li><b>Come and learn how to make a table, a chair, or maybe a birdhouse.</b><br>祈使句；how to do sth. 作 learn 的宾语。</li>
          <li><b>you learn to use different tools in a safe way</b><br>in a safe way 表示“以安全的方式”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>Podcasting is an excellent way to develop your speaking and computer skills.</b><br>an excellent way to do sth. 结构。</li>
          <li><b>Learn how to make short but interesting videos.</b><br>short but interesting 用 but 连接两个形容词。</li>
          <li><b>You choose the topic!</b><br>主谓宾结构，强调主动权。</li>
          <li><b>Do you want to relax but don't know how?</b><br>Do you want to...? 询问意愿；but 表转折。</li>
          <li><b>Then join us for a yoga class.</b><br>祈使句；join sb. for sth.。</li>
          <li><b>Learn to stand like a tree, a mountain, and more!</b><br>like 作介词“像”；and more 表示“等等”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>Yoga helps you sleep better and build a good body.</b><br>help sb. do sth.；and 连接两个并列动词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>next class 下一节课</li>
          <li>favourite subject 最喜欢的科目</li>
          <li>Why do you like it? 你为什么喜欢它</li>
          <li>learn about the past 了解过去</li>
          <li>be useful 有用</li>
          <li>How about you? 你呢</li>
          <li>all the subjects 所有科目</li>
          <li>be good with numbers 擅长数字</li>
          <li>help me with this subject 帮我学这门科目</li>
          <li>look at the time 看看时间</li>
          <li>Let's go to class! 我们去上课吧</li>
          <li>a student in Canada 加拿大的一个学生</li>
          <li>this year 今年</li>
          <li>have gym 上体育课</li>
          <li>a lot of new songs 很多新歌</li>
          <li>make me happy 让我快乐</li>
          <li>play all kinds of instruments 演奏各种乐器</li>
          <li>in the future 将来</li>
          <li>this term 这学期</li>
          <li>subjects like... 像……这样的科目</li>
          <li>be good with numbers 擅长数字</li>
          <li>work out maths problems 解数学题</li>
          <li>feel like magic 感觉像魔法</li>
          <li>in our life 在我们的生活中</li>
          <li>want to be a scientist 想当科学家</li>
          <li>sing and dance to fun songs 跟着有趣的歌曲唱歌跳舞</li>
          <li>work as a team 团队合作</li>
          <li>put on a big show 举办一场大型演出</li>
          <li>at the end of the term 在学期末</li>
          <li>make new friends 交新朋友</li>
          <li>be good with your hands 手巧</li>
          <li>in a safe way 以安全的方式</li>
          <li>develop your speaking and computer skills 培养口语和电脑技能</li>
          <li>short but interesting videos 简短而有趣的视频</li>
          <li>choose the topic 选择主题</li>
          <li>relax but don't know how 想放松却不知道怎么做</li>
          <li>sleep better 睡得更好</li>
          <li>build a good body 塑造好身体</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "My Favourite Subject · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · Our Favourite Subjects",
          sentences: [
            { en: "Binbin: What's your next class?", cn: "你下一节课是什么？" },
            { en: "Emma: History. It's my favourite subject.", cn: "历史。这是我最喜欢的科目。" },
            { en: "Binbin: Why do you like it?", cn: "你为什么喜欢它？" },
            { en: "Emma: It's interesting to learn about the past.", cn: "了解过去很有趣。" },
            { en: "Binbin: What's your favourite subject, Meimei?", cn: "美美，你最喜欢的科目是什么？" },
            { en: "Meimei: My favourite subject is English. It's useful, and my English teacher is really nice. How about you, Binbin?", cn: "我最喜欢的科目是英语。它很有用，而且我的英语老师非常好。你呢，彬彬？" },
            { en: "Binbin: I like all the subjects, but my favourite is maths.", cn: "我喜欢所有科目，但我最喜欢的是数学。" },
            { en: "Meimei: Why?", cn: "为什么？" },
            { en: "Binbin: Because I'm good with numbers.", cn: "因为我擅长数字。" },
            { en: "Emma: Oh, it's difficult for me. Can you help me with this subject?", cn: "哦，这对我来说很难。你能帮我学这门科目吗？" },
            { en: "Binbin: Sure!", cn: "当然！" },
            { en: "Meimei: Hey, look at the time. Let's go to class!", cn: "嘿，看看时间。我们去上课吧！" },
          ]
        },
        {
          heading: "Section B 1b · Message Board: Our Favourite Subjects",
          sentences: [
            { en: "I'm a student in Canada.", cn: "我是加拿大的一个学生。" },
            { en: "I'm very busy this year.", cn: "我今年很忙。" },
            { en: "I study maths, music, French, history, English, IT, science, and have gym.", cn: "我学数学、音乐、法语、历史、英语、信息技术，还上体育课。" },
            { en: "My favourite subject is music because the class is fun and we learn a lot of new songs.", cn: "我最喜欢的科目是音乐，因为这门课很有趣，我们学很多新歌。" },
            { en: "Music always makes me happy.", cn: "音乐总是让我快乐。" },
            { en: "My music teacher is excellent.", cn: "我的音乐老师非常优秀。" },
            { en: "He lets us play all kinds of interesting instruments.", cn: "他让我们演奏各种有趣的乐器。" },
            { en: "I want to be a singer in the future.", cn: "我将来想当一名歌手。" },
            { en: "How about you?", cn: "你呢？" },
            { en: "What do you study?", cn: "你学什么科目？" },
            { en: "What's your favourite class and why?", cn: "你最喜欢哪门课？为什么？" },
            { en: "I'm from China.", cn: "我来自中国。" },
            { en: "This term, I have subjects like Chinese, history, maths, English, PE, and IT.", cn: "这学期，我有语文、历史、数学、英语、体育和信息技术等科目。" },
            { en: "I like all the subjects, but my favourite is maths.", cn: "我喜欢所有科目，但我最喜欢的是数学。" },
            { en: "I like it because I'm good with numbers.", cn: "我喜欢它，因为我擅长数字。" },
            { en: "We learn how to work out maths problems in class.", cn: "我们在课堂上学习如何解决数学问题。" },
            { en: "It feels like magic and is really fun.", cn: "这感觉像魔法一样，而且真的很有趣。" },
            { en: "Maths is very useful in our life, and I want to be a scientist in the future.", cn: "数学在我们的生活中很有用，我将来想当一名科学家。" },
          ]
        },
        {
          heading: "Reading Plus · Choose a Class",
          sentences: [
            { en: "Learn to sing and dance to fun songs.", cn: "学习跟着有趣的歌曲唱歌、跳舞。" },
            { en: "Work as a team to put on a big show at the end of the term.", cn: "团队合作，在学期末举办一场大型演出。" },
            { en: "It's a great way to make new friends too!", cn: "这也是交新朋友的好方法！" },
            { en: "Are you good with your hands?", cn: "你动手能力强吗？" },
            { en: "Come and learn how to make a table, a chair, or maybe a birdhouse.", cn: "来学习制作桌子、椅子，或者鸟屋吧。" },
            { en: "In this class, you learn to use different tools in a safe way.", cn: "在这门课上，你学习安全地使用不同的工具。" },
            { en: "Podcasting is an excellent way to develop your speaking and computer skills.", cn: "播客是培养口语和电脑技能的极好方式。" },
            { en: "Learn how to make short but interesting videos.", cn: "学习制作简短而有趣的视频。" },
            { en: "You choose the topic!", cn: "主题由你来选！" },
            { en: "Do you want to relax but don't know how?", cn: "你想放松却不知道怎么做吗？" },
            { en: "Then join us for a yoga class.", cn: "那就来参加我们的瑜伽课吧。" },
            { en: "Learn to stand like a tree, a mountain, and more!", cn: "学习像树、山等一样站立！" },
            { en: "Yoga helps you sleep better and build a good body.", cn: "瑜伽帮助你睡得更好、塑造好身体。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What is Emma's favourite subject?",
        options: ["History.", "English.", "Maths.", "Art."],
        answer: 0,
        explain: "原文：Emma: History. It's my favourite subject. 可知艾玛最喜欢的科目是历史。"
      },
      {
        type: "choice",
        question: "Why does Emma like history?",
        options: ["Because it is easy.", "Because it is interesting to learn about the past.", "Because the teacher is nice.", "Because it is useful."],
        answer: 1,
        explain: "原文：It's interesting to learn about the past. 可知艾玛喜欢历史是因为了解过去很有趣。"
      },
      {
        type: "choice",
        question: "Why does Binbin like maths?",
        options: ["Because it is fun.", "Because it is useful.", "Because he is good with numbers.", "Because the teacher is nice."],
        answer: 2,
        explain: "原文：Because I'm good with numbers. 可知彬彬喜欢数学是因为他擅长数字。"
      },
      {
        type: "choice",
        question: "What does Mike want to be in the future?",
        options: ["A scientist.", "A singer.", "A teacher.", "A reporter."],
        answer: 1,
        explain: "原文：I want to be a singer in the future. 可知迈克将来想当歌手。"
      },
      {
        type: "choice",
        question: "Where is Mike from?",
        options: ["Canada.", "China.", "The UK.", "France."],
        answer: 0,
        explain: "原文：I'm a student in Canada. 可知迈克来自加拿大。"
      },
      {
        type: "choice",
        question: "What does Mike think of his music teacher?",
        options: ["Boring.", "Strict.", "Kind.", "Excellent."],
        answer: 3,
        explain: "原文：My music teacher is excellent. 可知迈克认为音乐老师非常优秀。"
      },
      {
        type: "choice",
        question: "In the Reading Plus ads, which class meets on Fridays at 4:30 p.m.?",
        options: ["Show Choir.", "Easy Carpentry.", "Podcasting 101.", "Yoga and You."],
        answer: 2,
        explain: "原文 Podcasting 101 广告：When: Fridays, 4:30 p.m.–5:15 p.m. 可知 Podcasting 101 在周五下午 4:30 上课。"
      },
      {
        type: "choice",
        question: "Mike likes making things. Which class should he take?",
        options: ["Show Choir.", "Yoga and You.", "Podcasting 101.", "Easy Carpentry."],
        answer: 3,
        explain: "Easy Carpentry 广告：Come and learn how to make a table, a chair, or maybe a birdhouse. 迈克喜欢动手制作，适合选木工课。"
      },
    ]
  },
  {
    id: 5,
    title: "Unit 5 Fun Clubs",
    status: "ready",
    writing: {
      patterns: [
        { en: "I want to join the ___ club, because I can ___.", cn: "我想加入___社团，因为我可以___。" },
        { en: "Can you ___? Yes, I can. / No, I can't, but I want to learn.", cn: "你会___吗？是的，我会。/不，我不会，但我想学。" },
        { en: "Our club meets every ___ afternoon in the ___ room.", cn: "我们的社团每周___下午在___教室活动。" },
        { en: "To join the club, you need to be good at ___ and love ___.", cn: "想加入社团，你需要擅长___并且热爱___。" },
        { en: "In the ___ club, we learn how to ___ together.", cn: "在___社团，我们一起学习如何___。" },
        { en: "I have been a member of the ___ club for ___ (time).", cn: "我已经加入___社团___（时间）了。" },
        { en: "Joining a club helps me make new friends and learn new skills.", cn: "加入社团能帮助我结交新朋友、学到新技能。" },
        { en: "If you are interested in ___, come and join us!", cn: "如果你对___感兴趣，就来加入我们吧！" }
      ],
      groupA: [
        {
          title: "Join Our Chess Club",
          text: "Our school has many fun clubs, and I am a member of the chess club. I have been a member for one year now, and I have learned a lot. Our club meets every Wednesday afternoon in Room 305, and about twenty students come every time. Mr Chen, our club teacher, can play chess very well, and he teaches us new skills every week. To join the club, you need to be patient and love thinking carefully, because a chess game can take a long time. In the club, we learn how to plan several steps ahead and how to stay calm even when we are losing. Last month, our club took part in a city chess competition, and we won second place as a team. Joining the chess club has not only improved my thinking skills, but also helped me make many close friends. If you are interested in chess, come and join us next Wednesday!",
          cn: "我们学校有很多有趣的社团，我是国际象棋社团的一员。我已经加入这个社团一年了，学到了很多东西。我们的社团每周三下午在305教室活动，每次大约有二十个学生来参加。我们的社团老师陈老师棋艺很好，每周都会教我们新技巧。想加入这个社团，你需要有耐心、喜欢仔细思考，因为一局棋可能要下很长时间。在社团里，我们学习如何提前规划好几步棋，也学习如何在落后时保持冷静。上个月，我们社团参加了一场市级象棋比赛，并以团体形式获得了第二名。加入国际象棋社团不仅提高了我的思维能力，还帮我交到了许多亲密的朋友。如果你对国际象棋感兴趣，下周三就来加入我们吧！",
          html: "<p>Our school has many fun clubs, and I am a member of the chess club. I have been a member for one year now, and I have learned a lot. Our club meets every Wednesday afternoon in Room 305, and about twenty students come every time.</p><p>Mr Chen, our club teacher, can play chess very well, and he teaches us new skills every week. <mark data-n=\"1\">To join the club, you need to be patient and love thinking carefully, because a chess game can take a long time.</mark></p><p><mark data-n=\"2\">In the club, we learn how to plan several steps ahead and how to stay calm even when we are losing.</mark> Last month, our club took part in a city chess competition, and we won second place as a team.</p><p><mark data-n=\"3\">Joining the chess club has not only improved my thinking skills, but also helped me make many close friends.</mark> If you are interested in chess, come and join us next Wednesday!</p>",
          notes: [
            { n: 1, text: "to 不定式作目的状语（to join the club），加上 because 补充原因，表达要求和理由。" },
            { n: 2, text: "how 引导两个并列的宾语从句（how to plan... and how to...），表达具体学到的方法。" },
            { n: 3, text: "not only...but also... 并列结构，突出加入社团带来的两方面好处。" }
          ]
        },
        {
          title: "My Life in the Music Club",
          text: "I love music, so I joined the school music club at the beginning of this term. Our club meets every Friday afternoon in the music room, and we practise singing and playing instruments together. I can play the violin, but I could not sing well before I joined. With the help of our club teacher, Miss Liu, I have slowly become more confident when I sing in front of others. To join the music club, you do not need to be perfect, but you do need to love music and enjoy practising. Every member chooses an instrument or decides to sing, and then we form small groups to perform together. Last week, our group performed a song at the school concert, and many students and teachers enjoyed it. I feel that the music club has given me both a useful skill and a sense of achievement. If you are interested in music, come and join us this Friday!",
          cn: "我热爱音乐，所以在这学期开始的时候加入了学校音乐社团。我们的社团每周五下午在音乐室活动，一起练习唱歌和演奏乐器。我会拉小提琴，但在加入之前唱歌唱得并不好。在社团老师刘老师的帮助下，我在别人面前唱歌时渐渐变得更加自信了。想加入音乐社团，你不需要十全十美，但你确实需要热爱音乐并且喜欢练习。每个成员都会选择一种乐器或者决定唱歌，然后我们组成小组一起表演。上周，我们小组在学校音乐会上表演了一首歌，很多学生和老师都很喜欢。我觉得音乐社团既给了我一项有用的技能，也给了我一种成就感。如果你对音乐感兴趣，这周五就来加入我们吧！",
          html: "<p>I love music, so I joined the school music club at the beginning of this term. Our club meets every Friday afternoon in the music room, and we practise singing and playing instruments together.</p><p>I can play the violin, but I could not sing well before I joined. <mark data-n=\"1\">With the help of our club teacher, Miss Liu, I have slowly become more confident when I sing in front of others.</mark></p><p><mark data-n=\"2\">To join the music club, you do not need to be perfect, but you do need to love music and enjoy practising.</mark> Every member chooses an instrument or decides to sing, and then we form small groups to perform together.</p><p>Last week, our group performed a song at the school concert, and many students and teachers enjoyed it. <mark data-n=\"3\">I feel that the music club has given me both a useful skill and a sense of achievement.</mark> If you are interested in music, come and join us this Friday!</p>",
          notes: [
            { n: 1, text: "with the help of 短语表示“在……的帮助下”，when 引导时间状语从句，句子信息完整。" },
            { n: 2, text: "do not need...but you do need... 用助动词 do 强调对比，语气更坚定、更有说服力。" },
            { n: 3, text: "both A and B 并列结构，强调同时获得的两样东西，用 that 引导宾语从句表达感受。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My Art Club",
          en: "I am a member of the art club at school. Our club meets every Tuesday afternoon in the art room, and about fifteen students come to draw and paint together. To join the club, you need to love drawing, but you do not need to be very good at first. Our teacher, Mr Song, gives us useful tips every week, and I have improved a lot since I joined. I have been a member of the art club for six months, and I have already made several good friends there. If you are interested in art, come and join us next Tuesday!",
          cn: "我是学校美术社团的一员。我们的社团每周二下午在美术室活动，大约有十五个学生一起画画。想加入社团，你需要热爱画画，但一开始不需要画得很好。我们的老师宋老师每周都会给我们一些有用的建议，我加入以来进步了很多。我已经加入美术社团六个月了，已经在那里交到了几个好朋友。如果你对美术感兴趣，下周二就来加入我们吧！"
        },
        {
          title: "Playing for the Basketball Club",
          en: "Last term, I joined the basketball club because I wanted to get stronger and make new friends. Our club meets every Monday and Thursday after school on the playground. I could only shoot the ball a little at first, but now I can play much better after months of practice. Our coach always tells us that teamwork is more important than winning. We also take part in matches against other schools twice a term. I am proud to be part of this team, and I hope we can win the next competition.",
          cn: "上学期，我加入了篮球社团，因为我想变得更强壮，也想交到新朋友。我们的社团每周一和周四放学后在操场活动。一开始我几乎投不进球，但经过几个月的练习，现在我打得好多了。我们的教练总是告诉我们团队合作比获胜更重要。我们每学期还会和其他学校进行两次比赛。能成为这支球队的一员，我感到很自豪，希望我们能赢得下一场比赛。"
        }
      ]
    },
    vocab: [
      { word: "club", pos: "n.", phonetic: "/klʌb/", meaning: "社团；俱乐部", example: "Teng Fei: What club do you want to join?", exampleCn: "你想加入什么社团？" },
      { word: "join", pos: "v.", phonetic: "/ˈdʒɔɪn/", meaning: "加入；参加", example: "Teng Fei: What club do you want to join?", exampleCn: "你想加入什么社团？" },
      { word: "news", pos: "n.", phonetic: "/njuːz/", meaning: "消息；新闻（不可数）", example: "Teng Fei: Here's some good news!", exampleCn: "有好消息！" },
      { word: "start", pos: "v.", phonetic: "/stɑːt/", meaning: "开始；创办", example: "Teng Fei: Our school wants to start a music club.", exampleCn: "我们学校想创办一个音乐社团。" },
      { word: "guitar", pos: "n.", phonetic: "/ɡɪˈtɑː(ɹ)/", meaning: "吉他", example: "Peter: I can play the guitar.", exampleCn: "我会弹吉他。" },
      { word: "musical instrument", pos: "n.", phonetic: "/ˈmju.zɪ.kəl/", meaning: "乐器", example: "Emma: I'd love to, but I can't play any musical instruments.", exampleCn: "我很乐意，但我不会演奏任何乐器。" },
      { word: "violin", pos: "n.", phonetic: "/ˌvɑe.ɘˈlɘn/", meaning: "小提琴", example: "Teng Fei: She can play the violin, right?", exampleCn: "她会拉小提琴，对吧？" },
      { word: "drum", pos: "n.", phonetic: "/ˈdɹʌm/", meaning: "鼓", example: "Teng Fei: I can play the drums.", exampleCn: "我会打鼓。" },
      { word: "sing", pos: "v.", phonetic: "/sɪŋ/", meaning: "唱歌", example: "Peter: Oh, but you can sing well.", exampleCn: "哦，但你唱歌很好听。" },
      { word: "music room", pos: "n.", phonetic: "/ˈmjuːzɪk/", meaning: "音乐教室", example: "Teng Fei: Our school wants to start a music club.", exampleCn: "我们学校想创办一个音乐社团。" },
      { word: "information", pos: "n.", phonetic: "/ˌɪnfəˈmeɪʃən/", meaning: "信息；消息（不可数）", example: "Cooking Club: Email Ma Xiaohui at maxh.food@happymail.com for more information.", exampleCn: "想了解更多信息，请给马晓慧发邮件，邮箱是 maxh.food@happymail.com。" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "最喜欢的", example: "Cooking Club: Let's learn to cook your favourite Chinese food.", exampleCn: "让我们学做你最喜欢的中国菜吧。" },
      { word: "soon", pos: "adv.", phonetic: "/suːn/", meaning: "很快；不久", example: "Cooking Club: You can soon cook for your family.", exampleCn: "你很快就能为家人做饭了。" },
      { word: "library", pos: "n.", phonetic: "/ˈlaɪbɹi/", meaning: "图书馆", example: "Book Club: Come to the library on Tuesdays after school and fall in love with books!", exampleCn: "每周二放学后到图书馆来，爱上阅读吧！" },
      { word: "collect", pos: "v.", phonetic: "/kəˈlɛkt/", meaning: "收集；采集", example: "Nature Club: We watch birds, take photos, and collect plants and insects.", exampleCn: "我们观察鸟类、拍摄照片、采集植物和昆虫。" },
      { word: "insect", pos: "n.", phonetic: "/ˈɪnsɛkt/", meaning: "昆虫", example: "Nature Club: We watch birds, take photos, and collect plants and insects.", exampleCn: "我们观察鸟类、拍摄照片、采集植物和昆虫。" },
      { word: "plant", pos: "n.", phonetic: "/plænt/", meaning: "植物", example: "Nature Club: We watch birds, take photos, and collect plants and insects.", exampleCn: "我们观察鸟类、拍摄照片、采集植物和昆虫。" },
      { word: "discover", pos: "v.", phonetic: "/dɪsˈkʊvə/", meaning: "发现", example: "Nature Club: Discover wildlife right under your nose!", exampleCn: "去发现就在你身边的野生动物吧！" },
      { word: "wildlife", pos: "n.", phonetic: "/ˈwaɪldlaɪf/", meaning: "野生动物", example: "Nature Club: Discover wildlife right under your nose!", exampleCn: "去发现就在你身边的野生动物吧！" },
      { word: "nature", pos: "n.", phonetic: "/ˈnæɪ̯tʃə/", meaning: "大自然", example: "Nature Club: Do you love nature?", exampleCn: "你热爱大自然吗？" },
      { word: "vlog", pos: "n.", phonetic: "/ˈviːˌlɑɡ/", meaning: "视频博客", example: "", exampleCn: "" },
      { word: "drama", pos: "n.", phonetic: "/ˈdɹæmə/", meaning: "戏剧", example: "Welcome to my drama club!", exampleCn: "欢迎来到我的戏剧社团！" },
      { word: "idea", pos: "n.", phonetic: "/ɑeˈdiə̯/", meaning: "主意；想法", example: "Peter: I have no idea.", exampleCn: "我不知道。" },
      { word: "practice", pos: "n.", phonetic: "/ˈpɹæktɪs/", meaning: "排练；练习", example: "After practice, we often have pizza.", exampleCn: "排练之后，我们经常吃比萨。" },
      { word: "show", pos: "n.", phonetic: "/ʃəʊ/", meaning: "演出；节目", example: "My parents often come to our shows.", exampleCn: "我父母经常来看我们的演出。" },
      { word: "record", pos: "v.", phonetic: "/ˈɹɛkɔːd/", meaning: "录制；记录", example: "They record the shows, and we watch them on TV later.", exampleCn: "他们录下演出，我们之后在电视上观看。" },
      { word: "clip", pos: "n.", phonetic: "/klɪp/", meaning: "片段", example: "Here's a clip from our last show.", exampleCn: "这是我们上次演出的片段。" },
      { word: "shy", pos: "adj.", phonetic: "/ʃaɪ/", meaning: "害羞的", example: "I'm usually very shy, but when I'm in a play, I no longer feel afraid.", exampleCn: "我通常很害羞，但当我演出时，我不再感到害怕。" },
      { word: "brave", pos: "adj.", phonetic: "/bɹeɪv/", meaning: "勇敢的", example: "Now I'm brave enough to talk, and even sing, in front of lots of people.", exampleCn: "现在我已经足够勇敢，可以在很多人面前说话，甚至唱歌。" },
      { word: "boring", pos: "adj.", phonetic: "/ˈbɔːɹɪŋ/", meaning: "无聊的；乏味的", example: "I love my drama club—it's never boring.", exampleCn: "我爱我的戏剧社团——它从不无聊。" },
    ],
    sentences: [
      { en: "Teng Fei: Hi there!", cn: "嗨！" },
      { en: "Teng Fei: What club do you want to join?", cn: "你想加入什么社团？" },
      { en: "Peter: I have no idea.", cn: "我不知道。" },
      { en: "Teng Fei: Here's some good news!", cn: "有好消息！" },
      { en: "Teng Fei: Our school wants to start a music club.", cn: "我们学校想创办一个音乐社团。" },
      { en: "Teng Fei: Do you want to join?", cn: "你想加入吗？" },
      { en: "Peter: Sure.", cn: "当然。" },
      { en: "Peter: I can play the guitar.", cn: "我会弹吉他。" },
      { en: "Peter: What about you, Emma?", cn: "你呢，埃玛？" },
      { en: "Emma: I'd love to, but I can't play any musical instruments.", cn: "我很乐意，但我不会演奏任何乐器。" },
      { en: "Peter: Oh, but you can sing well.", cn: "哦，但你唱歌很好听。" },
      { en: "Teng Fei: Exactly!", cn: "一点儿没错！" },
      { en: "Teng Fei: How about Ella?", cn: "埃拉怎么样呢？" },
      { en: "Teng Fei: She can play the violin, right?", cn: "她会拉小提琴，对吧？" },
      { en: "Emma: Yes, she can.", cn: "是的，她会。" },
      { en: "Peter: What instruments can you play, Teng Fei?", cn: "滕飞，你会演奏什么乐器？" },
      { en: "Teng Fei: I can play the drums.", cn: "我会打鼓。" },
      { en: "Peter: That's great!", cn: "太棒了！" },
      { en: "Peter: Let's go to the music room after school!", cn: "我们放学后去音乐教室吧！" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Fun Clubs</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>What club do you want to join?</b><br>特殊疑问句：What club + do + 主语 + want to join? 用来询问想加入的社团。</li>
          <li><b>I have no idea.</b><br>have no idea 是固定表达，表示“不知道”，相当于 I don't know。</li>
          <li><b>Here's some good news!</b><br>Here's = Here is；news 是不可数名词，前面用 some 修饰。</li>
          <li><b>Our school wants to start a music club.</b><br>want to do sth. 表示“想要做某事”；主语是第三人称单数，谓语用 wants。</li>
          <li><b>Do you want to join?</b><br>一般疑问句：Do + 主语 + want to do sth.? 肯定回答 Yes, I do.。</li>
          <li><b>I can play the guitar.</b><br>can + 动词原形，表示能力；play the + 乐器，表示“演奏某种乐器”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>What about you, Emma?</b><br>What about...? 用于询问对方的情况，后接名词或代词。</li>
          <li><b>I'd love to, but I can't play any musical instruments.</b><br>I'd love to 后省略了上文出现过的动词；can't 后接动词原形；any 用于否定句。</li>
          <li><b>Oh, but you can sing well.</b><br>well 是副词，修饰动词 sing；修饰动词不能用形容词 good。</li>
          <li><b>How about Ella?</b><br>How about...? 与 What about...? 同义，用来提出新话题。</li>
          <li><b>She can play the violin, right?</b><br>句末 right 表示“对吧”，用来确认前面的信息。</li>
          <li><b>Yes, she can.</b><br>can 引导的一般疑问句，肯定回答用 Yes, 主语 + can。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>What instruments can you play, Teng Fei?</b><br>特殊疑问句：What + 名词复数 + can + 主语 + 动词原形? 询问会演奏什么乐器。</li>
          <li><b>I can play the drums.</b><br>drums 常用复数形式，表示一套鼓。</li>
          <li><b>Let's go to the music room after school!</b><br>Let's + 动词原形，表示提建议；after school 作时间状语。</li>
          <li><b>Do you love Chinese food?</b><br>一般疑问句：Do you + 动词原形...? 用来询问对方的喜好。</li>
          <li><b>Can you cook?</b><br>Can you + 动词原形? 用来询问能力，回答用 Yes, I can. / No, I can't.。</li>
          <li><b>Join our cooking club!</b><br>祈使句以动词原形开头，用来提出邀请或建议。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Let's learn to cook your favourite Chinese food.</b><br>Let's + 动词原形，表示“我们一起……吧”；learn to do sth. 表示“学做某事”。</li>
          <li><b>You name it!</b><br>口语表达，意为“你说得出来的都有”，表示种类很多。</li>
          <li><b>Join us in Room 303 at 4:30 p.m. on Wednesdays.</b><br>地点前用 in，钟点前用 at，星期前用 on；注意时间状语的排列顺序。</li>
          <li><b>Email Ma Xiaohui at maxh.food@happymail.com for more information.</b><br>email sb. at + 邮箱地址 表示“给某人发邮件到……”；for 表示目的。</li>
          <li><b>Do you like reading?</b><br>like doing sth. 表示“喜欢做某事”，强调兴趣爱好；reading 是动名词。</li>
          <li><b>It's more than reading.</b><br>more than + 名词，表示“不只是……”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>We act out stories, talk about books, and make new friends.</b><br>and 连接三个并列的动词短语，主语 we 后用动词原形。</li>
          <li><b>Books can open your mind and make you think.</b><br>make sb. do sth. 中 make 后接不带 to 的动词原形，表示“使某人做某事”。</li>
          <li><b>Come to the library on Tuesdays after school and fall in love with books!</b><br>祈使句；on Tuesdays 表示“每逢星期二”；fall in love with 表示“爱上”。</li>
          <li><b>Do you love nature?</b><br>一般疑问句，用来询问对方的兴趣。</li>
          <li><b>Come hiking with us every Sunday afternoon!</b><br>come + doing 表示“来做某事”；every + 单数名词表示频率。</li>
          <li><b>Discover wildlife right under your nose!</b><br>祈使句；right under your nose 表示“就在眼前”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>My name is Alice.</b><br>自我介绍用 My name is...；也可以说 I'm Alice.。</li>
          <li><b>Welcome to my drama club!</b><br>Welcome to + 地点，表示“欢迎来到……”。</li>
          <li><b>This is Mr Ford, our drama teacher.</b><br>This is... 用于介绍某人；our drama teacher 是同位语，补充说明身份。</li>
          <li><b>Mr Ford is very nice, and he always has great ideas.</b><br>and 连接两个并列分句；always 是频率副词，放在实义动词前。</li>
          <li><b>He helps me so much!</b><br>help sb. 表示“帮助某人”；so much 表示程度。</li>
          <li><b>And these are my friends at the drama club.</b><br>these are... 用于介绍多个人或物。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>We always have a good time!</b><br>have a good time 表示“玩得开心”，相当于 have fun。</li>
          <li><b>After practice, we often have pizza.</b><br>after + 名词，表示“在……之后”；often 是频率副词。</li>
          <li><b>My parents often come to our shows.</b><br>come to + 名词，表示“来（参加）……”。</li>
          <li><b>They record the shows, and we watch them on TV later.</b><br>them 指代 the shows；watch sth. on TV 表示“在电视上看某物”。</li>
          <li><b>Here's a clip from our last show.</b><br>Here's = Here is；from 表示“来自”。</li>
          <li><b>I look cute, don't I?</b><br>look + 形容词，表示“看起来……”；反意疑问句用来确认信息。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>The drama club can be hard when I have to remember a lot of lines, but it helps me to understand a lot more about the plays.</b><br>when 引导时间状语从句；have to do sth. 表示“不得不做某事”；help sb. (to) do sth. 表示“帮助某人做某事”。</li>
          <li><b>I'm usually very shy, but when I'm in a play, I no longer feel afraid.</b><br>but 表转折；no longer 表示“不再”。</li>
          <li><b>Now I'm brave enough to talk, and even sing, in front of lots of people.</b><br>形容词 + enough to do sth. 表示“足够……可以做某事”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>join a club 加入社团</li>
          <li>want to do sth. 想要做某事</li>
          <li>have no idea 不知道</li>
          <li>good news 好消息</li>
          <li>start a music club 创办音乐社团</li>
          <li>play the guitar 弹吉他</li>
          <li>play the violin 拉小提琴</li>
          <li>musical instruments 乐器</li>
          <li>sing well 唱得好</li>
          <li>play the drums 打鼓</li>
          <li>music room 音乐教室</li>
          <li>after school 放学后</li>
          <li>go to the music room 去音乐教室</li>
          <li>Chinese food 中国菜</li>
          <li>cooking club 烹饪社团</li>
          <li>learn to cook 学做饭</li>
          <li>You name it! 应有尽有</li>
          <li>for more information 了解更多信息</li>
          <li>book club 读书社团</li>
          <li>more than 不只是；超过</li>
          <li>act out stories 表演故事</li>
          <li>make new friends 结交新朋友</li>
          <li>open one's mind 开阔思维</li>
          <li>fall in love with 爱上</li>
          <li>take photos 拍照</li>
          <li>nature park 自然公园</li>
          <li>under one's nose 就在眼前</li>
          <li>drama club 戏剧社团</li>
          <li>welcome to... 欢迎来到……</li>
          <li>have a good time 玩得开心</li>
          <li>after practice 排练之后</li>
          <li>check out 查看；看看</li>
          <li>come to our shows 来看我们的演出</li>
          <li>on TV 在电视上</li>
          <li>a clip from our last show 我们上次演出的片段</li>
          <li>with the blonde hair 金色头发的</li>
          <li>look cute 看起来很可爱</li>
          <li>no longer 不再</li>
          <li>feel afraid 感到害怕</li>
          <li>in front of lots of people 在很多人面前</li>
          <li>brave enough to do sth. 足够勇敢做某事</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Fun Clubs · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · A Music Club Conversation",
          sentences: [
            { en: "Teng Fei: Hi there!", cn: "嗨！" },
            { en: "Teng Fei: What club do you want to join?", cn: "你想加入什么社团？" },
            { en: "Peter: I have no idea.", cn: "我不知道。" },
            { en: "Teng Fei: Here's some good news!", cn: "有好消息！" },
            { en: "Teng Fei: Our school wants to start a music club.", cn: "我们学校想创办一个音乐社团。" },
            { en: "Teng Fei: Do you want to join?", cn: "你想加入吗？" },
            { en: "Peter: Sure.", cn: "当然。" },
            { en: "Peter: I can play the guitar.", cn: "我会弹吉他。" },
            { en: "Peter: What about you, Emma?", cn: "你呢，埃玛？" },
            { en: "Emma: I'd love to, but I can't play any musical instruments.", cn: "我很乐意，但我不会演奏任何乐器。" },
            { en: "Peter: Oh, but you can sing well.", cn: "哦，但你唱歌很好听。" },
            { en: "Teng Fei: Exactly!", cn: "一点儿没错！" },
            { en: "Teng Fei: How about Ella?", cn: "埃拉怎么样呢？" },
            { en: "Teng Fei: She can play the violin, right?", cn: "她会拉小提琴，对吧？" },
            { en: "Emma: Yes, she can.", cn: "是的，她会。" },
            { en: "Peter: What instruments can you play, Teng Fei?", cn: "滕飞，你会演奏什么乐器？" },
            { en: "Teng Fei: I can play the drums.", cn: "我会打鼓。" },
            { en: "Peter: That's great!", cn: "太棒了！" },
            { en: "Peter: Let's go to the music room after school!", cn: "我们放学后去音乐教室吧！" },
          ]
        },
        {
          heading: "Section B 1b · We Want You!",
          sentences: [
            { en: "Cooking Club: Do you love Chinese food?", cn: "你喜欢中国菜吗？" },
            { en: "Cooking Club: Can you cook?", cn: "你会做饭吗？" },
            { en: "Cooking Club: Join our cooking club!", cn: "加入我们的烹饪社团吧！" },
            { en: "Cooking Club: Let's learn to cook your favourite Chinese food.", cn: "让我们学做你最喜欢的中国菜吧。" },
            { en: "Cooking Club: Mapo tofu, beef noodles, jiaozi, baozi … You name it!", cn: "麻婆豆腐、牛肉面、饺子、包子……应有尽有！" },
            { en: "Cooking Club: You can soon cook for your family.", cn: "你很快就能为家人做饭了。" },
            { en: "Cooking Club: Join us in Room 303 at 4:30 p.m. on Wednesdays.", cn: "每周三下午 4:30 到 303 室来加入我们吧。" },
            { en: "Cooking Club: Email Ma Xiaohui at maxh.food@happymail.com for more information.", cn: "想了解更多信息，请给马晓慧发邮件，邮箱是 maxh.food@happymail.com。" },
            { en: "Book Club: Do you like reading?", cn: "你喜欢阅读吗？" },
            { en: "Book Club: Join our book club!", cn: "加入我们的读书社团吧！" },
            { en: "Book Club: It's more than reading.", cn: "它不仅仅是阅读。" },
            { en: "Book Club: We act out stories, talk about books, and make new friends.", cn: "我们表演故事、谈论书籍，还结交新朋友。" },
            { en: "Book Club: Books can open your mind and make you think.", cn: "书籍能开阔你的思维，让你思考。" },
            { en: "Book Club: Come to the library on Tuesdays after school and fall in love with books!", cn: "每周二放学后到图书馆来，爱上阅读吧！" },
            { en: "Book Club: Email Bill at billwhite@happymail.com for more information.", cn: "想了解更多信息，请给比尔发邮件，邮箱是 billwhite@happymail.com。" },
            { en: "Nature Club: Do you love nature?", cn: "你热爱大自然吗？" },
            { en: "Nature Club: Can you take good photos?", cn: "你会拍出好照片吗？" },
            { en: "Nature Club: Come hiking with us every Sunday afternoon!", cn: "每周日下午和我们一起徒步吧！" },
            { en: "Nature Club: We watch birds, take photos, and collect plants and insects.", cn: "我们观察鸟类、拍摄照片、采集植物和昆虫。" },
            { en: "Nature Club: We also visit nature parks.", cn: "我们还参观自然公园。" },
            { en: "Nature Club: Discover wildlife right under your nose!", cn: "去发现就在你身边的野生动物吧！" },
            { en: "Nature Club: Email Jenny at jenny66@happymail.com for more information.", cn: "想了解更多信息，请给珍妮发邮件，邮箱是 jenny66@happymail.com。" },
          ]
        },
        {
          heading: "Reading Plus · Alice's Vlog: My Drama Club",
          sentences: [
            { en: "Hello!", cn: "你好！" },
            { en: "My name is Alice.", cn: "我叫爱丽丝。" },
            { en: "Welcome to my drama club!", cn: "欢迎来到我的戏剧社团！" },
            { en: "This is Mr Ford, our drama teacher.", cn: "这是福特先生，我们的戏剧老师。" },
            { en: "Mr Ford is very nice, and he always has great ideas.", cn: "福特先生人很好，而且他总是有很棒的主意。" },
            { en: "He helps me so much!", cn: "他帮了我很多！" },
            { en: "And these are my friends at the drama club.", cn: "这些是我在戏剧社团的朋友们。" },
            { en: "We always have a good time!", cn: "我们总是玩得很开心！" },
            { en: "After practice, we often have pizza.", cn: "排练之后，我们经常吃比萨。" },
            { en: "Check out this photo!", cn: "看看这张照片！" },
            { en: "Mmm … Yummy!", cn: "嗯……真好吃！" },
            { en: "My parents often come to our shows.", cn: "我父母经常来看我们的演出。" },
            { en: "They record the shows, and we watch them on TV later.", cn: "他们录下演出，我们之后在电视上观看。" },
            { en: "Here's a clip from our last show.", cn: "这是我们上次演出的片段。" },
            { en: "That's me with the blonde hair!", cn: "那个金色头发的就是我！" },
            { en: "I look cute, don't I?", cn: "我看起来很可爱，对吧？" },
            { en: "The drama club can be hard when I have to remember a lot of lines, but it helps me to understand a lot more about the plays.", cn: "当我必须记住很多台词时，戏剧社团的生活可能会很难，但它帮助我更多地理解戏剧。" },
            { en: "I'm usually very shy, but when I'm in a play, I no longer feel afraid.", cn: "我通常很害羞，但当我演出时，我不再感到害怕。" },
            { en: "Now I'm brave enough to talk, and even sing, in front of lots of people.", cn: "现在我已经足够勇敢，可以在很多人面前说话，甚至唱歌。" },
            { en: "I love my drama club—it's never boring.", cn: "我爱我的戏剧社团——它从不无聊。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Teng Fei tell Peter about the school?",
        options: ["It has a new music room.", "It wants to start a music club.", "It wants to start a sports club.", "It has a new drama teacher."],
        answer: 1,
        explain: "原文：Here's some good news! Our school wants to start a music club. 可知学校想创办音乐社团。"
      },
      {
        type: "choice",
        question: "What can Peter do?",
        options: ["He can play the guitar.", "He can play the violin.", "He can play the drums.", "He can sing well."],
        answer: 0,
        explain: "原文：Peter: Sure. I can play the guitar. 可知彼得会弹吉他。"
      },
      {
        type: "choice",
        question: "Who can play the violin?",
        options: ["Teng Fei.", "Peter.", "Emma.", "Ella."],
        answer: 3,
        explain: "原文：Teng Fei: Exactly! How about Ella? She can play the violin, right? Emma: Yes, she can. 可知埃拉会拉小提琴。"
      },
      {
        type: "choice",
        question: "At what time does Cooking Club meet?",
        options: ["At 4:30 p.m. on Tuesdays.", "At 12:30 p.m. on Tuesdays.", "At 4:30 p.m. on Wednesdays.", "At 5 o'clock on Wednesdays."],
        answer: 2,
        explain: "原文：Join us in Room 303 at 4:30 p.m. on Wednesdays. 可知烹饪社团每周三下午 4:30 活动。"
      },
      {
        type: "choice",
        question: "Where does Book Club meet?",
        options: ["In Room 303.", "In the library.", "In a nature park.", "In the music room."],
        answer: 1,
        explain: "原文：Come to the library on Tuesdays after school and fall in love with books! 可知读书社团在图书馆活动。"
      },
      {
        type: "choice",
        question: "What does Nature Club do?",
        options: ["They cook Chinese food.", "They act out stories.", "They play the guitar and sing.", "They watch birds and collect plants and insects."],
        answer: 3,
        explain: "原文：We watch birds, take photos, and collect plants and insects. 可知大自然社团观察鸟类、拍照、采集植物和昆虫。"
      },
      {
        type: "choice",
        question: "What do Alice's parents often do with the drama shows?",
        options: ["They record the shows and watch them on TV later.", "They act in the shows.", "They take photos of the shows.", "They talk about the books."],
        answer: 0,
        explain: "原文：My parents often come to our shows. They record the shows, and we watch them on TV later. 可知父母录下演出，之后全家在电视上观看。"
      },
      {
        type: "choice",
        question: "How does Alice feel now when she is in a play?",
        options: ["She feels afraid.", "She feels bored.", "She is brave enough to talk and even sing in front of people.", "She feels angry."],
        answer: 2,
        explain: "原文：Now I'm brave enough to talk, and even sing, in front of lots of people. 可知爱丽丝现在足够勇敢，能在很多人面前说话甚至唱歌。"
      },
    ]
  },
  {
    id: 6,
    title: "Unit 6 A Day in the Life",
    status: "ready",
    writing: {
      patterns: [
        { en: "I usually get up at ___ every morning.", cn: "我通常每天早上___点起床。" },
        { en: "At ___, I have breakfast with my family.", cn: "___点的时候，我和家人一起吃早饭。" },
        { en: "From ___ to ___, I am at school having classes.", cn: "从___点到___点，我在学校上课。" },
        { en: "After school, I first ___, and then I ___.", cn: "放学后，我先___，然后___。" },
        { en: "Before going to bed, I usually ___.", cn: "睡觉前，我通常___。" },
        { en: "On school days, my timetable is very full.", cn: "在上学日，我的日程安排非常满。" },
        { en: "I spend about ___ (time) on my homework every evening.", cn: "我每天晚上大约花___（时间）做作业。" },
        { en: "I think a healthy daily routine makes me feel energetic.", cn: "我认为健康的日常作息让我感觉充满活力。" }
      ],
      groupA: [
        {
          title: "A Normal Day in My Life",
          text: "Let me tell you about a normal day in my life. I usually get up at six thirty every morning, and then I brush my teeth and have a quick shower. At seven o'clock, I have breakfast with my family, and we often talk about our plans for the day. From eight to twelve, I am at school having four classes in the morning, and I have lunch in the canteen at twelve thirty. In the afternoon, I have three more classes, and school finishes at four thirty. After school, I first do my homework for about an hour, and then I play basketball with my classmates on the playground. Before going to bed, I usually read a book for twenty minutes to relax my mind. Although my timetable is very full, I try to keep a balance between study and rest. I believe a healthy daily routine makes me feel energetic and ready for every new day.",
          cn: "让我来告诉你我平常的一天是怎样的。我通常每天早上六点半起床，然后刷牙、快速洗个澡。七点的时候，我和家人一起吃早饭，我们常常聊聊这一天的计划。从八点到十二点，我在学校上午上四节课，十二点半在食堂吃午饭。下午我还有三节课，四点半放学。放学后，我先做大约一个小时的作业，然后和同学们在操场上打篮球。睡觉前，我通常会读二十分钟的书来放松心情。虽然我的日程安排很满，但我努力在学习和休息之间保持平衡。我相信健康的日常作息能让我感觉充满活力，为每一个新的一天做好准备。",
          html: "<p>Let me tell you about a normal day in my life. I usually get up at six thirty every morning, and then I brush my teeth and have a quick shower. At seven o'clock, I have breakfast with my family, and we often talk about our plans for the day.</p><p><mark data-n=\"1\">From eight to twelve, I am at school having four classes in the morning, and I have lunch in the canteen at twelve thirty.</mark> In the afternoon, I have three more classes, and school finishes at four thirty.</p><p><mark data-n=\"2\">After school, I first do my homework for about an hour, and then I play basketball with my classmates on the playground.</mark> Before going to bed, I usually read a book for twenty minutes to relax my mind.</p><p><mark data-n=\"3\">Although my timetable is very full, I try to keep a balance between study and rest.</mark> I believe a healthy daily routine makes me feel energetic and ready for every new day.</p>",
          notes: [
            { n: 1, text: "from...to... 表示时间段，having 作伴随状语说明具体在做什么，and 连接另一个动作。" },
            { n: 2, text: "first...and then... 表示动作先后顺序，是记叙一天生活常用的衔接结构。" },
            { n: 3, text: "although 引导让步状语从句，突出虽然忙碌但仍努力保持平衡的态度，使结尾更有深度。" }
          ]
        },
        {
          title: "My Fixed School-day Routine",
          text: "My daily life on school days follows a fixed pattern. I get up at six twenty and do some simple exercise before breakfast, because it helps me wake up quickly. At six fifty, I have a simple breakfast, usually milk and bread, and then I leave for school at seven fifteen. Classes start at eight, and I have five lessons every morning and afternoon in total. What I enjoy most is the forty-minute lunch break, when I can chat with my friends in the sunshine. After school, instead of going straight home, I often join an after-school club for an hour. Once I get home, I have dinner with my family, and then I spend about two hours on my homework. Before I go to sleep, I like to prepare my schoolbag for the next day, so that my morning will be less rushed. This simple but regular routine keeps me organised and happy every day.",
          cn: "我在上学日的生活遵循着固定的模式。我六点二十起床，在吃早饭前做一些简单的运动，因为这能帮助我快速清醒过来。六点五十，我吃一顿简单的早饭，通常是牛奶和面包，然后在七点一刻出发去学校。课程八点开始，我上午和下午一共有五节课。我最喜欢的是四十分钟的午休时间，那时我可以在阳光下和朋友们聊天。放学后，我并不直接回家，而是经常先参加一个小时的课后社团活动。一到家，我就和家人一起吃晚饭，然后花大约两个小时做作业。睡觉前，我喜欢提前准备好第二天的书包，这样早上就不会那么匆忙。这个简单却规律的作息让我每天都井井有条、感到开心。",
          html: "<p>My daily life on school days follows a fixed pattern. I get up at six twenty and do some simple exercise before breakfast, because it helps me wake up quickly.</p><p>At six fifty, I have a simple breakfast, usually milk and bread, and then I leave for school at seven fifteen. Classes start at eight, and I have five lessons every morning and afternoon in total. <mark data-n=\"1\">What I enjoy most is the forty-minute lunch break, when I can chat with my friends in the sunshine.</mark></p><p><mark data-n=\"2\">After school, instead of going straight home, I often join an after-school club for an hour.</mark> Once I get home, I have dinner with my family, and then I spend about two hours on my homework.</p><p><mark data-n=\"3\">Before I go to sleep, I like to prepare my schoolbag for the next day, so that my morning will be less rushed.</mark> This simple but regular routine keeps me organised and happy every day.</p>",
          notes: [
            { n: 1, text: "What I enjoy most is... 主语从句开头，强调最喜欢的部分；when 引导定语从句补充说明。" },
            { n: 2, text: "instead of doing sth. 表示“不是……而是……”，突出与常规不同的安排。" },
            { n: 3, text: "so that 引导目的状语从句，说明提前准备的原因和效果，句子逻辑严密。" }
          ]
        }
      ],
      groupB: [
        {
          title: "My School-day Schedule",
          en: "Every school day, I get up at six forty-five and have breakfast at seven fifteen. I leave home at seven thirty and arrive at school before eight. In the morning, I have four classes, and in the afternoon, I have three more. School ends at four, and after that I usually play table tennis with my friends for half an hour. I do my homework from six thirty to eight, and then I watch TV with my family for a while. I go to bed at ten every night, because enough sleep helps me study better the next day.",
          cn: "每个上学日，我六点四十五起床，七点一刻吃早饭。我七点半出门，八点前到学校。上午我有四节课，下午还有三节。学校四点放学，放学后我通常和朋友们打半个小时的乒乓球。我六点半到八点做作业，然后和家人一起看一会儿电视。我每晚十点睡觉，因为充足的睡眠能帮助我第二天学习得更好。"
        },
        {
          title: "A Busy but Organised Weekday",
          en: "On weekdays, my life is quite busy but well organised. I wake up at six thirty and do morning exercises with my classmates at school. Classes run from eight to four, with a one-hour lunch break in the middle. After school, I join the reading club twice a week, and on other days I go straight home. At home, I help my mother cook dinner, and then we eat together at about six thirty. I finish my homework by nine o'clock and then relax by listening to music before going to sleep.",
          cn: "工作日，我的生活相当忙碌但很有条理。我六点半起床，在学校和同学们一起做早操。课程从八点到四点，中间有一个小时的午休。放学后，我每周两次参加阅读俱乐部，其他时间直接回家。在家里，我帮妈妈做晚饭，然后我们大约六点半一起吃饭。我在九点前完成作业，然后在睡觉前听听音乐放松一下。"
        }
      ]
    },
    vocab: [
      { word: "reporter", pos: "n.", phonetic: "/ɹɪˈpɔːtə/", meaning: "记者", example: "Lu Jiaqi: I'm Lu Jiaqi, a school reporter.", exampleCn: "我是陆佳琪，一名校园记者。" },
      { word: "school reporter", pos: "n.", phonetic: "/skuːl/", meaning: "校园记者", example: "Lu Jiaqi: I'm Lu Jiaqi, a school reporter.", exampleCn: "我是陆佳琪，一名校园记者。" },
      { word: "usually", pos: "adv.", phonetic: "/ˈjuːʒju(ə)li/", meaning: "通常；一般", example: "Lu Jiaqi: So Tom, what time do you usually get up?", exampleCn: "那么汤姆，你通常几点起床？" },
      { word: "quarter", pos: "n.", phonetic: "/ˈkoː.tɘ/", meaning: "四分之一；一刻钟", example: "Tom: At a quarter to seven.", exampleCn: "六点四十五分。" },
      { word: "breakfast", pos: "n.", phonetic: "/ˈbɹɛkfəst/", meaning: "早餐", example: "Tom: I have breakfast at about ten past seven.", exampleCn: "我大约七点十分吃早饭。" },
      { word: "around", pos: "adv./prep.", phonetic: "/əˈɹaʊnd/", meaning: "大约；在……左右", example: "Tom: Around five.", exampleCn: "大约五点。" },
      { word: "dinner", pos: "n.", phonetic: "/ˈdɪnə/", meaning: "正餐；晚餐", example: "Tom: I have dinner at half past six.", exampleCn: "我六点半吃晚饭。" },
      { word: "homework", pos: "n.", phonetic: "/ˈhəʊmˌwɜːk/", meaning: "家庭作业", example: "Tom: Then I do my homework.", exampleCn: "然后我做作业。" },
      { word: "saying", pos: "n.", phonetic: "/ˈseɪɪŋ/", meaning: "谚语；格言", example: "Tom: Well, you know the saying, \"Early to bed, early to rise!\"", exampleCn: "嗯，你知道那句谚语：“早睡早起！”" },
      { word: "early", pos: "adj./adv.", phonetic: "/ˈɜː.li/", meaning: "早的；早地", example: "Lu Jiaqi: That's early!", exampleCn: "真早啊！" },
      { word: "Helsinki", pos: "n.", phonetic: "/ˈhelsɪŋki/", meaning: "赫尔辛基（芬兰首都）", example: "I live with my parents in Helsinki, Finland.", exampleCn: "我和父母住在芬兰的赫尔辛基。" },
      { word: "Finland", pos: "n.", phonetic: "/ˈfɪnlənd/", meaning: "芬兰", example: "I live with my parents in Helsinki, Finland.", exampleCn: "我和父母住在芬兰的赫尔辛基。" },
      { word: "December", pos: "n.", phonetic: "/dɪˈsembər/", meaning: "十二月", example: "Now it's December.", exampleCn: "现在是十二月。" },
      { word: "Finnish", pos: "adj./n.", phonetic: "/ˈfɪnɪʃ/", meaning: "芬兰的；芬兰语", example: "I have one Finnish lesson and two home economics lessons in the morning.", exampleCn: "上午我上一节芬兰语课和两节家政课。" },
      { word: "home economics", pos: "n.", phonetic: "/(h)əʊm/", meaning: "家政课", example: "Lu Jiaqi: When do you go home?", exampleCn: "你什么时候回家？" },
      { word: "break", pos: "n.", phonetic: "/bɹeɪk/", meaning: "休息；课间", example: "Each lesson is 45 minutes long, and there's a break between lessons.", exampleCn: "每节课四十五分钟，课间有休息。" },
      { word: "ice hockey", pos: "n.", phonetic: "/aɪs/", meaning: "冰球", example: "Then I go to my ice hockey club.", exampleCn: "然后我去冰球俱乐部。" },
      { word: "club", pos: "n.", phonetic: "/klʌb/", meaning: "俱乐部；社团", example: "Then I go to my ice hockey club.", exampleCn: "然后我去冰球俱乐部。" },
      { word: "everyday", pos: "adj.", phonetic: "/ˈɛvɹiˌdeɪ/", meaning: "每天的；日常的", example: "That's an important part of my everyday life.", exampleCn: "那是我日常生活的重要部分。" },
      { word: "prepare", pos: "v.", phonetic: "/pɹɪˈpɛə/", meaning: "准备", example: "Then I prepare my schoolbag for the next day.", exampleCn: "然后我准备第二天的书包。" },
      { word: "nurse", pos: "n.", phonetic: "/nɜːs/", meaning: "护士", example: "My mother is a nurse in a hospital.", exampleCn: "我妈妈是医院里的一名护士。" },
      { word: "hospital", pos: "n.", phonetic: "/ˈhɒs.pɪ.tl̩/", meaning: "医院", example: "My mother is a nurse in a hospital.", exampleCn: "我妈妈是医院里的一名护士。" },
      { word: "patient", pos: "n.", phonetic: "/ˈpeɪʃənt/", meaning: "病人", example: "She checks on each patient every three hours.", exampleCn: "她每三小时查看一次每位病人。" },
      { word: "bedtime", pos: "n.", phonetic: "/ˈbɛdtaɪm/", meaning: "就寝时间", example: "Her bedtime is around 10:30.", exampleCn: "她大约十点半睡觉。" },
      { word: "bin worker", pos: "n.", phonetic: "/bɪn/", meaning: "垃圾清运工", example: "My father is a bin worker.", exampleCn: "我爸爸是一名垃圾清运工。" },
      { word: "rubbish", pos: "n.", phonetic: "/ˈɹʌbɪʃ/", meaning: "垃圾；废弃物", example: "By 5:00, he is at his first house to empty rubbish bins into a lorry.", exampleCn: "到五点，他已经在第一户人家，把垃圾倒进卡车。" },
      { word: "lorry", pos: "n.", phonetic: "/ˈlɒɹi/", meaning: "卡车；货车", example: "By 5:00, he is at his first house to empty rubbish bins into a lorry.", exampleCn: "到五点，他已经在第一户人家，把垃圾倒进卡车。" },
      { word: "empty", pos: "v.", phonetic: "/ˈɛmpti/", meaning: "倒空；清空", example: "By 5:00, he is at his first house to empty rubbish bins into a lorry.", exampleCn: "到五点，他已经在第一户人家，把垃圾倒进卡车。" },
      { word: "quiet", pos: "adj.", phonetic: "/ˈkwaɪ.ət/", meaning: "安静的", example: "We try to keep quiet at night so he sleeps well.", exampleCn: "我们晚上尽量保持安静，让他睡得好。" },
      { word: "free", pos: "adj.", phonetic: "/fɹiː/", meaning: "有空的；空闲的", example: "She is busy with her work, but when she is free, we go to the park and have a good time together.", exampleCn: "她工作很忙，但有空时我们会去公园一起玩得很开心。" },
    ],
    sentences: [
      { en: "Lu Jiaqi: Hi!", cn: "嗨！" },
      { en: "Lu Jiaqi: I'm Lu Jiaqi, a school reporter.", cn: "我是陆佳琪，一名校园记者。" },
      { en: "Lu Jiaqi: What's your name?", cn: "你叫什么名字？" },
      { en: "Tom: Tom.", cn: "汤姆。" },
      { en: "Lu Jiaqi: So Tom, what time do you usually get up?", cn: "那么汤姆，你通常几点起床？" },
      { en: "Tom: At a quarter to seven.", cn: "六点四十五分。" },
      { en: "Lu Jiaqi: And then?", cn: "然后呢？" },
      { en: "Tom: I have breakfast at about ten past seven.", cn: "我大约七点十分吃早饭。" },
      { en: "Tom: Then I go to school at ten to eight.", cn: "然后我七点五十分去上学。" },
      { en: "Lu Jiaqi: When do you go home?", cn: "你什么时候回家？" },
      { en: "Tom: Around five.", cn: "大约五点。" },
      { en: "Lu Jiaqi: What do you do after that?", cn: "那之后你做什么？" },
      { en: "Tom: Sometimes I play basketball.", cn: "有时我打篮球。" },
      { en: "Tom: I have dinner at half past six.", cn: "我六点半吃晚饭。" },
      { en: "Tom: Then I do my homework.", cn: "然后我做作业。" },
      { en: "Lu Jiaqi: When do you usually go to bed?", cn: "你通常什么时候睡觉？" },
      { en: "Tom: At half past nine.", cn: "九点半。" },
      { en: "Lu Jiaqi: That's early!", cn: "真早啊！" },
      { en: "Tom: Well, you know the saying, \"Early to bed, early to rise!\"", cn: "嗯，你知道那句谚语：“早睡早起！”" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>A Day in the Life</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>I'm Lu Jiaqi, a school reporter.</b><br>I'm = I am；名词短语 a school reporter 作同位语，补充说明身份。</li>
          <li><b>What's your name?</b><br>What's = What is；特殊疑问句询问姓名。</li>
          <li><b>What time do you usually get up?</b><br>What time + do + 主语 + 动词原形? 询问具体时刻；usually 位于实义动词前。</li>
          <li><b>At a quarter to seven.</b><br>at + 具体时刻；a quarter to + 钟点表示“差一刻到几点”。</li>
          <li><b>I have breakfast at about ten past seven.</b><br>at + 具体时刻；分钟数 + past + 钟点表示“几点过几分”。</li>
          <li><b>Then I go to school at ten to eight.</b><br>分钟数 + to + 钟点表示“差几分到几点”；go to school 是固定搭配。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>When do you go home?</b><br>When + do + 主语 + 动词原形? 询问时间；go home 中 home 是副词。</li>
          <li><b>Around five.</b><br>around 表示“大约”，口语中省略了 at。</li>
          <li><b>What do you do after that?</b><br>第一个 do 是助动词，第二个 do 是实义动词；after that 指代上文内容。</li>
          <li><b>Sometimes I play basketball.</b><br>sometimes 是频度副词；play + 球类名词，名词前不加冠词。</li>
          <li><b>I have dinner at half past six.</b><br>at + 具体时刻；half past + 钟点表示“几点半”。</li>
          <li><b>Then I do my homework.</b><br>do + one's homework，one's 随主语变化：my / his / her。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>When do you usually go to bed?</b><br>When do you usually...? 询问日常作息；go to bed 表示“上床睡觉”。</li>
          <li><b>That's early!</b><br>That's = That is；early 作表语，表示“很早”。</li>
          <li><b>Well, you know the saying, "Early to bed, early to rise!"</b><br>you know 是插入语；直接引语用引号标出，引号内首字母大写。</li>
          <li><b>My name is Timo Halla.</b><br>My name is... 用于自我介绍；姓名是专有名词，首字母大写。</li>
          <li><b>I'm 13 years old.</b><br>be + 数词 + year(s) old 表示年龄；13 岁用复数 years。</li>
          <li><b>I live with my parents in Helsinki, Finland.</b><br>live with sb. in + 地点；Finland 是国家名，前面不加冠词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Now it's December.</b><br>It's + 月份表示“现在是某月”；it 指时间、日期或天气。</li>
          <li><b>Every Tuesday, I usually get up at 7:40.</b><br>Every + 单数名词作时间状语；at + 具体时刻；usually 位于实义动词前。</li>
          <li><b>I often listen to the news or music.</b><br>often 是频度副词；listen to + 宾语；or 连接两个并列的宾语。</li>
          <li><b>After breakfast, I walk to school.</b><br>after + 名词作时间状语；walk to + 地点表示“步行去某地”。</li>
          <li><b>It's only a 10-minute walk.</b><br>数词-名词构成复合形容词作定语，minute 用单数。</li>
          <li><b>My school begins at 9:00.</b><br>begin at + 具体时刻；一般现在时表示日常安排。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>There are 18 students in my class.</b><br>There be + 复数名词 + 地点，be 用 are。</li>
          <li><b>Each lesson is 45 minutes long, and there's a break between lessons.</b><br>each + 单数名词作主语，谓语用 is；时间段 + long 表示时长；between 表示“在……之间”。</li>
          <li><b>I have one Finnish lesson and two home economics lessons in the morning.</b><br>一般现在时表示课程安排；in the morning 作时间状语；one、two 表示数量。</li>
          <li><b>The afternoon lessons begin at 12:30 and finish at 2:15.</b><br>and 连接两个并列谓语，共用主语 the afternoon lessons。</li>
          <li><b>I usually get home around 4:00.</b><br>get home 中 home 是副词，前面不加 to；around 表示“大约”。</li>
          <li><b>At 9:30, it's time for me to go to bed.</b><br>It's time for sb. to do sth. 句型；时间状语 At 9:30 置于句首。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>My mother is a nurse in a hospital.</b><br>一般现在时表示身份职业；a + 职业名词；in a hospital 表工作地点。</li>
          <li><b>When she works at night, we eat dinner together at 6:30 p.m., and then she goes to work.</b><br>When 引导时间状语从句，主句用一般现在时；at + 具体时刻。</li>
          <li><b>Her work starts at 10:00.</b><br>一般现在时第三人称单数 start → starts；at + 具体时刻。</li>
          <li><b>She checks on each patient every three hours.</b><br>every + 数词 + 复数名词表示频率；check on 表示“查看”。</li>
          <li><b>She finishes work at 8:00 a.m. the next day and arrives home by 9:00.</b><br>and 连接两个并列谓语；by + 时刻表示“在……之前”。</li>
          <li><b>Her bedtime is around 10:30.</b><br>around + 时刻表示“大约几点”；bedtime 是合成名词。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>She is busy with her work, but when she is free, we go to the park and have a good time together.</b><br>be busy with sth. 表示“忙于某事”；but 表转折；when 引导时间状语从句。</li>
          <li><b>My father is a bin worker.</b><br>一般现在时表示身份职业；bin worker 是合成名词。</li>
          <li><b>I usually don't see him in the morning because he gets up at 4:00 a.m.</b><br>because 引导原因状语从句；usually 位于助动词之后、实义动词之前。</li>
          <li><b>He has something to eat and then goes to work.</b><br>something to eat 中不定式作后置定语；and 连接两个并列谓语。</li>
          <li><b>By 5:00, he is at his first house to empty rubbish bins into a lorry.</b><br>by + 时刻表“到……时”；不定式 to empty 作目的状语。</li>
          <li><b>Then he comes to school to pick me up at 4:30.</b><br>come to + 地点；不定式表目的；pick sb. up 中代词放中间。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>We talk a lot on the way home.</b><br>on the way home 是固定搭配；a lot 表示“很多”。</li>
          <li><b>We try to keep quiet at night so he sleeps well.</b><br>try to do sth. 努力做某事；so 引导目的状语从句，意为“以便”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>school reporter 校园记者</li>
          <li>get up 起床</li>
          <li>a quarter to seven 六点四十五分</li>
          <li>ten past seven 七点十分</li>
          <li>ten to eight 七点五十分</li>
          <li>go to school 去上学</li>
          <li>go home 回家</li>
          <li>after that 在那之后</li>
          <li>play basketball 打篮球</li>
          <li>have dinner 吃晚饭</li>
          <li>do my homework 做作业</li>
          <li>go to bed 上床睡觉</li>
          <li>half past six 六点半</li>
          <li>early to bed, early to rise 早睡早起</li>
          <li>live with my parents 和父母一起住</li>
          <li>every Tuesday 每周二</li>
          <li>listen to the news 听新闻</li>
          <li>after breakfast 早饭后</li>
          <li>walk to school 步行去上学</li>
          <li>a 10-minute walk 十分钟的步行</li>
          <li>a break between lessons 课间休息</li>
          <li>home economics lesson 家政课</li>
          <li>after that 那之后</li>
          <li>ice hockey club 冰球俱乐部</li>
          <li>get home 到家</li>
          <li>an important part of my everyday life 我日常生活的重要部分</li>
          <li>prepare my schoolbag for the next day 准备第二天的书包</li>
          <li>it's time for me to go to bed 我该睡觉了</li>
          <li>work at night 上夜班</li>
          <li>eat dinner together 一起吃晚饭</li>
          <li>check on each patient 查看每位病人</li>
          <li>every three hours 每三小时</li>
          <li>finish work 下班</li>
          <li>arrive home 到家</li>
          <li>be busy with 忙于</li>
          <li>have a good time 玩得开心</li>
          <li>bin worker 垃圾清运工</li>
          <li>empty rubbish bins 倒垃圾</li>
          <li>work ends 工作结束</li>
          <li>pick me up 接我</li>
          <li>on the way home 在回家路上</li>
          <li>try to keep quiet 尽量保持安静</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "A Day in the Life · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · A School Reporter's Interview",
          sentences: [
            { en: "Lu Jiaqi: Hi!", cn: "嗨！" },
            { en: "Lu Jiaqi: I'm Lu Jiaqi, a school reporter.", cn: "我是陆佳琪，一名校园记者。" },
            { en: "Lu Jiaqi: What's your name?", cn: "你叫什么名字？" },
            { en: "Tom: Tom.", cn: "汤姆。" },
            { en: "Lu Jiaqi: So Tom, what time do you usually get up?", cn: "那么汤姆，你通常几点起床？" },
            { en: "Tom: At a quarter to seven.", cn: "六点四十五分。" },
            { en: "Lu Jiaqi: And then?", cn: "然后呢？" },
            { en: "Tom: I have breakfast at about ten past seven.", cn: "我大约七点十分吃早饭。" },
            { en: "Tom: Then I go to school at ten to eight.", cn: "然后我七点五十分去上学。" },
            { en: "Lu Jiaqi: When do you go home?", cn: "你什么时候回家？" },
            { en: "Tom: Around five.", cn: "大约五点。" },
            { en: "Lu Jiaqi: What do you do after that?", cn: "那之后你做什么？" },
            { en: "Tom: Sometimes I play basketball.", cn: "有时我打篮球。" },
            { en: "Tom: I have dinner at half past six.", cn: "我六点半吃晚饭。" },
            { en: "Tom: Then I do my homework.", cn: "然后我做作业。" },
            { en: "Lu Jiaqi: When do you usually go to bed?", cn: "你通常什么时候睡觉？" },
            { en: "Tom: At half past nine.", cn: "九点半。" },
            { en: "Lu Jiaqi: That's early!", cn: "真早啊！" },
            { en: "Tom: Well, you know the saying, \"Early to bed, early to rise!\"", cn: "嗯，你知道那句谚语：“早睡早起！”" },
          ]
        },
        {
          heading: "Section B 1b · One of Timo's School Days",
          sentences: [
            { en: "My name is Timo Halla.", cn: "我叫蒂莫·哈拉。" },
            { en: "I'm 13 years old.", cn: "我十三岁。" },
            { en: "I live with my parents in Helsinki, Finland.", cn: "我和父母住在芬兰的赫尔辛基。" },
            { en: "Now it's December.", cn: "现在是十二月。" },
            { en: "Every Tuesday, I usually get up at 7:40.", cn: "每周二我通常七点四十起床。" },
            { en: "I often listen to the news or music.", cn: "我常常听新闻或音乐。" },
            { en: "After breakfast, I walk to school.", cn: "早饭后我步行去上学。" },
            { en: "It's only a 10-minute walk.", cn: "步行只要十分钟。" },
            { en: "My school begins at 9:00.", cn: "我们学校九点开始上课。" },
            { en: "There are 18 students in my class.", cn: "我们班有十八名学生。" },
            { en: "Each lesson is 45 minutes long, and there's a break between lessons.", cn: "每节课四十五分钟，课间有休息。" },
            { en: "I have one Finnish lesson and two home economics lessons in the morning.", cn: "上午我上一节芬兰语课和两节家政课。" },
            { en: "After that, I have lunch at 12:00.", cn: "之后我十二点吃午饭。" },
            { en: "The afternoon lessons begin at 12:30 and finish at 2:15.", cn: "下午的课十二点半开始，两点十五分结束。" },
            { en: "Then I go to my ice hockey club.", cn: "然后我去冰球俱乐部。" },
            { en: "I usually get home around 4:00.", cn: "我通常大约四点回到家。" },
            { en: "It's already dark outside.", cn: "外面已经黑了。" },
            { en: "I often have dinner at 6:00.", cn: "我常常六点吃晚饭。" },
            { en: "After that, I read with my parents for an hour.", cn: "之后我和父母一起读一小时书。" },
            { en: "That's an important part of my everyday life.", cn: "那是我日常生活的重要部分。" },
            { en: "Then I prepare my schoolbag for the next day.", cn: "然后我准备第二天的书包。" },
            { en: "At 9:30, it's time for me to go to bed.", cn: "九点半，我该睡觉了。" },
          ]
        },
        {
          heading: "Reading Plus · Two People's Daily Routines",
          sentences: [
            { en: "My mother is a nurse in a hospital.", cn: "我妈妈是医院里的一名护士。" },
            { en: "When she works at night, we eat dinner together at 6:30 p.m., and then she goes to work.", cn: "她上夜班时，我们晚上六点半一起吃晚饭，然后她去上班。" },
            { en: "Her work starts at 10:00.", cn: "她的工作在十点开始。" },
            { en: "She checks on each patient every three hours.", cn: "她每三小时查看一次每位病人。" },
            { en: "She finishes work at 8:00 a.m. the next day and arrives home by 9:00.", cn: "她第二天早上八点下班，九点前到家。" },
            { en: "Her bedtime is around 10:30.", cn: "她大约十点半睡觉。" },
            { en: "She is busy with her work, but when she is free, we go to the park and have a good time together.", cn: "她工作很忙，但有空时我们会去公园一起玩得很开心。" },
            { en: "My father is a bin worker.", cn: "我爸爸是一名垃圾清运工。" },
            { en: "I usually don't see him in the morning because he gets up at 4:00 a.m.", cn: "早上我通常见不到他，因为他凌晨四点就起床了。" },
            { en: "He has something to eat and then goes to work.", cn: "他吃点东西，然后去上班。" },
            { en: "By 5:00, he is at his first house to empty rubbish bins into a lorry.", cn: "到五点，他已经在第一户人家，把垃圾倒进卡车。" },
            { en: "Work ends around 3:00 p.m.", cn: "工作大约下午三点结束。" },
            { en: "Then he comes to school to pick me up at 4:30.", cn: "然后他四点半来学校接我。" },
            { en: "We talk a lot on the way home.", cn: "我们在回家路上聊得很多。" },
            { en: "Dinner is at 6:00.", cn: "晚饭在六点。" },
            { en: "After dinner, he watches TV for a while.", cn: "晚饭后他看一会儿电视。" },
            { en: "Then he goes to bed early at 8:30.", cn: "然后他八点半就早早睡觉了。" },
            { en: "We try to keep quiet at night so he sleeps well.", cn: "我们晚上尽量保持安静，让他睡得好。" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "What does Lu Jiaqi do?",
        options: ["She is a school reporter.", "She is a teacher.", "She is a nurse.", "She is a student."],
        answer: 0,
        explain: "原文：Hi! I'm Lu Jiaqi, a school reporter. 可知陆佳琪是一名校园记者。"
      },
      {
        type: "choice",
        question: "What does Tom do at half past six?",
        options: ["He gets up.", "He does his homework.", "He goes to bed.", "He has dinner."],
        answer: 3,
        explain: "原文：I have dinner at half past six. 可知汤姆六点半吃晚饭。"
      },
      {
        type: "choice",
        question: "How long does it take Timo to walk to school?",
        options: ["Five minutes.", "Ten minutes.", "Forty-five minutes.", "Eighteen minutes."],
        answer: 1,
        explain: "原文：After breakfast, I walk to school. It's only a 10-minute walk. 可知步行只要十分钟。"
      },
      {
        type: "choice",
        question: "Which lessons does Timo have in the morning?",
        options: ["Two Finnish lessons and one home economics lesson.", "Three home economics lessons.", "One Finnish lesson and two home economics lessons.", "One Finnish lesson only."],
        answer: 2,
        explain: "原文：I have one Finnish lesson and two home economics lessons in the morning. 可知上午是一节芬兰语课加两节家政课。"
      },
      {
        type: "choice",
        question: "When does Timo go to bed?",
        options: ["At 9:00 p.m.", "At 9:30 p.m.", "At 8:30 p.m.", "At 10:30 p.m."],
        answer: 1,
        explain: "原文：At 9:30, it's time for me to go to bed. 可知蒂莫九点半上床睡觉。"
      },
      {
        type: "choice",
        question: "What is Wenwen's mother?",
        options: ["A bin worker.", "A teacher.", "A nurse.", "A reporter."],
        answer: 2,
        explain: "原文：My mother is a nurse in a hospital. 可知温雯的妈妈是一名护士。"
      },
      {
        type: "choice",
        question: "How often does Wenwen's mother check on each patient?",
        options: ["Every three hours.", "Every two hours.", "Every four hours.", "Every hour."],
        answer: 0,
        explain: "原文：She checks on each patient every three hours. 可知她每三小时查看一次病人。"
      },
      {
        type: "choice",
        question: "When does Colin's father go to bed?",
        options: ["At 6:00 p.m.", "At 4:00 a.m.", "At 3:00 p.m.", "At 8:30 p.m."],
        answer: 3,
        explain: "原文：Then he goes to bed early at 8:30. 可知科林的爸爸八点半就上床睡觉。"
      },
    ]
  },
  {
    id: 7,
    title: "Unit 7 Happy Birthday!",
    status: "ready",
    writing: {
      patterns: [
        { en: "My birthday is on ___ (date). I was born in ___ (year).", cn: "我的生日是___（日期）。我出生于___年。" },
        { en: "For my birthday, I want a ___ as a present.", cn: "在我生日的时候，我想要一个___作为礼物。" },
        { en: "We are going to have a party on ___, and everyone will ___.", cn: "我们打算在___举办一场聚会，到时候大家会___。" },
        { en: "Can I invite ___ to my birthday party?", cn: "我可以邀请___来参加我的生日聚会吗？" },
        { en: "On my birthday, my family usually makes/buys a big cake for me.", cn: "在我生日那天，家人通常会给我做/买一个大蛋糕。" },
        { en: "I would like to thank everyone for the lovely presents.", cn: "我想感谢大家送我的可爱礼物。" },
        { en: "This birthday is special to me because ___.", cn: "这个生日对我来说很特别，因为___。" },
        { en: "I will never forget this wonderful birthday party.", cn: "我永远不会忘记这次美好的生日聚会。" }
      ],
      groupA: [
        {
          title: "My Best Birthday Party",
          text: "My birthday is on the fifteenth of October, and this year it falls on a Saturday, so my parents decided to have a party for me. In the morning, my mother went to the shop and bought a big chocolate cake with my name written on it. In the afternoon, several of my good friends came to my home, including Chen Jie and Wang Fang. We played games together, and everyone laughed a lot during a funny game of hide and seek. When it was time to blow out the candles, everyone sang \"Happy Birthday\" to me, and I made a wish before blowing out all the candles at once. After that, I opened my presents one by one: a new storybook, a colourful scarf, and a small toy car. I would like to thank everyone for the lovely presents and for spending this special day with me. This birthday is special to me because, for the first time, all my best friends celebrated together, and I will never forget this wonderful party.",
          cn: "我的生日是十月十五号，今年正好是星期六，所以我父母决定为我办一场聚会。早上，妈妈去商店买了一个大大的巧克力蛋糕，上面写着我的名字。下午，我的几个好朋友来到我家，包括陈杰和王芳。我们一起玩游戏，在一场有趣的捉迷藏游戏中大家都笑个不停。到了吹蜡烛的时候，大家对我唱起了《生日快乐歌》，我许了一个愿望，然后一口气吹灭了所有蜡烛。之后，我一件一件地打开礼物：一本新故事书、一条彩色围巾和一辆小玩具车。我想感谢大家送我的可爱礼物，也感谢大家陪我度过这个特别的日子。这个生日对我来说很特别，因为这是第一次我所有最好的朋友一起庆祝，我永远不会忘记这场美好的聚会。",
          html: "<p>My birthday is on the fifteenth of October, and this year it falls on a Saturday, so my parents decided to have a party for me. In the morning, my mother went to the shop and bought a big chocolate cake with my name written on it.</p><p>In the afternoon, several of my good friends came to my home, including Chen Jie and Wang Fang. We played games together, and everyone laughed a lot during a funny game of hide and seek. <mark data-n=\"1\">When it was time to blow out the candles, everyone sang \"Happy Birthday\" to me, and I made a wish before blowing out all the candles at once.</mark></p><p><mark data-n=\"2\">After that, I opened my presents one by one: a new storybook, a colourful scarf, and a small toy car.</mark> I would like to thank everyone for the lovely presents and for spending this special day with me.</p><p><mark data-n=\"3\">This birthday is special to me because, for the first time, all my best friends celebrated together, and I will never forget this wonderful party.</mark></p>",
          notes: [
            { n: 1, text: "when 引导时间状语从句，再用 before 引导另一个时间状语从句，两个动作先后衔接自然。" },
            { n: 2, text: "冒号后用三个名词短语并列举例，具体列出礼物内容，使描述更生动具体。" },
            { n: 3, text: "because 引导原因状语从句，从句中 for the first time 插入语强调特殊之处，结尾呼应主题。" }
          ]
        },
        {
          title: "A Surprise Birthday Party",
          text: "Last Sunday was my thirteenth birthday, and it was one of the most memorable days of my life. My parents planned a surprise party without telling me anything in advance. When I got home from school, I was amazed to see the living room decorated with colourful balloons and a banner that said \"Happy Birthday, Li Ming!\" My grandparents, my cousin and three of my classmates were all there waiting for me, and they shouted \"Surprise!\" together. We enjoyed a delicious dinner first, and then my mother brought out a beautiful strawberry cake. I closed my eyes, made a wish, and blew out all thirteen candles in one breath. My cousin gave me a new football, which I had wanted for a long time, and my grandfather gave me some money to buy books. I felt so loved and grateful that evening, and I will never forget this wonderful surprise birthday party as long as I live.",
          cn: "上周日是我的十三岁生日，是我人生中最难忘的日子之一。我父母策划了一场惊喜派对，事先什么都没告诉我。我放学回到家时，惊讶地看到客厅装饰着五颜六色的气球，还有一条横幅写着“生日快乐，李明！”我的祖父母、表哥和三个同学都在那里等着我，大家一起喊道：“惊喜！”我们先享用了一顿美味的晚餐，然后妈妈端出了一个漂亮的草莓蛋糕。我闭上眼睛许了个愿，一口气吹灭了全部十三支蜡烛。表哥送给我一个我想要很久的新足球，爷爷给了我一些钱让我买书。那天晚上我感到无比幸福和感激，这场美好的惊喜生日聚会我这辈子都不会忘记。",
          html: "<p>Last Sunday was my thirteenth birthday, and it was one of the most memorable days of my life. My parents planned a surprise party without telling me anything in advance.</p><p><mark data-n=\"1\">When I got home from school, I was amazed to see the living room decorated with colourful balloons and a banner that said \"Happy Birthday, Li Ming!\"</mark> My grandparents, my cousin and three of my classmates were all there waiting for me, and they shouted \"Surprise!\" together.</p><p>We enjoyed a delicious dinner first, and then my mother brought out a beautiful strawberry cake. I closed my eyes, made a wish, and blew out all thirteen candles in one breath. <mark data-n=\"2\">My cousin gave me a new football, which I had wanted for a long time, and my grandfather gave me some money to buy books.</mark></p><p><mark data-n=\"3\">I felt so loved and grateful that evening, and I will never forget this wonderful surprise birthday party as long as I live.</mark></p>",
          notes: [
            { n: 1, text: "that 引导定语从句修饰 a banner，be amazed to see... 表达惊讶的感受，描写生动。" },
            { n: 2, text: "which 引导非限制性定语从句，补充说明足球的背景信息，句式更丰富。" },
            { n: 3, text: "so...that... 结构表示“如此……以至于……”，as long as I live 强化永远不忘的语气。" }
          ]
        }
      ],
      groupB: [
        {
          title: "A Small Party with Friends",
          en: "My birthday is on the second of June. This year, I invited five classmates to my home for a small party. My mother made a lemon cake, and my father helped to decorate the room with balloons. We played games, sang songs, and took lots of photos together. My best friend gave me a nice notebook, and I was very happy with all the presents I received. This birthday is special to me because all my closest friends were together, and I will remember it for a long time.",
          cn: "我的生日是六月二号。今年，我邀请了五个同学到我家参加一个小型聚会。妈妈做了一个柠檬蛋糕，爸爸帮忙用气球装饰房间。我们玩游戏、唱歌，还一起拍了很多照片。我最好的朋友送了我一本漂亮的笔记本，我对收到的所有礼物都非常满意。这个生日对我来说很特别，因为我最亲密的朋友们都聚在了一起，我会记住它很长时间。"
        },
        {
          title: "A Quiet but Meaningful Birthday",
          en: "For my twelfth birthday, my family took me to a nice restaurant for dinner instead of having a party at home. The restaurant was beautifully decorated, and the waiters even sang a birthday song for me. My parents gave me a new bicycle, which I had been dreaming of for months. After dinner, we walked home together under the stars, talking and laughing happily. I think this quiet but meaningful birthday was even better than a big party, and I will always treasure this memory.",
          cn: "我十二岁生日的时候，家人没有在家里举办聚会，而是带我去一家不错的餐厅吃饭。餐厅装饰得很漂亮，服务员甚至还为我唱了生日歌。父母送了我一辆新自行车，这是我盼望了好几个月的礼物。晚饭后，我们一起走在星空下回家，一路有说有笑。我觉得这个安静却有意义的生日甚至比一场盛大的聚会还要好，我会永远珍藏这段回忆。"
        }
      ]
    },
    vocab: [
      { word: "birthday", pos: "n.", phonetic: "/ˈbɜːθ.deɪ/", meaning: "生日", example: "Teng Fei: It's Ella and Emma's birthday soon.", exampleCn: "埃拉和埃玛的生日快到了。" },
      { word: "party", pos: "n.", phonetic: "/ˈpɑ(ː)ɾi/", meaning: "派对；聚会", example: "Teng Fei: How about a surprise party for them?", exampleCn: "给她们办一个惊喜派对怎么样？" },
      { word: "surprise", pos: "n.", phonetic: "/səˈpɹaɪz/", meaning: "惊喜；意外", example: "Teng Fei: How about a surprise party for them?", exampleCn: "给她们办一个惊喜派对怎么样？" },
      { word: "cake", pos: "n.", phonetic: "/keɪk/", meaning: "蛋糕", example: "Teng Fei: How much is this birthday cake?", exampleCn: "这个生日蛋糕多少钱？" },
      { word: "candle", pos: "n.", phonetic: "/ˈkændl̩/", meaning: "蜡烛", example: "Woman: It's 85 yuan, and it comes with some candles.", exampleCn: "它 85 元，还附带一些蜡烛。" },
      { word: "sale", pos: "n.", phonetic: "/seɪl/", meaning: "促销；减价出售", example: "Woman: We have a sale today.", exampleCn: "我们今天有促销活动。" },
      { word: "kilo", pos: "n.", phonetic: "/ˈkiːləʊ/", meaning: "公斤；千克", example: "Woman: Six yuan a kilo.", exampleCn: "六元一公斤。" },
      { word: "yogurt", pos: "n.", phonetic: "/ˈjəʉɡət/", meaning: "酸奶", example: "Peter: Teng Fei, how about some yogurt?", exampleCn: "腾飞，来点酸奶怎么样？" },
      { word: "bottle", pos: "n.", phonetic: "/ˈbɑ.təl/", meaning: "瓶子", example: "Woman: Five yuan a bottle.", exampleCn: "五元一瓶。" },
      { word: "total", pos: "n.", phonetic: "/ˈtəʊ.təl/", meaning: "总数；总计", example: "Teng Fei: What's the total?", exampleCn: "总共多少钱？" },
      { word: "noodle", pos: "n.", phonetic: "/nuːdl̩/", meaning: "面条", example: "On that day, I always eat birthday noodles with eggs.", exampleCn: "那天我总是吃加鸡蛋的生日面条。" },
      { word: "symbol", pos: "n.", phonetic: "/ˈsɪmbəl/", meaning: "象征；符号", example: "Long noodles are a symbol of long life.", exampleCn: "长长的面条是长寿的象征。" },
      { word: "village", pos: "n.", phonetic: "/ˈvɪlɪd͡ʒ/", meaning: "村庄", example: "Every year, my family and I take a photo together under the big tree in our village.", exampleCn: "每年，我和家人在村里的大树下一起拍一张照片。" },
      { word: "remember", pos: "v.", phonetic: "/ɹɪˈmɛmbə/", meaning: "记得；纪念", example: "I like taking photos because they help me remember fun times with my family.", exampleCn: "我喜欢拍照，因为它们帮我记住与家人一起的快乐时光。" },
      { word: "plant", pos: "v.", phonetic: "/plænt/", meaning: "种植", example: "This year, I want to plant a small tree for my 14th birthday.", exampleCn: "今年，我想为我的 14 岁生日种一棵小树。" },
      { word: "grow", pos: "v.", phonetic: "/ɡɹəʊ/", meaning: "生长；成长", example: "I'd like to watch it grow with me.", exampleCn: "我想看着它和我一起长大。" },
      { word: "celebrate", pos: "v.", phonetic: "/ˈsɛl.ə.bɹeɪt/", meaning: "庆祝", example: "How do you celebrate it?", exampleCn: "你是怎么庆祝生日的？" },
      { word: "favourite", pos: "adj.", phonetic: "/ˈfeɪv.ɹɪt/", meaning: "特别喜爱的", example: "My mother always makes my favourite chocolate cake.", exampleCn: "我妈妈总是做我最喜欢的巧克力蛋糕。" },
      { word: "chocolate", pos: "n.", phonetic: "/ˈt͡ʃɔk(ə)lət/", meaning: "巧克力", example: "My mother always makes my favourite chocolate cake.", exampleCn: "我妈妈总是做我最喜欢的巧克力蛋糕。" },
      { word: "height", pos: "n.", phonetic: "/haɪt/", meaning: "身高；高度", example: "My father marks my height on the door every year.", exampleCn: "我爸爸每年在门上标我的身高。" },
      { word: "wonderful", pos: "adj.", phonetic: "/ˈwʌn.də.fl/", meaning: "精彩的；绝妙的", example: "It's so wonderful to watch you grow up.", exampleCn: "看着你长大真是太美好了。" },
      { word: "smile", pos: "n.", phonetic: "/ˈsmaɪ.əl/", meaning: "微笑", example: "I like to see your smile every day!", exampleCn: "我喜欢每天看到你的笑容！" },
      { word: "joy", pos: "n.", phonetic: "/dʒɔɪ/", meaning: "快乐；喜悦", example: "Thank you for bringing joy to the family.", exampleCn: "谢谢你给这个家带来欢乐。" },
      { word: "loud", pos: "adj.", phonetic: "/laʊd/", meaning: "大声的；响亮的", example: "Sometimes you do drive me up the wall with your loud music.", exampleCn: "有时候你放的大声音乐真让我受不了。" },
      { word: "change", pos: "v.", phonetic: "/tʃeɪndʒ/", meaning: "改变", example: "But I wouldn't change a thing about you.", exampleCn: "但我不会改变你身上的任何一点。" },
      { word: "laugh", pos: "v.", phonetic: "/laːf/", meaning: "笑", example: "You laugh all the time, and you have no worries—you're everything I want in a friend.", exampleCn: "你总是笑，没有烦恼——你具备我想要的朋友应有的一切。" },
      { word: "worry", pos: "n.", phonetic: "/ˈwɒɹi/", meaning: "担心；烦恼", example: "You laugh all the time, and you have no worries—you're everything I want in a friend.", exampleCn: "你总是笑，没有烦恼——你具备我想要的朋友应有的一切。" },
      { word: "amazing", pos: "adj.", phonetic: "/əˈmeɪzɪŋ/", meaning: "令人惊叹的；了不起的", example: "Stay as amazing as you are, my dear friend.", exampleCn: "保持你现在的出色样子，我亲爱的朋友。" },
      { word: "kind", pos: "adj.", phonetic: "/kaɪnd/", meaning: "友好的；和善的", example: "You're such a beautiful and kind woman.", exampleCn: "你是这样一位美丽又善良的女性。" },
      { word: "forever", pos: "adv.", phonetic: "/fəˈɹɛvə(ɹ)/", meaning: "永远", example: "Your best friend forever,", exampleCn: "你永远的好朋友，" },
    ],
    sentences: [
      { en: "Teng Fei: Hi, Peter!", cn: "嗨，彼得！" },
      { en: "Teng Fei: It's Ella and Emma's birthday soon.", cn: "埃拉和埃玛的生日快到了。" },
      { en: "Teng Fei: How about a surprise party for them?", cn: "给她们办一个惊喜派对怎么样？" },
      { en: "Peter: Good idea!", cn: "好主意！" },
      { en: "Peter: Let's go and buy something for the party.", cn: "我们去给派对买点东西吧。" },
      { en: "[At the shop.]", cn: "【在商店里】" },
      { en: "Woman: Good morning.", cn: "早上好。" },
      { en: "Woman: Can I help you?", cn: "我能帮您吗？" },
      { en: "Teng Fei: Yes, please.", cn: "好的，麻烦了。" },
      { en: "Teng Fei: How much is this birthday cake?", cn: "这个生日蛋糕多少钱？" },
      { en: "Woman: We have a sale today.", cn: "我们今天有促销活动。" },
      { en: "Woman: It's 85 yuan, and it comes with some candles.", cn: "它 85 元，还附带一些蜡烛。" },
      { en: "Peter: Good, we'll take it.", cn: "好的，我们买了。" },
      { en: "Peter: How much are those oranges?", cn: "那些橙子多少钱？" },
      { en: "Woman: Six yuan a kilo.", cn: "六元一公斤。" },
      { en: "Woman: How many kilos do you want?", cn: "您要几公斤？" },
      { en: "Peter: Five kilos, please.", cn: "请来五公斤。" },
      { en: "Peter: Teng Fei, how about some yogurt?", cn: "腾飞，来点酸奶怎么样？" },
      { en: "Teng Fei: Sure.", cn: "好啊。" },
      { en: "Teng Fei: How much is the yogurt?", cn: "酸奶多少钱？" },
      { en: "Woman: Five yuan a bottle.", cn: "五元一瓶。" },
      { en: "Teng Fei: 10 bottles, please.", cn: "请来十瓶。" },
      { en: "Teng Fei: What's the total?", cn: "总共多少钱？" },
      { en: "Woman: 165 yuan.", cn: "165 元。" },
      { en: "Teng Fei: Here you are.", cn: "给您。" },
      { en: "Woman: Thank you!", cn: "谢谢！" },
      { en: "Woman: Have a nice day!", cn: "祝你今天愉快！" },
      { en: "Teng Fei &amp; Peter: Thanks.", cn: "谢谢。" },
      { en: "Teng Fei &amp; Peter: You too.", cn: "你也是。" },
    ],
    grammar: {
      title: "语法与句型要点 (Grammar & Sentence Patterns)",
      html: `

      <div class="grammar-card">
        <h3>本单元语法与句型要点</h3>
        <p>围绕课文 <b>Happy Birthday!</b> 中出现的语法现象与句型，逐句提炼讲解如下，建议结合"课文"模块对照原句学习。</p>
      </div>

      <div class="grammar-card">
        <h3>语法点 1</h3>
        <ul>
          <li><b>It's Ella and Emma's birthday soon.</b><br>It's = It is；Ella and Emma's 是名词所有格，两人共有只在最后的名字后加 's。</li>
          <li><b>How about a surprise party for them?</b><br>How about + 名词? 用于提出建议，后面也可接动词 -ing 形式。</li>
          <li><b>Let's go and buy something for the party.</b><br>Let's + 动词原形，表示“我们一起……吧”；go and buy 表示“去买”。</li>
          <li><b>Can I help you?</b><br>Can I ...? 用于主动提供帮助；help sb. 表示“帮助某人”。</li>
          <li><b>How much is this birthday cake?</b><br>How much is + 单数名词? 询问价格，be 动词用 is。</li>
          <li><b>How much are those oranges?</b><br>How much are + 复数名词? 询问价格，be 动词用 are；this/that 相应变为 these/those。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 2</h3>
        <ul>
          <li><b>It's 85 yuan, and it comes with some candles.</b><br>It's + 价格表示“多少钱”；come with 表示“附带、随赠”。</li>
          <li><b>How many kilos do you want?</b><br>How many + 可数名词复数 + do you want? 询问数量。</li>
          <li><b>Six yuan a kilo.</b><br>a + 计量单位表示“每……”；如 a kilo、a bottle、a day。</li>
          <li><b>We have a sale today.</b><br>一般现在时表示客观情况；have a sale 是固定搭配。</li>
          <li><b>Good, we'll take it.</b><br>we'll = we will；take it 在购物时表示“买下它”。</li>
          <li><b>What's the total?</b><br>What's = What is；total 在此作名词，表示“总价、总数”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 3</h3>
        <ul>
          <li><b>Here you are.</b><br>递东西给对方时的交际用语，也可说 Here it is。</li>
          <li><b>Have a nice day!</b><br>祈使句表示祝福；回应常用 Thanks. You too.</li>
          <li><b>10 bottles, please.</b><br>购物省略句：数量 + please，后面省略了 I want / I'd like。</li>
          <li><b>My birthday is on 13th June.</b><br>具体日期用介词 on；序数词 13th 读作 thirteenth。</li>
          <li><b>On that day, I always eat birthday noodles with eggs.</b><br>一般现在时 + always 表示习惯；with eggs 表示“加鸡蛋”。</li>
          <li><b>Long noodles are a symbol of long life.</b><br>a symbol of ... 表示“……的象征”；主语 Long noodles 是复数，用 are。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 4</h3>
        <ul>
          <li><b>Every year, my family and I take a photo together under the big tree in our village.</b><br>Every year 作时间状语；my family and I 是并列主语，谓语用 take。</li>
          <li><b>I like taking photos because they help me remember fun times with my family.</b><br>like doing sth. 喜欢做某事；because 引导原因状语从句；help sb. do sth.。</li>
          <li><b>This year, I want to plant a small tree for my 14th birthday.</b><br>want to do sth. 想要做某事；for + 生日表示“为……（生日）”。</li>
          <li><b>I'd like to watch it grow with me.</b><br>I'd like to = I would like to；watch sth. do sth. 表示“看着某物做某事”。</li>
          <li><b>When is your birthday?</b><br>When 询问时间；birthday 前用形容词性物主代词 your。</li>
          <li><b>It's a great idea to plant a tree for your birthday!</b><br>It's + 名词 + to do sth. 句型，it 是形式主语，不定式是真正的主语。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 5</h3>
        <ul>
          <li><b>My birthday is on 28th July.</b><br>具体日期用 on；序数词 28th 读作 twenty-eighth。</li>
          <li><b>I usually have a party with my friends to celebrate.</b><br>usually 放在实义动词前；to celebrate 作目的状语。</li>
          <li><b>My mother always makes my favourite chocolate cake.</b><br>always 位于实义动词前；make sth. for sb. 为某人做某物。</li>
          <li><b>Everyone sings the "Happy Birthday" song, and then I make a wish and blow out the candles.</b><br>everyone 作主语视为第三人称单数，谓语用 sings；and then 表示顺承。</li>
          <li><b>My father marks my height on the door every year.</b><br>marks 是第三人称单数；on the door 表示位置；mark 作动词意为“标记”。</li>
          <li><b>It's fun to look at the marks later.</b><br>It's + 形容词 + to do sth. 句型；later 表示“以后”。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 6</h3>
        <ul>
          <li><b>It's so wonderful to watch you grow up.</b><br>It's + 形容词 + to do sth. 句型；watch sb. do sth. 表示“看着某人做某事”。</li>
          <li><b>I like to see your smile every day!</b><br>like to do sth. 表示“喜欢做某事”；every day 作时间状语。</li>
          <li><b>Thank you for bringing joy to the family.</b><br>Thank you for doing sth. 感谢对方做了某事；bring ... to ... 把……带给……。</li>
          <li><b>Sometimes you do drive me up the wall with your loud music.</b><br>do 在此表示强调谓语；drive sb. up the wall 是习语，意为“让某人受不了”。</li>
          <li><b>But I wouldn't change a thing about you.</b><br>wouldn't = would not；about you 作后置定语，修饰 a thing。</li>
          <li><b>I love you so much.</b><br>so much 表示程度，修饰动词 love。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 7</h3>
        <ul>
          <li><b>You laugh all the time, and you have no worries.</b><br>一般现在时描述一贯的性格和状态；all the time 表示“一直”。</li>
          <li><b>you're everything I want in a friend</b><br>everything 后接定语从句 I want in a friend，关系代词 that 被省略。</li>
          <li><b>Don't ever change!</b><br>祈使句的否定形式：Don't + 动词原形；ever 加强语气。</li>
          <li><b>Stay as amazing as you are, my dear friend.</b><br>as + 形容词 + as 表示“和……一样”；Stay + 形容词 表示“保持……”。</li>
          <li><b>Always remember that if you fall, I'll pick you up.</b><br>remember + that 宾语从句；if 引导条件状语从句，主句用一般将来时。</li>
          <li><b>I wish you a happy birthday!</b><br>wish + 人 + 名词 表示祝愿；也可说 Wish you a happy birthday!</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>语法点 8</h3>
        <ul>
          <li><b>Thank you so much for taking care of me and loving me every day.</b><br>Thank you for doing sth.；for 后接两个并列的动名词短语；take care of 意为“照顾”。</li>
          <li><b>You're such a beautiful and kind woman.</b><br>such + a/an + 形容词 + 名词；You're = You are。</li>
          <li><b>I want to be just like you when I grow up.</b><br>want to be 想要成为；when 引导时间状语从句。</li>
        </ul>
      </div>

      <div class="grammar-card">
        <h3>高频短语与固定搭配</h3>
        <ul>
          <li>a surprise party 惊喜派对</li>
          <li>buy something for the party 为派对买些东西</li>
          <li>at the shop 在商店里</li>
          <li>Can I help you? 您需要点什么</li>
          <li>have a sale 举行促销活动</li>
          <li>come with 附带；随赠</li>
          <li>how much 多少钱</li>
          <li>how many 多少（后接可数名词复数）</li>
          <li>six yuan a kilo 六元一公斤</li>
          <li>five yuan a bottle 五元一瓶</li>
          <li>What's the total? 总共多少钱</li>
          <li>Here you are. 给您</li>
          <li>Have a nice day! 祝你今天愉快</li>
          <li>You too. 你也是</li>
          <li>birthday noodles 生日面条（长寿面）</li>
          <li>a symbol of long life 长寿的象征</li>
          <li>take a photo together 一起拍照</li>
          <li>under the big tree in our village 在我们村里的大树下</li>
          <li>help me remember fun times 帮我记住快乐时光</li>
          <li>plant a small tree 种一棵小树</li>
          <li>watch it grow with me 看着它和我一起长大</li>
          <li>have a party with my friends 和朋友们举办派对</li>
          <li>make a wish 许愿</li>
          <li>blow out the candles 吹灭蜡烛</li>
          <li>open all my gifts 打开所有礼物</li>
          <li>mark my height on the door 在门上标我的身高</li>
          <li>do something different 做点不一样的事</li>
          <li>any good ideas 有什么好主意吗</li>
          <li>watch you grow up 看着你长大</li>
          <li>bring joy to the family 给家庭带来欢乐</li>
          <li>drive me up the wall 让我受不了；让我抓狂</li>
          <li>change a thing about you 改变你身上的任何一点</li>
          <li>all the time 一直；总是</li>
          <li>want in a friend 想从朋友身上得到的（品质）</li>
          <li>stay as amazing as you are 保持你现在的出色样子</li>
          <li>pick you up 扶你起来；接你</li>
          <li>stay happy every day 每天都开心</li>
          <li>best friend forever 永远的好朋友</li>
          <li>take care of me 照顾我</li>
          <li>love me every day 每天爱我</li>
          <li>a beautiful and kind woman 一位美丽善良的女性</li>
          <li>just like you 就像你一样</li>
        </ul>
      </div>
      `
    },
    reading: {
      title: "Happy Birthday! · 课文全解（人教版新课标版）",
      passages: [
        {
          heading: "Section A 2a · A Surprise Birthday Party",
          sentences: [
            { en: "Teng Fei: Hi, Peter!", cn: "嗨，彼得！" },
            { en: "Teng Fei: It's Ella and Emma's birthday soon.", cn: "埃拉和埃玛的生日快到了。" },
            { en: "Teng Fei: How about a surprise party for them?", cn: "给她们办一个惊喜派对怎么样？" },
            { en: "Peter: Good idea!", cn: "好主意！" },
            { en: "Peter: Let's go and buy something for the party.", cn: "我们去给派对买点东西吧。" },
            { en: "[At the shop.]", cn: "【在商店里】" },
            { en: "Woman: Good morning.", cn: "早上好。" },
            { en: "Woman: Can I help you?", cn: "我能帮您吗？" },
            { en: "Teng Fei: Yes, please.", cn: "好的，麻烦了。" },
            { en: "Teng Fei: How much is this birthday cake?", cn: "这个生日蛋糕多少钱？" },
            { en: "Woman: We have a sale today.", cn: "我们今天有促销活动。" },
            { en: "Woman: It's 85 yuan, and it comes with some candles.", cn: "它 85 元，还附带一些蜡烛。" },
            { en: "Peter: Good, we'll take it.", cn: "好的，我们买了。" },
            { en: "Peter: How much are those oranges?", cn: "那些橙子多少钱？" },
            { en: "Woman: Six yuan a kilo.", cn: "六元一公斤。" },
            { en: "Woman: How many kilos do you want?", cn: "您要几公斤？" },
            { en: "Peter: Five kilos, please.", cn: "请来五公斤。" },
            { en: "Peter: Teng Fei, how about some yogurt?", cn: "腾飞，来点酸奶怎么样？" },
            { en: "Teng Fei: Sure.", cn: "好啊。" },
            { en: "Teng Fei: How much is the yogurt?", cn: "酸奶多少钱？" },
            { en: "Woman: Five yuan a bottle.", cn: "五元一瓶。" },
            { en: "Teng Fei: 10 bottles, please.", cn: "请来十瓶。" },
            { en: "Teng Fei: What's the total?", cn: "总共多少钱？" },
            { en: "Woman: 165 yuan.", cn: "165 元。" },
            { en: "Teng Fei: Here you are.", cn: "给您。" },
            { en: "Woman: Thank you!", cn: "谢谢！" },
            { en: "Woman: Have a nice day!", cn: "祝你今天愉快！" },
            { en: "Teng Fei &amp; Peter: Thanks.", cn: "谢谢。" },
            { en: "Teng Fei &amp; Peter: You too.", cn: "你也是。" },
          ]
        },
        {
          heading: "Section B 1b · Birthday Celebrations Online",
          sentences: [
            { en: "By: Yu Xiaoming on 08/06 5:07 PM", cn: "作者：于晓明，08/06 下午 5:07" },
            { en: "My birthday is on 13th June.", cn: "我的生日是 6 月 13 日。" },
            { en: "On that day, I always eat birthday noodles with eggs.", cn: "那天我总是吃加鸡蛋的生日面条。" },
            { en: "Long noodles are a symbol of long life.", cn: "长长的面条是长寿的象征。" },
            { en: "Every year, my family and I take a photo together under the big tree in our village.", cn: "每年，我和家人在村里的大树下一起拍一张照片。" },
            { en: "I like taking photos because they help me remember fun times with my family.", cn: "我喜欢拍照，因为它们帮我记住与家人一起的快乐时光。" },
            { en: "This year, I want to plant a small tree for my 14th birthday.", cn: "今年，我想为我的 14 岁生日种一棵小树。" },
            { en: "I'd like to watch it grow with me.", cn: "我想看着它和我一起长大。" },
            { en: "When is your birthday?", cn: "你的生日是什么时候？" },
            { en: "How do you celebrate it?", cn: "你是怎么庆祝生日的？" },
            { en: "By: Judy Clark on 09/06 7:54 PM", cn: "作者：朱迪·克拉克，09/06 晚上 7:54" },
            { en: "It's a great idea to plant a tree for your birthday!", cn: "为你的生日种一棵树真是个好主意！" },
            { en: "My birthday is on 28th July.", cn: "我的生日是 7 月 28 日。" },
            { en: "I usually have a party with my friends to celebrate.", cn: "我通常和朋友们举办派对来庆祝。" },
            { en: "My mother always makes my favourite chocolate cake.", cn: "我妈妈总是做我最喜欢的巧克力蛋糕。" },
            { en: "Everyone sings the \"Happy Birthday\" song, and then I make a wish and blow out the candles.", cn: "大家唱《生日快乐》歌，然后我许愿并吹灭蜡烛。" },
            { en: "Next, we enjoy the cake, and I open all my gifts.", cn: "接下来，我们享用蛋糕，我打开所有礼物。" },
            { en: "My father marks my height on the door every year.", cn: "我爸爸每年在门上标我的身高。" },
            { en: "It's fun to look at the marks later.", cn: "以后看看这些记号很有趣。" },
            { en: "Next time, I also want to do something different.", cn: "下次，我也想做一些不一样的事。" },
            { en: "Any good ideas?", cn: "有什么好主意吗？" },
          ]
        },
        {
          heading: "Reading Plus · Three Birthday Cards",
          sentences: [
            { en: "My dear son,", cn: "我亲爱的儿子：" },
            { en: "It's so wonderful to watch you grow up.", cn: "看着你长大真是太美好了。" },
            { en: "I like to see your smile every day!", cn: "我喜欢每天看到你的笑容！" },
            { en: "Thank you for bringing joy to the family.", cn: "谢谢你给这个家带来欢乐。" },
            { en: "Sometimes you do drive me up the wall with your loud music.", cn: "有时候你放的大声音乐真让我受不了。" },
            { en: "But I wouldn't change a thing about you.", cn: "但我不会改变你身上的任何一点。" },
            { en: "I love you so much.", cn: "我非常爱你。" },
            { en: "Happy birthday!", cn: "生日快乐！" },
            { en: "Love you,", cn: "爱你的，" },
            { en: "Dad", cn: "爸爸" },
            { en: "Dear Penny,", cn: "亲爱的彭妮：" },
            { en: "You laugh all the time, and you have no worries—you're everything I want in a friend.", cn: "你总是笑，没有烦恼——你具备我想要的朋友应有的一切。" },
            { en: "Don't ever change!", cn: "永远不要改变！" },
            { en: "Stay as amazing as you are, my dear friend.", cn: "保持你现在的出色样子，我亲爱的朋友。" },
            { en: "Always remember that if you fall, I'll pick you up.", cn: "永远记住：如果你摔倒了，我会扶你起来。" },
            { en: "Happy birthday, and stay happy every day!", cn: "生日快乐，每天都开开心心！" },
            { en: "Your best friend forever,", cn: "你永远的好朋友，" },
            { en: "Tina", cn: "蒂娜" },
            { en: "To my wonderful mum,", cn: "献给我了不起的妈妈：" },
            { en: "I wish you a happy birthday!", cn: "祝你生日快乐！" },
            { en: "Thank you so much for taking care of me and loving me every day.", cn: "非常感谢你每天照顾我、爱我。" },
            { en: "You're such a beautiful and kind woman.", cn: "你是这样一位美丽又善良的女性。" },
            { en: "I want to be just like you when I grow up.", cn: "我长大后想成为像你一样的人。" },
            { en: "Your loving daughter,", cn: "爱你的女儿，" },
            { en: "Amy", cn: "艾米" },
          ]
        },
      ]
    },
    quiz: [
      {
        type: "choice",
        question: "When is Yu Xiaoming's birthday?",
        options: ["On 28th July.", "On 13th June.", "On 8th June.", "On 9th January."],
        answer: 1,
        explain: "原文：My birthday is on 13th June. 可知于晓明的生日是 6 月 13 日。"
      },
      {
        type: "choice",
        question: "What does Yu Xiaoming want to do for his 14th birthday?",
        options: ["Plant a small tree.", "Take a photo with his family.", "Eat birthday noodles with eggs.", "Make a birthday cake for his family."],
        answer: 0,
        explain: "原文：This year, I want to plant a small tree for my 14th birthday. I'd like to watch it grow with me. 可知他想在 14 岁生日时种一棵小树。"
      },
      {
        type: "choice",
        question: "When is Judy Clark's birthday?",
        options: ["On 9th June.", "On 8th June.", "On 28th July.", "On 13th June."],
        answer: 2,
        explain: "原文：By: Judy Clark on 09/06 7:54 PM ... My birthday is on 28th July. 注意 09/06 是发帖日期，她的生日是 7 月 28 日。"
      },
      {
        type: "choice",
        question: "What's the total price at the shop?",
        options: ["85 yuan.", "Six yuan.", "Five yuan.", "165 yuan."],
        answer: 3,
        explain: "原文：Teng Fei: What's the total? Woman: 165 yuan. 可知总价是 165 元。"
      },
      {
        type: "choice",
        question: "How many bottles of yogurt does Teng Fei buy?",
        options: ["Ten.", "Five.", "Six.", "Two."],
        answer: 0,
        explain: "原文：Teng Fei: 10 bottles, please. 可知他买了十瓶酸奶。"
      },
      {
        type: "choice",
        question: "Why does the father say he wouldn't change a thing about his son?",
        options: ["Because his son is very quiet.", "Because he loves his son so much.", "Because his son likes loud music.", "Because his son brings joy to the family."],
        answer: 1,
        explain: "原文：But I wouldn't change a thing about you. I love you so much. 可知爸爸因为非常爱儿子，所以不想改变他身上的任何一点。"
      },
      {
        type: "choice",
        question: "What will Tina do if her friend falls?",
        options: ["Write her a birthday card.", "Sing a song for her.", "Ask her to change.", "Pick her up."],
        answer: 3,
        explain: "原文：Always remember that if you fall, I'll pick you up. 可知如果朋友摔倒了，Tina 会把她扶起来。"
      },
      {
        type: "choice",
        question: "What does Amy want to be when she grows up?",
        options: ["A teacher.", "A nurse.", "Just like her mum.", "A writer."],
        answer: 2,
        explain: "原文：You're such a beautiful and kind woman. I want to be just like you when I grow up. 可知 Amy 长大后想像妈妈一样。"
      },
    ]
  },
  ];
  window.__registerBook('g7a', UNITS);
})();
