(function (g) {
'use strict';
// 原创英语一主干复习材料。词汇为精选训练，不是5500词完整词表；例句、题目与范文均为原创。
const subjects = [
  {id:'ev', name:'词汇与语法', short:'词汇语法', en:'VOCABULARY & GRAMMAR', tag:'构词 · 句法 · 语境', course:'english'},
  {id:'er', name:'阅读与新题型', short:'阅读新题型', en:'READING & COHERENCE', tag:'证据 · 推理 · 衔接', course:'english'},
  {id:'ew', name:'翻译与写作', short:'翻译写作', en:'TRANSLATION & WRITING', tag:'转述 · 组织 · 表达', course:'english'}
];
const chapters = [], points = [];
function add(subject, title, rows) {
  const chapter = {id:subject+'c'+(chapters.filter(c=>c.subject===subject).length+1), subject, title};
  chapters.push(chapter);
  rows.forEach(row => points.push({
    id:subject+String(points.filter(p=>p.subject===subject).length+1).padStart(3,'0'),
    subject, chapter:chapter.id, title:row[0], core:row[1], formula:row[2], trap:row[3], question:row[4], answer:row[5]
  }));
}
add('ev', '构词与词族', [
  ['前缀判断意义方向','前缀常提示否定、重复、方向或范围，如mis-表示错误，re-常表示再次。先确认词根和语境，再用前缀缩小可能词义。','misinterpret = mis- + interpret：错误地理解；reconsider：重新考虑。','不是所有以re开头的词都能拆成“再次”；recognize不能机械逐字拼义。','The policy was misinterpreted. 中mis-增加了什么意义？','增加“错误地”的意义，整句是“这项政策被误解了”。'],
  ['后缀识别词性','后缀能提示词性和句法位置，如-tion常构成名词，-ive常构成形容词，-ly常构成副词；还需观察限定词、介词和谓语。','decide → decision；produce → productive；careful → carefully。','friendly虽然以-ly结尾，却通常是形容词，不能只看词尾定词性。','a highly productive team中productive是什么词性，修饰什么？','是形容词，修饰名词team；highly是副词，修饰productive。'],
  ['词根联想与拼写变化','词根联想用于建立词族网络，不能代替查明词义。派生时可能出现字母变化、重音变化或含义转移，要把词形与例句一起记。','permit / permission；refer / reference；maintain / maintenance。','把同根词当成可以互换的同义词，会忽略词性和搭配。','permission和permit在Ask for ___ before entering中选哪个？','选permission，ask for permission表示请求许可；此处需要不可数名词。'],
  ['复合词与中心词','复合词的整体词义由成分关系决定，许多名词复合结构以右侧为中心词；阅读时先找整体所属类别，再补充限制成分。','a research funding policy：一种有关研究资助的政策。','不能把连续名词都当并列成分，也不能假设复合词意义总等于词面之和。','a data protection rule的中心词是什么？','中心词是rule；data protection说明规则涉及数据保护。'],
  ['词汇复习的提取练习','能认出词形不等于能在句中理解。将词义、常见搭配和一条自己的例句绑定，隔一段时间遮住答案主动回忆，再记录误义。','看词回忆义 → 看中文回忆搭配 → 放回句子解释 → 间隔复测。','连续重看熟悉词会产生流畅错觉；只背一个中文标签也难处理多义词。','复习address时只记“地址”有什么不足？','会漏掉动词“处理、发表讲话”等义项，应结合address a problem等搭配复习。']
]);
add('ev', '语境词义与固定搭配', [
  ['熟词多义与语境义','熟词可能在学术语境中承担较少见的意义。先判词性，再看它支配的宾语和上下文逻辑，最后选择能使全句成立的义项。','issue a report中的issue是“发布”；an issue of trust中的issue是“问题”。','把第一次背过的中文义直接塞进所有句子，会破坏搭配和逻辑。','The study addresses a gap in earlier research. 中addresses如何理解？','是“针对、处理”，不是“写地址”；研究针对早期研究中的一个空白。'],
  ['动词与名词搭配','动词选择受名词语义和惯用表达约束。把conduct research、draw a conclusion等作为小语块学习，写作时能减少逐字翻译。','conduct research；reach an agreement；pose a threat；draw a distinction。','do a decision是误搭配，应说make a decision；同义动词不能随意替换。','“作出结论”用draw a conclusion还是paint a conclusion？','用draw a conclusion；draw在此是“推断得出”的搭配义。'],
  ['介词搭配与逻辑角色','形容词、名词和动词后面的介词常有固定倾向，也承担对象、原因、比较等角色。应把介词连同完整结构和意义一起记。','be responsible for结果；be responsive to需求；attribute A to B把A归因于B。','attribute A to B不能误读成A导致B；A是待解释的结果。','Researchers attributed the change to better training. 原因是什么？','原因是better training；the change是被归因的变化结果。'],
  ['近义词的语义边界','近义词在语体、感情色彩和适用对象上可能不同。通过对照句区分含义范围，尤其注意推断、暗示、声称等论证动词。','imply：说话或文本暗示；infer：读者根据线索推断；claim不自动表示已证实。','把claim译为“证实”会替作者增加证据强度；imply与infer的主体方向不同。','The evidence implies a risk; the reader infers a warning. 谁在推断？','the reader在推断；证据所起的作用是暗示风险。'],
  ['否定范围与程度词','否定词和程度副词共同决定命题强度。not necessarily否定必然性，hardly表示几乎不，rather than在两项中作取舍。','not all不等于none；not necessarily不等于necessarily not。','忽略部分否定会把温和结论误判为绝对否定。','Not all online courses are inexpensive. 是否说所有网课都贵？','不是。它只否定“所有网课都便宜”，意味着至少有些不便宜。']
]);
add('ev', '名词、冠词与代词', [
  ['可数性与名词数','名词的可数性与具体义项有关。抽象过程或材料常不可数，具体种类或个体可计数；限定词和谓语要与实际用法对应。','research通常不可数：some research / a research project；a finding可数。','不能写many researches来泛指大量研究工作；必要时用many studies。','There is little evidence. 为什么不选few？','evidence在此不可数，应由little修饰；few修饰可数复数名词。'],
  ['冠词与信息新旧','不定冠词常引入可数单数的新对象，定冠词常指双方可识别或已限定的对象。复数或不可数泛指时常不用冠词。','A researcher proposed a method. The method was later tested.','the不只是“第二次出现”；唯一性、后置限定和语境共享也可使对象特指。','首次提及一个普通实验应说an experiment还是the experiment？','无其他限定语境时用an experiment；后续明确指同一实验时可用the experiment。'],
  ['代词指代与一致','代词应与先行词在数和语义上相容。阅读时向前寻找能接入谓语的对象，必要时跨句验证，避免只认最近的名词。','The proposals were costly, but they addressed an urgent need. they指proposals。','最近名词不是机械答案；整个前句也可能由this或that概括。','The town replaced its buses because they were old. they指什么？','指复数buses，而不是单数town；“车老旧”也符合因果逻辑。'],
  ['it的指代与形式用法','it既可指代具体事物，也可在主语或宾语位置占位，将真正的不定式或从句后置。判断时看后面是否有解释性的真正成分。','It is useful to compare sources. 真正主语是to compare sources。','遇到it不一定需要向前找实体；形式it本身没有可译出的对象。','We find it useful to keep a record. 真正宾语是什么？','真正宾语是to keep a record，it是形式宾语，useful是宾语补足语。'],
  ['限定词与量词范围','each强调逐一个体，every概括全体，either涉及两者中的任一者，neither否定两者。量词作用范围会直接改变命题。','each proposal / every proposal常配单数谓语；neither of the two表示两者都不。','both...not可能有范围歧义；表达两者皆否时用neither更清晰。','Neither of the two plans is feasible. 有几个计划可行？','按该句断言，两个都不可行；neither的否定覆盖这两个计划。']
]);
add('ev', '时态、语态、情态与一致', [
  ['时态与时间参照','时态要相对叙述参照点理解。一般过去时叙述已结束过去事件，现在完成时把过去行为或结果连接到现在，不能只靠中文“了”选择。','The team tested it last year. / The team has tested it several times.','明确封闭的过去时间如last year通常不直接配现在完成时。','The report ___ yesterday. 应用was published还是has been published？','用was published；yesterday把事件限定在已经结束的过去时间。'],
  ['完成体与先后顺序','完成体突出某参照时点之前已发生的行为。过去完成时通常相对于另一个过去时点，需区分过去叙事和真正的过去之前。','By the time the meeting began, the team had revised the plan.','看到before就机械使用过去完成时并不必要；先后已清楚时也可用一般过去时。','By noon yesterday, she had sent the files. 参照点是什么？','参照点是昨天中午，发送文件发生或完成在该过去时点之前。'],
  ['被动语态与施事','被动语态以受事为主语，由be和过去分词构成，时态主要体现在be上。施事不重要或未知时可省略，但不可遗漏必要介词。','The issue is being discussed. / The proposal was agreed to.','不及物动词本身不能直接变为普通被动；occur不说was occurred。','The data were carefully checked. 主语data承担什么语义角色？','承担被检查的受事角色；检查者被省略，were checked是过去时被动结构。'],
  ['情态与推测强度','情态动词既表达能力和义务，也表达对真实性的推测。must可能是强推测，may表示可能，should可表示建议或预期，要结合语境。','must have left：推测已经离开；should have checked：语境中可表示本应检查却未检查。','must not表示禁止时，不是“没有必要”；没有必要常用need not。','You need not submit a second copy. 是禁止交第二份吗？','不是，只表示没有必要交第二份；禁止通常用must not。'],
  ['主谓一致与真正主语','谓语的单复数通常由主语中心词决定，而不是邻近介词短语中的名词。长主语、插入语和定语从句会把主谓拉远。','The quality of the answers is improving. 主语中心词是quality。','of后最近的复数名词不会自动控制主句谓语；集合名词还需注意语境和变体。','A list of useful books ___ available. 选is还是are？','选is，主语中心词list为单数，of useful books只修饰list。']
]);
add('ev', '非谓语动词与补语', [
  ['不定式的功能','不定式可作主语、宾语、定语或目的状语，常带有待实现或目的含义。先确定它在句中的位置，再补出与主句的逻辑关系。','To reduce waste, the lab shares equipment. to reduce waste是目的状语。','并非所有to都是不定式标记；look forward to中的to是介词。','The first group to finish received feedback. to finish修饰什么？','修饰the first group，作后置定语，说明首先完成任务的那一组。'],
  ['动名词与介词宾语','动名词把动作作为活动或概念使用，可作主语、宾语；介词后接动词时通常使用-ing形式，包括习惯搭配中的介词to。','look forward to hearing；be committed to improving；avoid making errors。','不能把所有to后都接原形，也不能把stop doing与stop to do混为一谈。','We look forward to ___ you. 用meet还是meeting？','用meeting，因为look forward to中的to是介词，后接动名词。'],
  ['分词的主动与被动','现在分词通常与所修饰对象构成主动或进行关系，过去分词常构成被动或完成关系。判断时还应考虑动词及物性和具体语义。','students using the room：使用房间的学生；data collected yesterday：昨天收集的数据。','-ed不总表示过去时间；a retired worker中retired表示已退休的状态。','The samples collected in May were tested. collected与samples是什么关系？','是被动关系，样本被收集；collected短语作后置定语，were tested才是主句谓语。'],
  ['非谓语逻辑主语','非谓语短语虽无显式主语，通常仍有动作承担者。句首分词状语的逻辑主语一般与主句主语一致，避免悬垂修饰。','Reviewing the figures, the analyst noticed an error. reviewing的主语是analyst。','Reviewing the figures, an error was found把error误设为审阅者，应重写。','Walking into the room, the noise surprised me. 为什么有问题？','Walking的动作承担者应是me，但主句主语是noise；可改为When I walked into the room, the noise surprised me。'],
  ['独立主格与复合补语','独立主格可有自己的逻辑主语，与主句表达背景、原因或伴随。宾语补足语则补充说明宾语的动作或状态，两者不要混淆。','The work completed, the team left. / We kept the door closed.','名词加分词不一定都是独立主格；要看它是否是主句动词支配的宾补结构。','The weather permitting, we will meet outside. 条件是什么？','条件是天气允许；the weather是permitting自己的逻辑主语，整个结构作条件状语。']
]);
add('ev', '从句与复合句', [
  ['定语从句与关系词','定语从句修饰先行词。选关系词要看它在从句中所作成分：缺主宾常用关系代词，缺时间地点状语常用关系副词。','the place where we met；the place that we visited：visited缺宾语。','先行词表示地点不意味着一定用where；从句内部缺什么成分才是关键。','This is the library ___ I visited. 选that还是where？','选that，visited缺宾语；可用which或在限制性定语从句中省略关系代词。'],
  ['限制性与非限制性定语从句','限制性定语从句界定对象范围，非限制性定语从句用逗号提供补充信息。删去后的指代范围是否改变，是理解两者的重要线索。','Students who registered received a link. 限定为已注册的学生。','非限制性定语从句通常不用that；逗号并非只影响停顿，也影响语义范围。','My colleagues, who work remotely, joined online. 从句有何作用？','补充说明同事们远程工作；在通常读法中不是从同事中筛出一个子集。'],
  ['名词性从句的句法位置','主语、宾语、表语和同位语位置都可由从句承担。that常仅起连接作用，what通常还在从句中充当成分，whether表达是否。','What matters is whether the evidence is reliable. what在主语从句中作主语。','what和that不能只按中文“什么、那个”机械替换，必须检查从句是否缺成分。','___ the result is reliable remains unclear. 用Whether还是What？','用Whether，后面的the result is reliable成分完整，需要表达“结果是否可靠”。'],
  ['同位语从句与定语从句','同位语从句解释抽象名词的具体内容，从句本身常完整；定语从句修饰名词，关系代词往往在从句中担任主语或宾语。','the claim that the data were lost：解释claim内容；the claim that he rejected：that作rejected宾语。','不能仅凭“名词+that”就判为定语从句，需看that是否承担句内成分。','the idea that cooperation saves time中that从句是哪类？','是同位语从句，说明idea的内容；cooperation saves time自身主谓宾完整。'],
  ['状语从句与逻辑关系','状语从句表达时间、条件、原因、让步、目的或结果。连接词多义时结合主从句关系，尤其区分while的同时、对比和让步。','Even if the plan fails, we will learn something. 表示假设让步。','even if是“即使”，even though通常承认事实“尽管”，不可无条件互换。','Unless the schedule changes, we will meet Friday. 条件怎样改写？','可改为If the schedule does not change, we will meet Friday；unless在此表示“如果不”。']
]);
add('ev', '比较、倒装、虚拟与强调', [
  ['比较结构与平行对象','比较必须明确比较项，补全省略后核对对象是否同类。than后可能省略重复成分，as...as...则比较相同维度的程度。','The cost of plan A is lower than that of plan B. that代替cost。','把成本与计划直接比较是逻辑错误；more than也可能表示“不仅仅是”。','Her explanation is clearer than mine. mine代替什么？','代替my explanation；比较的是两个人的解释，而不是解释与人。'],
  ['否定词前置的部分倒装','否定或限制性成分置于句首时，相关主句常将助动词、系动词或情态动词置于主语前，实义动词仍保留正常形式。','Only after testing did they accept the method.','only修饰主语时不因only本身倒装；Only the editor noticed the error语序正常。','Not until Tuesday ___ the report. 选did she finish还是she did finish？','选did she finish；Not until Tuesday前置引起主句部分倒装。'],
  ['强调句与普通it结构','It is/was...that/who...可聚焦句中某个成分。把框架移除后若能还原完整命题，可辅助识别强调句，而非把所有it...that都当强调。','It was the evidence that changed her mind. → The evidence changed her mind.','It is clear that...中的clear是表语，that从句是真正主语，不能按强调句拆。','It was in the lab that we met. 被强调的是什么？','被强调的是地点状语in the lab；基础命题是We met in the lab。'],
  ['虚拟条件与时间层次','非真实条件的形式标记假设距离，需分别判断条件与结果的时间。与过去事实相反常用if had done及would have done。','If we had checked the file, we would have found the error.','混合虚拟可让条件在过去、结果在现在；不能只按一套固定时态机械配对。','If I had saved the notes, I would have them now. 结果指何时？','结果指现在；过去未保存笔记导致现在没有，属于过去条件与现在结果的混合。'],
  ['省略、替代与平行结构','英语常省去可恢复的重复成分，用do、so、one等替代。还原省略并检查并列结构的语法和逻辑平行，有助于读懂压缩表达。','Some students prefer working alone; others do not. do代替prefer working alone。','并列的不是必须同样长度，而是承担相同句法功能；不能漏掉否定所作用的谓语。','The second method is cheaper than the first one. one指什么？','指method；the first one是the first method，避免重复名词。']
]);
add('ev', '长句分析与篇章衔接', [
  ['先找限定谓语再划分层次','长句先圈出带时态或情态的谓语，区分主句与从句，再辨认非谓语和插入成分。主干清楚后才逐层回填修饰信息。','The plan, revised twice by the team, remains controversial. 主干：The plan remains controversial。','把revised当作主句谓语会漏掉remains；标点只辅助判断，不能代替句法。','The evidence gathered last week supports the claim. 主句谓语是什么？','是supports；gathered last week是修饰evidence的过去分词短语。'],
  ['介词短语的附着对象','连续介词短语可能层层修饰不同中心词，也可能作句子状语。利用语义和可替换表达判断其归属，避免从左到右硬串中文。','a report on access to education in rural areas：报告讨论乡村地区的教育可及性。','最近附着只是初步假设，遇到歧义要保留可能解释，回到上下文消歧。','the impact of transport on employment中on employment修饰哪一关系？','它补足impact的作用对象：交通对就业的影响；不是employment对transport的所属关系。'],
  ['插入语与作者限定','插入语能补充来源、态度或限制条件。暂时移去可看主干，但理解答案时必须把may、in some cases等限定重新放回。','The approach, according to the authors, may work in small groups.','删插入语只为分析结构，不能连同限定一起丢弃并改成“总有效”。','The result, at least in this sample, was positive. 结论范围是什么？','至少限于这个样本，不能仅凭此句推广为所有人群或情境都有效。'],
  ['照应链与词汇复现','篇章可用代词、同义改写、上下义词和重复关键词保持连贯。建立同一对象的表达链，能帮助识别句间关系和定位信息。','a new transport plan → the proposal → this measure，可能构成同一指代链。','相同词不一定指同一对象；同义改写也不能忽略单复数、时间和范围。','前句提出a pilot scheme，后句This initiative成本低。initiative可能指什么？','可能回指该试点方案；还要核验后句谓语和上下文是否与方案兼容。'],
  ['连接词与论证转向','however常转折，therefore常结论，for example引入例证，meanwhile可表达同时或另一个方面。应先确定命题关系再解释连接词。','The tool is convenient. However, convenience alone does not ensure accuracy.','however之后不一定全盘否定前句；它可能只限制前句可推出的结论。','一种方法更快，作者接着写Nevertheless, it is less reliable。转向是什么？','从速度优点转向可靠性不足，作者承认优点但加入限制性评价。']
]);
add('er', '完形填空与局部衔接', [
  ['完形先建语篇框架','先通读首段和各句主干，确定话题、叙述对象和情感方向，再做局部选词；单空判断应与整段的因果或转折关系相容。','全局话题 → 句间关系 → 句内搭配 → 回填核对。','只看到空格左右两词容易被局部可搭配但全篇不通的选项吸引。','前文说项目遭遇阻力，后文说团队仍继续。空格连接应偏向哪类关系？','应偏向转折或让步，如however或nevertheless；后句不顺承“放弃”的预期。'],
  ['逻辑连接与上下文证据','判断因果、递进、转折和例证时，要先用中文概括两句命题，再挑关系词。因果顺序可能先果后因，不由句子位置决定。','A，因此B：A支持B；B，因为A：A仍是原因。','相关事实相邻不自动构成因果；moreover增加同向信息，不能表示结论。','The path was flooded. Therefore, the walk was cancelled. 哪个是结果？','the walk was cancelled是结果，flooded是触发取消的原因。'],
  ['搭配与语法的双重过滤','完形中的语法可排除不合法选项，搭配可缩小范围，最后仍需核对语义。能接相同介词的词可能表达完全不同的关系。','先看主谓与词性，再看depend on / contribute to等结构，最后看段意。','不要只凭一个介词定答案；result in与result from方向相反。','Poor ventilation resulted in discomfort. discomfort是原因还是结果？','是结果；result in后接结果，若说resulted from则后接原因。'],
  ['语义场与词汇呼应','同一段常围绕共享语义场展开，如信任、证据、合作。用后文解释和同义复现检验空格含义，但保持词义精确。','Earlier: reliable records；later: trustworthy evidence，可提供同向线索。','与话题相关不等于能填空；反义词也常作为对比出现。','前文说records were incomplete，后文说the conclusions remained ___。应偏向certain还是tentative？','偏向tentative（暂定的）；资料不完整限制了结论确定性。'],
  ['回填检查与不确定项管理','初选后把答案代回完整段落，依次检查语法、搭配、指代和逻辑。对不确定项记录排除依据，避免反复改动而没有新证据。','每次改答案应能指出新增文本证据或发现的明确冲突。','“读起来顺”不足以推翻已有逻辑证据；也不要为了让答案分布均匀而改选。','两选项都能搭配，但一个把作者保留态度变成绝对肯定，应如何取舍？','优先保留与上下文态度和证据强度相符者，排除过度绝对的选项。']
]);
add('er', '主旨、标题与篇章结构', [
  ['主题与中心论点','主题回答文章谈什么，中心论点回答作者对主题主张什么。把反复讨论的对象与作者主要判断合并，避免只列宽泛话题词。','话题“远程工作”＋判断“效果取决于组织安排”，才形成可检验主旨。','只写“技术很重要”既空泛，也可能忽略文章关注的条件和争议。','文章先列线上会议优点，后两段讨论其限制并倡议混合安排，主旨应涵盖什么？','应涵盖线上会议有用但存在限制、需与其他方式合理组合，而非仅概括技术便利。'],
  ['段落功能与中心句','中心句概括段落主张，例子、数据、反问等为它服务。中心句位置不固定，阅读时问本段相对于上一段完成了什么论证任务。','为每段写功能标签：提出疑问、解释原因、举例、反驳或提出方案。','首句不总是中心句；引述的观点也不一定代表作者。','某段先问Why does participation fall? 后解释两种障碍，其功能是什么？','该段主要解释参与度下降的原因，首句疑问引出待说明的问题。'],
  ['标题的范围与角度','合适标题应覆盖主体论述并体现核心角度，既不能过宽，也不能只抓一个例子。可用标题能否统摄各段来检验。','候选标题 → 各段是否能纳入 → 是否保留作者的主要判断。','出现频率高的词不必然就是最好标题；吸睛措辞也可能歪曲态度。','全文谈城市图书馆延长开放时间如何服务不同人群，标题只写“学生夜读”有何问题？','范围过窄，只覆盖受益者中的一部分，无法统摄其他人群与服务安排。'],
  ['转折与结论的权重','作者常在转折后修正前述观点，在结尾提出综合判断。两处值得关注，但要与正文证据核对，避免把结尾一句当万能答案。','承认A → however限制A → 提出B：主旨通常包括被修正后的判断。','转折后可能只是局部细节；不能见however就跳过整篇结构。','开头引述“数据越多越好”，结尾说质量比数量更关键，作者主要做了什么？','修正数量至上的看法，强调数据质量对判断更关键。'],
  ['常见篇章组织方式','说明文可按现象—原因、问题—方案、比较对照或时间发展组织。识别结构有助于预测下段功能，也帮助理解局部信息的重要性。','每段压缩成一句话，再看相邻段之间是推进、对照还是解释。','时间顺序与因果顺序不同；先发生不自动说明它导致后发生。','文章依次介绍旧制度缺陷、两种改法和选择标准，是什么结构？','以问题—解决方案为主，并通过比较两种方案推进论述。']
]);
add('er', '细节定位与词句理解', [
  ['定位词与同义改写','细节题可先用人名、时间、独特概念定位，再阅读完整句及邻句。正确选项常换词重述，必须比较命题关系而非只匹配原词。','定位对象 → 找证据区 → 标注主体、动作、范围 → 对照选项。','含原文最多词语的选项仍可能偷换主语或因果。','原文说The trial reduced waiting times，选项说The pilot shortened delays是否可能正确？','可能，两者可同义改写；仍需核对trial与pilot是否是同一试点及限定条件。'],
  ['信息要素与偷换识别','核对细节时逐项比较主体、对象、时间、条件和程度。错误选项常保留部分真信息，却把它嫁接到另一人、另一阶段或另一原因上。','用“谁—做什么—何时—在何条件下”复述证据句。','某个名词在文中出现，不代表与选项谓语形成过该关系。','原文说志愿者建议延时，选项说所有居民要求延时，错在哪里？','把志愿者扩大为所有居民，并把建议强化为要求，主体范围和力度均被偷换。'],
  ['例证与被支持的观点','例子通常用来支持附近的抽象判断。问例子目的时，先找例子前后的观点句，再看例子如何使这一观点更具体。','具体事件 → 可概括的共同特征 → 本段论点。','复述例子的情节并未回答“作者为何举例”；也不要用例外推翻已限定的趋势。','作者以一家小店用共享配送降低空驶率为例，附近观点是资源协作可减浪费，例子作用是什么？','具体说明共享资源怎样减少浪费，支持资源协作的观点。'],
  ['语境猜词与定义线索','猜词可利用解释、对比、例子和因果线索。先判断词的语义方向与词性，再用一个候选义替换原词，验证全句和上下文。','定义信号：that is、in other words；对比信号：rather than、unlike。','认识词根不能压倒明确语境；生词在本文可能采用专业义。','The device is portable: one person can carry it easily. portable最可能何意？','是“便于携带的”；冒号后一句用可轻松搬运解释其性质。'],
  ['长句释义与命题等价','释义题需保留句子逻辑主干、否定范围、比较对象和情态强度。把选项拆成若干断言，逐个检查是否由原句支持。','原句may reduce并不等于will eliminate；unless需先还原为if not。','句子更简单不代表同义；把相关写成因果、可能写成必然均会失真。','A tool is useful only if its limits are understood. 理解局限是充分还是必要条件？','是工具有用的必要条件；only if引出必要条件，不能反推理解局限便一定有用。']
]);
add('er', '推理、态度与证据强度', [
  ['推理题的最小跨步','合理推理必须有原文线索，通常只比直接陈述多走一步。把候选结论与证据连接起来，不能依赖自己知道的外部常识填补关键缺口。','证据句 → 必需而温和的含义 → 排除需要额外假设的结论。','原文未提及并非必错，但若无法由已给信息推出，就不能当作有据推理。','试点只在一所学校进行，作者说需要更多测试，可推断什么？','现有结果不足以保证推广到所有学校，需要更广泛证据；不能推断试点已失败。'],
  ['观点归属与转述距离','文中可同时出现作者、研究者、批评者和公众的意见。记录每个判断由谁提出，并看作者是否接着支持、质疑或保持距离。','X argues...只是X的观点；Yet the evidence suggests...可能转向作者判断。','引号、report、claim等只是归属或距离线索，不能单独决定作者态度。','Critics call it wasteful, but the author notes its long-term savings. 作者是否全盘赞同批评者？','不全盘赞同；but之后的长期节约为批评提供了限制或反驳。'],
  ['态度词与评价依据','作者态度可从评价形容词、情态、让步结构和证据选取中判断。区分谨慎支持、怀疑、反对与客观介绍，寻找可指认的语言依据。','promising but untested：有希望但谨慎；unsupported：认为缺证据。','讨论负面事件不等于作者语气悲观；客观陈述也不同于冷漠。','The proposal is promising, although its cost remains uncertain. 态度更接近什么？','谨慎乐观或有所保留的支持；promising积极，although引出成本不确定的限制。'],
  ['因果、相关与替代解释','同时变化只能表明相关，因果判断还要考虑时间顺序、混杂因素和反向作用。阅读应区分研究观察到什么与作者解释了什么。','使用App的人读书更多，不直接等于App使他们多读书；可能是爱读书者更愿使用App。','样本量大不能自动排除选择偏差；引入对照也需核对可比性。','常运动者报告压力更低，能否仅凭观察认定运动是唯一原因？','不能，还可能有睡眠、收入、健康状况等共同影响；“唯一原因”尤其过强。'],
  ['范围词与过度推断','some、many、often、may等限制结论范围。正确推理通常保留这些边界，错误选项常用all、never、solely把局部证据扩张为绝对判断。','把每个选项的量词、情态词圈出，和证据中的限定一一比较。','绝对词不是自动判错规则；若原文明确全称断言，选项可合理保留全称。','原文说Some routines may improve concentration，选项说Every routine guarantees focus有何变化？','把some扩大成every，把may提升成guarantees，扩大范围并夸大确定性。']
]);
add('er', '体裁与论证方法', [
  ['说明、议论与叙事的阅读目标','说明重在解释机制，议论重在主张与证据，叙事重在事件及其意义；同一篇文章可混合体裁，应看叙述为哪个总体目的服务。','先问“作者想让我理解什么、接受什么或反思什么”。','有故事开头不等于全文是纯记叙文；故事可能只是提出论题的引子。','文章以一次迟到经历开头，随后分析公共交通可靠性，开头可能起何作用？','用具体经历引出可靠性问题，为后续分析建立情境。'],
  ['论点、证据与隐含前提','论点是待支持的判断，证据是支持它的事实或理由，隐含前提连接两者。检查证据相关性和前提是否成立，能看出论证漏洞。','“某课程受欢迎，所以效果好”暗含“受欢迎反映学习效果”。','数据不是天然有效证据；它必须与所要证明的命题相关。','“下载量高，因此软件准确”依赖什么未证前提？','依赖“下载量能可靠代表准确性”的前提，而流行度可能由宣传或价格决定。'],
  ['让步、反驳与综合判断','作者可先承认对方局部合理，再限制其适用范围或提出更重要标准。让步并不等于立场摇摆，关键看最后保留哪一主张。','Granted A, but B：承认A，论证重心转到B。','不能把让步部分摘成作者完整结论，也不要把反驳理解成否定所有细节。','The scheme is costly, but abandoning it would cost more. 作者倾向什么？','在比较成本的框架下倾向继续方案；承认当前成本高，却认为放弃代价更高。'],
  ['比较、类比与适用边界','比较揭示对象的异同，类比借熟悉对象帮助理解新对象。类比可启发解释，但相似点不足以保证所有性质都能迁移。','先列比较维度，再问类比在哪一关系上成立、在哪些方面不同。','把类比当作严格证明，会把源对象的无关性质强加给目标对象。','作者把记忆比作图书馆，是否能推出每条记忆都有固定编号？','不能；类比可能只说明信息的存取与组织，不承诺所有细节对应。'],
  ['研究报道的样本与限制','研究报道应区分问题、方法、样本、结果和限制。先问数据来自谁、怎样取得，再判断结论是否超出样本与测量范围。','记录“对象—方法—观察结果—作者保留”，不把相关报道当普遍定律。','自我报告和实际行为可能不同；未观察到差异不一定证明绝对无差异。','一项只调查夜班护士的研究，能否直接概括所有劳动者？','不能直接概括；职业、作息和抽样方式都限制外推，需要更多人群验证。']
]);
add('er', '新题型：排序、标题与匹配', [
  ['段落排序的首段候选','首段通常能独立引入对象或问题，不强依赖未出现的指代和承接。先排除明显中段，再结合已固定位置确认开篇。','优先检查this、such、another、however等是否要求前文。','含时间或人物介绍不一定就是首段；也可能在中途引入例子。','某段以This solution also creates a risk开头，适合无前文首段吗？','通常不适合；this solution需要先行方案，also也预设已有相关信息。'],
  ['排序的强衔接链','建立局部段落对时，代词唯一先行词、问题与回答、概括与具体例子往往比共同话题更有约束力，先锁强链再处理全局。','A提出two reasons → B讲the first → C讲the second，可构成顺序线索。','两段都出现education只是弱关联，不能据此认定相邻。','A末句提出一个问题，B开头To answer this question，为什么可能构成强链？','B显式回指一个问题；若A的问题在候选段中唯一且内容吻合，邻接证据较强。'],
  ['时间线与信息新旧','排序需同时满足事件时间和信息引入顺序。先完整名词再简称、先提出方案再评价其后果，通常比单个连接词更可靠。','introduce a pilot → evaluate the pilot → revise it，形成信息推进。','过去完成时只是相对参照线索，回忆叙述可能打破表面时间顺序。','段A首次介绍a community fund，段B说the fund faced criticism，通常谁在前？','通常A在前；B把fund当已知对象，但还需核对其他段是否也引入该基金。'],
  ['小标题匹配的概括层级','小标题应概括整段主要信息与功能，可先给段落写自己的短标签，再对照候选标题。重点看范围和作者角度，而非单词重现。','先概括 → 再匹配 → 检查未覆盖句是否仍为支持信息。','一个例子中的词与标题完全相同，也可能是专门设置的局部干扰。','一段先列设备昂贵，再讲培训和维护费用，标题选“设备设计”还是“隐性成本”？','选更能统摄费用讨论的“隐性成本”；设备设计未概括培训与维护。'],
  ['信息匹配与整体一致性','信息匹配要把题干改写成待核对的断言，寻找相同语义关系。按题目说明判断能否重复选择，并用所有答案组成的整体再次复核。','人物—观点配对时同时核对态度、对象、限定，不凭姓名附近词汇猜。','不能假设每个选项都必须用一次；规则应以本题说明为准。','两人都谈技术，一人担忧成本、一人担忧隐私，匹配题主要核对什么？','核对各自担忧的具体对象和理由，而不只核对共同话题technology。']
]);
add('ew', '翻译流程与句法重组', [
  ['理解、转换与复核','翻译先确认命题与逻辑，再按汉语表达组织句子，最后逐项核对信息。保留作者确定性和评价，准确优先于用词华丽。','主干理解 → 修饰归属 → 汉语重组 → 信息核对。','边读边逐词替换容易在句尾发现结构相反，却未及时纠正前半句。','翻译may help to explain时，为什么不宜写成“彻底证明”？','may表示可能，help to explain表示有助解释；“彻底证明”同时夸大确定性和作用。'],
  ['长定语的前置与拆分','英语后置定语可在汉语中前置，也可拆为后续短句。根据长度和信息重心选择，保持先行词与修饰关系明确。','The plan proposed by residents was accepted. → 居民提出的方案获采纳。','不能为追求一句到底而堆叠多个“的”；拆分后也不能让修饰对象漂移。','A method that reduces waste without raising costs能如何处理？','可译为“一种既减少浪费又不增加成本的方法”，保留两个并列限制条件。'],
  ['被动句的汉语表达','英语被动可译为“被”字句，也可按汉语习惯改为无主句或主动表达。重组时保留受事、施事以及动作的时态和情态意义。','The results must be checked. → 必须核查结果。','不是每个被动都要译“被”；也不能凭空补出研究者等原文未限定的施事。','The cause remains unknown. 是否一定需要译出“被”？','不需要；可译为“原因仍不清楚”，表达状态更自然。'],
  ['名词化与词性转换','英语常把动作写成名词以压缩信息，汉语可转换为动词结构。转换后要明确动作主体及对象，不得丢掉否定和程度修饰。','the reduction of unnecessary travel → 减少不必要的出行。','看到of一律译“的”会掩盖动作关系；the criticism of X可能有主客观歧义。','the failure to protect personal data如何译得自然？','可译为“未能保护个人数据”；将failure名词化结构还原为否定动作。'],
  ['增译、省译与忠实边界','为使汉语语法完整，可补出语境已明确的指代对象或逻辑；可省去纯形式成分，但不能增加新事实或删去限制条件。','形式it通常不单独翻译；省略的比较项可在中文中恢复。','所谓意译不允许加入作者未说的评价；“更顺”不能成为改写事实的理由。','it作形式主语时不译“它”，这算遗漏信息吗？','通常不算，因为形式it不指实体；应把真正主语的不定式或从句完整译出。']
]);
add('ew', '翻译难点与核对方法', [
  ['否定范围的翻译','先划清not、no、little等否定词作用到哪个成分，再译出部分否定、双重否定和转移否定；不要只看到否定词就加一个“不”。','not entirely：并不完全；far from simple：远非简单；not uncommon：并不少见。','not uncommon不等于极其普遍；双重否定的语气常仍有保留。','The result is not necessarily wrong. 怎样避免译反？','译为“结果未必错误”，而不是“结果必然正确”或“结果必然不对”。'],
  ['比较与倍数表达','比较翻译需补全比较对象、比较维度和基准。倍数中as...as、more than等结构不同，应用简单数值检验自己的理解。','A is twice as large as B：A大小为B的两倍。','不要把twice as large as误译为“比B大两倍”；中文“增加了”与“增加到”也应区别。','A花费100元，B花费50元，A costs twice as much as B应怎样译？','A的花费是B的两倍；也可说A比B多花50元或高一倍。'],
  ['抽象词与语境选义','翻译抽象词需结合搭配和段落话题，选择能体现具体关系的汉语。representation、account、approach等不可只固守一个词典首义。','account for a decline：解释下降；take...into account：把……纳入考虑。','任意具体化会增加原文没有的信息，语境选义不等于凭印象扩写。','The model does not account for seasonal changes. account for如何译？','此处可译“考虑到、解释”，具体取决于上下文；整体是模型未涵盖季节变化的影响。'],
  ['指代与跨句补足','翻译代词前应找到先行对象，必要时用明确名词替代，以避免汉语歧义。指代整个前句时，可用“这一点”或概括性短语。','This made comparison difficult. this可能指前句所述方法不一致这一情况。','不能看见this就随意补成“这个研究”；补足必须有明确文本依据。','前句说样本口径不同，后句This limits comparison，this怎样译？','可译为“这种口径差异限制了比较”；用上下文明确的情况代替含糊指代。'],
  ['译后命题清单检查','把译文与原文按主谓宾、逻辑、修饰和语气对照。特别核查数字、否定、必要条件、转折和作者态度，而非只检查中文是否通顺。','逐项问：谁做了什么？在何条件下？作者肯定到什么程度？','语句流畅可能掩盖主客颠倒；只重读译文无法发现原文信息遗漏。','译文把only if写成“只要”，应重点修正什么？','应修正条件方向；only if引出必要条件，通常译为“只有……才……”。']
]);
add('ew', '书信、邮件与交际目的', [
  ['应用文的任务拆解','动笔前确认身份、读者、目的及必须回应的要点。每个主体段完成一个交际动作，如说明问题、提出建议或请求答复。','读者是谁 → 我为何写 → 对方需要哪些信息 → 希望对方采取什么行动。','套用熟悉范文却漏答题干要点，往往比语言不够华丽更严重。','向图书馆请求延长借阅期限，需要哪些核心信息？','说明借阅书目或借阅情况、请求延期的理由、希望的新期限，并礼貌致谢。'],
  ['称呼、落款与语体','正式程度取决于关系和场景。称呼、结尾与全文语气要一致，正文优先用清楚礼貌的常用表达，身份名称按任务信息填写。','Dear Editor, / Dear Professor Lee,；正式结尾可用Yours sincerely,。','不要无依据填真实姓名、职位或联系方式；过度亲昵称呼会与陌生读者场景不符。','给不熟悉的项目负责人发正式请求，Hey buddy合适吗？','不合适；可按已知身份用Dear Project Coordinator等正式称呼，并保持礼貌语气。'],
  ['请求、咨询与建议信','请求须明确动作和必要条件；咨询要提出具体问题；建议应给出可行做法和理由。礼貌不等于绕远，读者应能迅速识别目的。','Could you clarify... ? / I would suggest... because...。','堆叠多层客套会遮蔽问题；命令式建议也可能不适合平级或陌生读者。','询问讲座报名截止时间，Please tell me everything about it有什么不足？','范围过宽且不明确；应具体问Could you let me know the registration deadline?'],
  ['投诉、道歉与补救','投诉聚焦可核实的问题、影响和合理诉求；道歉承担自身责任并给出可行补救。两者都宜具体克制，避免情绪化指责或空泛承诺。','事实 → 影响/责任 → 处理请求或补救 → 礼貌结束。','I am sorry不能替代说明如何补救；投诉也不宜编造损失或夸大后果。','因迟交材料写道歉信，除道歉外应说明什么？','简要说明原因、确认新的提交安排和减少影响的补救措施，并承担相应责任。'],
  ['邀请、感谢与推荐','邀请要交代活动目的、时间地点及对方角色；感谢需点明帮助和实际影响；推荐应说明对象特点与读者需求的关联。','邀请四问：什么活动、何时何地、为何邀请、怎样回复。','推荐只堆“excellent、wonderful”缺少依据；感谢也不能只重复thank you。','推荐一本适合写论文初学者的书，应怎样给理由？','说明它如何满足初学者需求，如用清楚案例解释选题和引用，并提供可操作练习。']
]);
add('ew', '通知、备忘录与信息组织', [
  ['通知的核心信息','通知服务多人共同执行，需快速给出活动或变更、对象、时间地点、准备事项及咨询方式。正文保持可操作，避免把通知写成长篇抒情。','标题/目的 → 关键安排 → 参与要求 → 发布主体。','只说“下周见”而无明确时间地点，读者无法行动；题干未给信息时应采用一致合理设定。','搬迁通知最应明确哪些内容？','新旧地点、搬迁或服务暂停时间、恢复安排以及读者需要采取的行动。'],
  ['邮件主题与段落布局','邮件主题应能直接显示目的，开头尽早说明写信原因，主体按信息组分段，结尾明确下一步或答复需求，便于读者检索处理。','Subject: Request to Change Workshop Registration。','主题写Hello过于笼统；同一段塞进背景、问题、日期与多项请求会降低可读性。','请求改期的邮件主题可怎样写？','可写Request to Reschedule Our Meeting，清楚指出改期动作与事项。'],
  ['备忘录的行动导向','备忘录面向内部工作，通常说明事项、决定、负责人和期限。语体可简洁直接，但仍要交代足够背景，让读者知道应做什么。','To / From / Date / Subject后，按“事项—行动—截止”组织正文。','memo不是私人日记；写了背景却没有行动安排，会失去协作用途。','一次小组资料核验备忘录应把任务写到什么程度？','写明谁核对哪部分资料、采用什么标准、何时提交，以及发现问题向谁反馈。'],
  ['信息取舍与读者成本','应用文应优先保留影响理解与行动的细节，删除无助于交际目的的重复背景。信息完整不等于篇幅越长越好。','逐句问：它是否解释目的、支撑请求或帮助执行？','删减时若漏掉截止日期等关键条件，会造成实质信息损失。','邀请邮件只能再保留一句，活动地点和冗长天气描述应选哪个？','保留活动地点，因为它直接决定读者能否参加；天气描述通常可删。'],
  ['具体、礼貌与可执行表达','把模糊愿望改写为明确动作和时间，用适度礼貌表达给对方合理回应空间。清楚说明要求比堆砌正式词汇更有效。','Please send your preferred time by Friday. 比Please respond soon更可执行。','礼貌不应虚化必要条件；as soon as possible也未必给读者明确期限。','请对方尽快反馈怎样写得更具体？','说明希望回复的具体日期或时段及需回复的内容，如Please confirm your attendance by Thursday。']
]);
add('ew', '议论文、图画与图表写作', [
  ['观点段的展开','一个有效观点段需要中心判断、理由、具体解释或例证，并说明它如何支持全文立场。每句推进论证，避免同一观点换词重复。','观点 → 为什么 → 如何发生/具体例子 → 回扣论点。','For example后若仍是抽象口号，就没有完成例证功能。','论点是同伴反馈有助修改文章，可给出什么机制？','同伴能发现作者因熟悉内容而忽视的逻辑跳跃，使修改针对读者真正遇到的理解障碍。'],
  ['图画描述到寓意','先客观描述画面的关键人物、动作与对比，再提出有依据的寓意，最后展开原因或建议。只需选择支撑主题的视觉信息。','看见的内容 → 可支持的主题解释 → 现实分析与回应。','不能把想象的情节当作画面事实；也不要描述所有装饰细节而忽略核心矛盾。','画面是一人不断收藏学习资料却不开始练习，可提炼什么主题？','可提炼准备与行动失衡、信息积累不能替代实践；描述时只说画面可见内容。'],
  ['图表概述与数值比较','图表段先说明指标、对象、时间或单位，再概述主要趋势和关键比较。选择少量代表数据支持概括，不把所有数值依次抄写。','总体趋势 → 最大变化或重要差异 → 代表性数据。','只有图表时不能凭空写真实社会原因；练习设定的原因须标明是可能解释。','数据从20%升至35%，应说增加15个百分点还是15%？','增加15个百分点；相对增幅为(35−20)/20=75%，两个概念不同。'],
  ['原因、后果与建议的链条','写作中的原因需解释机制，后果需说明影响对象，建议应能针对前述原因并具备执行主体。三者相互对应才能形成连贯论证。','原因A → 影响B → 由主体C采取措施D应对A或减轻B。','“社会应重视”缺乏执行动作；建议与问题原因无关时不能解决论证。','若问题原因是反馈太晚，什么建议比“提高意识”更具体？','建议教师安排中途草稿反馈或同伴互评，让学生在最终提交前获得可用修改意见。'],
  ['结论的综合与分寸','结尾应回收主要判断并提出适度展望或行动方向，不突然引入未经展开的新主题。结论强度要与正文提供的理由相称。','重述核心判断（改写） → 综合条件 → 给出合理行动。','结尾不能用一句万能口号替代前文结论；也不宜把有限建议写成消除一切问题。','正文说共享空间可能增进交流，但需要管理，结尾怎样保持分寸？','可写共享空间值得尝试，但其价值取决于清楚规则和持续维护，避免宣称它必然解决所有孤立问题。']
]);
add('ew', '表达、衔接与自我校对', [
  ['句子完整与谓语检查','英文句子通常需有主语和限定谓语，分词或不定式不能单独承担时态。校对时逐句标出谓语，修复残句与逗号拼接。','The service improving rapidly. 缺限定谓语；可改The service is improving rapidly。','句子里出现动词形式不代表有谓语；两个完整句也不能通常只用逗号连接。','The plan is useful, it needs funding. 怎样改？','可用The plan is useful, but it needs funding；也可用句号或分号分开两个独立分句。'],
  ['精确用词与常见中式表达','优先选择掌握的常用词与准确搭配，避免用复杂词替换破坏语义。检查动词及物性、可数性和常见介词，减少中文语序直译。','discuss the issue，不用discuss about；provide somebody with something。','高级词不自动提升表达质量；把important全部替换成同一个夸张词会失真。','We discussed about the schedule. 应如何修改？','去掉about，写We discussed the schedule；discuss为及物动词，直接接宾语。'],
  ['衔接的显性与隐性','连贯不仅依靠连接词，还依靠稳定话题、清楚指代、关键词复现和信息递进。连接词应真实标示逻辑关系，而非每句开头都添加。','旧信息作起点 → 引入新信息 → 下句承接新信息。','therefore前必须有足以支持结论的理由；滥用moreover会掩盖句间无关。','两句只是并列优点，第二句能直接用therefore吗？','通常不能；therefore表示推论结果，可用also或通过自然并列衔接。'],
  ['句式变化服务信息重点','可用从句、非谓语和并列结构表达不同层级信息，但句式复杂度应服从可读性。长短句配合，将核心判断放在清楚的主句中。','主句放核心观点；从句交代条件、原因或让步；并列结构保持平行。','为显复杂而堆叠多个从句，可能使指代不清或逻辑关系失控。','想突出成本虽高但值得尝试，应让哪一部分作主句？','可写Although the initial cost is high, the project deserves a trial；主句承载值得尝试的核心判断。'],
  ['多轮校对与任务核验','校对应分层进行：先检查是否完成任务和论证，再检查段落衔接，最后检查语言。自动工具提示不能替代判断，也不等于考试评分。','第一轮内容与逻辑；第二轮主谓、时态、冠词与数；第三轮拼写和标点。','只改生僻词而忽略漏答要点是本末倒置；自评清单也不能声称自动给出权威分数。','有限时间校对，先查遗漏交际要点还是把good换成更难的词？','先查任务要点是否完整，再改影响理解的语法与拼写；词汇替换只有确有表达收益时才做。']
]);
const questions = [
  ['ev006','The committee will address the shortage of study space. 此处address最接近哪项？',['公布地址','处理问题','寄送包裹','称呼某人'],1,'address的宾语是shortage，表示针对并处理空间不足的问题，不是“地址”的名词义。'],
  ['ev008','The delay was attributed to a shortage of staff. 句子把什么视为原因？',['员工不足','延误本身','新的招聘计划','无法判断句中原因'],0,'attribute A to B把A归因于B；被动句保留同样方向，员工不足是所提出的原因。'],
  ['ev010','Which sentence best paraphrases “Not all useful ideas are expensive to test”?',['所有有用想法测试费用都很高。','没有有用想法需要花钱测试。','至少有些有用想法测试费用并不高。','昂贵的想法都没有用。'],2,'Not all构成部分否定，仅否定“所有都昂贵”，不能扩展为“没有一个昂贵”。'],
  ['ev011','Choose the natural completion: The review provides ___ about study habits.',['many useful evidence','a useful evidence','several useful evidences','useful evidence'],3,'evidence在此表示证据，为不可数名词；useful evidence自然，不直接用a、many或复数形式。'],
  ['ev016','Choose the correct sentence for an event completed yesterday.',['The team has released the report yesterday.','The team released the report yesterday.','The team releases the report yesterday.','The team had release the report yesterday.'],1,'yesterday限定已结束的过去时间，一般过去时released与该时间状语相符。'],
  ['ev020','Choose the verb: The reliability of the two methods ___ under discussion.',['are','have','is','were'],2,'真正的主语中心词是单数reliability，of the two methods为修饰语，不能由methods决定谓语。'],
  ['ev022','Choose the correct completion: The volunteers are committed to ___ waste.',['reduce','reduced','reduces','reducing'],3,'be committed to中的to是介词，动词应变为动名词reducing；不能套用不定式规则。'],
  ['ev023','In “The letters sent on Monday arrived today”, which part is the finite main verb?',['arrived','sent','on Monday','letters'],0,'sent on Monday是修饰letters的过去分词短语，arrived承担主句时态并说明到达事件。'],
  ['ev026','Choose the relative word: This is the workshop ___ we attended last week.',['where','when','which','why'],2,'attended缺少宾语，应选关系代词which；先行词可表示地点，也不能机械用where。'],
  ['ev028','Choose the correct completion: ___ the survey represents all residents is uncertain.',['Whether','What','Which','Whom'],0,'the survey represents all residents主谓宾完整，需要whether引出“是否”这一待定命题。'],
  ['ev032','Choose the correct word order: Only after the second trial ___.',['they accepted the method','they did accept the method','accepted they the method','did they accept the method'],3,'Only after引导的限制性状语前置，主句部分倒装，将did置于主语前，accept用原形。'],
  ['ev034','“If we had kept the receipt, we could request a refund now.” 这句话的时间关系是什么？',['过去假设与过去结果','过去假设与现在结果','现在假设与过去结果','真实过去与必然未来'],1,'had kept指与过去事实相反的条件；now把could request的结果定位在现在，是混合虚拟。'],
  ['er002','The library added evening sessions. ___, people who work during the day could attend. 选哪项？',['Nevertheless','For instance','Consequently','By contrast'],2,'延长晚间服务使白天工作的人能够参加，后句是前句的结果，Consequently表示因此。'],
  ['er003','Which sentence says that poor lighting is the cause of errors?',['Poor lighting resulted from errors.','Errors resulted from poor lighting.','Poor lighting followed errors.','Errors prevented poor lighting.'],1,'result from后接原因，Errors resulted from poor lighting表示错误由照明不足造成。'],
  ['er006','A passage praises recorded lectures, explains the loss of live questions, and recommends combining recordings with discussion. Best main idea?',['All lectures should be recorded without discussion.','Recorded lectures have no educational value.','Live teaching always wastes time.','Recordings are useful when combined with opportunities for interaction.'],3,'主旨需统摄优点、限制与建议；结合互动的有限肯定保留了文章全部论证方向。'],
  ['er008','An article covers how longer library hours help workers, parents and students. Which title is too narrow?',['Libraries After Class: Benefits for Students','Opening Libraries to Different Schedules','Longer Hours, Wider Access','When Library Timetables Meet Community Needs'],0,'学生只占文中受益者的一部分，该标题无法统摄工作者和家长，因此范围过窄。'],
  ['er011','Text: “The pilot shortened the time users spent waiting.” Which option preserves the detail?',['Users no longer waited at all.','The trial reduced waiting times.','The trial reduced the number of users.','Users asked for a longer trial.'],1,'shortened the time spent waiting可同义改写为reduced waiting times；其余加入或改变了信息。'],
  ['er013','A paragraph argues that shared equipment reduces waste, then describes two laboratories sharing a microscope. Why include this example?',['To prove every laboratory needs the same device.','To describe the invention of microscopes.','To show a concrete way collaboration can avoid duplication.','To argue that all scientific equipment should be removed.'],2,'显微镜共享为“共享减少重复购置和浪费”的抽象判断提供具体机制，并未证明所有实验室相同。'],
  ['er015','Text: “The service is useful only if users can understand its limitations.” Which follows?',['Understanding limits always makes the service useful.','The service is useful to everyone.','Limitations make every service useless.','Understanding the limits is necessary for the service to be useful.'],3,'only if引出必要条件。理解限制是有用的必要条件，不是足以保证有用的充分条件。'],
  ['er016','A survey studied one small town. The author asks for tests elsewhere. What can reasonably be inferred?',['The finding may not apply to every community.','The town deliberately supplied false information.','All surveys are unreliable.','Tests elsewhere will certainly reverse the finding.'],0,'要求更多地点测试意味着外推范围仍待检验；不支持造假、全盘否定调查或预断未来结果。'],
  ['er018','“The idea is promising, though evidence for its long-term effects remains limited.” The tone is best described as:',['hostile','cautiously positive','completely indifferent','unconditionally enthusiastic'],1,'promising是肯定评价，though引出证据局限，合起来是谨慎积极，而非无条件赞扬。'],
  ['er019','People who use a reading app read more books in a survey. Which claim goes beyond this evidence?',['App users reported more reading.','App use and reading were associated in the survey.','The app was the sole cause of the extra reading.','The data alone leave room for selection effects.'],2,'调查相关不足以确定单一因果；爱读书的人也可能更愿意使用App，C排除了尚未排除的解释。'],
  ['er027','Paragraph A ends with “Why did the trial fail?” Which opening creates the strongest direct link?',['Libraries contain many types of books.','Several towns have a long history.','The next section introduces another city.','The answer lies in two design problems.'],3,'the answer直接回应前段问题，two design problems又为后文解释失败原因提供展开结构。'],
  ['er029','A paragraph discusses purchase, training and maintenance costs. Best heading?',['The Full Cost of Adoption','How Devices Are Designed','A History of Staff Training','Replacing Every Old Machine'],0,'购买、培训、维护都是采用新设备的总体成本，标题A能覆盖整段，其他只覆盖局部或加入新主张。'],
  ['ew001','Which is the most faithful rendering of “The change may help explain the decline”?',['这一变化彻底证明了下降的原因。','这一变化可能有助于解释下降。','下降必然引起这一变化。','这一变化完全阻止了下降。'],1,'may保留可能性，help explain只表示有助解释；不能强化为证明，也不能倒置因果或改成阻止。'],
  ['ew003','Which Chinese version is most natural and faithful to “The results must be checked before publication”?',['结果必须在发表前核查。','结果必须检查发表以后的作者。','结果已经在发表前核查过了。','发表结果不需要核查。'],0,'原句是义务性的被动要求，不表示已经完成；译为无主句既自然，也保留时间条件before publication。'],
  ['ew006','“The method is not necessarily ineffective.” Which rendering preserves the scope?',['该方法必然有效。','该方法必然无效。','该方法未必无效。','该方法完全没有局限。'],2,'not necessarily否定必然性，译为未必；原句没有充分断定该方法有效，更未说没有局限。'],
  ['ew007','A value rises from 30% to 45%. What is the increase in percentage points?',['50个百分点','30个百分点','45个百分点','15个百分点'],3,'百分点是两个百分数的直接差：45−30=15；相对增幅则是15/30=50%，两者不同。'],
  ['ew010','原文是“A is possible only if B holds.” 哪种逻辑译法最合适？',['只要B成立，A就一定可能。','只有B成立，A才有可能。','A和B必然同时成立。','即使B不成立，A仍然可能。'],1,'only if后的B是A的必要条件，应译“只有B……才A”；不能倒置成充分条件。'],
  ['ew011','You request a deadline extension by email. Which content is most essential?',['Your entire academic history.','An unrelated quotation about success.','A clear requested new date and a brief reason.','A promise that no deadline will ever be missed.'],2,'延期请求应让对方知道希望延至何时以及理由，才能作出决定；无关背景和绝对承诺无助执行。'],
  ['ew014','Which sentence gives a concrete remedy in an apology for missing a meeting?',['I have attached my notes and can brief the group this afternoon.','Sorry is a beautiful word.','Meetings are very important to everyone.','I feel bad about many things.'],0,'附上笔记并安排下午补充说明是可执行补救，直接减少缺席影响；其余没有解决具体问题。'],
  ['ew016','A workshop notice gives its topic and speaker but no time or location. What is the main defect?',['It does not contain enough praise.','It needs a philosophical opening.','It must quote the speaker’s publications.','Readers cannot determine how to attend.'],3,'通知应支持行动，缺时间地点会使参加无法落实；赞美、哲学和文献都不能补足这一缺口。'],
  ['ew018','Which memo instruction is the most actionable?',['Everyone should value accuracy more.','Please do your best soon.','Lin will check references and report missing sources by Friday.','There are many things to consider.'],2,'该句给出负责人、具体任务和截止时间，收件人能够据此执行和核验，其余过于空泛。'],
  ['ew023','A fictional chart shows bus use rising. Which sentence appropriately separates evidence from explanation?',['The chart proves all residents dislike cars.','Bus use rose; improved service may be one possible explanation.','Bus use rose because every route became free, although no such detail is given.','The chart records every traveller’s motive.'],1,'上升是图中观察，服务改善只是可能解释；用may标示推测，避免把图外原因当成已证事实。'],
  ['ew026','Which revision repairs the comma splice “The room is small, it serves many users”?',['The room is small because.','The room being small, serves.','The room is small it serves many users.','The room is small, but it serves many users.'],3,'两个独立分句可用并列连词but连接；原句仅有逗号不够，其他选项仍有残缺或拼接问题。'],
  ['ew030','With little time left to review a request letter, what should be checked first?',['Whether the purpose, requested action and required details are present.','Whether every common word has been replaced by a rare synonym.','Whether all paragraphs have exactly the same length.','Whether the letter contains as many idioms as possible.'],0,'首先核对交际目的和任务要点，接着修复影响理解的错误；难词、等长段落和习语数量不是首要标准。']
].map((q, i) => ({id:'eq'+String(i+1).padStart(3,'0'), subject:q[0].slice(0,2), point:q[0], question:q[1], options:q[2], answer:q[3], explanation:q[4]}));
// 180条精选词汇：释义对应本条例句，不声称穷尽该词全部义项。
const vocabulary = [
  ['evidence','n.','证据；依据','The report offers evidence that shorter queues improved satisfaction.','报告提供证据，表明排队时间缩短提高了满意度。'],
  ['hypothesis','n.','假设','The team designed a second experiment to test the hypothesis.','团队设计了第二个实验来检验这一假设。'],
  ['variable','n.','变量','The researchers changed one variable at a time.','研究人员每次改变一个变量。'],
  ['sample','n.','样本','The sample included residents from six neighbourhoods.','样本包括来自六个社区的居民。'],
  ['survey','n.','调查','The survey asked students how they planned their reading.','调查询问学生如何安排阅读。'],
  ['trial','n.','试验；试用','The library ran a short trial of weekend opening.','图书馆短期试行了周末开放。'],
  ['observation','n.','观察；观察结果','One observation alone cannot establish a general rule.','仅凭一次观察不能确立普遍规律。'],
  ['analysis','n.','分析','A closer analysis revealed differences between the two groups.','更仔细的分析揭示了两组之间的差异。'],
  ['method','n.','方法','This method makes the calculation easier to check.','这种方法让计算更容易核查。'],
  ['finding','n.','研究发现','The central finding concerns the timing of feedback.','核心研究发现涉及反馈的时机。'],
  ['bias','n.','偏差；偏见','An online poll may contain a bias towards frequent internet users.','网络投票可能存在偏向经常上网者的偏差。'],
  ['reliable','adj.','可靠的','Reliable records are essential when several teams share a project.','多个团队共做项目时，可靠的记录至关重要。'],
  ['valid','adj.','有效的；有根据的','The criticism is valid, but it does not explain every case.','这一批评有道理，但不能解释所有情况。'],
  ['random','adj.','随机的','Participants received a random number before the groups were formed.','分组前，参与者各获得一个随机数。'],
  ['replicate','v.','重复实施；复现','Other laboratories will try to replicate the experiment.','其他实验室将尝试复现这一实验。'],
  ['perceive','v.','感知；认为','People may perceive the same delay differently.','人们对同样的延误可能有不同感受。'],
  ['recognize','v.','认出；认识到','The council recognized the need for safer crossings.','委员会认识到需要更安全的过街设施。'],
  ['interpret','v.','理解；解释','Readers interpreted the final paragraph as a warning.','读者把最后一段理解为一种警示。'],
  ['infer','v.','推断','We cannot infer a cause from this comparison alone.','我们不能仅凭这一比较推断原因。'],
  ['assume','v.','假定；想当然地认为','Do not assume that every participant has a laptop.','不要想当然地认为每位参与者都有笔记本电脑。'],
  ['assess','v.','评估','The tutor used short tasks to assess initial understanding.','导师用简短任务评估学生最初的理解程度。'],
  ['evaluate','v.','评价；评估','Users should evaluate both the cost and the accuracy of the tool.','用户应同时评估工具的成本和准确性。'],
  ['distinguish','v.','区分','The article distinguishes public access from public ownership.','文章区分了公众使用权与公有所有权。'],
  ['identify','v.','识别；确定','The review identified three common sources of error.','评审确定了三种常见的错误来源。'],
  ['comprehend','v.','理解','A diagram helped the class comprehend the process.','一张图帮助全班理解了这一过程。'],
  ['recall','v.','回忆起','She could recall the argument but not the exact wording.','她能回忆起论点，却记不起确切措辞。'],
  ['retain','v.','保留；记住','Short reviews helped learners retain new expressions.','简短复习帮助学习者记住新表达。'],
  ['acquire','v.','获得；习得','Students acquire confidence through repeated practice.','学生通过反复练习建立信心。'],
  ['reflect','v.','反思；反映','The team paused to reflect on the failed trial.','团队停下来反思那次失败的试验。'],
  ['concentrate','v.','集中注意力','I find it easier to concentrate in a quiet room.','我发现在安静房间里更容易集中注意力。'],
  ['claim','v.','声称；主张','The advertisement claims that the service saves time.','广告声称这项服务可以节省时间。'],
  ['assert','v.','断言；坚称','The speaker asserted that access should remain free.','发言人坚称使用这项服务应继续免费。'],
  ['imply','v.','暗示；意味着','A lower price does not imply lower quality.','价格较低并不意味着质量较差。'],
  ['indicate','v.','表明；指示','The figures indicate a gradual shift towards public transport.','这些数字表明出行方式正逐渐转向公共交通。'],
  ['suggest','v.','表明可能；建议','The early results suggest that the change may be helpful.','初步结果表明，这项改变可能有帮助。'],
  ['demonstrate','v.','证明；演示','The instructor demonstrated how to check each source.','指导教师演示了如何核查每个来源。'],
  ['justify','v.','为……提供正当理由','A small saving may not justify the additional risk.','少量节约可能不足以成为承担额外风险的理由。'],
  ['challenge','v.','质疑；挑战','The new evidence challenges an earlier explanation.','新证据对早先的解释提出了质疑。'],
  ['contradict','v.','与……矛盾；反驳','The second account appears to contradict the first.','第二份陈述似乎与第一份相矛盾。'],
  ['acknowledge','v.','承认；确认收到','The author acknowledges the limits of the small sample.','作者承认小样本的局限。'],
  ['concede','v.','承认；让步','Even critics concede that the system is easier to use.','即使批评者也承认这个系统更易使用。'],
  ['persuade','v.','说服','Clear examples persuaded the committee to fund a pilot.','清楚的实例说服委员会资助一个试点项目。'],
  ['convince','v.','使信服','One successful test did not convince everyone that the device was safe.','一次成功测试并未使所有人相信该设备安全。'],
  ['dispute','v.','对……提出异议','Several residents disputed the estimate of traffic noise.','几位居民对交通噪声的估计提出了异议。'],
  ['conclude','v.','得出结论；结束','The review concludes that further testing is necessary.','评审得出结论，认为有必要进一步测试。'],
  ['curriculum','n.','课程体系','The revised curriculum gives students more opportunities to write.','修订后的课程体系给学生更多写作机会。'],
  ['literacy','n.','读写能力；素养','Digital literacy includes knowing when to question a source.','数字素养包括知道何时应质疑信息来源。'],
  ['discipline','n.','学科；自律','Learning across disciplines can reveal new questions.','跨学科学习可能揭示新的问题。'],
  ['assignment','n.','作业；任务','The assignment asks students to compare two explanations.','这份作业要求学生比较两种解释。'],
  ['feedback','n.','反馈','Useful feedback explains why a revision is needed.','有用的反馈会解释为什么需要修改。'],
  ['tuition','n.','学费；教学','The scholarship covers tuition but not accommodation.','这项奖学金承担学费，但不承担住宿费。'],
  ['seminar','n.','研讨课；研讨会','Each seminar begins with a question from a student.','每次研讨课都以一个学生提出的问题开始。'],
  ['lecture','n.','讲座；讲课','The lecture introduced several ways to examine an argument.','讲座介绍了审视论证的几种方法。'],
  ['instruction','n.','教学；指示','Clear instruction can make independent practice more productive.','清楚的教学指导能让独立练习更有成效。'],
  ['proficiency','n.','熟练程度','Regular conversation improved her proficiency in English.','经常交谈提高了她的英语熟练程度。'],
  ['competence','n.','能力；胜任力','The task measures practical competence rather than speed alone.','这项任务衡量实际能力，而非仅看速度。'],
  ['motivation','n.','动机；积极性','A clear purpose can strengthen motivation during a long project.','明确目标能在长期项目中增强积极性。'],
  ['achievement','n.','成就；成绩','The exhibition celebrates achievement in community research.','这次展览展示并肯定社区研究的成就。'],
  ['attendance','n.','出席；出席人数','Attendance increased after the club changed its meeting time.','俱乐部调整聚会时间后，出席人数增加了。'],
  ['scholarship','n.','奖学金；学术研究','The scholarship helped her continue her studies.','奖学金帮助她继续学业。'],
  ['community','n.','社区；群体','The community helped choose books for the new library.','社区居民协助为新图书馆选书。'],
  ['institution','n.','机构；制度','A public institution should explain how it uses personal data.','公共机构应解释如何使用个人数据。'],
  ['authority','n.','权力；主管机构','The local authority opened a consultation on bus routes.','地方主管部门就公交线路开展了意见征询。'],
  ['policy','n.','政策；方针','The new policy allows staff to exchange working shifts.','新政策允许员工调换工作班次。'],
  ['regulation','n.','规章；监管','The regulation requires clear labels on the containers.','这项规章要求容器贴有清晰标签。'],
  ['welfare','n.','福祉；福利','The project places animal welfare above visitor entertainment.','这个项目把动物福祉置于游客娱乐之上。'],
  ['justice','n.','公正；司法','Access to reliable advice is an important issue of justice.','能否获得可靠建议是一个重要的公正问题。'],
  ['equality','n.','平等','Formal equality does not remove every practical barrier.','形式上的平等并不能消除所有实际障碍。'],
  ['diversity','n.','多样性','The team values diversity in experience and perspective.','团队重视经验和视角的多样性。'],
  ['inclusion','n.','包容；纳入','A ramp can improve inclusion for visitors with limited mobility.','坡道可以使行动不便的访客更容易参与。'],
  ['access','n.','使用机会；通道','Residents requested better access to public records.','居民要求更便利地查阅公共记录。'],
  ['barrier','n.','障碍','High travel costs remain a barrier to participation.','高昂的出行费用仍是参与活动的障碍。'],
  ['participation','n.','参与','The survey records participation rather than satisfaction.','这项调查记录参与情况，而非满意程度。'],
  ['cooperation','n.','合作','Cooperation between the two schools reduced equipment costs.','两所学校之间的合作降低了设备成本。'],
  ['responsibility','n.','责任','Each member has responsibility for checking one section.','每位成员负责核查一个部分。'],
  ['occupation','n.','职业','The form asks for age and occupation.','表格要求填写年龄和职业。'],
  ['profession','n.','专业性职业；行业','Public trust matters to the medical profession.','公众信任对医疗行业很重要。'],
  ['employee','n.','雇员','Every employee can suggest improvements to the schedule.','每位员工都可以就排班提出改进建议。'],
  ['employer','n.','雇主','The employer agreed to provide additional training.','雇主同意提供额外培训。'],
  ['colleague','n.','同事','A colleague checked the figures before publication.','一位同事在发表前核查了数字。'],
  ['recruit','v.','招募；招聘','The museum hopes to recruit volunteers for weekend tours.','博物馆希望招募志愿者参与周末导览。'],
  ['resign','v.','辞职','She decided to resign after accepting another position.','她接受另一份职位后决定辞职。'],
  ['promotion','n.','晋升；促进','The promotion brought new responsibilities as well as higher pay.','这次晋升既带来更高薪酬，也带来新责任。'],
  ['productivity','n.','生产率；工作效率','Longer hours do not always lead to higher productivity.','工作时间更长并不总能提高生产率。'],
  ['efficiency','n.','效率','Sharing a booking system improved the efficiency of room allocation.','共用预约系统提高了房间分配效率。'],
  ['workload','n.','工作量','The manager redistributed tasks to balance the workload.','经理重新分配任务以平衡工作量。'],
  ['incentive','n.','激励；诱因','A small grant provided an incentive to test the idea.','一笔小额资助促使人们去检验这个想法。'],
  ['expertise','n.','专门知识；专长','The project combines local knowledge with technical expertise.','项目将本地知识与技术专长相结合。'],
  ['qualification','n.','资格；资历','Experience may be as important as a formal qualification.','经验可能与正式资格同样重要。'],
  ['supervision','n.','监督；指导','New volunteers work under the supervision of trained staff.','新志愿者在受训员工指导下工作。'],
  ['revenue','n.','收入；收益','Ticket revenue pays for part of the maintenance.','门票收入支付部分维护费用。'],
  ['expenditure','n.','支出','The report separates essential expenditure from optional purchases.','报告区分必要支出与非必需采购。'],
  ['budget','n.','预算','The team reserved part of the budget for repairs.','团队预留部分预算用于维修。'],
  ['investment','n.','投资；投入','Investment in insulation can lower future heating costs.','保温设施投入可以降低未来取暖费用。'],
  ['consumption','n.','消费；消耗','The new lights reduced electricity consumption.','新灯具减少了耗电量。'],
  ['demand','n.','需求','Demand for evening classes exceeded the available places.','晚间课程的需求超过了现有名额。'],
  ['supply','n.','供给；供应','A stable supply of clean water is essential.','稳定的清洁水供应至关重要。'],
  ['resource','n.','资源','Time is a limited resource in any group project.','时间是任何小组项目中的有限资源。'],
  ['scarcity','n.','稀缺；短缺','Water scarcity forces the town to reconsider its plans.','水资源短缺迫使该镇重新考虑其规划。'],
  ['allocation','n.','分配','The committee published its rules for the allocation of funds.','委员会公布了资金分配规则。'],
  ['surplus','n.','盈余；剩余','The kitchen donated its surplus to a community centre.','厨房把剩余食物捐给了社区中心。'],
  ['deficit','n.','赤字；不足','The centre faced a budget deficit after repairs became necessary.','维修变得必要后，该中心面临预算赤字。'],
  ['subsidy','n.','补贴','A transport subsidy made the training easier to attend.','交通补贴使参加培训更容易。'],
  ['income','n.','收入','The survey grouped households by income.','调查按照收入对家庭分组。'],
  ['afford','v.','负担得起；能够承受','Many students cannot afford to replace a damaged laptop immediately.','许多学生无法立刻负担更换损坏笔记本电脑的费用。'],
  ['innovation','n.','创新','An innovation is useful only when it solves a real problem.','一项创新只有解决真实问题才有用。'],
  ['automation','n.','自动化','Automation removed a repetitive task but created new maintenance work.','自动化消除了一项重复任务，却产生了新的维护工作。'],
  ['algorithm','n.','算法','The algorithm ranks results according to several signals.','该算法依据几个信号对结果排序。'],
  ['device','n.','设备；装置','The device records temperature every ten minutes.','该设备每十分钟记录一次温度。'],
  ['platform','n.','平台','The platform lets teachers share practice materials offline.','这个平台让教师可以离线共享练习材料。'],
  ['network','n.','网络；联系网','A local network connects the computers in the laboratory.','局域网将实验室里的电脑连接起来。'],
  ['privacy','n.','隐私','Users should understand how a service protects their privacy.','用户应了解服务如何保护其隐私。'],
  ['security','n.','安全；保障','Regular updates are one part of information security.','定期更新是信息安全的一部分。'],
  ['consent','n.','同意；许可','The study required informed consent from each participant.','这项研究要求每位参与者知情同意。'],
  ['transparency','n.','透明度','Transparency about costs can build trust.','费用透明能够建立信任。'],
  ['accuracy','n.','准确性','Speed matters, but accuracy matters more in this task.','速度重要，但在这项任务中准确性更重要。'],
  ['storage','n.','存储；储藏空间','Local storage allows the notes to remain available without a connection.','本地存储使笔记在无网络连接时仍可使用。'],
  ['interface','n.','界面；接口','A simple interface helps new users find the main controls.','简洁的界面帮助新用户找到主要控件。'],
  ['digital','adj.','数字的；数字化的','The archive contains digital copies of old maps.','档案库保存了旧地图的数字副本。'],
  ['obsolete','adj.','过时的；淘汰的','The school replaced obsolete equipment that could no longer be repaired.','学校更换了无法再维修的老旧设备。'],
  ['climate','n.','气候；环境氛围','The report examines how a warmer climate could affect crops.','报告考察更温暖的气候可能如何影响农作物。'],
  ['emission','n.','排放；排放物','The factory measured emissions before changing its fuel.','工厂在更换燃料前测量了排放量。'],
  ['pollution','n.','污染','The town monitors air pollution near busy roads.','该镇监测繁忙道路附近的空气污染。'],
  ['conservation','n.','保护；节约','The garden supports the conservation of local plants.','这座花园支持保护本地植物。'],
  ['biodiversity','n.','生物多样性','Planting a wider range of native species can support biodiversity.','种植更多种本地物种能促进生物多样性。'],
  ['habitat','n.','栖息地','The wetland provides a habitat for many birds.','湿地为许多鸟类提供栖息地。'],
  ['ecosystem','n.','生态系统','A change in one species can affect the whole ecosystem.','一个物种的变化可能影响整个生态系统。'],
  ['renewable','adj.','可再生的','The campus plans to use more renewable energy.','校园计划使用更多可再生能源。'],
  ['sustainable','adj.','可持续的','A sustainable plan must include funds for maintenance.','可持续的计划必须包含维护资金。'],
  ['drought','n.','干旱','The drought reduced the amount of water available for farming.','干旱减少了可用于农业的水量。'],
  ['flood','n.','洪水','After the flood, volunteers helped clean the library.','洪水过后，志愿者协助清理图书馆。'],
  ['erosion','n.','侵蚀；逐渐削弱','Tree roots can help limit soil erosion.','树根有助于减少土壤侵蚀。'],
  ['adaptation','n.','适应；改编','Adaptation to hotter summers may require changes in working hours.','适应更炎热的夏季可能需要调整工作时间。'],
  ['restoration','n.','恢复；修复','The restoration of the stream took several years.','这条溪流的修复花了数年。'],
  ['resilience','n.','恢复力；韧性','Diverse sources of income can improve community resilience.','多样化收入来源能够增强社区应对冲击的恢复力。'],
  ['affect','v.','影响','Noise can affect concentration even when people ignore it.','即使人们不理会噪声，噪声也可能影响注意力。'],
  ['influence','v.','影响','The wording of a question can influence the answer.','问题的措辞可能影响回答。'],
  ['contribute','v.','促成；贡献','Better lighting may contribute to safer streets.','更好的照明可能有助于提高街道安全性。'],
  ['attribute','v.','把……归因于','The authors attribute the improvement to regular feedback.','作者将进步归因于定期反馈。'],
  ['facilitate','v.','促进；使便利','Shared calendars facilitate cooperation across teams.','共享日历便于团队之间合作。'],
  ['hinder','v.','阻碍','Unclear rules can hinder participation.','不清楚的规则可能阻碍参与。'],
  ['enable','v.','使能够','The grant enabled the group to rent a larger room.','资助使小组能够租用更大的房间。'],
  ['constrain','v.','限制；约束','Limited funds constrain the scale of the experiment.','有限资金制约了实验规模。'],
  ['reduce','v.','减少；降低','A shared checklist reduced avoidable mistakes.','共享清单减少了本可避免的错误。'],
  ['enhance','v.','提高；增强','Clear labels enhance the usefulness of the chart.','清楚的标签增强了图表的实用性。'],
  ['maintain','v.','保持；维护','The club maintains a record of every repair.','俱乐部保存每次维修的记录。'],
  ['resolve','v.','解决','A short discussion resolved the misunderstanding.','一次简短讨论消除了误会。'],
  ['address','v.','处理；针对','The proposal addresses the shortage of quiet study spaces.','该提案针对安静学习空间不足的问题。'],
  ['emerge','v.','出现；显现','A different pattern emerged after the data were grouped by age.','按年龄对数据分组后，另一种模式显现出来。'],
  ['persist','v.','持续存在；坚持','The problem persisted despite several software updates.','尽管软件更新了几次，问题仍然存在。'],
  ['significant','adj.','显著的；重要的','The loss of evening buses had a significant effect on workers.','晚间公交取消对工作者产生了重大影响。'],
  ['substantial','adj.','大量的；实质性的','The repair required a substantial investment of time.','维修需要投入大量时间。'],
  ['apparent','adj.','显然的；表面上的','The apparent improvement disappeared when the sample was expanded.','扩大样本后，表面上的改善消失了。'],
  ['potential','adj.','潜在的','The review considers potential benefits as well as risks.','评审同时考虑潜在收益与风险。'],
  ['feasible','adj.','可行的','The smaller project is feasible within the available budget.','在现有预算内，较小的项目是可行的。'],
  ['sufficient','adj.','足够的','A single example is not sufficient to establish a trend.','单个例子不足以确立一种趋势。'],
  ['adequate','adj.','足够的；合乎需要的','The room has adequate lighting for reading.','房间有足够的阅读照明。'],
  ['relevant','adj.','相关的','Only include details relevant to the request.','只写入与请求相关的细节。'],
  ['consistent','adj.','一致的；一贯的','The results are consistent with the earlier observations.','结果与先前观察一致。'],
  ['preliminary','adj.','初步的','The preliminary report does not include the final interviews.','初步报告尚未包含最后的访谈。'],
  ['tentative','adj.','暂定的；试探性的','The explanation remains tentative until more evidence is available.','在获得更多证据前，这一解释仍是暂定的。'],
  ['inevitable','adj.','不可避免的','Failure is not an inevitable result of trying a new method.','尝试新方法并非必然导致失败。'],
  ['vulnerable','adj.','易受伤害的；脆弱的','Old records are vulnerable to damage from moisture.','旧记录容易因潮湿而受损。'],
  ['explicit','adj.','明确的；直言的','The task includes explicit instructions about the format.','任务对格式作了明确说明。'],
  ['ambiguous','adj.','有歧义的；模棱两可的','The ambiguous sentence allowed two different interpretations.','这个有歧义的句子可以有两种不同理解。'],
  ['consequence','n.','后果；结果','One unexpected consequence was a rise in maintenance costs.','一个意外后果是维护成本上升。'],
  ['implication','n.','可能影响；言外之意','The finding has implications for the design of future courses.','这一发现对未来课程设计有影响。'],
  ['perspective','n.','视角；观点','Interviews offered a different perspective on the problem.','访谈提供了看待该问题的另一种视角。'],
  ['priority','n.','优先事项','Repairing the roof became the first priority.','修缮屋顶成了首要任务。'],
  ['criterion','n.','标准（单数）','Cost is one criterion, but it is not the only one.','成本是一个标准，但不是唯一标准。'],
  ['proportion','n.','比例','A larger proportion of respondents preferred morning sessions.','更大比例的受访者更喜欢上午的活动安排。'],
  ['variation','n.','差异；变化','The averages conceal considerable variation within each group.','平均数掩盖了各组内部相当大的差异。'],
  ['pattern','n.','模式；规律','No clear pattern appeared in the first week of records.','第一周的记录中没有出现清楚的规律。'],
  ['tendency','n.','倾向；趋势','There is a tendency to confuse confidence with accuracy.','人们有把自信与准确性混淆的倾向。'],
  ['alternative','n.','替代选择','The report examines an alternative to building another road.','报告考察了一种替代新建道路的方案。'],
  ['assumption','n.','假设；未经证实的看法','The plan rests on the assumption that demand will remain stable.','该计划建立在需求将保持稳定这一假设之上。'],
  ['framework','n.','框架','The framework helps students organize conflicting evidence.','这个框架帮助学生组织相互冲突的证据。'],
  ['context','n.','语境；背景','The meaning becomes clearer when the sentence is read in context.','结合语境阅读这个句子，含义会更清楚。'],
  ['constraint','n.','限制条件；约束','The team treated time as a design constraint.','团队把时间视为设计约束条件。'],
  ['distinction','n.','区别','The article draws a distinction between access and actual use.','文章区分了使用机会与实际使用情况。']
].map((v, i) => ({id:'evocab'+String(i+1).padStart(3,'0'), word:v[0], pos:v[1], meaning:v[2], example:v[3], translation:v[4]}));
const sentences = [
  {
    id:'es001',
    text:'Although the report, which was based on interviews with a small group of commuters, identifies several advantages of flexible working, it does not establish whether those advantages would persist in other settings.',
    structure:'让步从句Although the report identifies several advantages在前；which was based on...是修饰report的非限制性定语从句。主句为it does not establish...，whether从句作establish的宾语，those advantages回指前文优点。',
    translation:'尽管这份基于对一小组通勤者的访谈而写成的报告指出了弹性工作的若干优点，但它并未确定这些优点在其他环境中是否仍会持续。',
    tip:'it指report；does not establish whether不是“证明优点不存在”，而是尚未确定能否推广。'
  },
  {
    id:'es002',
    text:'What matters to the volunteers who maintain the community library is not simply how many books are borrowed, but whether residents who once felt excluded now regard the space as their own.',
    structure:'What matters...为主语从句，who maintain...修饰volunteers。主句系动词is连接not simply...but...两个表语从句：how many...与whether...；第二个who从句修饰residents。',
    translation:'对维护社区图书馆的志愿者而言，重要的不仅是借出了多少书，还包括那些曾感到被排斥的居民如今是否把这个空间看作属于自己的地方。',
    tip:'两个who分别修饰不同先行词；not simply...but...突出衡量服务价值不应只看借阅数量。'
  },
  {
    id:'es003',
    text:'It was not until the team compared the original notes with the published summary that they noticed a qualification which, though small in wording, changed the meaning of the central claim.',
    structure:'It was not until...that...是强调时间状语的结构，强调直到比较时才注意到。noticed的宾语是a qualification；which引出定语从句，though small in wording为省略的让步结构。',
    translation:'直到团队把原始笔记与已发布的摘要作比较时，他们才注意到一项限定；虽然措辞上的差别很小，它却改变了核心主张的含义。',
    tip:'qualification在这里是“限定、保留条件”，不是资历；not until要译出“直到……才”。'
  },
  {
    id:'es004',
    text:'Having discovered that several respondents had interpreted the question differently, the researchers revised the survey before distributing it to a larger sample, because a larger sample alone would not remove the ambiguity.',
    structure:'Having discovered...为完成式分词状语，逻辑主语是researchers，that从句作discovered宾语。主句是the researchers revised the survey；before distributing...表示先后，because从句解释修改原因。',
    translation:'研究人员发现几位受访者对问题有不同理解后，在将调查问卷发给更大样本之前修改了它，因为仅仅扩大样本并不能消除歧义。',
    tip:'Having discovered标示发现早于修改；alone限定“仅靠扩大样本”，不要漏译。'
  },
  {
    id:'es005',
    text:'The belief that a service becomes fair as soon as it is made available online rests on an assumption that everyone has the equipment, time and confidence required to use it effectively.',
    structure:'主句为The belief rests on an assumption。第一个that从句解释belief内容，其中as soon as引导时间从句；第二个that从句解释assumption内容。required to use...是修饰equipment, time and confidence的后置分词结构。',
    translation:'认为一项服务只要上线就会变得公平，这种看法建立在一个假设之上，即每个人都拥有有效使用它所需的设备、时间和信心。',
    tip:'两个that都解释抽象名词的内容；required不是主句谓语，主句谓语是rests。'
  },
  {
    id:'es006',
    text:'Only when the costs that are normally hidden from users are included in the calculation can the committee judge whether the apparently cheaper option will actually save money over the next five years.',
    structure:'Only when...状语前置引起主句部分倒装can the committee judge。when从句的主语costs带that定语从句；judge后接whether宾语从句，apparently修饰cheaper。',
    translation:'只有把通常不向用户显现的成本纳入计算，委员会才能判断那个表面上更便宜的方案在未来五年内是否真的能省钱。',
    tip:'先还原the committee can judge再理解倒装；apparently是表面判断，不能漏成已确认更便宜。'
  },
  {
    id:'es007',
    text:'If the organisers had asked participants how they travelled before choosing a venue, they would now have a clearer explanation of why attendance fell even though the programme itself had received favourable comments.',
    structure:'if had asked表示与过去事实相反的条件；主句would now have表示现在的假设结果。how从句作asked的内容宾语，why从句解释explanation，even though引出让步。',
    translation:'如果组织者在选择场地前询问过参与者的出行方式，他们现在就会更清楚地解释，为什么活动内容本身虽获得了好评，出席人数却有所下降。',
    tip:'would now have中的have是“拥有”，不是would have done的完成式；结果时间为现在。'
  },
  {
    id:'es008',
    text:'The more precisely a writer states the conditions under which a proposal might work, the easier it becomes for readers to assess the proposal without mistaking a limited recommendation for a universal solution.',
    structure:'The more...the easier...为关联比较结构。under which引导修饰conditions的定语从句；主句it为形式主语，真正主语是for readers to assess...。without后接动名词mistaking。',
    translation:'作者越准确地说明一个方案可能奏效的条件，读者就越容易评估它，而不会把有限度的建议误当成普遍适用的解决办法。',
    tip:'mistake A for B是“把A误认为B”；might保留可能性，不是肯定方案在所有条件下奏效。'
  },
  {
    id:'es009',
    text:'With the first round of interviews completed and several unexpected concerns recorded, the students postponed their conclusion so that they could examine views which the original questionnaire had not allowed respondents to express.',
    structure:'With加名词及过去分词构成伴随背景：interviews completed与concerns recorded并列。主句为the students postponed their conclusion；so that从句表目的，which定语从句中作express的宾语。',
    translation:'第一轮访谈结束、若干意料之外的顾虑被记录下来后，学生们暂缓了结论，以便考察原先问卷未让受访者有机会表达的看法。',
    tip:'completed和recorded都不是主句谓语；which虽与views相隔较远，仍应还原为express views。'
  },
  {
    id:'es010',
    text:'Rather than treating every disagreement as a sign that cooperation has failed, the group adopted a process in which members had to explain the evidence behind their proposals before a decision could be made.',
    structure:'Rather than treating...与主句adopted形成取舍。that从句解释a sign的内容；in which引导修饰process的定语从句，其中before从句限定作决定的时间。',
    translation:'这个小组没有把每一次分歧都当作合作失败的标志，而是采用了一套程序：在作出决定之前，成员必须解释各自方案背后的证据。',
    tip:'rather than表达选择关系；in which可理解为in the process，process不是单指最终决定。'
  }
];
const readings = [
  {
    id:'eread001', title:'原创阅读：When a Library Stays Open',
    text:`When the Riverside library considered staying open later, its staff expected students to be the main users. Students had repeatedly asked for quiet places after dinner, and an online form seemed to confirm the demand. Most responses came from people already borrowing books regularly.

During a six-week trial, however, staff noticed a different group arriving near closing time. Shop workers came after their shifts, and some parents brought children once another adult had returned home. These visitors had rarely completed the online form. Several said they had assumed that the library was mainly for students.

The trial did not mean that longer hours would solve every access problem. Some residents still lacked transport, while extra opening required additional staff time. The library therefore kept two late evenings rather than extending every day. It also began collecting comments in person as well as online.

The important lesson was not simply that more hours produced more visits. A service can appear to understand demand while hearing mostly from those already able to use it. Changing the timetable revealed needs that the original method of consultation had missed.`,
    questions:[
      {question:'Why did the original form provide an incomplete picture of demand?', options:['It was mainly answered by existing users.','It asked no questions about opening hours.','All parents deliberately avoided it.','Staff refused to read the responses.'], answer:0, explanation:'第一段说多数反馈来自已定期借书的人；后来的部分访客很少填写表单，说明调查遗漏了一些潜在用户。'},
      {question:'Why did the library keep only two late evenings?', options:['Students stopped using the building.','The trial showed that nobody wanted longer hours.','Longer hours had benefits but also costs and remaining limits.','The online form required exactly two evenings.'], answer:2, explanation:'第三段同时列出交通障碍和额外员工工时，therefore之后采用两晚，是在收益、成本和限制之间取舍。'},
      {question:'Which statement best captures the main lesson?', options:['Online consultation should always be abolished.','Existing users represent the needs of everyone.','Attendance is the only useful measure of a library.','Service design should seek voices beyond those already well served.'], answer:3, explanation:'末段强调原有咨询只听到已有使用机会者较多声音；试点显现被遗漏需求，主旨是拓宽了解需求的渠道。'}
    ]
  },
  {
    id:'eread002', title:'原创阅读：The Number on the Screen',
    text:`A study group began using a reading app that displayed a daily score. The score increased whenever a user opened an article and reached the final screen. At first, the members welcomed the simple measure. It encouraged them to return each evening and made their effort visible.

After a month, one member noticed that she could earn more points by choosing short, familiar texts. Another admitted that he sometimes moved quickly through a difficult article without stopping to understand it. The score was recording completed screens, not necessarily careful reading. Neither behaviour meant that the users were lazy; they were responding to the activity the app rewarded.

The group did not abandon the app. Instead, it added a weekly discussion in which each member explained one argument and identified a question that remained unresolved. This required attention to ideas that could not be captured by the original number. Some members now earned fewer points but reported more useful conversations.

A measure can support a habit without representing its full purpose. The danger comes when a convenient indicator quietly becomes the goal. For this group, the score became more useful once it was treated as one source of information rather than a complete account of learning.`,
    questions:[
      {question:'What did the daily score directly measure?', options:['How well an argument was understood.','Whether users reached the final screen.','The accuracy of each article.','The quality of weekly conversations.'], answer:1, explanation:'首段明确计分条件为打开文章并到达最后一屏；第二段进一步区分completed screens与careful reading。'},
      {question:'What does the author suggest about the choice of short texts?', options:['It proved that all users disliked reading.','It was unrelated to the score.','It was partly encouraged by the reward structure.','It guaranteed deeper understanding.'], answer:2, explanation:'第二段说用户是在回应App所奖励的活动，因此选择短熟文本与计分激励有关，不能简单归因懒惰。'},
      {question:'What is the author’s overall view of the score?', options:['It can help if its limits are recognised.','It provides a complete measure of learning.','It should replace discussion entirely.','It is always harmful and must be removed.'], answer:0, explanation:'末段承认指标可支持习惯，但不能代表全部目的；将它视为一种信息来源时更有用，是有限肯定。'}
    ]
  },
  {
    id:'eread003', title:'原创阅读：More Than a Repair',
    text:`At a neighbourhood repair event, volunteers helped visitors examine broken lamps, chairs and small appliances. The organisers initially counted repaired objects as their main sign of success. That seemed reasonable: every object returned to use was one less item likely to be thrown away.

Yet the total left something out. A visitor whose radio could not be repaired stayed to watch another repair and later returned as a volunteer. A child learned why a loose wire could be dangerous. Several neighbours discovered that they owned tools others needed. None of these changes appeared in the repair count.

The organisers added short conversations to their records, asking what visitors had learned and whether they expected to repair anything themselves. They were careful not to claim that every pleasant conversation would produce lasting environmental benefits. The event was small, and some devices were beyond safe repair. Volunteers also made clear that dangerous work should be left to qualified people.

The broader value of the event lay in combining practical help with shared knowledge. Counting objects remained useful for planning materials and time, but it could not describe all the relationships and skills being developed. A useful evaluation needed both the number and an explanation of what happened around it.`,
    questions:[
      {question:'Why is the visitor with an unrepaired radio mentioned?', options:['To show that radios cannot be repaired.','To criticise visitors who stay too long.','To show a benefit missing from the original count.','To prove that every visitor becomes a volunteer.'], answer:2, explanation:'该访客虽没有修好收音机，却学习并后来加入志愿服务，体现修复数量之外的收益，是对总数局限的例证。'},
      {question:'Which limitation do the organisers acknowledge?', options:['Every repair is too dangerous to attempt.','The event cannot establish lasting benefits from every conversation.','Visitors learned nothing useful.','Counting repaired objects is never informative.'], answer:1, explanation:'第三段明确不宣称每次愉快对话都会产生长期环境收益，同时承认活动规模与安全限制。'},
      {question:'What does “both the number and an explanation” refer to?', options:['Two competing repair events.','A replacement for all practical records.','A guarantee that every device can be fixed.','Quantitative records together with accounts of learning and relationships.'], answer:3, explanation:'末段保留数量对物料和时间规划的价值，并要求说明同时发生的技能与关系发展，即定量记录结合解释。'}
    ]
  }
];
const writing = [
  {
    id:'ewrite001', title:'建议信：让自习空间更易使用',
    prompt:'原创情境：你代表学习小组给校图书馆负责人写一封英文建议信。建议试行每周两晚延长开放；说明受益者、人员成本与可行试点安排，请求考虑并回复。练习可写约100—140词，长度仅用于本练习，不代表年度考试要求。',
    outline:['开头说明代表谁、为何写信。','提出每周两晚延时的具体建议，并说明兼顾上课或工作的同学。','用短期试点、预约或反馈控制成本，结尾请求考虑。'],
    sample:`Dear Library Director,

I am writing on behalf of our study group to suggest a trial of later opening hours on two evenings each week. Some students have laboratory classes until late afternoon and find it difficult to use the quiet study area during the current hours.

We understand that longer opening requires staff time. A four-week trial in one reading room could limit the initial cost. Students could reserve places, and a short feedback form could help the library decide whether the arrangement meets a real need.

Would you consider discussing this suggestion with student representatives? We would be glad to help collect comments and explain the booking rules.

Thank you for considering our proposal.

Yours sincerely,
Student Representative`,
    checklist:['是否明确建议、受益对象和执行安排？','是否承认成本并提出针对性办法？','请求是否礼貌具体，称呼和落款是否一致？','是否避免把试点收益写成必然解决所有问题？']
  },
  {
    id:'ewrite002', title:'道歉邮件：缺席项目会议后的补救',
    prompt:'原创情境：你原定参加小组线上会议，却因自己记错时间而缺席。给组长发英文邮件，承认错误，说明已附上所负责的资料，提出今天下午补充沟通，并询问需优先完成的事项。练习约100—140词。',
    outline:['主题说明邮件与缺席会议有关，开头直接道歉并承担责任。','简洁解释记错时间，不把责任推给他人。','给出已做补救与可执行的沟通时段，询问优先任务。'],
    sample:`Subject: Apology for Missing Our Project Meeting

Dear Team Leader,

I am sorry that I missed our online meeting this morning. I entered the wrong time in my calendar and failed to check the reminder. This was my mistake, and I realise that my absence may have delayed the discussion of the survey.

I have attached the source notes and the revised questions that I was responsible for preparing. I am available between two and four this afternoon to explain them or make changes based on the meeting. Could you let me know which task should take priority?

I will check future meeting times against the shared calendar. Thank you for your patience.

Best regards,
A Team Member`,
    checklist:['是否承担自身责任，而非用模糊被动逃避？','是否明确已附材料与补充沟通时间？','是否给对方一个可以直接回答的问题？','是否保持解释简短，让补救占主体？']
  },
  {
    id:'ewrite003', title:'通知：原创资料核验工作坊',
    prompt:'原创情境：学生学习中心将在6月12日14:00—16:00于B楼204室举办资料核验工作坊。内容包括识别来源、区分事实与观点、核对引用。参加者需于6月10日前到学习中心登记，并带一篇希望核验的短文。写英文通知，约100—130词。',
    outline:['标题和首句说明活动目的与适合人群。','写清日期、时间、地点及三项内容。','说明登记期限、地点、携带材料和发布主体。'],
    sample:`Notice

The Student Learning Centre will hold a workshop on checking information sources on 12 June, from 2 p.m. to 4 p.m., in Room 204 of Building B. Students who want to use research materials more carefully are welcome.

The workshop will cover how to identify a source, distinguish a factual statement from an opinion, and check whether a quotation accurately represents the original text. Participants will practise these steps in small groups.

Please register at the Learning Centre by 10 June and bring a short article that you would like to examine. Printed copies will be helpful for making notes. No previous research experience is required.

Student Learning Centre`,
    checklist:['日期、起止时间、地点是否全部保留？','是否写明登记方式、截止时间和携带材料？','是否把活动内容组织成可读的一组信息？','是否没有加入与题设冲突的费用或资格要求？']
  },
  {
    id:'ewrite004', title:'备忘录：小组报告提交前核查',
    prompt:'原创情境：你是项目协调员，给调查小组写英文备忘录，安排周五前核查报告。资料组核对引用，数据组核对百分比和图表标签，编辑组统一术语；任何无法确认的问题先标记，周四讨论，禁止猜填。练习约110—150词。',
    outline:['用To、From、Subject明确内部沟通对象与事项。','按小组列职责、核对标准与截止时间。','说明周四集中处理疑问，周五提交，强调无法确认时标记。'],
    sample:`To: Survey Project Team
From: Project Coordinator
Subject: Final Checks Before Friday Submission

Please complete the final review of our report before Friday. The source group should check every quotation against the original material and confirm that each reference can be located. The data group should recalculate the percentages and check the units and labels in every chart. The editing group should make sure that key terms are used consistently.

Mark any statement that cannot be verified rather than guessing a correction. Send these questions to the shared document before Thursday morning so that we can discuss them together that afternoon.

After the discussion, each group should confirm its changes by Thursday evening. I will combine the checked sections for submission on Friday. Thank you for keeping a clear record of your revisions.`,
    checklist:['每个小组的职责是否明确且互不遗漏？','周四讨论与周五提交的先后关系是否清楚？','是否说明无法确认时应标记而非猜填？','是否保持内部工作语气，避免无关长篇背景？']
  },
  {
    id:'ewrite005', title:'议论文：收藏资料能否代替主动练习',
    prompt:'原创图画情境：左侧人物不断把学习资料加入收藏夹，右侧人物使用少量资料并记录错因。写英文短文，客观概述核心对比，论证“资料应服务练习”，并提出可操作建议。练习约160—200词，示范仅作组织参考。',
    outline:['描述收藏与使用的可见对比，不虚构人物成绩。','提出中心判断：资料有价值，但价值依赖主动使用。','解释练习如何暴露理解缺口，用具体学习动作说明。','建议每次选少量材料、尝试解答并记录错误，适度总结。'],
    sample:`The picture contrasts two approaches to learning. One person continues adding materials to a large collection, while another works with a smaller set and records mistakes. The contrast raises a practical question: when does preparation begin to support learning rather than postpone it?

Collecting resources is not pointless. A useful explanation or a well-chosen exercise can save time. However, possession is different from understanding. A learner may recognise a familiar page without being able to explain its argument or solve a related problem. Active practice exposes this gap. Trying to answer a question, checking the reason for an error, and attempting it again provide information that another download cannot supply.

A manageable routine is therefore more useful than an unlimited reading list. Learners could select one short section, close the material, and explain the key idea in their own words. They should then check what was missing and choose the next exercise accordingly.

Good resources remain valuable, but they work best as tools within a cycle of practice and feedback. The aim is not to own the largest collection, but to make careful use of what one has.`,
    checklist:['首段是否只描述题设可见的核心对比？','是否承认资料价值，避免绝对否定准备？','是否解释主动练习的机制，而非重复口号？','建议是否能由学习者直接执行？','是否逐句检查主谓完整、指代和连词逻辑？']
  },
  {
    id:'ewrite006', title:'图表写作：虚构校园出行比例',
    prompt:'原创虚构数据，仅供写作训练：某校园在两次同口径调查中，公交出行比例由30%变为45%，骑行由25%变为35%，驾车由45%变为20%。写英文短文，概述结构变化、给出关键比较，并讨论一种可能解释及仍需的证据。不要把假设原因写成图表已证明的事实。练习约150—190词。',
    outline:['说明这是两次校园出行调查，概括公交与骑行上升、驾车下降。','选择关键数据，正确区分百分点与相对百分比。','将改善服务等原因标为可能解释，说明图表无法单独证明。','提出进一步收集出行原因或可比条件的证据。'],
    sample:`The fictional chart compares the shares of three ways of travelling to a campus in two surveys. Bus use rose from 30 percent to 45 percent, while cycling increased from 25 percent to 35 percent. The proportion travelling by car fell from 45 percent to 20 percent.

The most noticeable change is the decline in car use, a fall of 25 percentage points. Buses became the largest of the three categories. Together, bus travel and cycling accounted for four fifths of the trips in the second survey, compared with just over half in the first.

Improved bus services or safer cycle routes might help explain this shift, but the chart alone does not establish either cause. Changes in parking arrangements or in the people surveyed could also matter. To understand the pattern, the campus would need comparable information about routes, travel conditions and the reasons people chose each option.

The figures show a clear change in travel shares. Explaining that change requires evidence beyond the percentages themselves.`,
    checklist:['三类比例在每次调查是否各合计100%，数值是否准确？','45%降至20%是否正确写为下降25个百分点？','是否选取关键变化而非机械罗列全部数字？','原因是否用might等词标明是假设？','是否区分图中事实、可能解释和需要补充的证据？']
  }
];
g.KAOYAN_ENGLISH = {subjects, chapters, points, questions, vocabulary, sentences, readings, writing};
if (typeof module !== 'undefined' && module.exports) module.exports = g.KAOYAN_ENGLISH;
})(globalThis);
