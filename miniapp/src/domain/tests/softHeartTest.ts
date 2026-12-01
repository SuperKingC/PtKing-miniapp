import type { TestDefinition } from '../testEngine'
import { SOFT_STYLES } from './pilotReportStyles'
import { spreadStyleScenes } from './spreadStyleScenes'

/**
 * 嘴硬心软指数（archetype 模式）：20 题、每题在「嘴硬×心软」四象限间投票，最高票定型。
 * 娱乐向玩梗测试：测的不是爱不爱，是「嘴里说的」和「心里想的」差了多少公里——
 * 你把柔软藏进了哪种包装。题干走生活名场面（发型翻车、深夜消息、借钱讨债、家人催婚），
 * 红线：禁临床措辞、禁品牌名、禁低俗露骨（微信审核 + sanity 契约）。
 * 四型：冰壳暖核（嘴硬心软）→ 人形棉花糖（嘴甜心软）→ 嘴甜心明（嘴甜心硬）→ 全副武装（嘴硬心硬）。
 */

const REPORTS: TestDefinition['reports'] = {
  'shell-tender': {
    id: 'shell-tender',
    title: '冰壳暖核型',
    tagline: '嘴上全是拒绝，行动全是例外',
    quote: '你的「不」字后面，永远跟着一句没说出口的「我来」。',
    labels: ['刀子嘴豆腐心认证', '口嫌体正直'],
    summary:
      '你的嘴硬心软浓度：满格。拒绝的话张口就来，例外的次数一样没少——嘴上嫌TA麻烦的人是你，把TA的事办得最漂亮的人也是你。你把柔软锁进冰壳，只给看得懂的人留了门缝。',
    detail: [
      '你的配置：语言系统带刺，行为系统兜底。',
      '你的超能力：例外的优先级——拒绝名单很长，照顾名单更长。',
      '给你的提醒：翻译成本自己降——别让重要的人靠猜。',
    ],
    deep: '「冰壳暖核型」的心动机制是「防御性表达」：你的在意一旦直说就会觉得羞耻，于是语言系统自动生成一层带刺的包装——「麻烦死了」「随便你」「谁管你啊」，而行为系统却诚实地补位：骂骂咧咧地做完、反方向地出现、嘴上拒绝手上兜底。心理学上这是「反向形成」的温和版：不是你不温柔，是你把交付温柔的心理成本定得太高。这份配置的成因通常有迹可循：可能从小表达关心会被调侃「矫情」，可能曾经掏心被辜负过——于是你学会了先武装再靠近。冰壳的代价在于信息差：对方接收到的语言是冷的，需要额外解读行为才能解码你的真心；读得懂的人把你当宝，读不懂的人转身就走。你的功课不是「变甜」，而是降低一次直白的成本——每月挑一件小事，把关心不带包装地说出口。你会发现，直白不会让你死，只会让爱你的人少猜三年。',
    strengths: ['行动兜底力强：你的在意从不缺席，只是不出声', '毒舌自带幽默感：你的嘴硬常常是气氛的调味剂', '真心含金量高：能让你说「好」的人，都是验过货的'],
    blindSpots: ['信息差伤人：对方靠语言读人，你的冷话常被当真', '羞耻成本高：直白的关心让你如鲠在喉，误会因此滋生', '嘴硬惯性化：该示弱的时候也在硬撑，累了也说不出口'],
    scenes: [
      { scene: '职场', text: '夸你不会说，活你会多做：你的靠谱靠行为记账。但绩效社会要练「会哭的孩子」——成果需要被听见，不只是被看见。' },
      { scene: '恋爱', text: 'TA需要解码器才能爱你：请把「不要」背后的「想要」偶尔翻成明文。一句不带刺的「我很想你」，对你是突破，对TA是黄金。' },
      { scene: '社交', text: '朋友圈流传你的「刀子嘴豆腐心」人设：刀是真刀，豆腐也是真豆腐。偶尔主动开个门缝，新朋友才有机会进来。' },
    ],
    actions: ['每周一次「直白练习」：把一句关心不带包装地说出口。', '给嘴硬装个翻译器：说完「随便/无所谓」后，补一句真实想法。', '被夸时只练一句话：说「谢谢」，不绕路、不反讽。'],
  },
  'marshmallow': {
    id: 'marshmallow',
    title: '人形棉花糖',
    tagline: '心思和话一起软，情绪全写在脸上',
    quote: '你的心是软的，话是热的，藏是藏不住的。',
    labels: ['心软界天花板', '眼泪来得比话快'],
    summary:
      '你的嘴硬心软指数：零。你是行走的棉花糖——心软、话软、耳根子也软，情绪全写在脸上，在乎从来不包装。你说「没关系」是真的没关系，说「我想你」是当天就想了。',
    detail: [
      '你的配置：心软话也软，情绪全透明。',
      '你的超能力：和你相处零解码成本，真诚全程明文传输。',
      '给你的提醒：软要软得有骨架——底线处记得穿一层盔甲。',
    ],
    deep: '「人形棉花糖」的底层配置是「高表露 + 高共情」：你的内心状态和语言输出之间几乎没有延迟——开心写在脸上，委屈挂在嘴角，想念当晚就说出口。心理学上这叫「高自我表露」，是亲密关系里最稀缺的能力之一：和你相处的人不需要解码，你的善意与心意全程明文传输。你的心软也是真实的：看不得别人受苦、拒绝的话到嘴边自动软化、吵架吵到一半先心疼对方。但要留意两件事：第一，心软的边界——你的「算了」可能被惯着你的人当成免死金牌，退让需要有底线，否则你的软会喂养别人的得寸进尺；第二，情绪的全透明是双刃剑——你的快乐感染力满分，可你的难过也肉眼可见，学会给自己留一点消化的私人时间，不是虚伪，是保护。棉花糖不需要变成钢铁，只需要记住：软，也要软得有骨架。',
    strengths: ['表露零延迟：和你相处不需要猜，安全感天然拉满', '共情力强：你的安慰是真的暖，不掺客套', '关系修复快：先低头的是你，但感情也因此不断层'],
    blindSpots: ['心软没边界：你的退让可能被当成理所当然', '情绪全透明：难过摆在脸上，容易被消耗你的人拿捏', '耳根子软：三句好话就能让你原谅本不该原谅的事'],
    scenes: [
      { scene: '职场', text: '你的亲和力让协作零摩擦，但谈判桌上请穿一层盔甲：该争的待遇、该拒的活，软话说完立场要立住。' },
      { scene: '恋爱', text: '你的爱意浓度对伴侣是顶级体验：被你喜欢的人，天天收到明文的爱。但要警惕「心软式原谅」——原则问题，哭完还是要谈。' },
      { scene: '社交', text: '你是朋友圈的暖心担当：谁emo你都接得住。记得给自己也留一个「接住你的人」——棉花糖也需要充电桩。' },
    ],
    actions: ['练习「软话硬说」：拒绝时语气温和，内容坚决。', '设立「原谅冷静期」：触碰底线的事，睡一觉再决定原不原谅。', '每天留 20 分钟情绪独处：先接住自己，再去接住别人。'],
  },
  'sweet-clarity': {
    id: 'sweet-clarity',
    title: '嘴甜心明型',
    tagline: '话说得漂亮，底线攥得清楚',
    quote: '你的甜是本事，你的明是底牌——两样都拿得出手。',
    labels: ['高段位嘴甜', '温柔但有边界'],
    summary:
      '你的嘴硬心软指数：复杂。你的话永远得体漂亮，心却像一台精密的天平——热情是真的，边界也是真的。你不是冷，你是把「心软」升级成了「心明」：可以帮你，但不惯着你。',
    detail: [
      '你的配置：表达高情商，内核清明账。',
      '你的超能力：温柔从不被滥用，善良自带锋芒。',
      '给你的提醒：账本别太勤——偶尔不计成本，才是顶级真心。',
    ],
    deep: '「嘴甜心明型」的底层结构是「高情商表达 + 清醒的价值核算」：你的语言系统经过良好训练——该夸的夸到位、该圆的圆得体、拒绝也挑不出毛病；但你的内核是明账：这段关系值不值得投入、这个人配不配得上你的好、这次心软的边际成本是多少，你心里都有数。这不是算计，是成熟的资源配置：你见过心软被滥用、真心被亏待的样本，于是学会了把温柔当资产而不是当空气。你的甜是真的——被你欣赏的人会真切感到如沐春风；你的明也是真的——触碰你底线的人会发现，那个嘴上抹蜜的人翻脸比谁都干脆。这个配置的暗面在于「距离感」：被你温柔以待的人，未必能走到你心里；你稳定的得体，有时是真心的一堵墙。偶尔不经意地交付一次「不计成本的心软」，让重要的人看见账本后面的真心——那才是你的顶级浪漫。',
    strengths: ['表达力顶级：你的得体让你在任何场合不树敌', '边界清晰：你的善良从不被滥用', '识人准：投入前你会先验人，心软只给配得上的人'],
    blindSpots: ['距离感常驻：你的稳定得体让亲密的人摸不到真心', '核算惯性：连感情都要算性价比，可能错过不划算的珍贵', '被误读为「心机」：你的甜心分明，会引起莫名的敌意'],
    scenes: [
      { scene: '职场', text: '你的表达力是天然的职场护城河：向上汇报、对外谈判都稳。但在核心搭档面前偶尔「不核算」——真情实感的义气，换来的是过命的同盟。' },
      { scene: '恋爱', text: '你的嘴甜让对方如沐春风，但「被核算」的感觉会迟到地冒头：偶尔让对方看到你为TA「不合算」地心软一次。' },
      { scene: '社交', text: '你的好人缘遍布各圈层：但你心里清楚谁是朋友谁是人脉。给「朋友」那一档多留一点不设防的时间。' },
    ],
    actions: ['每月一次「不计成本」行动：为重要的人做一件完全不合算的事。', '练习暴露真实：把一个「不好意思说」的想法说给信任的人。', '给心明设豁免名单：名单内的人，先心软后核算。'],
  },
  'armored-heart': {
    id: 'armored-heart',
    title: '全副武装型',
    tagline: '嘴硬心也稳，柔软需要验明正身',
    quote: '不是你的心硬，是你的门禁严。',
    labels: ['人间装甲车', '慢热但长情'],
    summary:
      '你的嘴硬心软指数：嘴硬心也硬。你不是一个心软的人——但你的冷不是坏，是高门槛：你的在意需要时间验货，验货通过后的你，比谁都稳。你不是不会软，你只是不轻易软。',
    detail: [
      '你的配置：高门槛准入，高忠诚续航。',
      '你的超能力：认定的关系，你是最稳的长线选手。',
      '给你的提醒：审查可以严，但样本量要够——别误伤真心。',
    ],
    deep: '「全副武装型」的底层逻辑是「高门槛准入 + 高忠诚续航」：你的心理防线不是天生的冷感，而是一套严格的准入审查——时间、考验、一致性，一样都不能少。你不轻易交心，可一旦交心，你的忠诚度和稳定性是全类型里最长的：朋友落难时你出手最快，关系危机里你最先稳住。你的嘴硬是这套防线的表层：先把人推开，再看谁值得拉回来。心理学上这接近「高回避倾向 + 高尽责性」的组合——你需要大量自主空间，但你对认定的人和事有近乎固执的责任感。这个配置的暗面有两个：第一，审查太严会误伤——有些真心因为节奏太慢被你划走，多年后你才追悔；第二，你的软只展示给极少数人，连最亲近的人也可能常年以为你「无所谓」，而你的在意需要被看见才能兑换成关系温度。你的功课：给审查提速——不是降低标准，是增加样本量：多给几个人「初审通过」的机会，让心软分期展示，而不是一次性解密。',
    strengths: ['稳定输出顶级：认定的事和人，你是最长的那个跑道', '不被情绪绑架：你的判断从不被三句好话带走', '忠诚含金量满格：你的在意从不高调，但从不缺席'],
    blindSpots: ['审查太严误伤真心：慢热可能错过不该错过的人', '亲近的人也难见到你的软，以为你「无所谓」', '自主空间需求高：过度的关心会让你本能后撤'],
    scenes: [
      { scene: '职场', text: '你是团队最稳的压舱石：危机时刻你最先冷静。但硬汉人设要留个透气口——主动同步状态，别让「没事」变成同事眼里的「难相处」。' },
      { scene: '恋爱', text: '你的爱是慢热的复利：前期难进，后期稳赚。给伴侣配一张「你的说明书」——你的嘴硬是密码，不是答案。' },
      { scene: '社交', text: '你的朋友少而精，且基本都是十年起的长线。偶尔主动一次邀约——你可能不知道，有人等你这句话很久了。' },
    ],
    actions: ['给「初审通过」的人发一次主动邀约：让慢热提速。', '练习说「我需要」：三个字，比你想象中管用。', '被关心时别接「没事」：换成「谢谢，我没事，只是需要静静」。'],
  },
}

export const SOFT_HEART_TEST: TestDefinition = {
  id: 'soft-heart',
  followUps: [
    { id: 'love-talk', reason: '关心别人时你会嘴硬，那吵架后你怎么递台阶？' },
    { id: 'attachment-style', reason: '当你想和一个人更亲近，会怎么让对方知道？' },
  ],
  title: '嘴硬心软指数',
  category: '情感',
  meta: { minutes: 4, resultLabel: '8 种结果 · 四种主型 × 两种行动风格' },
  reportStyles: SOFT_STYLES,
  styleShareQuestion: '朋友剪坏了头发，你是当场帮忙救场，还是过后悄悄发补救教程？',
  intro: [
    '嘴上说「关我什么事」，手已经把TA的麻烦接了过来；嘴上说「无所谓」，深夜翻来覆去全是TA。嘴硬心软这套装备，有人穿成了铠甲，有人穿成了棉花糖，还有人嘴甜心明——两副面孔切换自如。',
    '20 个生活名场面，测测你的嘴和你的心到底差了多少公里：是冰壳暖核，人形棉花糖，嘴甜心明，还是全副武装？测完顺便看看——你的柔软，藏得住吗。',
  ],
  notice: '本测试为娱乐向内容，嘴硬心软程度仅供玩梗参考，不构成任何情感建议。',
  questions: spreadStyleScenes([
    {
      text: '朋友换了个翻车的新发型，兴冲冲问你「好看吗」。你会？',
      options: [
        { text: '嘴上说还行，回家才把补救教程发给TA', reportId: 'shell-tender', styleVote: 1 },
        { text: '当场拉着TA找个好角度，拍张漂亮照片', reportId: 'marshmallow', styleVote: 0 },
        { text: '先夸这个长度，晚点挑张适合TA的参考图再发', reportId: 'sweet-clarity', styleVote: 1 },
        { text: '当面说我更喜欢之前那款，也问问TA自己喜不喜欢', reportId: 'armored-heart', styleVote: 0 },
      ],
    },
    {
      text: '对方忘了你的生日，事后郑重道歉。你的反应是？',
      options: [
        { text: '「算你记性差」，当下就把蛋糕分给TA一半', reportId: 'shell-tender', styleVote: 0 },
        { text: '怕TA还在自责，等到晚上再发条语音哄哄TA', reportId: 'marshmallow', styleVote: 1 },
        { text: '现在就说没关系，也直接约好下次一起庆祝', reportId: 'sweet-clarity', styleVote: 0 },
        { text: '先不回应这份道歉，等我自己想好再说', reportId: 'armored-heart', styleVote: 1 },
      ],
    },
    {
      text: '家人又念叨「你怎么还不找对象」，你回？',
      options: [
        { text: '嘴上嫌烦，饭后单独给家人报个近况让他们放心', reportId: 'shell-tender', styleVote: 1 },
        { text: '当场挽住家人的胳膊，笑着说我过得挺好', reportId: 'marshmallow', styleVote: 0 },
        { text: '先把饭吃完，择个轻松的时间再认真回应', reportId: 'sweet-clarity', styleVote: 1 },
        { text: '当面说明我不想聊这个话题', reportId: 'armored-heart', styleVote: 0 },
      ],
    },
    {
      text: 'TA生病了，你会？',
      options: [
        { text: '念叨TA怎么又没吃饭，人已经拎着粥站在门口', reportId: 'shell-tender', styleVote: 0 },
        { text: '让TA先睡，记下醒来的时间再问想吃什么', reportId: 'marshmallow', styleVote: 1 },
        { text: '马上问缺什么，说清我现在能顺路带什么', reportId: 'sweet-clarity', styleVote: 0 },
        { text: '不急着探望，过阵子看TA是否真的需要帮忙', reportId: 'armored-heart', styleVote: 1 },
      ],
    },
    {
      text: '被人帮了大忙，你的道谢方式是？',
      options: [
        { text: '当时说得轻巧，过两天把TA爱吃的东西送过去', reportId: 'shell-tender', styleVote: 1 },
        { text: '现在就要请TA吃顿好的，开心和感谢都摆上桌', reportId: 'marshmallow', styleVote: 0 },
        { text: '事后写条消息，说清TA具体帮我解决了什么', reportId: 'sweet-clarity', styleVote: 1 },
        { text: '当面一句郑重的「谢了」，不留人情悬着', reportId: 'armored-heart', styleVote: 0 },
      ],
    },
    {
      text: '和在乎的人吵架到深夜，谁先低头？',
      options: [
        { text: '你发了条「睡了吗」——这是你唯一的投降暗号', reportId: 'shell-tender' },
        { text: '你先哭了，哭着哭着就抱住了', reportId: 'marshmallow' },
        { text: '你主动递台阶把话说清——但原则问题绝不让步', reportId: 'sweet-clarity' },
        { text: '各自睡，第二天照常吃早饭，此事翻篇', reportId: 'armored-heart' },
      ],
    },
    {
      text: 'TA随口夸你「今天挺好看的」，你会？',
      options: [
        { text: '「那是你眼光终于上线了」——耳朵已经红透', reportId: 'shell-tender' },
        { text: '「真的吗？」当场开心得原地转圈', reportId: 'marshmallow' },
        { text: '「谢谢，你今天也不错」——微笑收下，心里稳稳的', reportId: 'sweet-clarity' },
        { text: '「不然呢」——面无表情，内心毫无波澜', reportId: 'armored-heart' },
      ],
    },
    {
      text: '群里有人阴阳怪气嘲讽你最好的朋友，你会？',
      options: [
        { text: '「有些人说话真有意思」——一句反杀，刀不见血', reportId: 'shell-tender' },
        { text: '当场护短：「你再说一遍？」——情绪先冲上头', reportId: 'marshmallow' },
        { text: '打个圆场把话题岔开——不值得的人，不配消耗你', reportId: 'sweet-clarity' },
        { text: '「关我朋友什么事」——冷冷一句，再废话直接拉黑', reportId: 'armored-heart' },
      ],
    },
    {
      text: '心动的信号出现时，你会？',
      options: [
        { text: '「追我的人能排到小区门口」——嘴上狂，脚步没挪半步', reportId: 'shell-tender' },
        { text: '眼睛亮成灯牌，朋友全员第一时间知道', reportId: 'marshmallow' },
        { text: '该聊聊该约约，热情拉满——但要不要认真，你会观察很久', reportId: 'sweet-clarity' },
        { text: '先按自己的节奏相处几次，确认舒服了再往前走', reportId: 'armored-heart' },
      ],
    },
    {
      text: '你答应过TA一件后来很为难的事，你会？',
      options: [
        { text: '硬着头皮做完，全程骂骂咧咧但绝不食言', reportId: 'shell-tender' },
        { text: '做完后小声抱怨，但TA下次开口你还是答应', reportId: 'marshmallow' },
        { text: '好好解释重新谈条件——答应过的部分照办', reportId: 'sweet-clarity' },
        { text: '「我反悔了」——直接讲清，不为难自己', reportId: 'armored-heart' },
      ],
    },
    {
      text: 'TA发来六十秒长语音倾诉委屈，你会？',
      options: [
        { text: '「就这？也值得你哭？」——嘴上嫌弃，手里已列好帮TA出气的清单', reportId: 'shell-tender' },
        { text: '听完陪着一起哭，哭着骂对方，句句站TA', reportId: 'marshmallow' },
        { text: '温柔接住情绪，然后条理清晰地帮TA分析对策', reportId: 'sweet-clarity' },
        { text: '「哭了？哭完记得吃饭」——关心在，但不多', reportId: 'armored-heart' },
      ],
    },
    {
      text: '过年回家给爸妈的礼物，你会？',
      options: [
        { text: '「随便买的」——其实是研究了两周才下的单', reportId: 'shell-tender' },
        { text: '亲手准备的暖心套装，附赠一封会让全家哭的信', reportId: 'marshmallow' },
        { text: '嘴甜话术拉满哄爸妈开心，预算卡得明明白白', reportId: 'sweet-clarity' },
        { text: '直接转账——实用，省事', reportId: 'armored-heart' },
      ],
    },
    {
      text: '你对「说对不起」的态度是？',
      options: [
        { text: '「错都错了，说有啥用」——然后把TA爱喝的奶茶放在桌上', reportId: 'shell-tender' },
        { text: '「对不起嘛！」——道歉比吵架来得快，心软来得更快', reportId: 'marshmallow' },
        { text: '道歉诚恳到位，但错不在你时一个字也不背', reportId: 'sweet-clarity' },
        { text: '听完对方的理由，再说明哪些我认同、哪些我想保留', reportId: 'armored-heart' },
      ],
    },
    {
      text: '朋友借钱一个月没还，你会？',
      options: [
        { text: '「最近手头紧吧？」——话说到一半就撤，回去继续内耗', reportId: 'shell-tender' },
        { text: '抹不开面子要，安慰自己「算了TA也有难处」', reportId: 'marshmallow' },
        { text: '「我最近也有笔大开销，你看这周方便吗？」——笑脸讨债，立场坚定', reportId: 'sweet-clarity' },
        { text: '「还款日到了」——明码标价，绝不绕弯', reportId: 'armored-heart' },
      ],
    },
    {
      text: '你刷到前任/旧友过得很好的动态，你会？',
      options: [
        { text: '「切，也就那样」——点赞键悬停三分钟，最终没点', reportId: 'shell-tender' },
        { text: '看完emo了一晚上，忍不住给共同好友发了小作文', reportId: 'marshmallow' },
        { text: '平静看完，顺手围观别的热点——情绪不过夜', reportId: 'sweet-clarity' },
        { text: '划走——你的时间线里没有旧人', reportId: 'armored-heart' },
      ],
    },
    {
      text: '你口中的「随便」，通常是什么意思？',
      options: [
        { text: '「我有一点想法，但我不会说」', reportId: 'shell-tender' },
        { text: '「你们定就行，我都开心」', reportId: 'marshmallow' },
        { text: '「我可以配合，但底线要先说清楚」', reportId: 'sweet-clarity' },
        { text: '「别问我，问就是你自己安排」', reportId: 'armored-heart' },
      ],
    },
    {
      text: '深夜想念一个人的时候，你会？',
      options: [
        { text: '编辑了又删，最后只发了个表情包', reportId: 'shell-tender' },
        { text: '「我想你了」——深夜勇气全开，天亮也不后悔', reportId: 'marshmallow' },
        { text: '白天就能说出口的事，没必要拖到深夜', reportId: 'sweet-clarity' },
        { text: '想念归想念，消息是不可能发的', reportId: 'armored-heart' },
      ],
    },
    {
      text: '你帮人之前，最大的顾虑是？',
      options: [
        { text: '怕被看穿「其实你心很软」', reportId: 'shell-tender' },
        { text: '没什么顾虑，帮完还倒贴情绪', reportId: 'marshmallow' },
        { text: '这份人情值不值得帮、帮到什么程度', reportId: 'sweet-clarity' },
        { text: '会不会被缠上后续的麻烦', reportId: 'armored-heart' },
      ],
    },
    {
      text: 'TA精心准备的惊喜被你看穿了，你会？',
      options: [
        { text: '「这都能猜到，你藏得也太差了」——但结尾配合演完了全程', reportId: 'shell-tender' },
        { text: '惊喜还没开始，你的眼泪先到位', reportId: 'marshmallow' },
        { text: '装作不知道，夸得恰到好处——大家体面', reportId: 'sweet-clarity' },
        { text: '「早就知道了」——惊喜当场报废', reportId: 'armored-heart' },
      ],
    },
    {
      text: '你觉得「心软」这件事，对你来说是？',
      options: [
        { text: '一种要藏起来的丢人财产', reportId: 'shell-tender' },
        { text: '一种藏不住的天生体质', reportId: 'marshmallow' },
        { text: '一种可以分配的资源', reportId: 'sweet-clarity' },
        { text: '一种需要审批的奢侈品', reportId: 'armored-heart' },
      ],
    },
  ]).map((question, index) => {
    const offset = [0, 2, 3, 1, 0, 3, 1, 2, 1, 3, 0, 2, 1, 2, 3, 0, 0, 3, 1, 2][index]
    return { ...question, options: [...question.options.slice(offset), ...question.options.slice(0, offset)] }
  }),
  scoring: {
    type: 'archetype',
    reports: ['shell-tender', 'marshmallow', 'sweet-clarity', 'armored-heart'],
    tieBreak: { type: 'recent-answers', window: 5 },
  },
  reports: REPORTS,
}
