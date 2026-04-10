// 积分维度定义 (使用英文key，按照固定顺序：沟通、情绪、决策、参与、责任、射门、传球、盘带、防守、身体)
const dimensions = {
    group1: [
        { key: 'g', name: '沟通' },
        { key: 'q', name: '情绪' },
        { key: 'j', name: '决策' },
        { key: 'c', name: '参与' },
        { key: 'z', name: '责任' }
    ],
    group2: [
        { key: 's', name: '射门' },
        { key: 't', name: '传球' },
        { key: 'p', name: '盘带' },
        { key: 'f', name: '防守' },
        { key: 'sh', name: '身体' }
    ]
};

// 20个人格类型
const personalities = [ 
     // 前锋 
     {"name": "甩锅侠 - 浪射王", "scores": [2,9,4,5,1,10,1,5,2,8], "punchline": "球可以不进，但锅必须甩出去。", "analysis": "你的脚法像抽奖，十脚射门九脚看台，但你觉得那是门将开挂。优点是永远自信，缺点是队友已经学会不跑位了——反正你也不传。你的人生格言：'这脚没进？草皮太滑、风太大、灯光晃眼、裁判吸气声干扰了我。' 偶尔蒙进一球，你会叉腰看天，仿佛天生就是为世界波而生的。", "font": "'Brush Script MT', cursive", "color": "#e74c3c", "starPlayer": "努涅斯（利物浦）", "country": "🇺🇾", "analysisSummary": "十脚射门九脚看台，草皮、风、灯光、裁判呼吸声都是借口。", "abilities": {"射门": 5, "甩锅": 5, "传球": 1}},   // 情绪9,射门10 
     {"name": "散步帝 - 捡漏王", "scores": [1,7,9,4,3,10,1,5,2,8], "punchline": "跑动距离倒数第一，进球数全队第一。", "analysis": "你的GPS显示你全场走了2000米，其中1800米是慢悠悠踱步，200米是突然冲刺捡钱包。优点是门前嗅觉比狗还灵，缺点是队友在前场拼命逼抢时，你在中圈思考人生。你以为自己在踢'养生足球'，其实是在踢'玄学足球'——球总能莫名其妙弹到你脚下，然后你一脚踹进空门，完事还一脸无辜。", "font": "'Courier New', monospace", "color": "#3498db", "starPlayer": "因扎吉（已退役）", "country": "🇮🇹", "analysisSummary": "全场2000米散步，200米冲刺捡钱包，球总能莫名其妙弹到脚下。", "abilities": {"捡漏": 5, "越位": 5, "跑动": 1}},   // 决策9,射门10 
     {"name": "人形加农炮 - 重炮手", "scores": [2,10,5,6,1,9,1,4,3,8], "punchline": "只要球在脚下，门将就得买保险。", "analysis": "你的大腿比别人的腰还粗，射门像发射导弹，门将看到你抡腿就想蹲下护头。优点是任何位置都是射程，缺点是队友的脑门也是——已经有三个人被你闷晕抬下场了。你坚信'力量解决一切'，角球直接射门、界外球直接射门、中圈开球直接射门……教练给你画战术板，你只看见一个'射'字。", "font": "'Georgia', serif", "color": "#f39c12", "starPlayer": "里瑟（利物浦）", "country": "🇳🇴", "analysisSummary": "大腿比腰粗，射门像导弹，已误伤三名队友和一只路过的鸟。", "abilities": {"力量": 5, "远射": 5, "精准度": 1}}, // 情绪10,射门9 
     {"name": "林黛玉 - 玻璃人", "scores": [2,9,5,3,2,8,5,6,1,7], "punchline": "别碰我，我脆，但我技术好。", "analysis": "你的脚法细腻得像绣花，能连过三人然后挑射死角，但只要对手碰你一根汗毛，你就像被卡车撞了一样倒地翻滚。优点是裁判偶尔会给点球，缺点是队医已经把你列为VIP客户——你每场至少要'重伤'三次，然后神奇地站起来继续踢。你的人生信条：'对抗？不存在的，我靠演技吃饭。'", "font": "'Times New Roman', serif", "color": "#9b59b6", "starPlayer": "罗伊斯（多特蒙德）", "country": "🇩🇪", "analysisSummary": "脚法绣花，身体豆腐，每场“重伤”三次，队医已为他设专线。", "abilities": {"技术": 5, "演技": 4, "对抗": 1}},     // 情绪9,射门8 
     // 边锋 
     {"name": "复仇者 - 过人狂", "scores": [3,10,6,4,2,7,1,9,1,8], "punchline": "你铲我一次，我过你十次。", "analysis": "你的心里住了个记仇本，谁要是侵犯你，接下来你就非要过他不可——哪怕球已经出界了，你也要把球捞回来再过他一遍。优点是盘带确实犀利，缺点是球队的反击机会经常被你变成个人单挑秀。队友喊'传！'你听成'盘！'，然后被三人包夹丢球，你还会瞪那个后卫一眼：'你等着，下次我还过你。'", "font": "'Arial', sans-serif", "color": "#1abc9c", "starPlayer": "阿达马·特劳雷（狼队/富勒姆）", "country": "🇪🇸", "analysisSummary": "心里有个记仇本，出界了也要把球捞回来再过你一遍。", "abilities": {"盘带": 5, "肌肉": 5, "传球": 1}},     // 情绪10,盘带9 
     {"name": "孤狼 - 内切狂", "scores": [2,5,7,4,1,8,1,10,3,9], "punchline": "我的字典里没有'下底'，只有'内切射门'。", "analysis": "你拿球后就像被磁铁吸住，永远往中路拐，哪怕边线已经退无可退，你也要扣回来内切。优点是内切射门确实有一脚，缺点是全世界都知道你要内切——对手放你外线跟放马路一样。你的大脑程序：拿球→假装下底→扣球→内切→射门→打飞→抱头遗憾。循环播放。", "font": "'Verdana', sans-serif", "color": "#e67e22", "starPlayer": "罗本（已退役）", "country": "🇳🇱", "analysisSummary": "拿球后像被磁铁吸住，边线退无可退也要扣回来内切。", "abilities": {"内切": 5, "左脚": 5, "右脚": 1}},       // 盘带10,射门8 
     {"name": "闭眼猎豹 - 下底机器", "scores": [2,3,5,7,1,4,6,8,1,10], "punchline": "速度七十迈，传中全靠猜。", "analysis": "你的启动速度能让博尔特点赞，但你的传中落点能让算命先生摇头。你闷头狂冲到底线，然后闭着眼睛抡一脚，球可能飞向角旗、看台、或者对面边裁。优点是后卫追不上你，缺点是队友也追不上你的传球。你对自己的要求只有一条：'先过了再说，传不传得准是别人的事。'", "font": "'Impact', sans-serif", "color": "#34495e", "starPlayer": "贝尔（已退役）", "country": "🏴󠁧󠁢󠁷󠁬󠁳󠁿", "analysisSummary": "闷头狂冲到底线，闭眼抡一脚，球可能飞向角旗或边裁。", "abilities": {"速度": 5, "爆发": 5, "传中": 1}}, // 身体10,盘带8 
     // 中场 
     {"name": "指挥官 - 传控核心", "scores": [10,1,9,6,5,2,8,1,3,4], "punchline": "球在我脚下，节奏在我心里。", "analysis": "你是场上的政委，手里拿着看不见的对讲机，一直喊'稳住、回传、再回传'。你的传球成功率高达95%，因为全是横传和回传。优点是球队控球率无敌，缺点是球迷快睡着了。你从不冒险直塞，因为你觉得'安全第一'，哪怕对面门将已经离开球门，你还是会传给三米外的后卫。你的人生信条：'不丢球，就不会输。'", "font": "'Garamond', serif", "color": "#27ae60", "starPlayer": "布斯克茨（已退役/巴萨）", "country": "🇪🇸", "analysisSummary": "传球成功率95%，因为全是回传和横传，球迷快睡着了。", "abilities": {"控球": 5, "安全": 5, "冒险": 1}},   // 沟通10,决策9 
     {"name": "情报人 - 眼神防守", "scores": [10,1,8,7,6,1,5,2,4,3], "punchline": "我负责喊，队友负责跑。", "analysis": "你的防守全靠嘴和眼睛。你会指着对方前锋喊'跟住他！'，然后自己站在原地看戏。优点是你是场上的望远镜，能提前预判危险，缺点是危险来了你第一个躲开。你的抢断数据常年为0，但你的'指挥次数'全队第一。队友被过了骂你，你理直气壮：'我提醒你了啊，你自己没跟上。'", "font": "'Tahoma', sans-serif", "color": "#95a5a6", "starPlayer": "若日尼奥（阿森纳）", "country": "🇮🇹", "analysisSummary": "防守全靠嘴和眼睛，危险来了第一个躲开，抢断数据常年为0。", "abilities": {"指挥": 5, "眼神": 5, "铲球": 1}},   // 沟通10,决策8 
     {"name": "变色龙 - 伪九号", "scores": [3,1,10,5,2,7,9,6,1,4], "punchline": "后卫猜我在哪，我自己也猜。", "analysis": "你的跑位是薛定谔的跑位——后卫不知道你要去哪，你也不知道。你会突然回撤接球，然后转身前插，再突然拉边，最后发现球还在中场。优点是让对手防线混乱，缺点是也让队友混乱。你的传球路线永远出人意料，包括你自己。教练问你战术角色，你回答：'我就是……呃……到处串。'", "font": "'Palatino', serif", "color": "#e91e63", "starPlayer": "菲尔米诺（已离队利物浦）", "country": "🇧🇷", "analysisSummary": "跑位是薛定谔的跑位，让对手混乱，也让队友混乱。", "abilities": {"无球跑动": 5, "迷惑性": 5, "射门": 2}},     // 决策10,传球9 
     {"name": "优雅舞者 - 古典前腰", "scores": [4,1,10,7,2,5,9,6,1,3], "punchline": "跑得不多，但每脚传球都是艺术品。", "analysis": "你的体能条只有半格，跑动全靠意念。你不回防、不逼抢、不冲刺，但只要球到你脚下，你就能送出一脚妙到毫巅的直塞。优点是这脚直塞值一个亿，缺点是整场你就塞了那一脚，其余时间在散步。队友防守累成狗，你叉腰在中圈欣赏风景。你觉得自己是现代足球的遗珠，其实是队友的眼中钉。", "font": "'Book Antiqua', serif", "color": "#607d8b", "starPlayer": "里克尔梅（已退役）", "country": "🇦🇷", "analysisSummary": "体能条只有半格，整场就塞了一脚好球，其余时间在中圈欣赏风景。", "abilities": {"传球": 5, "艺术感": 5, "跑动": 1}},   // 决策10,传球9 
     // 后腰 
     {"name": "屠夫 - 绞肉机", "scores": [3,10,4,5,6,1,2,2,9,7], "punchline": "球过人不过，人过腿留下。", "analysis": "你的防守哲学是'宁可吃牌，不让人过'。你飞铲、拉拽、抱摔，集锦可以做成《少林足球》纪录片。优点是对方核心看到你就腿软，缺点是每场比赛你都在红牌边缘试探。你的犯规次数比传球次数还多，裁判掏牌你还要理论：'我没碰到他啊！' 回放显示你踩了人家脚踝。", "font": "'Courier', monospace", "color": "#795548", "starPlayer": "佩佩（已退役）", "country": "🇵🇹", "analysisSummary": "犯规次数比传球多，裁判掏牌他还要理论：“我没碰到他啊！”", "abilities": {"凶狠": 5, "吃牌": 5, "无辜脸": 3}},       // 情绪10,防守9 
     {"name": "复读机 - 喊话型", "scores": [10,1,6,3,9,1,5,2,7,4], "punchline": "我负责喊，队友负责干。", "analysis": "你的嘴巴比腿勤快，全场循环播放：'顶上去！跟住人！补位！出球！' 你喊得嗓子都哑了，但自己的防守位置永远漏人。优点是球队气势被你喊起来了，缺点是队友想把你嘴缝上。你指挥别人压上，自己站在原地；你喊别人回防，自己还在对方禁区。赛后评分最低，但你觉得自己是精神领袖。", "font": "'Helvetica', sans-serif", "color": "#ff9800", "starPlayer": "马奎尔（曼联）", "country": "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "analysisSummary": "嘴巴比腿勤快，喊到嗓子哑，自己的防守位置永远漏人。", "abilities": {"音量": 5, "领导力": 3, "防守": 1}},     // 沟通10,责任9 
     {"name": "扫地僧 - 抢断王", "scores": [3,1,9,4,6,1,5,2,10,7], "punchline": "不起眼，但球总到我脚下。", "analysis": "你低调得像个透明人，不喊不叫不冲刺，但球就是莫名其妙地往你脚下滚。你总能在关键时刻伸出一脚断球，然后传给最近的队友，深藏功与名。优点是效率极高，缺点是存在感为零——解说员整场没提你名字，集锦里也没有你。你觉得自己是幕后英雄，队友过了三天才想起：'诶，昨天我们队那个谁好像抢了不少球？'", "font": "'Georgia', serif", "color": "#4caf50", "starPlayer": "坎特（已退役）", "country": "🇫🇷", "analysisSummary": "透明人一个，解说员整场没提他名字，赛后一看抢断10次。", "abilities": {"抢断": 5, "低调": 5, "存在感": 1}},     // 防守10,决策9 
     {"name": "发牌机 - 第一传", "scores": [5,1,10,3,7,1,9,2,6,4], "punchline": "由守转攻？找我，我是快递员。", "analysis": "你抢到球后从不拖泥带水，第一脚就往前送，像发牌一样精准。优点是反击速度快如闪电，缺点是偶尔发错牌——直接传给对面。你的传球成功率忽高忽低，队友接你的球需要买意外险。你坚信'冒险才有机会'，教练却觉得你在'玩火'。你反驳：'火玩好了就是烟花。'", "font": "'Arial Black', sans-serif", "color": "#673ab7", "starPlayer": "克罗斯（已退役）", "country": "🇩🇪", "analysisSummary": "抢到球就往前送，成功率忽高忽低，队友接球需要买意外险。", "abilities": {"视野": 5, "冒险": 4, "稳定性": 2}},     // 决策10,传球9 
     // 后卫 
     {"name": "铁闸 - 堵枪眼", "scores": [4,7,6,5,7,1,2,2,10,8], "punchline": "射门？先问问我身上的淤青。", "analysis": "你的身体是肉盾，哪里有射门哪里就有你飞身堵枪眼。你的脸、胸、肚子、甚至后脑勺都当过挡板。优点是对方前锋看到你就不敢起脚，缺点是队医看到你就头疼。你每场要挨三脚闷棍，下场时浑身是伤但一脸自豪：'我挡出去了两个！' 队友问你为什么不用脚挡，你说：'来不及，脸比较快。'", "font": "'Times', serif", "color": "#f44336", "starPlayer": "普约尔（已退役/巴萨）", "country": "🇪🇸", "analysisSummary": "每场挨三脚闷棍，下场时遍体鳞伤但一脸自豪：“我挡出去两个！”", "abilities": {"勇敢": 5, "堵枪眼": 5, "发型": 4}},       // 防守10,身体8 
     {"name": "清道夫 - 大脚王", "scores": [3,1,9,4,6,1,5,2,10,7], "punchline": "解围不远？不存在的，我直接上三层看台。", "analysis": "你的解围力量堪比炮台，球经常飞出球场、越过屋顶、砸到隔壁小区的狗。优点是危机解除彻底，缺点是球权也彻底没了。你从不短传，因为你觉得'短传是娘们儿干的'。教练让你冷静出球，你答应得好好的，然后下一脚又把球踢上主席台。你解释：'我怕回传被断，安全第一。'", "font": "'Verdana', sans-serif", "color": "#00bcd4", "starPlayer": "胡梅尔斯（多特蒙德）", "country": "🇩🇪", "analysisSummary": "从不短传，因为“短传是娘们儿干的”，一脚把球踢上主席台。", "abilities": {"解围力量": 5, "安全": 3, "精准度": 1}},     // 防守10,决策9 
     {"name": "带刀侍卫 - 带刀后卫", "scores": [2,1,5,6,2,8,3,4,9,7], "punchline": "防守是本职，进球是副业。", "analysis": "你有一颗前锋的心，每次角球你都冲上去抢点，然后留身后一片大草原。优点是偶尔能进个头球，缺点是每进一个球，就要漏三个。你的数据很漂亮：进球5个，但球队因为你的失球输了10场。你觉得自己是'现代型后卫'，教练觉得你是'内鬼'。你叉腰站在对方禁区，回头一看，自家门将正一打三。", "font": "'Garamond', serif", "color": "#ffeb3b", "starPlayer": "拉莫斯（已退役）", "country": "🇪🇸", "analysisSummary": "数据漂亮（5球），球队因他失球输10场，教练觉得他是内鬼。", "abilities": {"头球": 5, "压上": 5, "回追": 1}},  // 防守9,射门8 
     {"name": "司令塔 - 指挥家", "scores": [10,1,9,6,7,1,3,2,8,4], "punchline": "整条防线听我指挥，包括门将。", "analysis": "你是后防线的DJ，指挥造越位、补位、盯人，嗓门大到对面替补席都听得见。优点是防线看起来很有组织，缺点是你自己经常冒顶。你喊'压上！' 然后自己拖在最后导致越位失败；你喊'跟住他！' 然后自己被晃过。赛后你批评别人：'你们怎么不听指挥？' 队友齐声：'你先管好自己吧。'", "font": "'Palatino', serif", "color": "#9c27b0", "starPlayer": "范迪克（利物浦）", "country": "🇳🇱", "analysisSummary": "指挥造越位，自己拖在最后；喊“跟住他！”，自己被晃过。", "abilities": {"指挥": 5, "嗓门": 5, "冒顶": 3}},     // 沟通10,决策9 
 ];

// 问题数据
const questions = [
    {
        id: 1,
        text: "Q1. 你在禁区边缘获得半单刀机会，你会？",
        options: [
            { text: "A. 果断射门，哪怕角度很小", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 3, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 扣过防守球员再射", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 1, 't': 0, 'p': 2, 'f': 0, 'sh': 0 } },
            { text: "C. 传给位置更好的队友", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 3, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 2,
        text: "Q2. 球队久攻不下，你拿到球权，最可能？",
        options: [
            { text: "A. 尝试远射，赌一脚", scores: { 'g': 0, 'q': 0, 'j': 1, 'c': 0, 'z': 0, 's': 3, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 耐心组织，寻找空当", scores: { 'g': 0, 'q': 0, 'j': 1, 'c': 0, 'z': 0, 's': 0, 't': 2, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 自己突破制造混乱", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 3, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 3,
        text: "Q3. 反击中你带球推进，前方队友和对手几乎平行，你会？",
        options: [
            { text: "A. 直塞冒险，试图创造单刀", scores: { 'g': 0, 'q': 0, 'j': 1, 'c': 0, 'z': 0, 's': 0, 't': 3, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 继续带球吸引防守", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 3, 'f': 0, 'sh': 0 } },
            { text: "C. 分边给跟进的队友", scores: { 'g': 0, 'q': 0, 'j': 1, 'c': 0, 'z': 1, 's': 0, 't': 2, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 4,
        text: "Q4. 队友跑出空位但距离较远，你的传球成功率只有60%，你会？",
        options: [
            { text: "A. 传！机会稍纵即逝", scores: { 'g': 0, 'q': 0, 'j': 1, 'c': 0, 'z': 0, 's': 0, 't': 3, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 不传，保持控球", scores: { 'g': 0, 'q': 0, 'j': 2, 'c': 0, 'z': 0, 's': 0, 't': 1, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 自己带球推进到更近位置", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 3, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 5,
        text: "Q5. 面对一对一防守，你更倾向？",
        options: [
            { text: "A. 用花哨动作过掉他", scores: { 'g': 0, 'q': 1, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 3, 'f': 0, 'sh': 0 } },
            { text: "B. 传给队友打配合", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 3, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 护球等待支援", scores: { 'g': 0, 'q': 0, 'j': 1, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 2 } }
        ]
    },
    {
        id: 6,
        text: "Q6. 比赛最后时刻，你需要一个进球，边路拿球你会？",
        options: [
            { text: "A. 强行下底传中", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 1, 'p': 0, 'f': 0, 'sh': 2 } },
            { text: "B. 内切盘带射门", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 1, 't': 0, 'p': 3, 'f': 0, 'sh': 0 } },
            { text: "C. 回传重新组织", scores: { 'g': 0, 'q': 0, 'j': 2, 'c': 0, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 7,
        text: "Q7. 对方前锋背身拿球，你的第一反应是？",
        options: [
            { text: "A. 贴身紧逼，不让他转身", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 3, 'sh': 1 } },
            { text: "B. 保持距离，防他突破", scores: { 'g': 0, 'q': 0, 'j': 2, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 1, 'sh': 0 } },
            { text: "C. 呼叫队友协防", scores: { 'g': 3, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 8,
        text: "Q8. 你在防守时失位导致丢球，你会？",
        options: [
            { text: "A. 立即回追，拼命弥补", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 1, 'z': 3, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 大声招呼队友补位", scores: { 'g': 2, 'q': 0, 'j': 0, 'c': 0, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 情绪低落，影响后续", scores: { 'g': 0, 'q': 3, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 9,
        text: "Q9. 你最强的身体能力是？",
        options: [
            { text: "A. 速度，用爆发力甩开对手", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 3 } },
            { text: "B. 力量，对抗中不落下风", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 1, 'sh': 2 } },
            { text: "C. 耐力，全场奔跑不累", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 1, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 2 } }
        ]
    },
    {
        id: 10,
        text: "Q10. 训练结束后，你会主动加练？",
        options: [
            { text: "A. 体能（跑步、力量）", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 3 } },
            { text: "B. 技术（盘带、射门）", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 1, 't': 0, 'p': 2, 'f': 0, 'sh': 0 } },
            { text: "C. 战术录像分析", scores: { 'g': 0, 'q': 0, 'j': 3, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 11,
        text: "Q11. 队友出现明显失误，你会？",
        options: [
            { text: "A. 大声提醒他集中", scores: { 'g': 3, 'q': 0, 'j': 0, 'c': 0, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 私下小声建议", scores: { 'g': 1, 'q': 1, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 不说话，自己多跑动弥补", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 2, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 12,
        text: "Q12. 赛前教练布置战术，你通常会？",
        options: [
            { text: "A. 主动提问，确认细节", scores: { 'g': 3, 'q': 0, 'j': 1, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 认真听，但不说话", scores: { 'g': 0, 'q': 0, 'j': 2, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 跟队友讨论自己的理解", scores: { 'g': 2, 'q': 0, 'j': 1, 'c': 1, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 13,
        text: "Q13. 被对手恶意犯规后，你会？",
        options: [
            { text: "A. 愤怒地找对方理论", scores: { 'g': 1, 'q': 3, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 用进球/过人回应", scores: { 'g': 0, 'q': 2, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 1, 'f': 0, 'sh': 0 } },
            { text: "C. 保持冷静，继续比赛", scores: { 'g': 0, 'q': 3, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 14,
        text: "Q14. 球队大比分落后，你的情绪状态是？",
        options: [
            { text: "A. 越踢越急躁，动作变大", scores: { 'g': 0, 'q': 3, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 更加拼命，全力一搏", scores: { 'g': 0, 'q': 2, 'j': 0, 'c': 1, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 放弃抵抗，散步等结束", scores: { 'g': 0, 'q': 3, 'j': 0, 'c': -1, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 15,
        text: "Q15. 比赛中你更喜欢哪种踢法？",
        options: [
            { text: "A. 按教练布置严格执行", scores: { 'g': 0, 'q': 0, 'j': 2, 'c': 0, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 根据场上形势自由发挥", scores: { 'g': 0, 'q': 0, 'j': 3, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 和队友商量着踢", scores: { 'g': 2, 'q': 0, 'j': 1, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 16,
        text: "Q16. 比分平局，比赛还剩5分钟，你会？",
        options: [
            { text: "A. 稳守保平", scores: { 'g': 0, 'q': 0, 'j': 3, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 1, 'sh': 0 } },
            { text: "B. 全力进攻争胜", scores: { 'g': 0, 'q': 0, 'j': 3, 'c': 0, 'z': 0, 's': 1, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 听从场上队长安排", scores: { 'g': 1, 'q': 0, 'j': 0, 'c': 0, 'z': 2, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 17,
        text: "Q17. 你在场上的跑动覆盖范围通常是？",
        options: [
            { text: "A. 只在自己的职责区域", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 1, 'z': 2, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 积极协防和插上", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 3, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 1 } },
            { text: "C. 看情况，有时偷懒", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 18,
        text: "Q18. 无球状态下，你更常做的是？",
        options: [
            { text: "A. 观察队友位置，准备接应", scores: { 'g': 0, 'q': 0, 'j': 1, 'c': 2, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 骚扰对手，消耗他", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 2, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 1, 'sh': 0 } },
            { text: "C. 站着休息，等待球权", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 19,
        text: "Q19. 你在比赛中罚丢关键点球，赛后你会？",
        options: [
            { text: "A. 主动向全队道歉", scores: { 'g': 1, 'q': 0, 'j': 0, 'c': 0, 'z': 3, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 加练点球，下次证明自己", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 2, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 1 } },
            { text: "C. 觉得运气不好，不特别在意", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    },
    {
        id: 20,
        text: "Q20. 队友漏人导致丢球，但赛后教练批评整体防守，你会？",
        options: [
            { text: "A. 主动承认自己也该负责", scores: { 'g': 1, 'q': 0, 'j': 0, 'c': 0, 'z': 3, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "B. 沉默，不指出队友错误", scores: { 'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } },
            { text: "C. 私下告诉教练实情", scores: { 'g': 2, 'q': 0, 'j': 0, 'c': 0, 'z': 1, 's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0 } }
        ]
    }
];

// 存储用户答案
let userAnswers = [];
let currentQuestionIndex = 0;

// 页面元素
const startBtn = document.getElementById('start-btn');

// 初始化事件监听器
if (startBtn) {
    startBtn.addEventListener('click', startTest);
}

// 开始测试
function startTest() {
    userAnswers = [];
    currentQuestionIndex = 0;
    showQuestionPage();
}

// 显示问题页面
function showQuestionPage() {
    const html = `
        <div class="question-container">
            <div class="question-header">
                <h2>问题 ${currentQuestionIndex + 1}/${questions.length}</h2>
                <div class="question-progress">
                    ${questions.map((_, index) => 
                        `<div class="progress-dot ${index === currentQuestionIndex ? 'active' : ''}"></div>`
                    ).join('')}
                </div>
            </div>
            <div class="question-content">
                <h3>${questions[currentQuestionIndex].text}</h3>
                <div class="option-list">
                    ${questions[currentQuestionIndex].options.map((option, optionIndex) => 
                        `<div class="option-item" data-index="${optionIndex}">${option.text}</div>`
                    ).join('')}
                </div>
            </div>
            <div class="question-footer">
                <button id="prev-btn" ${currentQuestionIndex === 0 ? 'disabled' : ''}>上一题</button>
                <button id="next-btn">${currentQuestionIndex === questions.length - 1 ? '提交' : '下一题'}</button>
            </div>
        </div>
    `;
    document.body.innerHTML = html;
    
    // 添加事件监听器
    document.querySelectorAll('.option-item').forEach(item => {
        item.addEventListener('click', selectOption);
    });
    
    document.getElementById('prev-btn').addEventListener('click', prevQuestion);
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    
    // 恢复之前的选择
    if (userAnswers[currentQuestionIndex] !== undefined) {
        document.querySelector(`.option-item[data-index="${userAnswers[currentQuestionIndex]}"]`).classList.add('selected');
    }
}

// 选择选项
function selectOption(e) {
    // 移除所有选项的选中状态
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
    });
    // 添加当前选项的选中状态
    e.target.classList.add('selected');
    // 存储答案
    userAnswers[currentQuestionIndex] = parseInt(e.target.dataset.index);
    
    // 自动跳转到下一题
    nextQuestion();
}

// 上一题
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestionPage();
    }
}

// 下一题或提交
function nextQuestion() {
    // 确保用户已选择答案
    if (userAnswers[currentQuestionIndex] === undefined) {
        alert('请选择一个选项');
        return;
    }
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestionPage();
    } else {
        // 提交答案，显示结果
        showResultPage();
    }
}

// 计算积分
function calculateScores() {
    // 初始化积分对象
    const scores = {
        'g': 0, 'q': 0, 'j': 0, 'c': 0, 'z': 0,
        's': 0, 't': 0, 'p': 0, 'f': 0, 'sh': 0
    };
    
    // 遍历用户答案，计算每个维度的积分
    userAnswers.forEach((optionIndex, questionIndex) => {
        const question = questions[questionIndex];
        const selectedOption = question.options[optionIndex];
        
        // 累加每个维度的积分
        Object.keys(selectedOption.scores).forEach(key => {
            scores[key] += selectedOption.scores[key];
        });
    });
    
    return scores;
}

// 生成玩家得分向量（按照固定顺序：沟通、情绪、决策、参与、责任、射门、传球、盘带、防守、身体）
function generatePlayerScoreVector(scores) {
    // 按照固定顺序排列维度
    const dimensionOrder = ['g', 'q', 'j', 'c', 'z', 's', 't', 'p', 'f', 'sh'];
    
    // 将维度按得分从高到低排序
    const sortedDimensions = Object.entries(scores)
        .map(([key, score]) => ({ key, score }))
        .sort((a, b) => b.score - a.score);
    
    // 生成得分向量：10 - 排名位置（排名1得10分，排名10得1分）
    const scoreVector = [];
    dimensionOrder.forEach(key => {
        const rank = sortedDimensions.findIndex(item => item.key === key) + 1;
        scoreVector.push(10 - (rank - 1));
    });
    
    return scoreVector;
}

// 计算余弦相似度
function calculateCosineSimilarity(vec1, vec2) {
    let dotProduct = 0;
    let norm1 = 0;
    let norm2 = 0;
    
    for (let i = 0; i < vec1.length; i++) {
        dotProduct += vec1[i] * vec2[i];
        norm1 += vec1[i] * vec1[i];
        norm2 += vec2[i] * vec2[i];
    }
    
    norm1 = Math.sqrt(norm1);
    norm2 = Math.sqrt(norm2);
    
    if (norm1 === 0 || norm2 === 0) return 0;
    
    return dotProduct / (norm1 * norm2);
}

// 匹配人格
function matchPersonalities(playerScoreVector) {
    const similarities = [];
    
    // 计算与每个人格的相似度
    personalities.forEach((personality, index) => {
        const similarity = calculateCosineSimilarity(playerScoreVector, personality.scores);
        similarities.push({
            index,
            name: personality.name,
            punchline: personality.punchline,
            analysis: personality.analysis,
            starPlayer: personality.starPlayer,
            country: personality.country,
            analysisSummary: personality.analysisSummary,
            abilities: personality.abilities,
            font: personality.font,
            color: personality.color,
            similarity
        });
    });
    
    // 按相似度从高到低排序
    similarities.sort((a, b) => b.similarity - a.similarity);
    
    // 返回前3个最相似的人格
    return similarities.slice(0, 3);
}

// 显示结果页面
function showResultPage() {
    // 计算积分
    const scores = calculateScores();
    
    // 生成玩家得分向量
    const playerScoreVector = generatePlayerScoreVector(scores);
    
    // 匹配人格
    const matchedPersonalities = matchPersonalities(playerScoreVector);
    
    // 生成结果文本
    const resultText = getResultText(scores);
    
    // 生成能力值星级HTML
    const abilitiesHTML = Object.entries(matchedPersonalities[0]?.abilities || {}).map(([ability, stars]) => {
        const starsHTML = '⭐'.repeat(stars) + '☆'.repeat(5 - stars);
        return `<div class="ability-item"><span class="ability-name">${ability}</span><span class="ability-stars">${starsHTML}</span></div>`;
    }).join('');
    
    const personalityFullName = matchedPersonalities[0]?.name || '未匹配到人格';
    const personalityParts = personalityFullName.split(' - ');
    const personalityMain = personalityParts[0] || '未匹配到人格';
    const personalitySub = personalityParts[1] || '';
    const personalityEng = personalityMain.toUpperCase();
    
    const html = `
        <div class="container">
            <div class="result-page" id="result-page" style="display: block;">
                <div class="result-container">
                    <!-- 第一个卡片 - 人格类型展示 -->
                    <div class="card personality-card">
                        <div class="personality-title">你的 FBTI 类型是：</div>
                        <div class="personality-name">${personalitySub}</div>
                        <div class="personality-tagline">${matchedPersonalities[0]?.punchline || '暂无俏皮话'}</div>
                    </div>
                    
                    <!-- 第二个卡片 - 主类型 -->
                    <div class="card type-card">
                        <div class="type-label">你的主类型</div>
                        <div class="type-name" style="font-size: 36px;">${personalityMain} - <span style="color: #66bb6a;">${personalitySub}</span></div>
                        <div class="match-info">
                            <span class="match-text">${matchedPersonalities[0]?.starPlayer || '暂无球星代表'} ${matchedPersonalities[0]?.country || ''}</span>
                        </div>
                        <div class="type-desc">${matchedPersonalities[0]?.analysisSummary || '暂无分析摘要'}</div>
                    </div>
                    
                    <!-- 第三个卡片 - 能力值 -->
                    <div class="card abilities-card">
                        <div class="abilities-title">能力值</div>
                        <div class="abilities-list">
                            ${abilitiesHTML}
                        </div>
                    </div>
                    
                    <!-- 第四个卡片 - 雷达图 -->
                    <div class="card chart-card">
                        <div class="chart-card-title">维度分析</div>
                        <div class="charts-wrapper">
                            <div class="chart-item">
                                <div class="chart-title">团队</div>
                                <canvas id="group1Chart"></canvas>
                            </div>
                            <div class="chart-item">
                                <div class="chart-title">技术</div>
                                <canvas id="group2Chart"></canvas>
                            </div>
                        </div>
                    </div>
                    
                    <button id="restart-btn" style="margin-top: 20px; padding: 15px 40px; font-size: 18px; background: white; color: #667eea; border: none; border-radius: 30px; cursor: pointer; font-weight: bold; box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2); display: block; margin-left: auto; margin-right: auto;">重新测试</button>
                </div>
            </div>
        </div>
    `;
    document.body.innerHTML = html;
    
    // 创建第一组维度雷达图
    createRadarChart('group1Chart', dimensions.group1, scores);
    
    // 创建第二组维度雷达图
    createRadarChart('group2Chart', dimensions.group2, scores);
    
    // 添加事件监听器
    document.getElementById('restart-btn').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}

// 创建雷达图
function createRadarChart(canvasId, dimensionGroup, scores) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    const labels = dimensionGroup.map(dim => dim.name);
    const data = dimensionGroup.map(dim => scores[dim.key]);
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: '得分',
                data: data,
                backgroundColor: 'rgba(52, 152, 219, 0.2)',
                borderColor: 'rgba(52, 152, 219, 1)',
                pointBackgroundColor: 'rgba(52, 152, 219, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(52, 152, 219, 1)'
            }]
        },
        options: {
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: false
                }
            },
            scales: {
                r: {
                    angleLines: {
                        display: true
                    },
                    suggestedMin: 0,
                    ticks: {
                        display: false
                    },
                    grid: {
                        display: false
                    },
                    pointLabels: {
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

// 根据用户答案生成结果文本
function getResultText(scores) {
    // 找出每组中得分最高的维度
    const group1Scores = dimensions.group1.map(dim => ({ key: dim.key, name: dim.name, score: scores[dim.key] }));
    const group2Scores = dimensions.group2.map(dim => ({ key: dim.key, name: dim.name, score: scores[dim.key] }));
    
    group1Scores.sort((a, b) => b.score - a.score);
    group2Scores.sort((a, b) => b.score - a.score);
    
    const topGroup1 = group1Scores[0];
    const topGroup2 = group2Scores[0];
    
    return `您在团队维度中最突出的是${topGroup1.name}（${topGroup1.score}分）<br>在技术维度中最突出的是${topGroup2.name}（${topGroup2.score}分）。`;
}