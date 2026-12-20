// Simplified Chinese translation of Bāhira Nidāna (ForestMonastery/Patimokkha).
// Matches site/data/bahira-nidana.js (window.BN) and site/data/bahira-nidana-en.js (window.BN_EN) by index.
// Pāḷi source fields ('p') remain in window.BN (convert Sinhala script → Roman IAST automatically via roman() in app.js when lang === 'zh').
// Inline Pāḷi terms are kept in Roman Pāḷi (IAST); Theravāda Buddhist Simplified Chinese style throughout.
// UI labels for pageBN in site/app.js:
//   'Introduction' -> '引言'
//   'Source' -> '出处'
//   'Samantapāsādikā Pāḷi text' -> 'Samantapāsādikā 巴利原文'
//   'Samantapāsādikā Commentary · Bāhiranidānakathā' -> '《一切善见律注》（Samantapāsādikā）· Bāhiranidānakathā'
window.BN_ZH = {
  "title": "外因缘（Bāhira Nidāna）",
  "intro": {
    "b": "由于《一切善见律注》（Samantapāsādikā）开篇说道：“我将解释 Vinaya（律）”，因此注疏家首先确立此处 Vinaya 的含义：**此处的 Vinaya 指整部 Vinaya Piṭaka（律藏）。** 在详细解说之前，他先列出一份 **mātikā**（纲目），提出六个应当回答的问题。\n\n1. **由谁所说？**（**vuttaṃ yena**）—— Vinaya Piṭaka 的开篇之语“**tena samayena buddho bhagavā verañjāyaṃ viharati…**”（“尔时，佛陀世尊住在 Verañjā……”），并非佛陀亲口所说，而是由 **Upāli 尊者**所说。\n2. **何时所说？**（**yadā**）—— 在**第一次大结集**（**saṅgīti**）之时。\n3. **为何而说？**（**yasmā**）—— 因为在结集会上，**Mahākassapa 尊者询问其因缘**（**nidāna**），Upāli 尊者便从头开始解说这一因缘。\n4. **由谁受持？**（**dhāritaṃ yena**）—— 最初，Upāli 尊者在佛陀面前亲自受持。佛陀在世时，许多数以千计的比丘——其中包括具足六通（**chaḷabhiññā**）者——向 Upāli 尊者学习并受持之。佛陀般涅槃（**parinibbāna**）后，以 Mahākassapa 尊者为首的结集长老们受持之。\n5. **由谁传承而来？**（**ābhataṃ**）—— 在印度（**Jambudīpa**），直至第三次结集为止，由始自 Upāli 尊者的师资传承（**ācariya** 传承）相传而来。其后，Mahinda 尊者等人将其传入此岛（斯里兰卡）。向他们学习的 Ariṭṭha 尊者等人，以及其后的弟子传承，一直将其传承至今。\n6. **安立于何处？**（**yattha patiṭṭhitaṃ**）—— 安立于那些能将 Vinaya 的巴利原文（**pāḷi**）与义理完整受持、如倒入宝石容器中的油般丝毫不漏漏失的人心中。（详情见 **5. Vinaya 传入兰卡** 一节之末尾。）"
  },
  "tabs": [
    {
      "t": "第一次结集",
      "st": "第一次结集",
      "ss": "第一次",
      "secs": [
        {
          "h": "结集的缘起",
          "b": "佛陀于 Vesak 月圆之日的黎明，在 Kusinārā 城 Malla 诸王的 Upavattana 娑罗林中，于双娑罗树之间般涅槃（**parinibbāna**）。在聚集于彼处的七十万比丘之中，僧团上座长老（**saṅghatthera**）是 **Mahākassapa 尊者**。\n\n佛陀般涅槃七日后，长老想起了晚年出家的比丘 **Subhadda** 所说的话：\n\n!! “诸友，莫悲伤，莫哭泣。我们终于彻底摆脱那位大沙门了。他总是叨扰我们说：‘这对你们是如法的，这对你们是不如法的。’如今我们可以想做什么就做什么，不想做的就不做。”\n\n于是长老如此思惟：\n\n1. 恶比丘可能会心想：“这是一个没有导师的教法（**sāsana**）”，进而纠集党羽，不久便令正法（**saddhamma**）隐没。\n2. 佛陀曾说：“Ānanda，我所宣说的法与我所制定的律，在我灭度之后，便是你们的导师。”只要法与律存续，**sāsana** 就并非没有导师。\n3. 因此，为了令 **sāsana** 长久住世，必须共同结集（**saṅgāyana**）法与律。\n\n长老也忆念起佛陀对他特别的慈爱与恩德：\n\n- 佛陀问：“Kassapa，你愿意穿我的粪扫衣（**paṃsukūla**）吗？”，并与他互换袈裟。\n- 佛陀以“我想住多久便进入并安住于初禅，Kassapa 也是如此”等语，宣称他在九次第定（**anupubbavihāra**）与六通（**abhiññā**）方面与自己平等。\n\n犹如国王将自己的甲胄与王权交付给能继承王室血脉的太子一样，佛陀心想：“这位长老将会延续正法的法脉”，因而给了我如此不共的恩德。“还有什么比这更能报答佛恩的呢？”如此思惟后，长老便勉励诸比丘共同结集法与律。"
        },
        {
          "h": "遴选五百阿罗汉",
          "b": "诸比丘说：“尊者，请长老亲自挑选比丘吧。”于是长老挑选了**四百九十九位**阿罗汉。他们通达整部 Tipiṭaka（三藏），证得无碍解（**paṭisambhidā**），其中多数曾被佛陀授为某一方面最胜第一（**etadagga**），并具足三明（**tevijjā**）等功德。\n\n他们为 **Ānanda 尊者**保留了一个座位。原因如下：\n\n1. 当时 Ānanda 尊者仍是**sekha**（有学，尚未证阿罗汉果），因此与他一同结集并不妥当。\n2. 然而，他亲自在佛陀面前所学的经（sutta）、应颂（geyya）等法，若没有他则无法结集。\n3. 为了避免有人批评说：“他是因为与 Ānanda 交好才挑选他的”，长老没有亲自挑选 Ānanda，而是留待诸比丘主动请求。\n\n诸比丘请求道：“Ānanda 尊者虽为 **sekha**，但他不会因欲、嗔、痴、怖而行偏邪（**agati**）。”于是长老也挑选了他。如此便凑足了**五百位**。"
        },
        {
          "h": "Rājagaha 与筹备工作",
          "b": "1. **选定地点：** 由于 Rājagaha 托钵饮食与住处皆十分充裕，他们选定了 Rājagaha。僧团通过**白二羯磨**（**ñattidutiya kamma**）作出决议：除参与结集的五百位比丘外，其余比丘不得在该地安居（**vassa**）。\n2. **行程：** 佛陀般涅槃后，举行葬仪庆典耗去七日，供养舍利又耗去七日，共过去了半个月。Mahākassapa 尊者率领一半比丘从一条路前往 Rājagaha，Anuruddha 尊者率领另一半比丘从另一条路前往。\n3. **Ānanda 尊者前往 Sāvatthī：** Ānanda 尊者携带着佛陀的钵与袈裟前往 Sāvatthī，清扫了香室（**gandhakuṭi**）。因身体虚弱，次日他服用了乳泻药。第三日，他向婆罗门青年 Subha 宣说了 **《Subha Sutta》**。将 Jetavana 修缮完毕后，他便前往 Rājagaha。\n4. **第一个月：** Rājagaha 周围的十八座大寺院全部遭到废弃。因为佛陀曾赞叹修缮破旧房舍之举，同时也为了避免外道（**titthiya**）的讥嫌，他们用第一个月修缮这些寺院。**Ajātasattu 王**为此提供了工匠。\n5. **结集堂：** Ajātasattu 王在 Vebhāra 山麓的 **Sattapaṇṇi 石窟**入口处建造了一座大厅。厅内为五百位比丘安设了五百个座位，南侧面向北方安设上座长老座（**therāsana**），中央面向东方安设法座（**dhammāsana**）。"
        },
        {
          "h": "Ānanda 尊者证得阿罗汉果",
          "b": "诸比丘之间有这样的议论：“此中有一位比丘带着臭味四处行走。”这是在暗指（尚未证阿罗汉果的）Ānanda 尊者。Ānanda 尊者由此生起紧迫感（**saṃvega**），那一夜大半时间都在经行，修习身至念（**kāyagatāsati**）。\n\n他忆念起佛陀的话：“Ānanda，你已造下福德，精进修习吧，你不久就会漏尽解脱（远离 **āsava**）。”他察觉精进过度令心掉举，便调和精进。随后，当他躺下准备歇息——双脚刚离地、头尚未触及枕头之际——证得了**阿罗汉果**。因此，他以**离于四威仪（iriyāpatha）而证阿罗汉果**的比丘闻名。\n\n结集当天，为了让人知道自己已证阿罗汉果，长老没入地中，在自己的座位上显现出来。（也有人说他是从空中飞来坐下的。）"
        },
        {
          "h": "Vinaya 结集",
          "b": "诸比丘商议道：“我们首先结集什么呢？”他们说：**“Vinaya 是佛陀 sāsana 的寿命；只要 Vinaya 存续，sāsana 便存续”**，于是决定首先结集 Vinaya。为此，他们推选了在通达律藏者（**vinayadhara**）中被授为第一的 **Upāli 尊者**。\n\n1. Mahākassapa 尊者获得僧团的同意（**sammuti**），由他亲自就 Vinaya 发问；Upāli 尊者也获得同意，由他亲自作答。\n2. Upāli 尊者手执象牙扇，升上法座就坐。\n3. Mahākassapa 尊者问道：“Upāli 贤友，第一条 **pārājika** 是在何处制定的？——在 Vesālī。因何人而制？——因 Sudinna Kalandaputta。因何事而制？——因行淫（**methunadhamma**）。”等等。\n4. 他如此就全部四条 **pārājika** 一一询问了**事缘（vatthu）、因缘（nidāna）、人物（puggala）、制定（paññatti）、随制（anupaññatti）、犯戒（āpatti）与无犯（anāpatti）**。\n5. Upāli 尊者每答一句，五百位比丘便一同诵念（**sajjhāyana**）。\n\n### 结集的顺序\n| 戒罪类别 | 比丘 Vibhaṅga | 比丘尼 Vibhaṅga |\n|---|---|---|\n| Pārājika | 4 | 8 |\n| Saṅghādisesa | 13 | 17 |\n| Aniyata | 2 | — |\n| Nissaggiya | 30 | 30 |\n| Pācittiya | 92 | 166 |\n| Pāṭidesanīya | 4 | 8 |\n| Sekhiya | 75 | 75 |\n| Adhikaraṇa-samatha | 7 | 7 |\n|  | **227** | **311** |\n\n此后，他们以同样的方式结集了《犍度》（Khandhaka）与《附随》（Parivāra）。这就是 **Vinaya Piṭaka**（律藏）。"
        },
        {
          "h": "法之结集",
          "b": "随后，他们推选 **Ānanda 尊者**结集法。由 Mahākassapa 尊者提问，Ānanda 尊者作答。\n\n1. **《Brahmajāla Sutta》（梵网经）：** 在何处宣说？——在 Rājagaha 与 Nāḷandā 之间的 Ambalaṭṭhikā 王家行馆。因何人而说？——因游行者（**paribbājaka**）Suppiya 与婆罗门青年 Brahmadatta。\n2. **《Sāmaññaphala Sutta》（沙门果经）：** 在何处？——在 Rājagaha 城 Jīvaka 的芒果园。向谁宣说？——向 Ajātasattu 王。\n3. 他以同样的方式询问了全部**五部 Nikāya**。\n\n!! Upāli 尊者回答了 Vinaya；Ānanda 尊者回答了 Dīgha、Majjhima、Saṃyutta、Aṅguttara 四部 Nikāya 以及其余的 Khuddaka Nikāya。它们就这样被结集了下来。\n\n如此结集的佛语（**buddhavacana**）是如何分类的，详见 **2. 佛语的分类** 一节。"
        },
        {
          "h": "结集的圆满",
          "b": "1. 结集历时**七个月**完成。\n2. 结集圆满之时，大地直至水际以种种方式震动，宛如欢欣赞叹：“Mahākassapa 尊者使十力者（**dasabala**）的 **sāsana** 得以住世**五千年**。”\n3. 因为由五百位比丘举行，此次结集被称为 **“Pañcasatā”**（五百结集）；因为全由长老举行，又被称为 **“Therikā”**（长老结集）。"
        },
        {
          "h": "印度受持 Vinaya 的师资传承",
          "b": "直至第三次结集为止，在印度（**Jambudīpa**）传承 Vinaya Piṭaka 的五位导师：\n\n1. **Upāli 尊者** —— 他在佛陀面前亲自学习 Vinaya，并将其安立于众多比丘心中。向他学习的凡夫（**puthujjana**）、须陀洹（**sotāpanna**）、斯陀含（**sakadāgāmī**）与阿那含（**anāgāmī**）不计其数；仅阿罗汉就有一千位。\n2. **Dāsaka 尊者** —— Upāli 尊者的共住弟子（**saddhivihārika**）。向他学习的阿罗汉也有一千位。\n3. **Soṇaka 尊者** —— Dāsaka 尊者的共住弟子。向他学习的阿罗汉也有一千位。\n4. **Siggava 尊者** —— Soṇaka 尊者的共住弟子。向他学习者数量庞大，无法以百千计算。\n5. **Moggaliputta Tissa 尊者** —— 他的威德在第三次结集时得以彰显。"
        }
      ]
    },
    {
      "t": "佛语的分类",
      "st": "佛语",
      "ss": "佛语",
      "secs": [
        {
          "h": "七种分类",
          "b": "在第一次结集时，阿罗汉们将全部佛语（**buddhavacana**）如此分类并结集：\n\n1. 就**味**（**rasa**）而言，为**一种**。\n2. 分为**法与律**，为**两种**。\n3. 分为**初、中、后**，为**三种**。\n4. 就 **Piṭaka**（藏）而言，为**三种**。\n5. 就 **Nikāya**（部）而言，为**五种**。\n6. 就 **aṅga**（支）而言，为**九种**。\n7. 就法蕴（**dhammakkhandha**）而言，为**八万四千**。\n\n除此之外，他们还确定并结集了许多其他分类，如摄颂（**uddāna**）、品（**vagga**）、略说（**peyyāla**）、集（**nipāta**——一集、二集等）、相应（**saṃyutta**）以及五十经编（**paṇṇāsaka**）。"
        },
        {
          "h": "一味，及法与律二分",
          "b": "### 1. 就味而言为一种\n从佛陀证得无上正等正觉（**anuttara sammāsambodhi**）之日起直至般涅槃，**四十五年间**他所说的一切——无论是教诫诸天、人类、龙、夜叉等，抑或独自省察（**paccavekkhana**）——皆只有一种味，即**解脱味**（**vimuttirasa**）。\n\n### 2. 法与律\n- **Vinaya（律）** —— 即 Vinaya Piṭaka（律藏）。\n- **Dhamma（法）** —— 其余的佛语。\n\n正是依据这一分类，他们才说：“诸友，让我们结集法与律”，以及“我将向 Upāli 询问律，向 Ānanda 询问法”。"
        },
        {
          "h": "初、中、后佛语",
          "b": "1. **最初佛语** —— 《法句经》（Dhammapada）中以“**Anekajātisaṃsāraṃ…**”开头的两首偈颂（“我轮回于多生生死中，寻找造屋者……造屋者，我已看见你……”）。\n   - 有人说最初佛语是《犍度》（Khandhaka）中的感兴偈（**udāna**）“**Yadā have pātubhavanti dhammā**”。但应当了解，那是佛陀证得一切智之后，在月圆次日（**pāṭipada**）以喜俱智省察缘起（**paṭiccasamuppāda**，条件之相）时所流露的 **udāna**。\n2. **最后佛语** —— 佛陀临般涅槃时所说：“诸比丘，现在我告诉你们：诸行（**saṅkhāra**）皆是坏灭之法。你们应当以不放逸（**appamāda**）完成（一切应作之事）。”\n3. **中间佛语** —— 介于这二者之间所说的一切。"
        },
        {
          "h": "三藏（Piṭaka）",
          "b": "### 三藏的内容\n1. **Vinaya Piṭaka（律藏）** —— 两部戒本（Pātimokkha）、两部律分别（Vibhaṅga）、二十二篇犍度（Khandhaka）以及十六品附随（Parivāra）。\n2. **Sutta Piṭaka（经藏）** —— 五部 Nikāya：\n   - Dīgha Nikāya：34 部经\n   - Majjhima Nikāya：152 部经\n   - Saṃyutta Nikāya：7,762 部经\n   - Aṅguttara Nikāya：9,557 部经\n   - Khuddaka Nikāya：十五部典籍——Khuddakapāṭha、Dhammapada、Udāna、Itivuttaka、Suttanipāta、Vimānavatthu、Petavatthu、Theragāthā、Therīgāthā、Jātaka、Niddesa、Paṭisambhidā、Apadāna、Buddhavaṃsa 与 Cariyāpiṭaka。\n3. **Abhidhamma Piṭaka（论藏）** —— 七部论典：Dhammasaṅgaṇī、Vibhaṅga、Dhātukathā、Puggalapaññatti、Kathāvatthu、Yamaka 与 Paṭṭhāna。\n\n### 名称的含义\n- **Vinaya** —— 因为具有种种（**vividha**）殊胜之理，并且能调伏（训练）身与语，故称 Vinaya。\n- **Sutta（经）** —— 因为阐明义理、善说、能生果报、如乳牛般倾注义理、善加护持、如木匠墨线般成为准绳，且如穿花之线般将义理系结不散，故称 sutta。\n- **Abhidhamma（论）** —— 因为包含具有增长、具相、可敬、分别与超胜之义的诸法（**dhamma**），故称 Abhidhamma。\n- **Piṭaka（藏）** —— 从教理学习（**pariyatti**）与容器（筐篮）两种意义，故称 piṭaka。"
        },
        {
          "h": "三藏的差别",
          "b": "### 教说、教诫与言论\n1. **Vinaya Piṭaka**\n   - 教说：**敕令教说**（因系有权下令者以命令方式宣说）\n   - 教诫：依过犯而教诫（**yathāparādha**）\n   - 言论：关于律仪与非律仪之论\n2. **Sutta Piṭaka**\n   - 教说：**世俗谛教说**（**vohāra**）\n   - 教诫：随顺有情意乐（**yathānuloma**）而教诫\n   - 言论：解开邪见之论\n3. **Abhidhamma Piṭaka**\n   - 教说：**胜义谛教说**（**paramattha**）\n   - 教诫：依诸法自性（**yathādhamma**）而教诫\n   - 言论：剖析名色（**nāma-rūpa**）之论\n\n### 学处与断除\n1. **Vinaya** —— **增上戒学**（**adhisīla**）；断除表现为违犯（**vītikkama**）的烦恼。断除恶行（**duccarita**）烦恼。此为彼分断（**tadaṅga pahāna**）。\n2. **Sutta** —— **增上心学**（**adhicitta**）；断除缠缚并压伏心智的烦恼（**pariyuṭṭhāna**）。断除渴爱杂染（**taṇhā saṃkilesa**）。此为镇伏断（**vikkhambhana pahāna**）。\n3. **Abhidhamma** —— **增上慧学**（**adhipaññā**）；断除随眠烦恼（**anusaya**）。断除邪见杂染（**diṭṭhi saṃkilesa**）。此为**正断**（断根断，**samuccheda pahāna**）。\n\n### 四种甚深\n三藏皆在四个方面甚深：**法**（**Dhamma**，原文／因）、**义**（**attha**，意义／果）、**教说**（**desanā**）与**通达**（**paṭivedha**，证悟）。如同大海之于野兔，少智者无法测其底。"
        },
        {
          "h": "三种学习及其果报",
          "b": "### 三种教理学习（**pariyatti**）\n1. **如抓水蛇般学习**（**alagaddūpama pariyatti**）—— 为挑剔他人过失等而错误地学习。如同抓蛇尾巴，反令抓者受害。\n2. **为出离而学习**（**nissaraṇa pariyatti**）—— 圆满戒（**sīla**）等之后，为解脱痛苦而妥善学习。\n3. **如库藏官般学习**（**bhaṇḍāgārika pariyatti**）—— 应作已作的阿罗汉为守护佛陀法脉而学习；犹如库藏管理员一般。\n\n### 如理修行所得之利益\n1. **Vinaya** —— 依戒圆满而证得**三明**（**tevijjā**）。\n2. **Sutta** —— 依定（**samādhi**）圆满而证得**六通**（**abhiññā**）。\n3. **Abhidhamma** —— 依慧（**paññā**）圆满而证得**四无碍解**（**paṭisambhidā**）。\n\n### 错误修行所致之过患\n1. **Vinaya** —— 认为触碰有执取之物（**upādinna**，如女人身体）也如同触碰获许之柔软衣物般无罪，遂成为**破戒者**（**dussīla**）。\n2. **Sutta** —— 错解经义，遂堕入**邪见**（**micchādiṭṭhi**）。\n3. **Abhidhamma** —— 思惟不应思惟之事，遂导致**心智失常**。"
        },
        {
          "h": "五部 Nikāya",
          "b": "1. **Dīgha Nikāya** —— 以《Brahmajāla Sutta》为首的 34 部较长经典，分为三品（**vagga**）。\n2. **Majjhima Nikāya** —— 以《Mūlapariyāya Sutta》为首的 152 部中等长度经典，分为十五品。\n3. **Saṃyutta Nikāya** —— 以《Oghataraṇa Sutta》为首的 7,762 部经。\n4. **Aṅguttara Nikāya** —— 以《Cittapariyādāna Sutta》为首的 9,557 部经。\n5. **Khuddaka Nikāya** —— 四部 Nikāya 以外的所有佛语，包括整部 Vinaya Piṭaka、Abhidhamma Piṭaka 以及以《Khuddakapāṭha》为首的十五部典籍。\n\n!! “Nikāya”意为“聚集”或“住处”。正如一群有情称为有情部（**sattanikāya**），一群经典便称为 Nikāya。"
        },
        {
          "h": "九分教（aṅga）",
          "b": "1. **Sutta（经）** —— 两部律分别（**ubhato vibhaṅga**）、《Niddesa》、《Khandhaka》、《Parivāra》、《Suttanipāta》中的《Maṅgala》、《Ratana》、《Nālaka》、《Tuvaṭaka》诸经，以及其他名为“sutta”的佛语。\n2. **Geyya（应颂）** —— 所有带有偈颂的经典；尤其是《Saṃyutta Nikāya》中的《Sagāthaka Vagga》（有偈品）。\n3. **Veyyākaraṇa（记说）** —— 整部 Abhidhamma Piṭaka、无偈颂之经，以及不属于其余八分教的佛语。\n4. **Gāthā（偈颂）** —— 《Dhammapada》、《Theragāthā》、《Therīgāthā》，以及《Suttanipāta》中不称作“sutta”的纯偈颂。\n5. **Udāna（自说／感兴语）** —— 由喜俱智所流露、带有偈颂的 82 部经。\n6. **Itivuttaka（如是语）** —— 以“**Vuttañhetaṃ bhagavatā**”（“此乃世尊所说”）开头的 110 部经。\n7. **Jātaka（本生）** —— 以《Apaṇṇaka Jātaka》为首的 550 则本生故事。\n8. **Abbhutadhamma（未曾有法）** —— 讲述希有功德的经典，例如“诸比丘，Ānanda 身上有这四种希有未曾有之法”。\n9. **Vedalla（毗陀罗／问答）** —— 如《Cūḷavedalla》、《Mahāvedalla》、《Sammādiṭṭhi》、《Sakkapañha》、《Saṅkhārabhājaniya》、《Mahāpuṇṇama》等问答经，提问者每听一答便获得智慧与法喜。"
        },
        {
          "h": "八万四千法蕴",
          "b": "Ānanda 尊者曾说：\n\n!! “我从佛陀处受持八万二千法蕴（**dhammakkhandha**），从诸比丘处受持二千法蕴。保存于我心中的法蕴共有八万四千。”\n\n### 计算方法\n1. **在经中** —— 含有一个连结（**anusandhi**，一个主题要点）的经为一法蕴。有多个连结的经，有多少连结就算多少法蕴。\n2. **在偈颂中** —— 一问算一法蕴，一答算一法蕴。\n3. **在 Abhidhamma 中** —— 每一则三法（**tika**）或二法（**duka**）的分别，以及每一则心路／心识序列（**cittavāra**）的分别，各为一法蕴。\n4. **在 Vinaya 中** —— 事缘（**vatthu**）、纲目（**mātikā**）、词义分别（**padabhājanīya**）、中间罪（**antarāpatti**）、犯戒（**āpatti**）、无犯（**anāpatti**）与三法段（**tikapariccheda**）各部分，各为一法蕴。"
        }
      ]
    },
    {
      "t": "第二次结集",
      "st": "第二次结集",
      "ss": "第二次",
      "secs": [
        {
          "h": "Vajjiputtaka 比丘的十事",
          "b": "佛陀般涅槃**一百年**后，Vesālī 的 **Vajjiputtaka** 比丘宣称有十件事“如法（**kappa**）”。当时 Susunāga 王之子 **Kālāsoka 王**站在他们一边。\n\n1. 角盐净（**siṅgiloṇa kappa**）—— 将盐保存在角器中（用于无盐之食）。\n2. 二指净（**dvaṅgula kappa**）—— 太阳过中天二指影幅之后仍继续进食。\n3. 村间净（**gāmantara kappa**）—— 吃完一餐后，去另一村庄再次进食。\n4. 住处净（**āvāsa kappa**）—— 在同一界（**sīmā**）内的数处住处分别举行 **uposatha**。\n5. 随喜净（**anumati kappa**）—— 僧数未满即行羯磨（**kamma**），事后再求同意。\n6. 所习净（**āciṇṇa kappa**）—— 将自己的和尚（**upajjhāya**）或阿阇梨（**ācariya**）所惯行之事视为如法。\n7. 不搅乳净（**amathita kappa**）—— 吃完一餐后，饮用已非鲜奶但尚未成凝乳的乳汁。\n8. 饮用未发酵酒（**jaḷogi pāna**）—— 饮用未发酵（尚未酿成酒）的棕榈汁。\n9. 无缘坐具（**adasaka nisīdana**）—— 没有镶边的坐具。\n10. 金银（**jātarūpa-rajata**）—— 接受金与银。"
        },
        {
          "h": "Yasa 尊者的反对与裁决",
          "b": "1. **Yasa Kākaṇḍakaputta 尊者**在 Vajji 国游行时听到此事，心想：“听闻十力者的 **sāsana** 遭此劫难而保持沉默，于我不妥；我将折服非法人（**adhammavādī**）而彰显正法”，于是前往 Vesālī 大林（**Mahāvana**）的重阁讲堂（Kūṭāgāra 讲堂）。\n2. 在 **uposatha** 日，Vajjiputtaka 比丘将一只青铜钵装满水放在僧团中央，对前来的优婆塞（**upāsaka**）说：“诸友，请布施僧团 kahāpaṇa、半 kahāpaṇa、pāda 与 māsaka；僧团需要这些来置办资具。”（此后详情见《Cūḷavagga》的《Sattasatika Khandhaka》。）\n3. 在 Yasa 尊者的努力下，聚集了**一百二十万**比丘。\n4. 在大众之中，**Revata 尊者**就 Vinaya 发问，**Sabbakāmī 尊者**作答。他们裁定十事（不如法），平息了这一争讼（**adhikaraṇa**）。"
        },
        {
          "h": "七百阿罗汉结集",
          "b": "1. 此后，诸长老挑选了**七百位**通达 Tipiṭaka、证得无碍解（**paṭisambhidā**）的比丘，聚集于 Vesālī 的 **Vālikārāma**。\n2. 如同 Mahākassapa 尊者所行一样，他们净化了 **sāsana** 中的一切污垢，按 Piṭaka、Nikāya、aṅga 与法蕴重新结集了法与律。\n3. 此次结集历时**八个月**完成。\n4. 因为由七百位举行，故称 **“Sattasatikā”**（七百结集）；因为是在第一次之后举行，故称 **“Dutiyā”**（第二次结集）。\n\n### 主持结集的主要长老\n- **Ānanda 尊者的共住弟子（saddhivihārika）：** Sabbakāmī、Sāḷha、Revata、Khujjasobhita、Yasa、Sāṇasambhūta。\n- **Anuruddha 尊者的共住弟子：** Sumana、Vāsabhagāmī。\n\n他们全都是曾亲见如来、已舍重担、应作已作的阿罗汉。"
        },
        {
          "h": "预见未来的诸长老",
          "b": "结集结束后，诸长老观察道：“未来 **sāsana** 还会遭遇类似的危难吗？”于是他们看到了以下情形：\n\n1. 此后**一百一十八年**，Pāṭaliputta 将出现 **Dhammāsoka 王**。他会对佛陀的 **sāsana** 生起信心，并给予丰厚的供养与礼遇。\n2. 贪求利养与恭敬的外道（**titthiya**）将混入 **sāsana** 出家并宣扬各自邪见，从而给 **sāsana** 带来巨大的污点。\n3. 长老们知道届时自己已不在人世，便寻找能够平息此事之人。他们遍观人间与欲界（**kāmāvacara**）诸天，未见合适人选。随后看到 **Tissa 大梵天**——他在梵天界的寿命将尽，又未修习往生更高梵天界的道。\n4. 诸长老前往梵天界请求道：“请允诺生到人间，复兴十力者的 **sāsana**。”大梵天欢喜地应允了。\n5. 当时 **Siggava 尊者**与 **Caṇḍavajji 尊者**是通达 Tipiṭaka 的年轻阿罗汉比丘，但未参与平息此次争讼。诸长老给二人施加了如下**罚责**：“Tissa 梵天将在婆罗门 Moggali 家投胎。你们二人中，一人须为他剃度出家，另一人须教导他佛语。”\n\n此后，Sabbakāmī 等诸长老安住直至寿尽，如大火聚般光耀照人，而后般涅槃（**parinibbāna**）。"
        }
      ]
    },
    {
      "t": "第三次结集",
      "st": "第三次结集",
      "ss": "第三次",
      "secs": [
        {
          "h": "Moggaliputta Tissa 尊者",
          "b": "1. Tissa 大梵天投胎于**婆罗门 Moggali** 家。自那以后，Siggava 尊者连续七年去那户人家托钵，却连一天也没有得到一勺米粥或一勺米饭。七年后的一天，他只听到了一句：“尊者，请往前走吧。”\n2. 婆罗门在路上问道：“您从我家得到什么了吗？”长老说：“得到了。”次日婆罗门问：“您不是说了妄语吗？”长老答道：“七年来我们连‘请往前走吧’这句话都不曾得到，昨天得到了；我说的正是那句问候。”婆罗门生起信心，从此每日布施饮食。\n3. **婆罗门青年 Tissa** 十六岁时便通达三吠陀。长老坐在他的椅子上，解答了他关于吠陀的问题，然后从《Citta Yamaka》（心双论）中向他提了一个问题。青年无法回答，便问：“这是什么？”长老说：“这是佛陀的圣咒（**buddhamanta**）；只有出家之人才能得授。”\n4. 青年遂出家，修习三十二身分业处（**dvattiṃsākāra kammaṭṭhāna**），不久便证得**须陀洹果**（**sotāpanna**）。此后 Siggava 尊者将这位沙弥（**sāmaṇera**）送往 **Caṇḍavajji 尊者**处学习佛语。\n5. 他在沙弥时期便通达了除 Vinaya 以外的全部佛语。受具足戒（**upasampadā**）后，便通达整部 Tipiṭaka。后来修习观禅（**vipassanā**），证得具足无碍解（**paṭisambhidā**）的**阿罗汉果**，并向众人宣说佛法。"
        },
        {
          "h": "Dhammāsoka 王",
          "b": "1. Bindusāra 王有一百零一个儿子。**Asoka** 除同母弟 **Tissa 王子**外，杀害了其余所有兄弟。他在未行灌顶的情况下统治了四年，于佛陀般涅槃**218 年**后，受灌顶成为全印度（**Jambudīpa**）之王。\n2. 依其福德，诸天每日从 Anotatta 湖取来十六罐水（八罐供僧团，二罐供六十位通达 Tipiṭaka 的比丘，二罐供 Asandhimittā 王后，四罐自用）。此外还有龙藤齿木、诃子、芒果，以及来自 Chaddanta 湖的衣物与香料等。\n3. 他请曾见过四位佛陀的**龙王 Kāḷa** 化现佛像，连续七日瞻仰，行**眼供养**。\n4. 最初三年，他仿效其父每日布施婆罗门、游行者（**paribbājaka**）等六万外道（**titthiya**）。见他们行为放逸无律仪，便对他们生起厌离。"
        },
        {
          "h": "Nigrodha 沙弥",
          "b": "1. **Nigrodha 沙弥**是 Bindusāra 长子 **Sumana 王子**之子。Asoka 杀害 Sumana 王子时，怀有身孕的 Sumanā 王妃逃走，住在贱民村一棵榕树（**nigrodha**）树神所赐的棚舍中。在那里生下的儿子便取名 Nigrodha。\n2. 他七岁时在 Mahāvaruṇa 尊者座下出家，**剃刀触及头皮的刹那便证得阿罗汉果**。\n3. Asoka 王从窗口看见他威仪寂静地行走，便对他生起信心。（前生这位沙弥是一名商人，是国王的兄长。）\n4. 沙弥为国王宣说**《不放逸品》**（**Appamāda Vagga**）：“不放逸是不死之道，放逸是死亡之道……”\n5. 国王十分欢喜，供养他一餐。次日供养三十位比丘，随后逐步增至每日供养**六万位比丘**，并停止对外道的布施。沙弥令国王安立于三皈依（**tisaraṇa**）与五戒（**pañcasīla**）之中。"
        },
        {
          "h": "八万四千寺院与 sāsana 的继承人",
          "b": "1. 国王问：“佛法共有多少？”听闻“有八万四千法蕴（**dhammakkhandha**）”后，便斥资九亿六千万（96 **koṭi**），为每一法蕴建造一座寺院，共在**八万四千座城镇建了八万四千座寺院**。在 Indagutta 尊者的督导下，历时三年建成。他还在 Pāṭaliputta 建造了 **Asokārāma**。\n2. 在献寺庆典上，聚集了八亿（80 **koṭi**）比丘与九百六十万比丘尼。由于阿罗汉们示现了**开显世界**（**lokavivaraṇa**）的神变，国王得以亲见全印度及全部八万四千座寺院。\n3. 国王问：“谁作了最大的布施？”Moggaliputta Tissa 尊者说：“即使佛陀在世时，也没有像您这样的资具布施者。”\n4. 当国王问“我是 **sāsana** 的**继承人**（**dāyāda**）吗？”，长老回答道：\n\n!! “大王，单凭这些还不能成为继承人。即使有人布施从大地堆至梵天界的资具，也只是资具布施者或侍奉者而已。无论贫富，唯有让自己的亲生儿子出家之人，才是 sāsana 的继承人。”\n\n5. 国王问站在身旁的 **Mahinda 王子**：“儿啊，你能出家吗？”自从（副王）Tissa 王子出家以来，Mahinda 王子一直心愿出家，于是欣然应允。国王的女儿 **Saṅghamittā** 也表示同意。"
        },
        {
          "h": "Mahinda 与 Saṅghamittā 出家",
          "b": "1. **Mahinda 王子**（年满二十岁）：\n   - 和尚（**upajjhāya**）：Moggaliputta Tissa 尊者\n   - 出家阿阇梨（**pabbajjā** 阿阇梨）：Mahādeva 尊者\n   - 受戒阿阇梨（**upasampadā** 阿阇梨）：Majjhantika 尊者\n   - 就在受具足戒的界场（**sīmā maṇḍala**）中，他证得了具足无碍解的**阿罗汉果**。\n2. **Saṅghamittā 公主**（十八岁）：\n   - 阿阇梨：Āyupālī 比丘尼尊者\n   - 和尚：Dhammapālī 比丘尼尊者\n   - 出家后立即在同一界场中令她安立于学处（**sikkhā**）。\n3. 当时国王灌顶已满六年。\n4. 三年之内，Mahinda 尊者便学完了传至第二次结集的整部 Tipiṭaka 及其注疏（**aṭṭhakathā**，即上座部 Theravāda），并成为其和尚座下一千位弟子的领袖。"
        },
        {
          "h": "外道混入 sāsana",
          "b": "1. 国王即位第八年，**Kontaputta Tissa 尊者**为治病托钵求药，却连一把酥油也未求得，于是般涅槃。国王便在四座城门建造池塘，盛满药物。他每日所得的五十万 kahāpaṇa 分配如下：\n   - 十万供养 Nigrodha 尊者\n   - 十万用于塔庙（**cetiya**）供养\n   - 十万供养法（用于博学通法比丘的资具）\n   - 十万供养僧团\n   - 十万用于四城门医药\n2. 失去利养与恭敬的外道（**titthiya**）纷纷混入 **sāsana** 出家，宣扬各自邪见说：“这是法，这是律。”未能获准出家者便自行剃发、披上染衣，在寺院中游走，甚至混入 **uposatha**、Pavāraṇā 等僧团羯磨。\n3. 诸比丘不愿与他们一同举行 **uposatha**。Moggaliputta Tissa 尊者将随众托付给 Mahinda 尊者，前往 **Ahogaṅgā 山**。\n4. 外道通过拜火、修五热炙身（**pañcātapa**）、随日旋转等行为玷污了 **sāsana**。Asokārāma 的 **uposatha 中断了七年。**"
        },
        {
          "h": "大臣的误会",
          "b": "1. 国王派遣一名大臣说：“去寺院平息争讼，令他们举行 **uposatha**。”\n2. 该大臣询问其他大臣时，他们误解道：“如同平定边境叛乱者会斩杀叛徒一样，国王是想杀掉不举行 **uposatha** 的人。”\n3. 当诸比丘说“我们不与外道共行 **uposatha**”时，那大臣便从上座长老座（**therāsana**）开始用剑斩首。\n4. **Tissa 尊者**（国王的同母弟，前副王）见状，心想：“国王绝不会派人杀害长老，这是大臣的误解”，便坐在大臣身旁的座位上。大臣认出了长老，不敢下手，连忙回报国王。\n\n### Tissa 王子出家的经过\n- 他外出狩猎时见鹿群嬉戏，心想：“连吃草的鹿都如此嬉戏，在王宫享用美食的沙门（**samaṇa**）怎会不嬉戏呢？”\n- 国王威胁他说：“你当七天国王，七天后便处死你。”他在死亡恐惧下不沐浴、不饮食、不睡觉，日渐消瘦。国王便说：“你明知七天后将死便不再嬉戏，那么在每一呼一吸间都观照死亡的比丘，又怎会嬉戏呢？”他闻言对 **sāsana** 生起了信心。\n- 后来他看见 **Yonaka Mahādhammarakkhita 尊者**有大象以娑罗树枝为他扇风，又见长老腾空而行、站在 Asokārāma 池水表面示现沐浴神变。国王即位第四年，他率十万随众出家。Saṅghamittā 之夫 **Aggibrahmā 王子**也一同出家。"
        },
        {
          "h": "罪归于谁？—— 迎请 Moggaliputta Tissa 尊者",
          "b": "1. 听闻消息后，国王身体生起灼热感。他前往寺院问道：“这恶业归于谁？”有的长老说：“归于您”；有的说：“归于你们双方”；有的说：“若您并无杀害比丘之意，则您没有恶业。”国王疑惑未除，问道：“有人能断除此疑并复兴 **sāsana** 吗？”众人答：“Moggaliputta Tissa 尊者。”\n2. 国王两次派遣说法师与大臣，各率随众千人传话：“国王迎请您。”长老都没有来。\n3. 当他们传话：“尊者，**sāsana** 正在沉没，请助我们复兴 **sāsana**”时，长老说道：“我从一开始便是为了复兴 **sāsana** 而出家，如今时机已到。”便拿起皮坐垫起身。他们将船只连成一排，在河两岸部署卫士，迎回长老。\n4. 当晚国王梦见一头白象走来，抚摸他的头并握住他的右手。解梦者说：“一位沙门龙象（**samaṇa nāga**）将握住您的右手。”\n5. 国王走入河中，站在及膝的水里向长老伸出手。长老将他当作“我的弟子”，用右手握住了他的手。（原有规矩：握国王手者须斩首，但国王制止了持剑卫士。）\n6. 为探知长老的德能，国王请求示现**令局部大地震动**的神变。在方圆一由旬（yojana）的界线四方，将战车、马匹、人与水罐各半置于界线上，结果只有界线之内的部分发生震动。\n\n### 长老的回答\n!! “大王，您有杀害比丘的念头吗？”——“没有，尊者。”——“那么，您没有恶业。”\n\n长老以经典“诸比丘，我说思（**cetanā**）即是业；有思之后，方以身、语、意造业”以及 **《Tittira 本生》** 来解释此事：“若心未受染污，因他人而起的业不会黏附于己。”"
        },
        {
          "h": "净化 sāsana 与第三次结集",
          "b": "1. 长老在御苑停留七日，向国王教授（**佛陀的**）教义。\n2. 第七日，国王召集 Asokārāma 的全体比丘，坐在帷幕后，将持相同见解者分成小组依次唤来，问道：**“正等正觉者宣说何种教义？”**\n3. 凡宣称常见、一分常见、世界有边无边、诡辩不定、无因生、有想、无想、非想非非想、断见、现法涅槃等见解者——国王知道“这些不是比丘，而是外道”——遂赐给白衣令其还俗，共**六万人**。\n4. 其余比丘回答：**“大王，佛陀是分别说者（vibhajjavādī）。”** 长老对此予以确认。国王说：“如今 **sāsana** 已清净，请僧团举行 **uposatha**。”并派兵护卫后回城。\n5. 和合的僧团举行了 **uposatha**，在场比丘共有**六百万**。\n6. 在该集会上，Moggaliputta Tissa 尊者宣说了 **《论事》（Kathāvatthu）**，破斥诸外道邪见。\n7. 他挑选了**一千位**通达 Tipiṭaka、证得无碍解并具足三明等功德的比丘，如同 Mahākassapa 尊者与 Yasa 尊者所行一样，结集法与律。历时**九个月**完成，大地震动。\n8. 因为由一千位比丘举行，故称 **“Sahassikā”**（千人结集）；承接前两次，故称 **“Tatiyā”**（第三次结集）。"
        },
        {
          "h": "九路弘法使团",
          "b": "结集结束后，Moggaliputta Tissa 尊者思惟：“未来 **sāsana** 将在何处稳固安立呢？”观察到是在**边地**（**paccantima desa**），便将各位比丘派往各地。因为在边地五人僧团即足以授具足戒，所以他们皆**五人一组**出发。\n\n1. **Majjhantika 尊者 → Kasmīra-Gandhāra**\n   - 曾在收获时节降下冰雹、将庄稼冲入大海的 **Aravāḷa 龙王**企图吓唬长老，长老以神通（**iddhi**）一一化解并调伏了他。\n   - 龙王与八万四千条龙安立于三皈依与五戒之中。Paṇḍaka 夜叉及其妻子与五百个儿子皆证须陀洹果。\n   - 他向当地居民宣说 **《Āsīvisopama Sutta》**。**八万人**悟法，**十万名**善男子出家。\n2. **Mahādeva 尊者 → Mahisaka Maṇḍala**\n   - 宣说 **《Devadūta Sutta》**。**四万人**生法眼，**四万人**出家。\n3. **Rakkhita 尊者 → Vanavāsī**\n   - 站立于虚空宣说 **《Anamatagga Suttas》**。**六万人**悟法，**七万人**出家，建立**五百座寺院**。\n4. **Yonaka Dhammarakkhita 尊者 → Aparantaka**\n   - 宣说 **《Aggikkhandhopama Sutta》**，令**七万人**饮得甘露（**amata**）。仅刹帝利（**khattiya**）族中便有一千名男子、逾六千名女子出家。\n5. **Mahādhammarakkhita 尊者 → Mahāraṭṭha**\n   - 宣说 **《Mahānāradakassapa 本生》**。**八万四千人**安立于道果（**magga-phala**），**一万三千人**出家。\n6. **Mahārakkhita 尊者 → Yonaka 国**\n   - 宣说 **《Kāḷakārāma Sutta》**。**十七万人**证得道果，**一万人**出家。\n7. **Majjhima 尊者 → 喜马拉雅地区**（与 Kassapagotta、Āḷakadeva、Dundubhissara、Mahādeva 尊者同行）\n   - 宣说 **《Dhammacakkappavattana Sutta》**（转法轮经）。**八亿（80 koṭi）**证得道果。五位长老令五国生起信心，每位座下各有十万人出家。\n8. **Soṇa 与 Uttara 尊者 → Suvaṇṇabhūmi**\n   - 当地有一**女罗刹**（**rakkhasī**）专门吞食王宫出生的婴儿。两位长老化现出比罗刹大一倍的身形，将他们驱逐，并为该岛设下结界护佑。\n   - 他们宣说 **《Brahmajāla Sutta》**。**六万人**悟法，三千五百名善男子与一千五百名善女子出家。从此王宫出生的孩子都取名为 **Soṇuttara**。\n9. **Mahinda 尊者 → Tambapaṇṇi 岛（斯里兰卡）**\n   - 与 Iṭṭhiya、Uttiya、Sambala、Bhaddasāla 尊者同行。（详情见 **5. Vinaya 传入兰卡** 一节。）"
        }
      ]
    },
    {
      "t": "Vinaya 传入兰卡",
      "st": "传入兰卡",
      "ss": "兰卡",
      "secs": [
        {
          "h": "Mahinda 尊者抵达兰卡",
          "b": "1. 当和尚与僧团请求他前往时，Mahinda 尊者思惟：“如今是前往兰卡的时候吗？”由于 **Muṭasiva 王**已年迈，他观察到：“时机尚未成熟；等其子 **Devānampiyatissa** 即位为王后，便可复兴 **sāsana**。”\n2. 在此期间，为了探望亲属，他与 Iṭṭhiya、Uttiya、Sambala、Bhaddasāla 尊者，以及 Saṅghamittā 之子 **Sumana 沙弥**和 **Bhaṇḍuka 优婆塞**一起，在 Dakkhiṇāgiri 地区游行了六个月，来到母亲所居的 **Vedisa 城**。\n   - （Asoka 尚为王子时，前往 Ujjenī 途中迎娶了 Vedisa 长者（**seṭṭhi**）之女。她在 Ujjenī 生下 Mahinda 王子。王子十四岁时，Asoka 王受灌顶即位。）\n3. 母亲王后延请长老前往她所建造的 **Vedisagiri 大寺**安住。\n4. 他在那里多住了一个月，直到 Devānampiyatissa 王接受了 Asoka 王送来的灌顶礼仪、听闻三宝功德，并登上 Missaka 山参加庆典。\n5. 在 **Poson（Jeṭṭhamūla）月圆之日**，帝释天（Sakka）说：“Muṭasiva 王已去世，如今 Devānampiyatissa 正在执政。佛陀曾授记名为 Mahinda 的比丘将令 Tambapaṇṇi 岛生起信心；我也会前来相助。”于是七位尊者腾空而起，降落于 Anurādhapura 东面 **Missaka 山**（今 Cetiyapabbata）的 Sīlakūṭa 峰顶。\n\n### 抵达时间\n- 时值佛陀般涅槃后第 **236 年**。\n- 佛陀在 Ajātasattu 王第八年般涅槃。同年，**Vijaya 王子**来到此岛并开始人类聚居。\n- 其后 Paṇḍuvāsudeva、Abhaya、Paṇḍukābhaya 与 Muṭasiva 诸王先后统治此岛。在 Asoka 王第十七年，Muṭasiva 去世，Devānampiyatissa 即位为王。\n- 在 Asoka 王灌顶即位后第**十八年**，Mahinda 尊者安立于此岛。"
        },
        {
          "h": "会见 Devānampiyatissa 王",
          "b": "1. 那一天正是兰卡的 **Jeṭṭhamūla 节庆**。国王率四万随众前往 Missaka 山猎鹿。\n2. 一位山神化作红鹿，将国王引至长老面前。长老作决意（adhiṭṭhāna）只让国王看见自己一人，便呼唤道：**“Tissa，Tissa，过来吧。”**\n3. 国王心想：“在这座岛上没人敢直呼我的名字；这是谁呢？”于是长老说道：\n\n!! “大王，我们是沙门（samaṇa），是法王的弟子。仅出于对您的怜悯，我们从印度来到这里。”\n\n4. **Devānampiyatissa 王与 Asoka 王**是素未谋面的挚友。依 Devānampiyatissa 的福德，Chāta 山脚的竹丛中生出了三根竹杖——**藤杖、花杖与鸟杖**，海中又浮出八颗珍珠。他将这些作为礼物送给了 Asoka 王。\n5. Asoka 王回赠了五件王权仪仗——宝盖、拂尘、宝剑、王冠与宝履，以及许多灌顶所需之物。除此之外，他还送来这份**法之礼物**：“我已皈依佛、法、僧，并自称为释迦子 **sāsana** 中的优婆塞。您也当对这无上三宝生起净信，以信心皈依。”\n6. 国王以 Asoka 王所赠之物（于 Vesak 月圆日）受灌顶已满一月。听闻长老之语，国王心想“圣者降临了”，便放下武器坐在一旁。\n\n### 考验国王的智慧\n- “这是什么树？”——“芒果树。”——“除了这棵芒果树，还有别的芒果树吗？”——“有很多。”——“除了这棵芒果树和那些芒果树，还有别的树吗？”——“有；但那些不是芒果树。”——“除了别的芒果树和非芒果树，还有另一棵树吗？”——“就是这棵芒果树。”\n- “你有亲属吗？”——“有很多。”——“除了他们，还有非亲属的人吗？”——“比亲属还多。”——“除了你的亲属和非亲属，还有别人吗？”——“就是我自己。”\n\n长老得知国王智慧敏锐，便宣说了 **《Cūḷahatthipadopama Sutta》（小象迹喻经）**。说法结束时，国王与**四万**随众一同安立于三皈依之中。"
        },
        {
          "h": "在 Anurādhapura 的法谈",
          "b": "1. **Sumana 沙弥**进入第四禅那（**jhāna**），三次高声宣告听法时刻，声音传遍整个兰卡，上达梵天界。长老向聚集而来的诸天宣说 **《Samacitta Sutta》**。无数天神悟法。\n2. 次日国王派来马车。长老未乘马车，而是从空中飞往并降落于 Anurādhapura 东面。（在彼处建造的塔庙即 **Paṭhamaka Cetiya**。）\n3. 得知长老不坐高座，国王便在地上铺设座垫。占相师见状说：“他们已占据了大地，将成为此岛之主。”\n4. **在王宫中：** 供斋后，长老向以 Anulā 王后为首的五百名女子宣说 **《Petavatthu》、《Vimānavatthu》与《Sacca Saṃyutta》**。五百人全部证得**须陀洹果**。\n5. **在象厩中：** 宣说 **《Devadūta Sutta》** —— **一千人**证得须陀洹果。\n6. **在 Nandana 林苑中：** 宣说 **《Āsīvisopama Sutta》** —— 又有**一千人**证得须陀洹果。仅在第二日，便有**两千五百人**悟法。\n7. 国王将父亲的 **Mahāmeghavana 御苑**供养作住处。次日问道：“对于比丘僧团而言，园林寺院（**ārāma**）是否如法？”听闻“诸比丘，我允许园林寺院”之语后，便手持金水瓶将水倒在长老手中，**正式供养了 Mahāmeghavana。** 此时大地震动。长老说：“**sāsana** 将在此岛安立，这里将是第一处寺院用地；这就是预兆。”\n8. 他在 Nandana 林苑连续七日宣说 **《Anamatagga》**、**《Aggikkhandhopama》** 等经。**八千五百人**悟法。由于此处是 **sāsana** 光明升起之地，Nandana 林苑得名 **“Jotivana”**（光明林）。第七日，他在王宫宣说 **《Appamāda Sutta》** 后前往 Cetiyagiri。\n\n### 第一个雨季安居\n- 国王担心长老离去而前往 Cetiyagiri，长老说：“到了进入雨季安居（**vassa**）之时，需要知道在何处安居。”\n- 就在当天，**Ariṭṭha 大臣**与五十五位兄长及弟弟一同出家。所有人都在**剃刀触及头皮的刹那证得阿罗汉果**。\n- 国王在 Cetiyagiri 建造了**六十二座石窟**。度过第一个雨季安居的阿罗汉有**六十位**。"
        },
        {
          "h": "迎请舍利与 Thūpārāma",
          "b": "1. 雨安居的自恣（Pavāraṇā）结束后，于 Il（Kattika）月圆之日，Mahinda 尊者说道：“我们已有许久未见到正等正觉者，没有可礼敬供养之处。”国王问：“佛陀不是已经般涅槃了吗？”长老答：“虽已般涅槃，但肉身舍利（**dhātu**）依然存在。”国王应允建造一座佛塔（**thūpa**）。\n2. **Sumana 沙弥**腾空前往 Pāṭaliputta，从 **Asoka 王**处取回一钵舍利，又从 **帝释天（Sakka）**处（原存于 Cūḷāmaṇi Cetiya 中）取回**右锁骨舍利**。\n3. 国王登上装饰庄严的御象，心想：“若此确为正等觉者之舍利，愿宝盖低垂，愿大象下跪，愿舍利匣安立于我头顶。”刹那间果真如此。将舍利安放于象额之上时，大象高声鸣叫，大雨倾盆，大地震动。\n4. 大象从城东门而入，从南门而出，来到过去三位佛陀的**受用塔（pāribhogika cetiya）**所在的 Thūpārāma 圣地。\n\n### 曾降临此岛的过去三佛\n1. **Kakusandha 佛陀** —— 当时此岛名为“Ojadīpa”。民众饱受热病侵袭之际，他率四万比丘降临，平息瘟疫，留下滤水器（**parissāvana**）后离去。\n2. **Koṇāgamana 佛陀** —— 当时此岛名为“Varadīpa”。遭旱灾与饥荒摧残之际，他率三万比丘降临，降下甘霖，留下腰带（**kāyabandhana**）后离去。\n3. **Kassapa 佛陀** —— 当时此岛名为“Maṇḍadīpa”。因大争执濒临毁灭之际，他率两万比丘降临，平息争端，留下浴衣后离去。\n\n在各个时期，聆听每位佛陀教法而悟法者各有**八万四千**。人们将佛陀留下的受用之物供奉建塔。待 **sāsana** 隐没后，那些塔庙损毁，仅存遗址。\n\n### 供奉舍利\n- 大象不让将舍利卸到地面。长老说：“已升起之物不宜降低。”于是人们用 Abhaya 湖的泥土筑起与象额同高的高台。\n- “应建怎样的佛塔？”——“**如稻谷堆般**”，长老说道。人们建造了一座及膝高的佛塔。\n- 舍利从象额升上七棵棕榈树高的空中，示现**双神变**（**yamaka pāṭihāriya**）。这是源于佛陀尚在世时所作的决意（**adhiṭṭhāna**）之力。\n- 舍利流出的水滴润泽整个兰卡，平息燥热。舍利落于国王头顶。安奉入塔之时，大地震动。\n- 见此情形，国王之弟 **Abhaya 王子**率千人随众出家。Cetaraṭṭha 村等各村亦有五百名子弟分别出家。总计共有**三万位**比丘。\n\n### 佛陀莅临兰卡的次数\n1. 为调伏夜叉而独自降临。\n2. 为调伏舅甥二龙王而独自降临。\n3. 率五百位比丘降临，于 Mahācetiya、Thūpārāma、Mahābodhi、Mahiyaṅgaṇa、Mutiyaṅgaṇa、Dīghavāpi 与 Kalyāṇī 等地入灭尽定（**nirodha samāpatti**）。\n4. 第四次是以舍利之身降临。"
        },
        {
          "h": "圣大菩提树与 Saṅghamittā 比丘尼",
          "b": "1. **Anulā 王后**希望出家。长老说：“大王，我们不得为女子授出家戒。我妹妹 **Saṅghamittā 比丘尼**住在 Pāṭaliputta，请派人迎请她。过去三位佛陀的菩提树也都安立于此，我们佛陀的菩提树也应当安立于此。”\n2. 国王派遣外甥 **Ariṭṭha 大臣**说：“请迎请比丘尼前来，随后出家。”Anulā 王后与五百名少女及五百名内宫妇女一同受持十戒（**dasa sīla**），披上染衣，住在女优婆夷精舍中。\n3. Asoka 王虽说：“儿子与外孙都走了，你也别去吧”，但比丘尼答道：“兄长之言极为郑重”，遂准备启程。\n\n### 佛陀的五大决意\nMoggaliputta Tissa 尊者告诉 Asoka 王以下之事。佛陀于涅槃榻上决意：\n1. 当 Asoka 王前来迎取菩提树时，**南枝自行断开，安立于金钵之中。**\n2. 安立之时，**隐入雪云之中**而住。\n3. **第七日**从雪云中降下，安立于金钵中，从枝叶与果实间绽放**六色光明**。\n4. 在 Thūpārāma 安奉**右锁骨舍利**之日，示现**双神变**。\n5. 当兰卡的 **Mahācetiya** 安奉约一 **doṇa**（斛／斗）舍利时，诸舍利化作佛身升空，示现**双神变**。\n\n### 迎取菩提树枝\n- 天神 Vissakamma 化作金匠造出**金钵**。\n- 国王率领大军、一千位阿罗汉与一千位国王前往菩提树前。除树干与南侧大枝约四肘长外，其余部分皆隐而不见。\n- 他以全印度王位供养菩提树，用精细金笔蘸雄黄画出一道红线，并作**誓实语**（**saccakiriyā**）。树枝便沿线自行断开，落入盛满香土的金钵之中。随后沿他所画的线条生出一百条根。\n- 大地震动，六色光明上达梵天界。菩提树在雪云中隐匿了七日。\n- 在 Kattika 自恣日傍晚安立于金钵中的菩提树，于第十七日抽出了新芽。\n\n### 海上航程\n- 为守护菩提树，国王委派了**十八支天神家族**（护卫侍从），以及大臣、婆罗门、长者、牧牛人、**Taraccha** 族（**taraccha**）与 Kāliṅga 人各八族，并赐金瓶八只、银瓶八只。\n- 在 **Tāmalitti**，他第三次以全印度王位供养菩提树。于 **Unduvap（Māgasira）月黑半初一**，他走入齐颈深的海水中，将菩提树安放在船上。他目送船只消失在视野之外，才掩面哭泣而归。\n- 船周方圆一由旬内海浪平息，五色莲花盛开。龙族将菩提树迎入龙宫供养七日，随后又送回船上。\n\n### 兰卡的迎接\n- Devānampiyatissa 王装饰了从北门直至 **Jambukola 港**的道路，走入齐颈深的海水中，以头顶承接菩提树。连续三日以整个兰卡王位供养之。\n- 第四日将其迎至 Anurādhapura，依照 Sumana 沙弥的指示，种植于 **Mahāmeghavana 御苑**中预备好的地点——此处正是我们佛陀与过去三佛入定（**samāpatti**）之处（亦是 Kakusandha 佛的 **sirīsa** 合欢菩提树、Koṇāgamana 佛的 **udumbara** 优昙钵菩提树、Kassapa 佛的榕树（**nigrodha**）菩提树曾经安立之地）。\n- 菩提树升上约八十肘高的空中，绽放六色光明。见此情景的**一万名**男子修习观禅、证得阿罗汉果并出家。日落之时，在 Rohiṇī 星宿之下，菩提树扎根大地。\n- 后来，从菩提树的一颗果实中长出**八棵小菩提树**，分别种植于 Jambukola 港、Tavakka 婆罗门村、Thūpārāma、Issaranimmāna 寺、Paṭhamaka Cetiya 圣地、Cetiyapabbata，以及 Rohaṇa 的 Kājara 村与 Candana 村。其余四颗果实长出的**三十二棵菩提树**，则种植于方圆一由旬内的各寺院中。\n\n### 出家\n- **Anulā 王后**与一千名女子在 Saṅghamittā 比丘尼座下出家，不久她与随众皆证得**阿罗汉果**。\n- **Ariṭṭha 大臣**与五百名男子在长老座下出家，不久他与随众皆证得**阿罗汉果**。"
        },
        {
          "h": "sāsana 扎根",
          "b": "### 预示未来的地震\n国王与长老同行前往 Thūpārāma 时：\n1. **在 Lovāmahāpāya 遗址**，长老献花，大地震动 —— “未来此处将是僧团的 **uposatha** 堂。”\n2. **在 Ambaṅgaṇa 遗址**，种下一颗芒果核，大地震动 —— “未来此处将是名为 ‘Ambaṅgaṇa’ 的僧团集会之地。”\n3. **在 Mahācetiya 遗址**，供养 **campaka**（瞻波）花，大地震动 —— “未来此处将建起无与伦比的大佛塔。”国王说“由我来建造吧”，长老说：“您尚有许多其他事务；您的孙辈 **Duṭṭhagāmaṇī Abhaya** 将会建造它。”国王遂立起一根十二肘高的石柱记录此事。\n\n### 何时才算扎根？\n!! 国王：“尊者，sāsana 是否已安立于兰卡？”——长老：“已经安立了，大王；但它的根尚未扎深。”——“何时才会扎根？”——“**当兰卡父母所生于兰卡之子，在兰卡出家，在兰卡学习 Vinaya，并在兰卡诵述 Vinaya 之日，sāsana 便算扎根了。**”\n\n- “有这样的比丘吗？”——“**Mahā Ariṭṭha 比丘**能胜任此事。”——“我该怎么做？”——“适合建造一座讲堂（**maṇḍapa**）。”\n- 国王在 Meghavaṇṇābhaya 大臣的僧院遗址上，建造了一座如同第一次结集时 Ajātasattu 王所建那样的讲堂。\n\n### Ariṭṭha 尊者诵述 Vinaya\n1. **六万八千位比丘**聚集于 Thūpārāma。Mahinda 尊者的座位面向南方，Mahā Ariṭṭha 尊者的法座面向北方。\n2. 应 Mahinda 尊者之请，Ariṭṭha 尊者升上法座。以 Mahinda 尊者为首的**六十八位僧众首座大长老**环坐于法座四周。国王之幼弟 **Mattābhaya 尊者**亦言“我将肩负此任学习 Vinaya”，率五百位比丘一同入座。\n3. **在首个 Il（Kattika）自恣日**，Ariṭṭha 尊者诵出了 Vinaya 的因缘：“Tena samayena buddho bhagavā verañjāyaṃ viharati naḷerupucimandamūle。”天空轰鸣，非时闪电闪烁，诸天赞叹，大地震动。\n4. 他们如此弘扬了彰显导师慈悲、调伏身语行为的 **Vinaya Piṭaka**。他们在有生之年向众人传授，而后般涅槃。"
        },
        {
          "h": "兰卡的师资传承",
          "b": "Mahinda 尊者等诸长老般涅槃后，他们的弟子、Mahā Ariṭṭha 尊者的弟子，以及弟子的弟子，将这部 Vinaya Piṭaka 一直传承至今。古师（**porāṇa**）偈颂中所记载的长老们为：\n\n1. **从印度来者：** Mahinda、Iṭṭhiya、Uttiya、Sambala、Bhaddanāma。他们在兰卡传授了 Vinaya Piṭaka、五部 Nikāya 与（阿毗达磨）七部论典。\n2. **其后：** Ariṭṭha、Tissadatta、Kāḷasumana、Dīgha、Dīghasumana。\n3. Kāḷasumana、Nāga、Buddharakkhita、Tissa、Deva。\n4. 精通 Vinaya 的 Sumana，博学的 Cūḷanāga。\n5. 受敬于 Rohaṇa 的 Dhammapālita，以及其通达 Tipiṭaka 的弟子 Khema。\n6. Upatissa，以及大说法师 Phussadeva。\n7. Sumana、博学的 Puppha，以及精通一切三藏的 Mahāsiva。\n8. 精通 Vinaya 的 Upāli，以及善通正法法脉的 Mahānāga。\n9. Abhaya，以及精通 Vinaya 的 Tissa。\n10. 其弟子 Puppha（他守护 **sāsana**，安立于印度）。\n11. 精通 Vinaya 的 Cūḷābhaya、Tissa。\n12. 精通 Vinaya 的 Cūḷadeva，以及通达 Vinaya 一切部分的 Siva。\n\n!! “这些具大智慧、通达 Vinaya、善巧于道之龙象（长老们），在兰卡弘扬了 Vinaya Piṭaka。”"
        },
        {
          "h": "Vinaya 安立于何处？—— 学习 Vinaya 的功德利益",
          "b": "### Vinaya 所安立之人\n在巴利原文（**pāḷi**）与义理上皆无缺漏、如倒入宝石容器中的油般丝毫不漏漏失地保存着 Vinaya 的人，即具足：\n1. 强盛的**念**（**sati**）、**领悟力**（**gati**）、**坚毅**（**dhiti**）与**智慧**（**paññā**）\n2. **羞耻心**（**lajjī**）\n3. **慎戒**（**kukkucca**，对过失常怀戒慎）\n4. **爱乐学处**（**sikkhākāma**）\n\n应当了知 Vinaya 即安立于这样的人心中。因此，为了安立 Vinaya，考虑到学习 Vinaya 的利益，爱乐学处的比丘应当学习 Vinaya。\n\n### 精通 Vinaya 者所得之利益\n1. 对于因信心而在 **sāsana** 中出家的善男子，他如同**父母一般**。他们的出家、受具足戒、威仪行持（**vatta**），以及对行止与托钵处所（**ācāra-gocara**）的善巧，皆仰赖于他。\n2. 佛陀所宣说的**五种利益**：\n   - 自己的戒蕴（**sīlakkhandha**）得到善护与周全保护。\n   - 成为受恶作（kukkucca）困扰之比丘的庇护。\n   - 在僧团之中无畏地发言。\n   - 依法如理折服异论者。\n   - 实践正法久住之道。\n3. 通达律藏者（**vinayadhara**）是植根于律仪（**saṃvara**）之善法的**继承人**，因为这些善法正是以 Vinaya 为根本。\n\n### 从 Vinaya 直至涅槃\n!! Vinaya → 律仪 → 无悔 → 欢喜 → 喜悦 → 轻安 → 安乐 → 定 → 如实知见 → 厌离 → 离欲 → 解脱 → 解脱知见 → 无取着般涅槃。\n\n关于 Vinaya 的**谈论**、**探讨**、**上述环环相扣之次第**以及**专注聆听**，这一切都只是为了令心不执取任何事物、从烦恼中获得解脱。因此，应当精勤努力地学习 Vinaya。"
        }
      ]
    }
  ]
};
