{
// ───────── සංචාලන ව්‍යුහය ─────────
const NAV = [
  { grp: 'හැඳින්වීම', items: [
    { id: 'bahira-nidana', t: 'බාහිර නිදානය' },
  ]},
  { grp: 'භික්ඛු පාතිමොක්ඛය', items: [
    { id: 'nidana-uddesa', t: 'නිදාන උද්දේසය' },
    { id: 'parajika-uddesa', t: 'පාරාජික උද්දේසය', kids: [
      { id: 'parajika-1', t: '1. මෙථුනධම්ම සික්ඛාපදය', pl: 'යො පන භික්ඛු … මෙථුනං ධම්මං පටිසෙවෙය්‍ය …' },
      { id: 'parajika-2', t: '2. අදින්නාදාන සික්ඛාපදය', pl: 'යො පන භික්ඛු ගාමා වා අරඤ්ඤා වා අදින්නං ථෙය්‍යසඞ්ඛාතං ආදියෙය්‍ය …' },
      { id: 'parajika-3', t: '3. මනුස්සවිග්ගහ සික්ඛාපදය', pl: 'යො පන භික්ඛු සඤ්චිච්ච මනුස්සවිග්ගහං ජීවිතා වොරොපෙය්‍ය …' },
      { id: 'parajika-4', t: '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය', pl: 'යො පන භික්ඛු අනභිජානං උත්තරිමනුස්සධම්මං අත්තුපනායිකං … සමුදාචරෙය්‍ය …' },
    ]},
    { id: 'sanghadisesa-uddesa', t: 'සංඝාදිසේස උද්දේසය', kids: [
      { id: 'sanghadisesa-1', t: '1. සුක්කවිස්සට්ඨි සික්ඛාපදය', pl: 'සඤ්චෙතනිකා සුක්කවිස්සට්ඨි අඤ්ඤත්‍ර සුපිනන්තා සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-2', t: '2. කායසංසග්ග සික්ඛාපදය', pl: 'යො පන භික්ඛු ඔතිණ්ණො විපරිණතෙන චිත්තෙන මාතුගාමෙන සද්ධිං කායසංසග්ගං සමාපජ්ජෙය්‍ය හත්ථග්ගාහං වා වෙණිග්ගාහං වා අඤ්ඤතරස්ස වා අඤ්ඤතරස්ස වා අඞ්ගස්ස පරාමසනං, සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-3', t: '3. දුට්ඨුල්ලවාචා සික්ඛාපදය', pl: 'යො පන භික්ඛු ඔතිණ්ණො විපරිණතෙන චිත්තෙන මාතුගාමං දුට්ඨුල්ලාහි වාචාහි ඔභාසෙය්‍ය යථා තං යුවා යුවතිං මෙථුනුපසංහිතාහි, සඞ්ඝාදිසෙසො' },
      { id: 'sanghadisesa-4', t: '4. අත්තකාමපාරිචරිය සික්ඛාපදය', pl: 'යො පන භික්ඛු ඔතිණ්ණො විපරිණතෙන චිත්තෙන මාතුගාමස්ස සන්තිකෙ අත්තකාමපාරිචරියාය වණ්ණං භාසෙය්‍ය – ‘එතදග්ගං, භගිනි, පාරිචරියානං යා මාදිසං සීලවන්තං කල්‍යාණධම්මං බ්‍රහ්මචාරිං එතෙන ධම්මෙන පරිචරෙය්‍යාති මෙථුනුපසංහිතෙන’, සඞ්ඝාදිසෙසොති' },
      { id: 'sanghadisesa-5', t: '5. සඤ්චරිත්ත සික්ඛාපදය', pl: 'යො පන භික්ඛු සඤ්චරිත්තං සමාපජ්ජෙය්‍ය, ඉත්ථියා වා පුරිසමතිං පුරිසස්ස වා ඉත්ථිමතිං, ජායත්තනෙ වා ජාරත්තනෙ වා, අන්තමසො තඞ්ඛණිකායපි, සඞ්ඝාදිසෙසොති' },
      { id: 'sanghadisesa-6', t: '6. කුටිකාර සික්ඛාපදය', pl: 'සඤ්ඤාචිකාය පන භික්ඛුනා කුටිං කාරයමානෙන අස්සාමිකං අත්තුද්දෙසං පමාණිකා කාරෙතබ්බා. තත්‍රිදං පමාණං – දීඝසො ද්වාදස විදත්ථියො, සුගතවිදත්ථියා; තිරියං සත්තන්තරා. භික්ඛූ අභිනෙතබ්බා වත්ථුදෙසනාය. තෙහි භික්ඛූහි වත්ථු දෙසෙතබ්බං – අනාරම්භං සපරික්කමනං. සාරම්භෙ චෙ භික්ඛු වත්ථුස්මිං අපරික්කමනෙ සඤ්ඤාචිකාය කුටිං කාරෙය්‍ය, භික්ඛූ වා අනභිනෙය්‍ය වත්ථුදෙසනාය, පමාණං වා අතික්කාමෙය්‍ය, සඞ්ඝාදිසෙසොති.' },
      { id: 'sanghadisesa-7', t: '7. විහාරකාර සික්ඛාපදය', pl: 'මහල්ලකං පන භික්ඛුනා විහාරං කාරයමානෙන සස්සාමිකං අත්තුද්දෙසං භික්ඛූ අභිනෙතබ්බා වත්ථුදෙසනාය. තෙහි භික්ඛූහි වත්ථු දෙසෙතබ්බං අනාරම්භං සපරික්කමනං. සාරම්භෙ චෙ භික්ඛු වත්ථුස්මිං අපරික්කමනෙ මහල්ලකං විහාරං කාරෙය්‍ය භික්ඛූ වා අනභිනෙය්‍ය වත්ථුදෙසනාය, සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-8', t: '8. දුට්ඨදොස සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුං දුට්ඨො දොසො අප්පතීතො අමූලකෙන පාරාජිකෙන ධම්මෙන අනුද්ධංසෙය්‍ය – ‘අප්පෙව නාම නං ඉමම්හා බ්‍රහ්මචරියා චාවෙය්‍ය’න්ති, තතො අපරෙන සමයෙන සමනුග්ගාහීයමානො වා අසමනුග්ගාහීයමානො වා අමූලකඤ්චෙව තං අධිකරණං හොති භික්ඛු ච දොසං පතිට්ඨාති, සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-9', t: '9. දුතියදුට්ඨදොස සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුං දුට්ඨො දොසො අප්පතීතො අඤ්ඤභාගියස්ස අධිකරණස්ස කිඤ්චිදෙසං ලෙසමත්තං උපාදාය පාරාජිකෙන ධම්මෙන අනුද්ධංසෙය්‍ය – ‘අප්පෙව නාම නං ඉමම්හා බ්‍රහ්මචරියා චාවෙය්‍ය’න්ති. තතො අපරෙන සමයෙන සමනුග්ගාහීයමානො වා අසමනුග්ගාහීයමානො වා අඤ්ඤභාගියඤ්චෙව තං අධිකරණං හොති කොචිදෙසො ලෙසමත්තො උපාදින්නො, භික්ඛු ච දොසං පතිට්ඨාති, සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-10', t: '10. සඞ්ඝභෙද සික්ඛාපදය', pl: 'යො පන භික්ඛු සමග්ගස්ස සඞ්ඝස්ස භෙදාය පරක්කමෙය්‍ය, භෙදනසංවත්තනිකං වා අධිකරණං සමාදාය පග්ගය්හ තිට්ඨෙය්‍ය, සො භික්ඛු භික්ඛූහි එවමස්ස වචනීයො – ‘මායස්මා සමග්ගස්ස සඞ්ඝස්ස භෙදාය පරක්කමි, භෙදනසංවත්තනිකං වා අධිකරණං සමාදාය පග්ගය්හ අට්ඨාසි. සමෙතායස්මා සඞ්ඝෙන. සමග්ගො හි සඞ්ඝො සම්මොදමානො අවිවදමානො එකුද්දෙසො ඵාසු විහරතී’ති. එවඤ්ච සො භික්ඛු භික්ඛූහි වුච්චමානො තථෙව පග්ගණ්හෙය්‍ය, සො භික්ඛු භික්ඛූහි යාවතතියං සමනුභාසිතබ්බො තස්ස පටිනිස්සග්ගාය. යාවතතියඤ්චෙ සමනුභාසියමානො තං පටිනිස්සජ්ජෙය්‍ය, ඉච්චෙතං කුසලං; නො චෙ පටිනිස්සජ්ජෙය්‍ය, සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-11', t: '11. භෙදානුවත්තක සික්ඛාපදය', pl: 'තස්සෙව ඛො පන භික්ඛුස්ස භික්ඛූ හොන්ති අනුවත්තකා වග්ගවාදකා එකො වා ද්වෙ වා තයො වා. තෙ එවං වදෙය්‍යුං – ‘මායස්මන්තො එතං භික්ඛුං කිඤ්චි අවචුත්ථ. ධම්මවාදී චෙසො භික්ඛු, විනයවාදී චෙසො භික්ඛු. අම්හාකඤ්චෙසො භික්ඛු ඡන්දඤ්ච රුචිඤ්ච ආදාය වොහරති ජානාති නො භාසති අම්හාකම්පෙතං ඛමතී’ති, තෙ භික්ඛූ භික්ඛූහි එවමස්සු වචනීයා – ‘මායස්මන්තො එවං අවචුත්ථ, න චෙසො භික්ඛු ධම්මවාදී, න චෙසො භික්ඛු විනයවාදී, මායස්මන්තානම්පි සඞ්ඝභෙදො රුච්චිත්ථ, සමෙතායස්මන්තානං සඞ්ඝෙන, සමග්ගො හි සඞ්ඝො සම්මොදමානො අවිවදමානො එකුද්දෙසො ඵාසු විහරතී’ති. එවඤ්ච තෙ භික්ඛූ භික්ඛූහි වුච්චමානා තථෙව පග්ගණ්හෙය්‍යුං, තෙ භික්ඛූ භික්ඛූහි යාවතතියං සමනුභාසිතබ්බා තස්ස පටිනිස්සග්ගාය. යාවතතියඤ්චෙ සමනුභාසියමානා තං පටිනිස්සජ්ජෙය්‍යුං, ඉච්චෙතං කුසලං, නො චෙ පටිනිස්සජ්ජෙය්‍යුං, සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-12', t: '12. දුබ්බච සික්ඛාපදය', pl: 'භික්ඛු පනෙව දුබ්බචජාතිකො හොති උද්දෙසපරියාපන්නෙසු සික්ඛාපදෙසු භික්ඛූහි සහධම්මිකං වුච්චමානො අත්තානං අවචනීයං කරොති – ‘මා මං ආයස්මන්තො කිඤ්චි අවචුත්ථ කල්‍යාණං වා පාපකං වා, අහංපායස්මන්තෙ න කිඤ්චි වක්ඛාමි කල්‍යාණං වා පාපකං වා, විරමථායස්මන්තො මම වචනායා’ති, සො භික්ඛු භික්ඛූහි එවමස්ස වචනීයො – ‘මායස්මා අත්තානං අවචනීයං අකාසි, වචනීයමෙවායස්මා අත්තානං කරොතු, ආයස්මාපි භික්ඛූ වදෙතු සහධම්මෙන, භික්ඛූපි ආයස්මන්තං වක්ඛන්ති සහධම්මෙන. එවං සංවද්ධා හි තස්ස භගවතො පරිසා යදිදං අඤ්ඤමඤ්ඤවචනෙන අඤ්ඤමඤ්ඤවුට්ඨාපනෙනාති. එවඤ්ච සො භික්ඛු භික්ඛූහි වුච්චමානො තථෙව පග්ගණ්හෙය්‍ය, සො භික්ඛු භික්ඛූහි යාවතතියං සමනුභාසිතබ්බො තස්ස පටිනිස්සග්ගාය. යාවතතියඤ්චෙ සමනුභාසීයමානො තං පටිනිස්සජ්ජෙය්‍ය, ඉච්චෙතං කුසලං; නො චෙ පටිනිස්සජ්ජෙය්‍ය, සඞ්ඝාදිසෙසො.' },
      { id: 'sanghadisesa-13', t: '13. කුලදූසක සික්ඛාපදය', pl: '‘‘භික්ඛු පනෙව අඤ්ඤතරං ගාමං වා නිගමං වා උපනිස්සාය විහරති කුලදූසකො පාපසමාචාරො. තස්ස ඛො පාපකා සමාචාරා දිස්සන්ති චෙව සුය්‍යන්ති ච, කුලානි ච තෙන දුට්ඨානි දිස්සන්ති චෙව සුය්‍යන්ති ච. සො භික්ඛු භික්ඛූහි එවමස්ස වචනීයො – ‘ආයස්මා ඛො කුලදූසකො පාපසමාචාරො, ආයස්මතො ඛො පාපකා සමාචාරා දිස්සන්ති චෙව සුය්‍යන්ති ච, කුලානි චායස්මතා දුට්ඨානි දිස්සන්ති චෙව සුය්‍යන්ති ච. පක්කමතායස්මා ඉමම්හා ආවාසා. අලං තෙ ඉධ වාසෙනා’ති. එවඤ්ච සො භික්ඛු භික්ඛූහි වුච්චමානො තෙ භික්ඛූ එවං වදෙය්‍ය – ‘ඡන්දගාමිනො ච භික්ඛූ දොසගාමිනො ච භික්ඛූ මොහගාමිනො ච භික්ඛූ භයගාමිනො ච භික්ඛූ තාදිසිකාය ආපත්තියා එකච්චං පබ්බාජෙන්ති එකච්චං න පබ්බාජෙන්තී’ති, සො භික්ඛු භික්ඛූහි එවමස්ස වචනීයො – ‘මායස්මා එවං අවච. න ච භික්ඛූ ඡන්දගාමිනො. න ච භික්ඛූ දොසගාමිනො. න ච භික්ඛූ මොහගාමිනො. න ච භික්ඛූ භයගාමිනො. ආයස්මා ඛො කුලදූසකො පාපසමාචාරො. ආයස්මතො ඛො පාපකා සමාචාරා දිස්සන්ති චෙව සුය්‍යන්ති ච. කුලානි චායස්මතා දුට්ඨානි දිස්සන්ති චෙව සුය්‍යන්ති ච. පක්කමතායස්මා ඉමම්හා ආවාසා. අලං තෙ ඉධ වාසෙනා’ති. එවඤ්ච සො භික්ඛු භික්ඛූහි වුච්චමානො තථෙව පග්ගණ්හෙය්‍ය, සො භික්ඛු භික්ඛූහි යාවතතියං සමනුභාසිතබ්බො තස්ස පටිනිස්සග්ගාය. යාවතතියඤ්චෙ සමනුභාසීයමානො තං පටිනිස්සජ්ජෙය්‍ය, ඉච්චෙතං කුසලං; නො චෙ පටිනිස්සජ්ජෙය්‍ය, සඞ්ඝාදිසෙසො.' },
    ]},
    { id: 'aniyata-uddesa', t: 'අනියත උද්දේසය', kids: [
      { id: 'aniyata-1', t: '1. පඨමඅනියත සික්ඛාපදය', pl: 'යො පන භික්ඛු මාතුගාමෙන සද්ධිං එකො එකාය රහො පටිච්ඡන්නෙ ආසනෙ අලංකම්මනියෙ නිසජ්ජං කප්පෙය්‍ය …' },
      { id: 'aniyata-2', t: '2. දුතියඅනියත සික්ඛාපදය', pl: 'න හෙව ඛො පන පටිච්ඡන්නං ආසනං හොති නාලං කම්මනියං, අලඤ්ච ඛො හොති මාතුගාමං දුට්ඨුල්ලාහි වාචාහි ඔභාසිතුං …' },
    ]},
    { id: 'nissaggiya-uddesa', t: 'නිස්සග්ගිය පාචිත්තිය උද්දේසය', kids: [
      { id: 'nissaggiya-1', t: '1. කථින සික්ඛාපදය', pl: 'නිට්ඨිතචීවරස්මිං භික්ඛුනා උබ්භතස්මිං කථිනෙ දසාහපරමං අතිරෙකචීවරං ධාරෙතබ්බං …' },
      { id: 'nissaggiya-2', t: '2. උදොසිත සික්ඛාපදය', pl: 'නිට්ඨිතචීවරස්මිං භික්ඛුනා උබ්භතස්මිං කථිනෙ එකරත්තම්පි චෙ භික්ඛු තිචීවරෙන විප්පවසෙය්‍ය …' },
      { id: 'nissaggiya-3', t: '3. අකාලචීවර සික්ඛාපදය', pl: 'නිට්ඨිතචීවරස්මිං භික්ඛුනා උබ්භතස්මිං කථිනෙ භික්ඛුනො පනෙව අකාලචීවරං උප්පජ්ජෙය්‍ය …' },
      { id: 'nissaggiya-4', t: '4. පුරාණචීවර සික්ඛාපදය', pl: 'යො පන භික්ඛු අඤ්ඤාතිකාය භික්ඛුනියා පුරාණචීවරං ධොවාපෙය්‍ය වා …' },
      { id: 'nissaggiya-5', t: '5. චීවරපටිග්ගහණ සික්ඛාපදය', pl: 'යො පන භික්ඛු අඤ්ඤාතිකාය භික්ඛුනියා හත්ථතො චීවරං පටිග්ගණ්හෙය්‍ය …' },
      { id: 'nissaggiya-6', t: '6. අඤ්ඤාතකවිඤ්ඤත්ති සික්ඛාපදය', pl: 'යො පන භික්ඛු අඤ්ඤාතකං ගහපතිං වා ගහපතානිං වා චීවරං විඤ්ඤාපෙය්‍ය …' },
      { id: 'nissaggiya-7', t: '7. තතුත්තරි සික්ඛාපදය', pl: 'තඤ්චෙ අඤ්ඤාතකො ගහපති වා ගහපතානී වා බහූහි චීවරෙහි අභිහට්ඨුං පවාරෙය්‍ය …' },
      { id: 'nissaggiya-8', t: '8. පඨමඋපක්ඛට සික්ඛාපදය', pl: 'භික්ඛුං පනෙව උද්දිස්ස අඤ්ඤාතකස්ස ගහපතිස්ස වා ගහපතානියා වා චීවරචෙතාපන්නං උපක්ඛටං හොති …' },
      { id: 'nissaggiya-9', t: '9. දුතියඋපක්ඛට සික්ඛාපදය', pl: 'භික්ඛුං පනෙව උද්දිස්ස උභින්නං අඤ්ඤාතකානං ගහපතීනං වා ගහපතානීනං වා …' },
      { id: 'nissaggiya-10', t: '10. රාජ සික්ඛාපදය', pl: 'භික්ඛුං පනෙව උද්දිස්ස රාජා වා රාජභොග්ගො වා බ්‍රාහ්මණො වා ගහපතිකො වා දූතෙන චීවරචෙතාපන්නං පහිණෙය්‍ය …' },
      { id: 'nissaggiya-11', t: '11. කොසිය සික්ඛාපදය', pl: 'යො පන භික්ඛු කොසියමිස්සකං සන්ථතං කාරාපෙය්‍ය …' },
      { id: 'nissaggiya-12', t: '12. සුද්ධකාළක සික්ඛාපදය', pl: 'යො පන භික්ඛු සුද්ධකාළකානං එළකලොමානං සන්ථතං කාරාපෙය්‍ය …' },
      { id: 'nissaggiya-13', t: '13. ද්වෙභාග සික්ඛාපදය', pl: 'නවං පන භික්ඛුනා සන්ථතං කාරයමානෙන ද්වෙ භාගා සුද්ධකාළකානං එළකලොමානං ආදාතබ්බා …' },
      { id: 'nissaggiya-14', t: '14. ඡබ්බස්ස සික්ඛාපදය', pl: 'නවං පන භික්ඛුනා සන්ථතං කාරාපෙත්වා ඡබ්බස්සානි ධාරෙතබ්බං …' },
      { id: 'nissaggiya-15', t: '15. නිසීදනසන්ථත සික්ඛාපදය', pl: 'නිසීදනසන්ථතං පන භික්ඛුනා කාරයමානෙන පුරාණසන්ථතස්ස සාමන්තා සුගතවිදත්ථි ආදාතබ්බා දුබ්බණ්ණකරණාය …' },
      { id: 'nissaggiya-16', t: '16. එළකලොම සික්ඛාපදය', pl: 'භික්ඛුනො පනෙව අද්ධානමග්ගප්පටිපන්නස්ස එළකලොමානි උප්පජ්ජෙය්‍යුං …' },
      { id: 'nissaggiya-17', t: '17. එළකලොමධොවාපන සික්ඛාපදය', pl: 'යො පන භික්ඛු අඤ්ඤාතිකාය භික්ඛුනියා එළකලොමානි ධොවාපෙය්‍ය වා රජාපෙය්‍ය වා විජටාපෙය්‍ය වා …' },
      { id: 'nissaggiya-18', t: '18. රූපිය සික්ඛාපදය', pl: 'යො පන භික්ඛු ජාතරූපරජතං උග්ගණ්හෙය්‍ය වා උග්ගණ්හාපෙය්‍ය වා උපනික්ඛිත්තං වා සාදියෙය්‍ය …' },
      { id: 'nissaggiya-19', t: '19. රූපියසංවොහාර සික්ඛාපදය', pl: 'යො පන භික්ඛු නානප්පකාරකං රූපියසංවොහාරං සමාපජ්ජෙය්‍ය …' },
      { id: 'nissaggiya-20', t: '20. කයවික්කය සික්ඛාපදය', pl: 'යො පන භික්ඛු නානප්පකාරකං කයවික්කයං සමාපජ්ජෙය්‍ය …' },
      { id: 'nissaggiya-21', t: '21. පත්ත සික්ඛාපදය', pl: 'දසාහපරමං අතිරෙකපත්තො ධාරෙතබ්බො …' },
      { id: 'nissaggiya-22', t: '22. ඌනපඤ්චබන්ධන සික්ඛාපදය', pl: 'යො පන භික්ඛු ඌනපඤ්චබන්ධනෙන පත්තෙන අඤ්ඤං නවං පත්තං චෙතාපෙය්‍ය …' },
      { id: 'nissaggiya-23', t: '23. භෙසජ්ජ සික්ඛාපදය', pl: 'යානි ඛො පන තානි ගිලානානං භික්ඛූනං පටිසායනීයානි භෙසජ්ජානි …' },
      { id: 'nissaggiya-24', t: '24. වස්සිකසාටික සික්ඛාපදය', pl: '‘මාසො සෙසො ගිම්හාන’න්ති භික්ඛුනා වස්සිකසාටිකචීවරං පරියෙසිතබ්බං …' },
      { id: 'nissaggiya-25', t: '25. චීවරඅච්ඡින්දන සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුස්ස සාමං චීවරං දත්වා කුපිතො අනත්තමනො අච්ඡින්දෙය්‍ය වා අච්ඡින්දාපෙය්‍ය වා …' },
      { id: 'nissaggiya-26', t: '26. සුත්තවිඤ්ඤත්ති සික්ඛාපදය', pl: 'යො පන භික්ඛු සාමං සුත්තං විඤ්ඤාපෙත්වා තන්තවායෙහි චීවරං වායාපෙය්‍ය …' },
      { id: 'nissaggiya-27', t: '27. මහාපෙසකාර සික්ඛාපදය', pl: 'භික්ඛුං පනෙව උද්දිස්ස අඤ්ඤාතකො ගහපති වා ගහපතානී වා තන්තවායෙහි චීවරං වායාපෙය්‍ය …' },
      { id: 'nissaggiya-28', t: '28. අච්චෙකචීවර සික්ඛාපදය', pl: 'දසාහානාගතං කත්තිකතෙමාසිකපුණ්ණමං භික්ඛුනො පනෙව අච්චෙකචීවරං උප්පජ්ජෙය්‍ය …' },
      { id: 'nissaggiya-29', t: '29. සාසඞ්ක සික්ඛාපදය', pl: 'උපවස්සං ඛො පන කත්තිකපුණ්ණමං යානි ඛො පන තානි ආරඤ්ඤකානි සෙනාසනානි සාසඞ්කසම්මතානි සප්පටිභයානි …' },
      { id: 'nissaggiya-30', t: '30. පරිණත සික්ඛාපදය', pl: 'යො පන භික්ඛු ජානං සඞ්ඝිකං ලාභං පරිණතං අත්තනො පරිණාමෙය්‍ය …' },
    ]},
    { id: 'pacittiya-uddesa', t: 'පාචිත්තිය උද්දේසය', kids: [
      { id: 'pacittiya-1', t: '1. මුසාවාද සික්ඛාපදය', pl: 'සම්පජානමුසාවාදෙ පාචිත්තියං.' },
      { id: 'pacittiya-2', t: '2. ඔමසවාද සික්ඛාපදය', pl: 'ඔමසවාදෙ පාචිත්තියං.' },
      { id: 'pacittiya-3', t: '3. පෙසුඤ්ඤ සික්ඛාපදය', pl: 'භික්ඛුපෙසුඤ්ඤෙ පාචිත්තියං.' },
      { id: 'pacittiya-4', t: '4. පදසොධම්ම සික්ඛාපදය', pl: 'යො පන භික්ඛු අනුපසම්පන්නං පදසො ධම්මං වාචෙය්‍ය පාචිත්තියං.' },
      { id: 'pacittiya-5', t: '5. පඨමසහසෙය්‍ය සික්ඛාපදය', pl: 'යො පන භික්ඛු අනුපසම්පන්නෙන උත්තරිදිරත්තතිරත්තං සහසෙය්‍යං කප්පෙය්‍ය, පාචිත්තියං.' },
      { id: 'pacittiya-6', t: '6. දුතියසහසෙය්‍ය සික්ඛාපදය', pl: 'යො පන භික්ඛු මාතුගාමෙන සහසෙය්‍යං කප්පෙය්‍ය පාචිත්තියං.' },
      { id: 'pacittiya-7', t: '7. ධම්මදෙසනා සික්ඛාපදය', pl: 'යො පන භික්ඛු මාතුගාමස්ස උත්තරිඡප්පඤ්චවාචාහි ධම්මං දෙසෙය්‍ය, අඤ්ඤත්‍ර විඤ්ඤුනා පුරිසවිග්ගහෙන, පාචිත්තියං.' },
      { id: 'pacittiya-8', t: '8. භූතාරොචන සික්ඛාපදය', pl: 'යො පන භික්ඛු අනුපසම්පන්නස්ස උත්තරිමනුස්සධම්මං ආරොචෙය්‍ය භූතස්මිං, පාචිත්තියං.' },
      { id: 'pacittiya-9', t: '9. දුට්ඨුල්ලාරොචන සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුස්ස දුට්ඨුල්ලං ආපත්තිං අනුපසම්පන්නස්ස ආරොචෙය්‍ය, අඤ්ඤත්‍ර භික්ඛුසම්මුතියා, පාචිත්තියං.' },
      { id: 'pacittiya-10', t: '10. පථවීඛණන සික්ඛාපදය', pl: 'යො පන භික්ඛු පථවිං ඛණෙය්‍ය වා ඛණාපෙය්‍ය වා, පාචිත්තියං.' },
      { id: 'pacittiya-11', t: '11. භූතගාම සික්ඛාපදය', pl: 'භූතගාමපාතබ්‍යතාය පාචිත්තියං.' },
      { id: 'pacittiya-12', t: '12. අඤ්ඤවාදක සික්ඛාපදය', pl: 'අඤ්ඤවාදකෙ විහෙසකෙ පාචිත්තියං.' },
      { id: 'pacittiya-13', t: '13. උජ්ඣාපනක සික්ඛාපදය', pl: 'උජ්ඣාපනකෙ ඛිය්‍යනකෙ පාචිත්තියං.' },
      { id: 'pacittiya-14', t: '14. පඨමසෙනාසන සික්ඛාපදය', pl: 'අනුජානාමි, භික්ඛවෙ, අට්ඨ මාසෙ අවස්සිකසඞ්කෙතෙ මණ්ඩපෙ වා රුක්ඛමූලෙ වා යත්ථ කාකා වා කුලලා වා න ඌහදන්ති තත්ථ සෙනාසනං නික්ඛිපිතුං.' },
      { id: 'pacittiya-15', t: '15. දුතියසෙනාසන සික්ඛාපදය', pl: 'යො පන භික්ඛු සඞ්ඝිකෙ විහාරෙ සෙය්‍යං සන්ථරිත්වා වා සන්ථරාපෙත්වා වා තං පක්කමන්තො නෙව උද්ධරෙය්‍ය න උද්ධරාපෙය්‍ය, අනාපුච්ඡං වා ගච්ඡෙය්‍ය, පාචිත්තියං.' },
      { id: 'pacittiya-16', t: '16. අනුපඛජ්ජ සික්ඛාපදය', pl: 'යො පන භික්ඛු සඞ්ඝිකෙ විහාරෙ ජානං පුබ්බුපගතං භික්ඛුං අනුපඛජ්ජ සෙය්‍යං කප්පෙය්‍ය – ‘යස්ස සම්බාධො භවිස්සති සො පක්කමිස්සතී’ති, එතදෙව පච්චයං කරිත්වා අනඤ්ඤං, පාචිත්තියං.' },
      { id: 'pacittiya-17', t: '17. නික්කඩ්ඪන සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුං කුපිතො අනත්තමනො සඞ්ඝිකා විහාරා නික්කඩ්ඪෙය්‍ය වා නික්කඩ්ඪාපෙය්‍ය වා, පාචිත්තියං.' },
      { id: 'pacittiya-18', t: '18. වෙහාසකුටි සික්ඛාපදය', pl: 'යො පන භික්ඛු සඞ්ඝිකෙ විහාරෙ උපරිවෙහාසකුටියා ආහච්චපාදකං මඤ්චං වා පීඨං වා අභිනිසීදෙය්‍ය වා අභිනිපජ්ජෙය්‍ය වා, පාචිත්තියං.' },
      { id: 'pacittiya-19', t: '19. මහල්ලකවිහාර සික්ඛාපදය', pl: 'මහල්ලකං පන භික්ඛුනා විහාරං කාරයමානෙන යාවද්වාරකොසා අග්ගළට්ඨපනාය ආලොකසන්ධිපරිකම්මාය ද්වත්තිච්ඡදනස්ස පරියායං අප්පහරිතෙ ඨිතෙන අධිට්ඨාතබ්බං. තතො චෙ උත්තරිං අප්පහරිතෙපි ඨිතො අධිට්ඨහෙය්‍ය, පාචිත්තියං.' },
      { id: 'pacittiya-20', t: '20. සප්පාණක සික්ඛාපදය', pl: 'යො පන භික්ඛු ජානං සප්පාණකං උදකං තිණං වා මත්තිකං වා සිඤ්චෙය්‍ය වා සිඤ්චාපෙය්‍ය වා, පාචිත්තියං.' },
      { id: 'pacittiya-21', t: '21. ඔවාද සික්ඛාපදය', pl: 'අනුජානාමි, භික්ඛවෙ, ඉමෙහි අට්ඨහඞ්ගෙහි සමන්නාගතං භික්ඛුං භික්ඛුනොවාදකං සම්මන්නිතුං.' },
      { id: 'pacittiya-22', t: '22. අත්ථඞ්ගත සික්ඛාපදය', pl: 'සම්මතොපි චෙ භික්ඛු අත්ථඞ්ගතෙ සූරියෙ භික්ඛුනියො ඔවදෙය්‍ය, පාචිත්තියං.' },
      { id: 'pacittiya-23', t: '23. භික්ඛුනුපස්සය සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුනුපස්සයං උපසඞ්කමිත්වා භික්ඛුනියො ඔවදෙය්‍ය, අඤ්ඤත්‍ර සමයා, පාචිත්තියං. තත්ථායං සමයො. ගිලානා හොති භික්ඛුනී – අයං තත්ථ සමයො.' },
      { id: 'pacittiya-24', t: '24. ආමිස සික්ඛාපදය', pl: 'යො පන භික්ඛු එවං වදෙය්‍ය – ‘ආමිසහෙතු ථෙරා භික්ඛූ භික්ඛුනියො ඔවදන්තී’ති, පාචිත්තියං.' },
      { id: 'pacittiya-25', t: '25. චීවරදාන සික්ඛාපදය', pl: 'යො පන භික්ඛු අඤ්ඤාතිකාය භික්ඛුනියා චීවරං දදෙය්‍ය, අඤ්ඤත්‍ර පාරිවත්තකා, පාචිත්තියං.' },
      { id: 'pacittiya-26', t: '26. චීවරසිබ්බන සික්ඛාපදය', pl: 'යො පන භික්ඛු අඤ්ඤාතිකාය භික්ඛුනියා චීවරං සිබ්බෙය්‍ය වා සිබ්බාපෙය්‍ය වා, පාචිත්තියං.' },
      { id: 'pacittiya-27', t: '27. සංවිධාන සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුනියා සද්ධිං සංවිධාය එකද්ධානමග්ගං පටිපජ්ජෙය්‍ය, අන්තමසො ගාමන්තරම්පි, අඤ්ඤත්‍ර සමයා, පාචිත්තියං. තත්ථායං සමයො. සත්ථගමනීයො හොති මග්ගො සාසඞ්කසම්මතො සප්පටිභයො – අයං තත්ථ සමයො.' },
      { id: 'pacittiya-28', t: '28. නාවාභිරුහන සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුනියා සද්ධිං සංවිධාය එකං නාවං අභිරුහෙය්‍ය උද්ධංගාමිනිං වා අධොගාමිනිං වා, අඤ්ඤත්‍ර තිරියං තරණාය, පාචිත්තියං.' },
      { id: 'pacittiya-29', t: '29. පරිපාචිත සික්ඛාපදය', pl: 'යො පන භික්ඛු ජානං භික්ඛුනිපරිපාචිතං පිණ්ඩපාතං භුඤ්ජෙය්‍ය, අඤ්ඤත්‍ර පුබ්බෙ ගිහිසමාරම්භා, පාචිත්තියං.' },
      { id: 'pacittiya-30', t: '30. රහොනිසජ්ජ සික්ඛාපදය', pl: 'යො පන භික්ඛු භික්ඛුනියා සද්ධිං එකො එකාය රහො නිසජ්ජං කප්පෙය්‍ය, පාචිත්තියං.' },
      { id: 'pacittiya-31', t: '31. ආවසථපිණ්ඩ සික්ඛාපදය', soon: true },
      { id: 'pacittiya-32', t: '32. ගණභොජන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-33', t: '33. පරම්පරභොජන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-34', t: '34. කාණමාතු සික්ඛාපදය', soon: true },
      { id: 'pacittiya-35', t: '35. පඨමපවාරණා සික්ඛාපදය', soon: true },
      { id: 'pacittiya-36', t: '36. දුතියපවාරණා සික්ඛාපදය', soon: true },
      { id: 'pacittiya-37', t: '37. විකාලභොජන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-38', t: '38. සන්නිධිකාරක සික්ඛාපදය', soon: true },
      { id: 'pacittiya-39', t: '39. පණීතභොජන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-40', t: '40. දන්තපොන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-41', t: '41. අචෙලක සික්ඛාපදය', soon: true },
      { id: 'pacittiya-42', t: '42. උය්‍යොජන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-43', t: '43. සභොජන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-44', t: '44. රහොපටිච්ඡන්න සික්ඛාපදය', soon: true },
      { id: 'pacittiya-45', t: '45. රහොනිසජ්ජ සික්ඛාපදය', soon: true },
      { id: 'pacittiya-46', t: '46. චාරිත්ත සික්ඛාපදය', soon: true },
      { id: 'pacittiya-47', t: '47. මහානාම සික්ඛාපදය', soon: true },
      { id: 'pacittiya-48', t: '48. උය්‍යුත්තසෙනා සික්ඛාපදය', soon: true },
      { id: 'pacittiya-49', t: '49. සෙනාවාස සික්ඛාපදය', soon: true },
      { id: 'pacittiya-50', t: '50. උය්‍යොධික සික්ඛාපදය', soon: true },
      { id: 'pacittiya-51', t: '51. සුරාපාන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-52', t: '52. අඞ්ගුලිපතොදක සික්ඛාපදය', soon: true },
      { id: 'pacittiya-53', t: '53. හසධම්ම සික්ඛාපදය', soon: true },
      { id: 'pacittiya-54', t: '54. අනාදරිය සික්ඛාපදය', soon: true },
      { id: 'pacittiya-55', t: '55. භිංසාපන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-56', t: '56. ජොති සික්ඛාපදය', soon: true },
      { id: 'pacittiya-57', t: '57. නහාන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-58', t: '58. දුබ්බණ්ණකරණ සික්ඛාපදය', soon: true },
      { id: 'pacittiya-59', t: '59. විකප්පන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-60', t: '60. අපනිධාන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-61', t: '61. සඤ්චිච්ච සික්ඛාපදය', soon: true },
      { id: 'pacittiya-62', t: '62. සප්පාණක සික්ඛාපදය', soon: true },
      { id: 'pacittiya-63', t: '63. උක්කොටන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-64', t: '64. දුට්ඨුල්ල සික්ඛාපදය', soon: true },
      { id: 'pacittiya-65', t: '65. ඌනවීසතිවස්ස සික්ඛාපදය', soon: true },
      { id: 'pacittiya-66', t: '66. ථෙය්‍යසත්ථ සික්ඛාපදය', soon: true },
      { id: 'pacittiya-67', t: '67. සංවිධාන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-68', t: '68. අරිට්ඨ සික්ඛාපදය', soon: true },
      { id: 'pacittiya-69', t: '69. උක්ඛිත්තසම්භොග සික්ඛාපදය', soon: true },
      { id: 'pacittiya-70', t: '70. කණ්ටක සික්ඛාපදය', soon: true },
      { id: 'pacittiya-71', t: '71. සහධම්මික සික්ඛාපදය', soon: true },
      { id: 'pacittiya-72', t: '72. විලෙඛන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-73', t: '73. මොහන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-74', t: '74. පහාර සික්ඛාපදය', soon: true },
      { id: 'pacittiya-75', t: '75. තලසත්තික සික්ඛාපදය', soon: true },
      { id: 'pacittiya-76', t: '76. අමූලක සික්ඛාපදය', soon: true },
      { id: 'pacittiya-77', t: '77. සඤ්චිච්ච සික්ඛාපදය', soon: true },
      { id: 'pacittiya-78', t: '78. උපස්සුති සික්ඛාපදය', soon: true },
      { id: 'pacittiya-79', t: '79. කම්මප්පටිබාහන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-80', t: '80. ඡන්දංඅදත්වාගමන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-81', t: '81. දුබ්බල සික්ඛාපදය', soon: true },
      { id: 'pacittiya-82', t: '82. පරිණාමන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-83', t: '83. අන්තෙපුර සික්ඛාපදය', soon: true },
      { id: 'pacittiya-84', t: '84. රතන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-85', t: '85. විකාලගාමප්පවෙසන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-86', t: '86. සූචිඝර සික්ඛාපදය', soon: true },
      { id: 'pacittiya-87', t: '87. මඤ්චපීඨ සික්ඛාපදය', soon: true },
      { id: 'pacittiya-88', t: '88. තූලොනද්ධ සික්ඛාපදය', soon: true },
      { id: 'pacittiya-89', t: '89. නිසීදන සික්ඛාපදය', soon: true },
      { id: 'pacittiya-90', t: '90. කණ්ඩුප්පටිච්ඡාදි සික්ඛාපදය', soon: true },
      { id: 'pacittiya-91', t: '91. වස්සිකසාටික සික්ඛාපදය', soon: true },
      { id: 'pacittiya-92', t: '92. නන්ද සික්ඛාපදය', soon: true },
    ]},
  ]},
];
const TABS = [['story', 'කථා වස්තුව'], ['kv', 'කඞ්ඛාවිතරණී'], ['s17', 'සප්තදසාකාරය']];
const vvTitle = P => (P && (P.vinita || []).some(g => /වින(්‍ය|ීත)වත්ථු නැත/.test(g.b))) ? 'ඇවැත් විනිශ්චය' : 'විනීතවත්ථු';
const TOC = (x, P) => [
  [`${x}-story`, 'කථා වස්තුව'],
  [`${x}-pada`, 'පද භාජනීය'],
  [`${x}-vinita`, vvTitle(P)],
  [`${x}-kv`, 'කඞ්ඛාවිතරණී වර්ණනාව'],
  [`${x}-s17`, 'සප්තදසාකාරය'],
];
const PAGE_DATA = { 'parajika-1': () => [window.P1, window.KV_P1], 'parajika-2': () => [window.P2, window.KV_P2], 'parajika-3': () => [window.P3, window.KV_P3], 'parajika-4': () => [window.P4, window.KV_P4], 'sanghadisesa-1': () => [window.S1, window.KV_S1], 'sanghadisesa-2': () => [window.S2, window.KV_S2], 'sanghadisesa-3': () => [window.S3, window.KV_S3], 'sanghadisesa-4': () => [window.S4, window.KV_S4], 'sanghadisesa-5': () => [window.S5, window.KV_S5], 'sanghadisesa-6': () => [window.S6, window.KV_S6], 'sanghadisesa-7': () => [window.S7, window.KV_S7], 'sanghadisesa-8': () => [window.S8, window.KV_S8], 'sanghadisesa-9': () => [window.S9, window.KV_S9], 'sanghadisesa-10': () => [window.S10, window.KV_S10], 'sanghadisesa-11': () => [window.S11, window.KV_S11], 'sanghadisesa-12': () => [window.S12, window.KV_S12], 'sanghadisesa-13': () => [window.S13, window.KV_S13], 'aniyata-1': () => [window.A1, window.KV_A1], 'aniyata-2': () => [window.A2, window.KV_A2], 'nissaggiya-1': () => [window.N1, window.KV_N1], 'nissaggiya-2': () => [window.N2, window.KV_N2], 'nissaggiya-3': () => [window.N3, window.KV_N3], 'nissaggiya-4': () => [window.N4, window.KV_N4], 'nissaggiya-5': () => [window.N5, window.KV_N5], 'nissaggiya-6': () => [window.N6, window.KV_N6], 'nissaggiya-7': () => [window.N7, window.KV_N7], 'nissaggiya-8': () => [window.N8, window.KV_N8], 'nissaggiya-9': () => [window.N9, window.KV_N9], 'nissaggiya-10': () => [window.N10, window.KV_N10], 'nissaggiya-11': () => [window.N11, window.KV_N11], 'nissaggiya-12': () => [window.N12, window.KV_N12], 'nissaggiya-13': () => [window.N13, window.KV_N13], 'nissaggiya-14': () => [window.N14, window.KV_N14], 'nissaggiya-15': () => [window.N15, window.KV_N15], 'nissaggiya-16': () => [window.N16, window.KV_N16], 'nissaggiya-17': () => [window.N17, window.KV_N17], 'nissaggiya-18': () => [window.N18, window.KV_N18], 'nissaggiya-19': () => [window.N19, window.KV_N19], 'nissaggiya-20': () => [window.N20, window.KV_N20], 'nissaggiya-21': () => [window.N21, window.KV_N21], 'nissaggiya-22': () => [window.N22, window.KV_N22], 'nissaggiya-23': () => [window.N23, window.KV_N23], 'nissaggiya-24': () => [window.N24, window.KV_N24], 'nissaggiya-25': () => [window.N25, window.KV_N25], 'nissaggiya-26': () => [window.N26, window.KV_N26], 'nissaggiya-27': () => [window.N27, window.KV_N27], 'nissaggiya-28': () => [window.N28, window.KV_N28], 'nissaggiya-29': () => [window.N29, window.KV_N29], 'nissaggiya-30': () => [window.N30, window.KV_N30], 'pacittiya-1': () => [window.C1, window.KV_C1], 'pacittiya-2': () => [window.C2, window.KV_C2], 'pacittiya-3': () => [window.C3, window.KV_C3], 'pacittiya-4': () => [window.C4, window.KV_C4], 'pacittiya-5': () => [window.C5, window.KV_C5], 'pacittiya-6': () => [window.C6, window.KV_C6], 'pacittiya-7': () => [window.C7, window.KV_C7], 'pacittiya-8': () => [window.C8, window.KV_C8], 'pacittiya-9': () => [window.C9, window.KV_C9], 'pacittiya-10': () => [window.C10, window.KV_C10], 'pacittiya-11': () => [window.C11, window.KV_C11], 'pacittiya-12': () => [window.C12, window.KV_C12], 'pacittiya-13': () => [window.C13, window.KV_C13], 'pacittiya-14': () => [window.C14, window.KV_C14], 'pacittiya-15': () => [window.C15, window.KV_C15], 'pacittiya-16': () => [window.C16, window.KV_C16], 'pacittiya-17': () => [window.C17, window.KV_C17], 'pacittiya-18': () => [window.C18, window.KV_C18], 'pacittiya-19': () => [window.C19, window.KV_C19], 'pacittiya-20': () => [window.C20, window.KV_C20], 'pacittiya-21': () => [window.C21, window.KV_C21], 'pacittiya-22': () => [window.C22, window.KV_C22], 'pacittiya-23': () => [window.C23, window.KV_C23], 'pacittiya-24': () => [window.C24, window.KV_C24], 'pacittiya-25': () => [window.C25, window.KV_C25], 'pacittiya-26': () => [window.C26, window.KV_C26], 'pacittiya-27': () => [window.C27, window.KV_C27], 'pacittiya-28': () => [window.C28, window.KV_C28], 'pacittiya-29': () => [window.C29, window.KV_C29], 'pacittiya-30': () => [window.C30, window.KV_C30] };
// page id → id prefix / data key: 'parajika-3' → 'p3', 'sanghadisesa-1' → 's1', 'aniyata-1' → 'a1'
const KEYL = { parajika: 'p', sanghadisesa: 's', aniyata: 'a', nissaggiya: 'n', pacittiya: 'c' };
const pkey = id => { const [g, n] = id.split('-'); return KEYL[g] + n; };
// rule groups by data-key letter: Sinhala / Roman / Chinese / Hindi name and number of rules
const GRP = { P: ['පාරාජික', 'Pārājika', 'Pārājika', 'पाराजिक', 4], S: ['සංඝාදිසේස', 'Saṅghādisesa', 'Saṅghādisesa', 'संघादिसेस', 13], A: ['අනියත', 'Aniyata', 'Aniyata', 'अनियत', 2], N: ['නිස්සග්ගිය පාචිත්තිය', 'Nissaggiya Pācittiya', 'Nissaggiya Pācittiya', 'निस्सग्गिय पाचित्तिय', 30], C: ['පාචිත්තිය', 'Pācittiya', 'Pācittiya', 'पाचित्तिय', 92] };
const ruleKey = P => P.key || 'P' + P.no;
const tocFor = id => PAGE_DATA[id] ? TOC(pkey(id), (PAGE_DATA[id]() || [])[0]) : id === 'bahira-nidana' && window.BN ? window.BN.tabs.map((t, i) => [`bn-${t.k}`, `${i + 1}. ${((lang === 'zh' ? window.BN_ZH : lang === 'hi' ? window.BN_HI : (LX[lang] && window[`BN_${lang.toUpperCase()}`]) || (lang === 'en' && window.BN_EN)) || { tabs: [] }).tabs[i]?.t || t.t}`])
  : id === 'nidana-uddesa' && window.NID ? [['nid-text', lang === 'zh' && window.NID_ZH ? '1. 序分原文（Nidāna）' : lang === 'hi' && window.NID_HI ? '1. निदान पाठ' : (LX[lang] && window[`NID_${lang.toUpperCase()}`]) || (lang === 'en' && window.NID_EN) ? ux('1. The Nidāna text') : '1. නිදාන පාඨය'], ...window.NID.kvGroups.map((g, i) => [`nid-kv-${i + 1}`, `2.${i + 1} ${((lang === 'zh' && window.NID_ZH) || (lang === 'hi' && window.NID_HI) || (LX[lang] && window[`NID_${lang.toUpperCase()}`]) || (lang === 'en' && window.NID_EN) || { kvGroups: [] }).kvGroups[i]?.h || g.h}`])] : null;

// ───────── සලකුණු → HTML ─────────
let tr = s => s, trPage = h => h;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ── පරිවර්තනය තුළ පාළි පද හඳුනාගැනීම (පාළි වර්ණයෙන් පෙන්වීමට) ──
let PW = null; const PWC = new Map();
const paliWords = () => {
  if (PW) return PW;
  const W = new Set(), add = t => String(t).replace(/\*\*|\[\[|\]\]/g, '').split(/[\s,.;:?!‘’“”"'()\[\]…–—\-=]+/).forEach(w => w && W.add(w.replace(/ේ/g, 'ෙ').replace(/ෝ/g, 'ො')));
  const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (k === 'p' || k === 'pt' || /Pali$/.test(k)) add(v); } else walk(v); } };
  ['BN', 'NID', 'P1', 'P2', 'P3', 'P4', 'A1', 'A2', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'N9', 'N10', 'N11', 'N12', 'N13', 'N14', 'N15', 'N16', 'N17', 'N18', 'N19', 'N20', 'N21', 'N22', 'N23', 'N24', 'N25', 'N26', 'N27', 'N28', 'N29', 'N30', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12', 'C13', 'C14', 'C15', 'C16', 'C17', 'C18', 'C19', 'C20', 'C21', 'C22', 'C23', 'C24', 'C25', 'C26', 'C27', 'C28', 'C29', 'C30'].forEach(k => window[k] && walk(window[k]));
  ['KV_N', 'KV_P1', 'KV_P2', 'KV_P3', 'KV_P4', 'KV_A1', 'KV_A2', 'KV_N1', 'KV_N2', 'KV_N3', 'KV_N4', 'KV_N5', 'KV_N6', 'KV_N7', 'KV_N8', 'KV_N9', 'KV_N10', 'KV_N11', 'KV_N12', 'KV_N13', 'KV_N14', 'KV_N15', 'KV_N16', 'KV_N17', 'KV_N18', 'KV_N19', 'KV_N20', 'KV_N21', 'KV_N22', 'KV_N23', 'KV_N24', 'KV_N25', 'KV_N26', 'KV_N27', 'KV_N28', 'KV_N29', 'KV_N30', 'KV_C1', 'KV_C2', 'KV_C3', 'KV_C4', 'KV_C5', 'KV_C6', 'KV_C7', 'KV_C8', 'KV_C9', 'KV_C10', 'KV_C11', 'KV_C12', 'KV_C13', 'KV_C14', 'KV_C15', 'KV_C16', 'KV_C17', 'KV_C18', 'KV_C19', 'KV_C20', 'KV_C21', 'KV_C22', 'KV_C23', 'KV_C24', 'KV_C25', 'KV_C26', 'KV_C27', 'KV_C28', 'KV_C29', 'KV_C30'].forEach(k => (window[k] || []).forEach(x => add(x.t || '')));
  ['ජෙට්ඨමූල', 'කත්තික', 'ආසාළ්හ', 'ආභතං'].forEach(w => W.add(w));
  return PW = { W, L: [...W] };
};
const inPW = w => {
  w = w.replace(/ේ/g, 'ෙ').replace(/ෝ/g, 'ො'); if (PWC.has(w)) return PWC.get(w);
  const { W, L } = paliWords(); let r = W.has(w) || W.has(w.replace(/ි$/, 'ී'));
  if (!r) { const st = w.replace(/ං$/, 'න්'); r = w.length >= 4 && !/\d/.test(w) && !/ය$/.test(w) && L.some(p => p.startsWith(st)); }
  PWC.set(w, r); return r;
};
const isPali = seg => { if (/^\d+$/.test(seg)) return false; const ws = seg.replace(/<[^>]+>|&#39;|&quot;/g, ' ').split(/[\s,.;:?!‘’“”"'…–—]+/).filter(Boolean); return ws.length > 0 && ws.some(w => w.length >= 3) && ws.every(w => w === '…' || w === 'පෙ' || inPW(w)); };
// වරහන් හෝ උද්ධෘත තුළ ඇති (තද නොකළ) පාළි පදද තද කරයි
const markPali = h => h.split(/(\*\*.+?\*\*|\{\{.+?\}\}|\[\[.+?\]\])/).map(t => /^(\*\*|\{\{|\[\[)/.test(t) ? t : t
  .replace(/\(([^()*\n]+?)\)/g, (m, x) => isPali(x) ? `(**${x}**)` : m)
  .replace(/([“‘])([^“”‘’*\n]+?)([”’])/g, (m, a, x, b) => isPali(x) ? `${a}**${x}**${b}` : m)).join('');
// English mode: Roman Pāḷi words (built from the same Pāḷi data) so bold Pāḷi terms get the Pāḷi colour
// English mode: decide whether a bold segment is Pāḷi, so it gets the same Pāḷi colour as in Sinhala mode.
// A word counts as Pāḷi if it is in the (romanised) Pāḷi data, has IAST marks, or never appears as an ordinary English word.
let RPW = null, ENW = null, DPW = null;
const DIAC = /[āīūṃṅñṭḍṇḷ]/i;
const enWords = t => t.toLowerCase().split(/[^a-zāīūṃṅñṭḍṇḷ’']+/).filter(Boolean).map(w => w.replace(/[’']s?$/, ''));
// Ordinary English words that the test below would take for Pāḷi (they occur only in bold, or are spelled like a Pāḷi word, e.g. pure, there).
const EN_PLAIN = new Set('a c d f pure there implored instructed insulted sly bet reconciled prison greatness investigating impatient wreaths charges larger adjusts washcloth washcloths penetration demoness steadiness remembering lamp'.split(' '));
const VI_ONLY = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const isPaliEn = seg => {
  if (!RPW) {
    RPW = new Set(); paliWords().W.forEach(w => RPW.add(roman(w).toLowerCase()));
    ENW = new Set(); Object.keys(window).filter(k => /_EN$/.test(k)).forEach(k => enWords(JSON.stringify(window[k]).replace(/\*\*.+?\*\*/g, ' ')).forEach(w => !DIAC.test(w) && !RPW.has(w) && ENW.add(w)));
  }
  if (/[\u0400-\u04ff\u3000-\u9fff\uff00-\uffef\u0900-\u097f]/.test(seg)) return false; // Russian, Chinese, Japanese or Hindi text inside the bold part
  if (lang === 'vi' && VI_ONLY.test(seg)) return false; // a Vietnamese letter means it is not Pāḷi
  const ws = enWords(seg.replace(/<[^>]+>|&#39;|&quot;/g, ' '));
  if (!ws.some(w => DIAC.test(w)) && ws.some(w => EN_PLAIN.has(w))) return false;
  return ws.length > 0 && ws.every(w => RPW.has(w) || DIAC.test(w) || (lang !== 'id' && lang !== 'vi' && !ENW.has(w))); // Indonesian and Vietnamese are not in ENW, so there only real Pāḷi words count
};
const isPaliHi = seg => {
  if (!DPW) {
    DPW = new Set();
    paliWords().W.forEach(w => DPW.add(deva(w)));
  }
  const ws = seg.replace(/<[^>]+>|&#39;|&quot;/g, ' ').split(/[\s,.;:?!‘’“”"'()\[\]…–—\-=।॥]+/).filter(Boolean);
  return ws.length > 0 && ws.some(w => w.length >= 2) && ws.every(w => w === '…' || w === 'पे' || DPW.has(w) || DPW.has(w.replace(/ं$/, 'न्')));
};
const inline = s => markPali(esc(s))
  .replace(/\{\{([res])\|(.+?)\}\}/g, (m, k, x) => `<mark class="${k}">${x}</mark>`)
  .replace(/\{\{(par|thu|duk|ana)\|(.+?)\}\}/g, (m, k, x) => `<mark class="k-${k}">${x}</mark>`)
  .replace(/\{\{c\|(.+?)\}\}/g, '<mark class="cl" title="මූල පාළියේ නැති, පැහැදිලි කිරීමට එක් කළ සටහන">$1</mark>')
  .replace(/\[\[(.+?)\]\]/g, '<span class="pl">$1</span>')
  .replace(/\(\*\*([^*]+?)\*\*\)/g, (m, x) => lang === 'hi' && isPaliHi(x) ? `(<strong class="pk">${x}</strong>)` : lang !== 'si' && /[a-zāīūṃṅñṭḍṇḷ]/i.test(x) ? `(<strong class="pk">${x}</strong>)` : m)
  .replace(/\*\*(.+?)\*\*/g, (m, x) => (lang === 'hi' ? isPaliHi(x) : lang !== 'si' ? isPaliEn(x) : isPali(x)) ? `<strong class="pk">${x}</strong>` : `<strong>${lang !== 'si' ? x.replace(/\(([^()<>]+)\)/g, (q, y) => (lang === 'hi' ? isPaliHi(y) : isPaliEn(y)) ? `(<span class="pk">${y}</span>)` : q) : x}</strong>`)
  .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
// Sinhala-script Pāḷi → Roman (IAST). Used for Pāḷi in English mode only.
const SI_C = { 'ක': 'k', 'ඛ': 'kh', 'ග': 'g', 'ඝ': 'gh', 'ඞ': 'ṅ', 'ච': 'c', 'ඡ': 'ch', 'ජ': 'j', 'ඣ': 'jh', 'ඤ': 'ñ', 'ඥ': 'jñ', 'ට': 'ṭ', 'ඨ': 'ṭh', 'ඩ': 'ḍ', 'ඪ': 'ḍh', 'ණ': 'ṇ', 'ත': 't', 'ථ': 'th', 'ද': 'd', 'ධ': 'dh', 'න': 'n', 'ප': 'p', 'ඵ': 'ph', 'බ': 'b', 'භ': 'bh', 'ම': 'm', 'ය': 'y', 'ර': 'r', 'ල': 'l', 'ළ': 'ḷ', 'ව': 'v', 'ස': 's', 'හ': 'h', 'ශ': 'ś', 'ෂ': 'ṣ', 'ෆ': 'f', 'ඟ': 'ṅg', 'ඬ': 'ṇḍ', 'ඳ': 'nd', 'ඹ': 'mb' };
const SI_V = { 'අ': 'a', 'ආ': 'ā', 'ඇ': 'æ', 'ඈ': 'ǣ', 'ඉ': 'i', 'ඊ': 'ī', 'උ': 'u', 'ඌ': 'ū', 'ඍ': 'ṛ', 'එ': 'e', 'ඒ': 'e', 'ඓ': 'ai', 'ඔ': 'o', 'ඕ': 'o', 'ඖ': 'au' };
const SI_S = { 'ා': 'ā', 'ැ': 'æ', 'ෑ': 'ǣ', 'ි': 'i', 'ී': 'ī', 'ු': 'u', 'ූ': 'ū', 'ෘ': 'ṛ', 'ෲ': 'ṝ', 'ෙ': 'e', 'ේ': 'e', 'ෛ': 'ai', 'ො': 'o', 'ෝ': 'o', 'ෞ': 'au', '්': '' };
const roman = t => {
  let o = '';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (SI_C[c]) { const n = t[i + 1]; if (n in SI_S) { o += SI_C[c] + SI_S[n]; i++; } else o += SI_C[c] + 'a'; }
    else if (SI_V[c]) o += SI_V[c];
    else if (c === 'ං') o += 'ṃ';
    else if (c === 'ඃ') o += 'ḥ';
    else if (c === '\u200D' || c === '\u200C') { }
    else o += c;
  }
  return o;
};
// Sinhala-script Pāḷi → Devanāgarī (strict transliteration). Used for Pāḷi in Hindi mode.
const SI_DC = { 'ක': 'क', 'ඛ': 'ख', 'ග': 'ग', 'ඝ': 'घ', 'ඞ': 'ङ', 'ච': 'च', 'ඡ': 'छ', 'ජ': 'ज', 'ඣ': 'झ', 'ඤ': 'ञ', 'ඥ': 'ज्ञ', 'ට': 'ट', 'ඨ': 'ठ', 'ඩ': 'ड', 'ඪ': 'ढ', 'ණ': 'ण', 'ත': 'त', 'ථ': 'थ', 'ද': 'द', 'ධ': 'ध', 'න': 'न', 'ප': 'प', 'ඵ': 'फ', 'බ': 'ब', 'භ': 'भ', 'ම': 'म', 'ය': 'य', 'ර': 'र', 'ල': 'ल', 'ළ': 'ळ', 'ව': 'व', 'ස': 'स', 'හ': 'ह', 'ශ': 'श', 'ෂ': 'ष', 'ෆ': 'फ़', 'ඟ': 'ङग', 'ඬ': 'णड', 'ඳ': 'नद', 'ඹ': 'मब' };
const SI_DV = { 'අ': 'अ', 'ආ': 'आ', 'ඇ': 'ॲ', 'ඈ': 'ॲ', 'ඉ': 'इ', 'ඊ': 'ई', 'උ': 'उ', 'ඌ': 'ऊ', 'ඍ': 'ऋ', 'ඎ': 'ॠ', 'එ': 'ए', 'ඒ': 'ए', 'ඓ': 'ऐ', 'ඔ': 'ओ', 'ඕ': 'ओ', 'ඖ': 'औ' };
const SI_DS = { 'ා': 'ा', 'ැ': 'ॅ', 'ෑ': 'ॅ', 'ි': 'ि', 'ී': 'ी', 'ු': 'ु', 'ූ': 'ू', 'ෘ': 'ृ', 'ෲ': 'ॄ', 'ෙ': 'े', 'ේ': 'े', 'ෛ': 'ै', 'ො': 'ो', 'ෝ': 'ो', 'ෞ': 'ौ', '්': '्' };
const deva = t => {
  let o = '';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (SI_DC[c]) { const n = t[i + 1]; if (n in SI_DS) { o += SI_DC[c] + SI_DS[n]; i++; } else o += SI_DC[c]; }
    else if (SI_DV[c]) o += SI_DV[c];
    else if (c === 'ං') o += 'ं';
    else if (c === 'ඃ') o += 'ः';
    else if (c === '\u200D' || c === '\u200C') { }
    else o += c;
  }
  return o;
};
const pTxt = s => lang === 'hi' ? deva(s) : lang !== 'si' ? roman(s) : s;
const paliInline = s => esc(pTxt(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

const AP_RE = /(පාරාජික[^\s<,.;:)“”]*|සංඝාදිසේස[^\s<,.;:)“”]*|සඞ්ඝාදිසෙස[^\s<,.;:)“”]*|ථුල්ලච්චය[^\s<,.;:)“”]*|දුක්කට[^\s<,.;:)“”]*|අනාපත්ති[^\s<,.;:)“”]*)/g;
const apTermsSi = h => h.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE, w => `<span class="ap ap-${w.startsWith('පාරාජික') ? 'par' : w.startsWith('සංඝ') || w.startsWith('සඞ්ඝ') ? 'sd' : w.startsWith('ථුල්ල') ? 'thu' : w.startsWith('දුක්') ? 'duk' : 'ana'}">${w}</span>`)).join('');
const AP_RE_HI = /(पाराजिक[^\s<,.;:।॥)“”]*|सङ्घादिसेस[^\s<,.;:।॥)“”]*|संघादिसेस[^\s<,.;:।॥)“”]*|थुल्लच्चय[^\s<,.;:।॥)“”]*|दुक्कट[^\s<,.;:।॥)“”]*|अनापत्ति[^\s<,.;:।॥)“”]*)/g;
const apTermsHi = h => h.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE_HI, w => `<span class="ap ap-${w.startsWith('पाराजिक') ? 'par' : w.startsWith('सङ्घ') || w.startsWith('संघ') ? 'sd' : w.startsWith('थुल्ल') ? 'thu' : w.startsWith('दुक्क') ? 'duk' : 'ana'}">${w}</span>`)).join('');
const apTerms = h => lang === 'hi' ? apTermsHi(h) : lang === 'zh' ? apTermsZh(h) : lang !== 'si' ? apTermsEn(h) : apTermsSi(h);
// English mode: the same offence colours for the Roman words (pārājika, thullaccaya, dukkaṭa, anāpatti)
const AP_RE_EN = /\b([pP]ārājik[a-zāīūṃ]*|[sS]aṅghādises[a-zāīūṃ]*|[tT]hullaccay[a-zāīūṃ]*|[dD]ukkaṭ[a-zāīūṃ]*|[aA]nāpatt[a-zāīūṃ]*)/g;
const apTermsEn = h => h.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE_EN, w => { const l = w.toLowerCase(); return `<span class="ap ap-${l.startsWith('pār') ? 'par' : l.startsWith('saṅ') ? 'sd' : l.startsWith('thu') ? 'thu' : l.startsWith('duk') ? 'duk' : 'ana'}">${w}</span>`; })).join('');
// Chinese mode: colour both Chinese offence terms and any Roman Pāḷi in parentheses
const AP_RE_ZH = /波罗夷|僧残|偷兰遮|恶作(?!疑悔|与悔恨|（kukkucca）)|无犯/g;
const apTermsZh = h => apTermsEn(h).split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE_ZH, w => `<span class="ap ap-${w === '波罗夷' ? 'par' : w === '僧残' ? 'sd' : w === '偷兰遮' ? 'thu' : w === '恶作' ? 'duk' : 'ana'}">${w}</span>`)).join('');
function blocks(src) {
  const lines = src.split('\n');
  let out = '', stack = [];
  const close = d => { while (stack.length > d) out += `</li></${stack.pop()}>`; };
  let tbl = null;
  const cell = c => { c = c.trim(); if (/^1\. .+\s2\. /.test(c)) return `<ol class="cl">${c.split(/\s+(?=\d+\. )/).map(x => `<li>${apTerms(inline(x.replace(/^\d+\. /, '')))}</li>`).join('')}</ol>`; return apTerms(inline(c)); };
  const flushT = () => { if (!tbl) return; const [hd, ...rows] = tbl; out += `<div class="tbl"><div class="scroll"><table class="kvt"><thead><tr>${hd.map(c => `<th>${inline(c.trim())}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`; tbl = null; };
  for (const raw of lines) {
    if (/^\|/.test(raw)) { close(0); const cs = raw.replace(/^\|/, '').replace(/\|\s*$/, '').replace(/\{\{(\w+)\|/g, '{{$1\u0001').split('|').map(c => c.replace(/\u0001/g, '|')); if (!cs.every(c => /^\s*:?-+:?\s*$/.test(c))) (tbl = tbl || []).push(cs); continue; }
    flushT();
    if (/^=> /.test(raw)) { close(0); out += `<div class="flow">${raw.slice(3).split(' → ').map(x => `<span class="fstep">${cell(x)}</span>`).join('<span class="farr">→</span>')}</div>`; continue; }
    if (/^### /.test(raw)) { close(0); out += `<p class="ih">${inline(raw.slice(4))}</p>`; continue; }
    if (/^!! /.test(raw)) { close(0); out += `<div class="callout">${cell(raw.slice(3))}</div>`; continue; }
    const m = raw.match(/^(\s*)(- |\d+(?:–\d+)?\. )(.*)$/);
    if (m) {
      const d = Math.floor(m[1].length / 2) + 1, tag = m[2] === '- ' ? 'ul' : 'ol';
      if (stack.length < d) { const st = tag === 'ol' ? parseInt(m[2]) : 1; out += `<${tag}${st > 1 ? ` start="${st}"` : ''}><li>`; stack.push(tag); }
      else { close(d); out += '</li><li>'; }
      const num = tag === 'ol' && /–/.test(m[2]) ? `<b>${m[2].trim()}</b> ` : '';
      out += num + apTerms(inline(m[3]));
    } else if (raw.trim()) { close(0); out += `<p>${apTerms(inline(raw))}</p>`; }
  }
  close(0); flushT();
  return out;
}

const tableHTML = (t, cls = '') => `<div class="tbl">${t.cap ? `<p class="cap">${inline(t.cap)}</p>` : ''}<div class="scroll"><table class="${cls}"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 && t.head[0] === '#' ? ' class="no"' : ''}>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;

const paliDetails = (txt, label, ref, open, verse) => `<details class="pali"${open ? ' open' : ''}><summary>${esc(label)}${ref ? `<small>${esc(ref)}</small>` : ''}</summary><div class="palibox${verse ? ' verse' : ''}">${paliInline(txt)}</div></details>`;

let spSrc = 'පාරාජිකකණ්ඩ-අට්ඨකථා'; // small label under the Samantapāsādikā cards; pageRule sets it
const spCard = n => `<aside class="sp"><div class="hd">සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය<b>${inline(n.t)}</b></div><div class="bd">${blocks(n.s)}</div>${paliDetails(n.p, 'සමන්තපාසාදිකා පාළි පාඨය', pTxt(spSrc), false)}</aside>`;

// English: lay the English data (window.PN_EN, same indexes) over the Sinhala data; keys it lacks (Pāḷi) stay.
const enOver = (a, e) => e == null ? a : typeof e === 'string' ? e : Array.isArray(a) ? a.map((x, i) => enOver(x, e[i])) : a && typeof a === 'object' ? Object.fromEntries(Object.keys(a).map(k => [k, enOver(a[k], e[k])])) : a;
const addMarks = h => h.replace(/\{\{a([12])\|(.+?)\}\}/g, '<mark class="add a$1">$2</mark>');
const ruleBox = (r, en, zh, hi) => {
  const a2 = /\{\{a2/.test(r.p), L = n => zh ? `由${n ? (n === 'first' ? '第一' : '第二') : ''}随制增补之部分` : hi ? `${n ? (n === 'first' ? 'प्रथम ' : 'द्वितीय ') : ''}अनुपञ्ञत्ति (पूरक नियम) द्वारा जोड़ा गया भाग` : en ? ux(`Part added by the ${n ? n + ' ' : ''}supplementary rule`) : `${n ? (n === 'first' ? 'පළමු ' : 'දෙවන ') : ''}අනුපඤ්ඤත්තියෙන් එක් කළ කොටස`;
  const leg = /\{\{a/.test(r.p) ? `<div class="addleg">${/\{\{a1/.test(r.p) ? `<span><mark class="add a1">&nbsp;</mark> ${L(a2 ? 'first' : '')}</span>` : ''}${a2 ? `<span><mark class="add a2">&nbsp;</mark> ${L('second')}</span>` : ''}</div>` : '';
  return `<div class="rule"><div class="lab">${esc(r.lab)}</div><div class="p">${addMarks(paliInline(r.p))}</div><div class="s">${addMarks(inline(r.s))}</div>${leg}</div>`;
};

const legend = `<div class="legend" aria-label="වර්ණ කේත">
  <span><i style="background:var(--canon)"></i>මූල පාළිය (පාරාජිකපාළි)</span>
  <span><i style="background:var(--kv)"></i>කඞ්ඛාවිතරණී</span>
  <span><i style="background:var(--sp)"></i>සමන්තපාසාදිකා</span>
  <span><i style="background:var(--pali)"></i>පාළි පාඨ</span>
  <span><i style="background:var(--par)"></i>පාරාජිකා</span>
  <span><i style="background:var(--sd)"></i>සංඝාදිසේස</span>
  <span><i style="background:var(--thu)"></i>ථුල්ලච්චය</span>
  <span><i style="background:var(--duk)"></i>දුක්කට</span>
  <span><i style="background:var(--ana)"></i>අනාපත්ති</span>
</div>`;

const KIND = { par: 'පාරාජිකා', thu: 'ථුල්ලච්චය', duk: 'දුක්කට', ana: 'අනාපත්ති' };

// ───────── පළමු පාරාජිකය ─────────
function pageRule(P, KV) {
  const K = ruleKey(P), x = K.toLowerCase(), [gs, ge, gz, gh, gn] = GRP[K[0]], vvT = vvTitle(P);
  spSrc = K[0] === 'C' ? 'පාචිත්තිය-අට්ඨකථා' : 'පාරාජිකකණ්ඩ-අට්ඨකථා';
  // English / Chinese / Hindi: text from window.PN_EN / window.PN_ZH / window.PN_HI (same indexes as PN); Pāḷi stays as it is. Rules without it stay Sinhala (or English for zh/hi).
  const Z = lang === 'zh' && window[`${K}_ZH`], H = lang === 'hi' && window[`${K}_HI`], G = LX[lang] && window[`${K}_${lang.toUpperCase()}`], E = Z || H || G || (lang === 'en' && window[`${K}_EN`]), T = (si, en, zh, hi) => Z && zh != null ? zh : H && hi != null ? hi : E ? ux(en) : si;
  if (E) P = enOver(P, E);
  const SRC = (c, si, en, zh, hi) => `<p class="secsrc">${T('මූලාශ්‍රය', 'Source', '出处', 'स्रोत')}: <span style="color:var(--${c});font-weight:700">${T(si, en, zh, hi)}</span></p>`;
  const CANON = K[0] === 'C' ? SRC('canon', 'පාචිත්තියපාළි', 'Pācittiyapāḷi (canonical text)', '《波逸提巴利》（Pācittiyapāḷi 原文）', 'पाचित्तियपाळि (मूल पालि पाठ)') : SRC('canon', 'පාරාජිකපාළි', 'Pārājikapāḷi (canonical text)', '《波罗夷巴利》（Pārājikapāḷi 原文）', 'पाराजिकपाळि (मूल पालि पाठ)'), KVSRC = SRC('kv', 'කඞ්ඛාවිතරණී අට්ඨකථා', 'Kaṅkhāvitaraṇī Commentary', '《疑惑度脱》（Kaṅkhāvitaraṇī）', 'कङ्खावितरणी अट्ठकथा');
  let h = (E && !Z && !H && !G ? zhNote() : '') + `<p class="eyebrow">${E && LX[lang] ? LX[lang].rule(tr(`${gs} උද්දේසය`), P.title, P.no, gn) : T(`${gs} උද්දේසය · ${P.title} (ශික්ෂාපද ${P.no} / ${gn})`, `${ge} Uddesa · ${P.title} (training rule ${P.no} of ${gn})`, `${gz} 诵出 · ${P.title}（第 ${P.no} / ${gn} 条学处）`, `${gh} उद्देस · ${P.title} (सिक्खापद ${P.no} / ${gn})`)}</p>
  <h2 class="title">${esc(P.name)}</h2>`;

  // ── පටිති 3 ──
  h += `<div class="tabs" role="tablist">${TABS.map(([k, t], i) => `<button role="tab" class="tabbtn" data-t="${k}" aria-selected="${i === 0}">${tr(t)}</button>`).join('')}</div><section class="tab" data-tab="story">`;
  // 1. කථා වස්තුව
  const SS = E && E.short || (window.STORY_SHORT || {})[P.id];
  h += `<h3 class="sec" id="${x}-story"><span class="n">1</span><span class="tt">${tr('කථා වස්තුව')}</span>${SS ? `<button type="button" class="stmode" role="switch" aria-checked="true" aria-label="${T('කෙටි කතා', 'Short story', '简略故事', 'संक्षिप्त कथा')}"><span class="o">${T('කෙටි', 'Short', '简略', 'संक्षिप्त')}</span><span class="o">${T('සම්පූර්ණ', 'Full', '完整', 'पूर्ण')}</span></button>` : ''}</h3>${CANON}`;
  P.stories.forEach((st, si) => {
    h += `<h4 class="sub" id="${x}-st-${st.id}">1.${si + 1} ${st.title} <span style="font-weight:400;color:var(--ink2);font-size:15px">— ${st.tag}</span></h4>`;
    if (SS && SS[si]) h += `<div class="canon st-short">${blocks(SS[si])}</div>`;
    h += `<div class="canon${SS ? ' st-full' : ''}">`;
    st.stages.forEach(sg => { h += `<h5 class="stage">${sg.h}</h5>${blocks(sg.b)}`; });
    h += `</div>${ruleBox(st.rule, E, Z, H)}${SS ? '<div class="st-full">' : ''}${(st.sp || []).map(spCard).join('')}${SS ? '</div>' : ''}`;
  });

  // 2. පද භාජනීය
  h += `<h3 class="sec" id="${x}-pada"><span class="n">2</span>${tr('පද භාජනීය')}</h3>${CANON}
  <div class="tbl"><table class="pada"><thead><tr><th>#</th><th>${T('පදය', 'Word', '词项', 'पद')}</th><th>${T('තේරුම', 'Meaning', '释义', 'अर्थ')}</th></tr></thead><tbody>
  ${P.pada.map((r, i) => `<tr><td class="no">${i + 1}</td><td class="pc">${esc(pTxt(r.w))}</td><td>${r.s.split('\n').map(inline).join('<br>')}<details class="pali mini"><summary>පාළි පාඨය<small>${pTxt('පදභාජනීය')}</small></summary><div class="palibox">${paliInline(r.p)}</div></details></td></tr>`).join('')}
  </tbody></table></div>${P.padaSp.map(spCard).join('')}`;

  // 3. විනීතවත්ථු
  h += `<h3 class="sec" id="${x}-vinita"><span class="n">3</span>${tr(vvT)}</h3>${CANON}`;
  (P.vinita || []).forEach((g, gi) => { h += `<h4 class="sub" id="${x}-vv-${gi + 1}">3.${gi + 1} ${g.h}</h4>${blocks(g.b)}${g.p ? `<details class="pali"><summary>පාළි පාඨය</summary><div class="palibox">${paliInline(g.p)}</div></details>` : ''}${(g.sp || []).map(spCard).join('')}`; });

  h += `</section><section class="tab" data-tab="kv" hidden>`;
  // 3. කඞ්ඛාවිතරණී
  let n = 0;
  h += `<h3 class="sec" id="${x}-kv"><span class="n">1</span>${tr('කඞ්ඛාවිතරණී වර්ණනාව')}</h3>${KVSRC}`;
  P.kvGroups.forEach((g, gi) => {
    h += `<h4 class="sub" id="${x}-kv-${gi + 1}">1.${gi + 1} ${g.h}</h4>`;
    g.items.forEach(it => {
      n++;
      const src = KV[it.i];
      h += `<article class="card kv" id="kv-${it.i + 1}"><div class="hd"><span class="num">§ ${it.i + 1}</span><h6>${inline(it.t)}</h6></div><div class="bd${src.v ? ' verse' : ''}">${it.table && it.s.includes('{{table}}') ? it.s.split('{{table}}').map(blocks).join(tableHTML(it.table)) : blocks(it.s) + (it.table ? tableHTML(it.table) : '')}</div>${paliDetails(src.t, 'කඞ්ඛාවිතරණී පාළි පාඨය', `§ ${it.i + 1}`, it.open, src.v)}</article>` + (P.kvSp || []).filter(x => x.kv === it.i).map(spCard).join('');
    });
  });

  const rest = (P.kvSp || []).filter(x => x.kv === -1);
  if (rest.length) h += `<h4 class="sub" id="${x}-kv-sp">${T('සමන්තපාසාදිකාවෙන් අමතර විනිශ්චය', 'Further rulings from the Samantapāsādikā', '《普端严》（Samantapāsādikā）补充裁定', 'समन्तपासादिका से अतिरिक्त विनिश्चय')}</h4>${rest.map(spCard).join('')}`;

  if (x === 's13' && window.SD_END && (lang === 'si' || sdTr())) h += sdEndKv();
  h += `</section><section class="tab" data-tab="s17" hidden>`;
  // 5. සප්තදසාකාරය
  h += `<h3 class="sec" id="${x}-s17">${tr('සප්තදසාකාරය')}</h3>${KVSRC}
  <div class="tbl"><table class="s17"><thead><tr><th>#</th><th>${T('ආකාරය', 'Aspect', '面向', 'प्रकार')}</th><th>${T('විස්තරය', 'Details', '详述', 'विवरण')}</th></tr></thead><tbody>
  ${P.s17.map((r, i) => `<tr><td class="no">${i + 1}</td><td class="ak">${esc(r.t)}</td><td>${blocks(r.s)}${(P.s17pali || [5, 6, 8]).includes(i) ? `<details class="pali mini"><summary>පාළි පාඨය<small>${esc(pTxt(r.pt))}</small></summary><div class="palibox">${paliInline(r.p)}</div></details>` : ''}</td></tr>`).join('')}
  </tbody></table></div>`;
  return h + '</section>';
}

// ───────── බාහිර නිදානය ─────────
function pageBN(B) {
  // English / Chinese / Hindi: text from window.BN_EN / window.BN_ZH / window.BN_HI (same indexes as BN); Pāḷi boxes stay as they are.
  const Z = lang === 'zh' && window.BN_ZH, H = lang === 'hi' && window.BN_HI, G = LX[lang] && window[`BN_${lang.toUpperCase()}`], E = Z || H || G || (lang === 'en' && window.BN_EN), eT = (ti, si) => E && E.tabs[ti] && (si == null ? E.tabs[ti] : E.tabs[ti].secs[si]);
  const L = (si, en, zh, hi) => Z ? zh : H ? hi : E ? ux(en) : si;
  const spP = p => p ? `<details class="pali spp"><summary>${L('සමන්තපාසාදිකා පාළි පාඨය', 'Samantapāsādikā Pāḷi text', 'Samantapāsādikā 巴利原文', 'समन्तपासादिका पालि पाठ')}<small>${pTxt('බාහිරනිදානකථා')}</small></summary><div class="palibox">${paliInline(p)}</div></details>` : '';
  let h = (E && !Z && !H && !G ? zhNote() : '') + `<p class="eyebrow">${L('හැඳින්වීම', 'Introduction', '引言', 'परिचय')}</p><h2 class="title">${E ? esc(E.title) : 'බාහිර නිදානය'}</h2>
  <p class="secsrc">${L('මූලාශ්‍රය', 'Source', '出处', 'स्रोत')}: <span style="color:var(--sp);font-weight:700">${L('සමන්තපාසාදිකා අට්ඨකථා · බාහිරනිදානකථා', 'Samantapāsādikā Commentary · Bāhiranidānakathā', '《普端严》（Samantapāsādikā）· Bāhiranidānakathā', 'समन्तपासादिका अट्ठकथा · बाहिरनिदानकथा')}</span></p>
  <div class="spx">${blocks(E ? E.intro.b : B.intro.b)}</div>${spP(B.intro.p)}`;
  h += `<div class="tabs bn" role="tablist">${B.tabs.map((t0, i) => { const t = eT(i) || t0; return `<button role="tab" class="tabbtn" data-t="${t0.k}" title="${esc(t.t)}" aria-selected="${i === 0}"><span class="tn">${i + 1}</span><span class="tl">${esc(t.st || t.t)}</span><span class="ts">${esc(t.ss || t.st || t.t)}</span></button>`; }).join('')}</div>`;
  B.tabs.forEach((t, ti) => {
    h += `<section class="tab" data-tab="${t.k}"${ti ? ' hidden' : ''}><h3 class="sec" id="bn-${t.k}"><span class="n">${ti + 1}</span>${esc((eT(ti) || t).t)}</h3>`;
    t.secs.forEach((x, si) => { const y = eT(ti, si) || x; h += `<h4 class="sub" id="bn-${t.k}-${si + 1}">${ti + 1}.${si + 1} ${esc(y.h)}</h4><div class="spx">${blocks(y.b)}</div>${spP(x.p)}`; });
    h += '</section>';
  });
  return h;
}

// ───────── නිදාන උද්දේසය ─────────
function pageNid(N, KV) {
  // English / Chinese / Hindi: text from window.NID_EN / window.NID_ZH / window.NID_HI (same indexes as NID); Pāḷi stays as it is.
  const Z = lang === 'zh' && window.NID_ZH, H = lang === 'hi' && window.NID_HI, G = LX[lang] && window[`NID_${lang.toUpperCase()}`], E = Z || H || G || (lang === 'en' && window.NID_EN);
  const L = (si, en, zh, hi) => Z ? zh : H ? hi : E ? ux(en) : si;
  const rng = a => a.length > 1 ? `§ ${a[0] + 1}–${a[a.length - 1] + 1}` : `§ ${a[0] + 1}`;
  let h = (E && !Z && !H && !G ? zhNote() : '') + `<p class="eyebrow">${L('භික්ඛු පාතිමොක්ඛය', 'Bhikkhu Pātimokkha', '比丘波罗提木叉（Bhikkhu Pātimokkha）', 'भिक्खु पातिमोक्ख')}</p><h2 class="title">${E ? esc(E.title) : 'නිදාන උද්දේසය'}</h2>
  <div class="tabs" role="tablist"><button role="tab" class="tabbtn" data-t="text" aria-selected="true">${tr('නිදාන පාඨය')}</button><button role="tab" class="tabbtn" data-t="kv" aria-selected="false">${tr('කඞ්ඛාවිතරණී')}</button></div>
  <section class="tab" data-tab="text"><h3 class="sec" id="nid-text"><span class="n">1</span>${L('නිදාන පාඨය', 'The Nidāna text', '序分原文（Nidāna）', 'निदान पाठ')}</h3><p class="secsrc">${L('මූලාශ්‍රය', 'Source', '出处', 'स्रोत')}: <span style="color:var(--canon);font-weight:700">${L('භික්ඛු පාතිමොක්ඛ පාළිය · නිදානුද්දෙසො', 'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso', 'Bhikkhu Pātimokkha 巴利原文 · Nidānuddeso', 'भिक्खु पातिमोक्ख पाळि · निदानुद्देसो')}</span></p>
  ${N.text.map((t, i) => { const y = E && E.text[i] || t; return `<div class="rule"><div class="lab">${esc(y.lab)}</div><div class="p">${paliInline(t.p).replace(/\n/g, '<br>')}</div><div class="s">${blocks(y.s)}</div></div>`; }).join('')}</section>
  <section class="tab" data-tab="kv" hidden><h3 class="sec" id="nid-kv"><span class="n">2</span>${L('කඞ්ඛාවිතරණී වර්ණනාව', 'Kaṅkhāvitaraṇī commentary', '《疑惑度脱》（Kaṅkhāvitaraṇī）', 'कङ्खावितरणी अट्ठकथा')}</h3><p class="secsrc">${L('මූලාශ්‍රය', 'Source', '出处', 'स्रोत')}: <span style="color:var(--kv);font-weight:700">${L('කඞ්ඛාවිතරණී අට්ඨකථා · නිදානවණ්ණනා', 'Kaṅkhāvitaraṇī Commentary · Nidānavaṇṇanā', '《疑惑度脱》（Kaṅkhāvitaraṇī）· Nidānavaṇṇanā', 'कङ्खावितरणी अट्ठकथा · निदानवण्णना')}</span></p>`;
  N.kvGroups.forEach((g, gi) => {
    const eg = E && E.kvGroups[gi];
    h += `<h4 class="sub" id="nid-kv-${gi + 1}">2.${gi + 1} ${esc((eg || g).h)}</h4>`;
    g.items.forEach((it, ii) => {
      const y = eg && eg.items[ii] || it;
      const src = it.i.map(i => KV[i]), verse = it.i.length === 1 && src[0].v;
      h += `<article class="card kv" id="kv-${it.i[0] + 1}"><div class="hd"><span class="num">${rng(it.i)}</span><h6>${inline(y.t)}</h6></div><div class="bd${verse ? ' verse' : ''}">${blocks(y.s)}</div><details class="pali"><summary>${L('කඞ්ඛාවිතරණී පාළි පාඨය', 'Kaṅkhāvitaraṇī Pāḷi text', 'Kaṅkhāvitaraṇī 巴利原文', 'कङ्खावितरणी पालि पाठ')}<small>${rng(it.i)}</small></summary><div class="palibox${verse ? ' verse' : ''}">${src.map(x => `<p class="${x.v && !verse ? 'pv' : ''}">${paliInline(x.t).replace(/\n/g, '<br>')}</p>`).join('')}</div></details></article>`;
    });
  });
  return h + '</section>';
}

// ───────── මුල් පිටුව ─────────
const UDN = { 'පාරාජික': 'Pārājika', 'සංඝාදිසේස': 'Saṅghādisesa', 'අනියත': 'Aniyata', 'නිස්සග්ගිය පාචිත්තිය': 'Nissaggiya Pācittiya', 'පාචිත්තිය': 'Pācittiya', 'පාටිදේසනීය': 'Pāṭidesanīya', 'සේඛිය': 'Sekhiya', 'අධිකරණසමථ': 'Adhikaraṇasamatha' };
const UDDESA = [
  ['පාරාජික', 4, 'parajika-uddesa', 4], ['සංඝාදිසේස', 13, 'sanghadisesa-uddesa', 13], ['අනියත', 2, 'aniyata-uddesa', 2], ['නිස්සග්ගිය පාචිත්තිය', 30, 'nissaggiya-uddesa', 30],
  ['පාචිත්තිය', 92, 'pacittiya-uddesa', 30], ['පාටිදේසනීය', 4], ['සේඛිය', 75], ['අධිකරණසමථ', 7],
];
function pageHome() {
  const en = lang !== 'si', T = (si, e) => LX[lang] ? ux(e) : lang === 'zh' ? ZH_EN[e] || e : lang === 'hi' ? HI_EN[e] || e : en ? e : si;
  // සිංහල හැර අන් භාෂාවල: ඒ භාෂාවට පරිවර්තනය කළ සික්ඛාපද ගණන පමණක්
  const uddesa = UDDESA.map(u => lang === 'si' || !u[2] ? u : [...u.slice(0, 3), ((NAV[1].items.find(x => x.id === u[2]) || {}).kids || []).filter(k => !k.soon && hasTr(k)).length]);
  const done = uddesa.reduce((a, u) => a + (u[3] || 0), 0), total = uddesa.reduce((a, u) => a + u[1], 0);
  const last = store.get('pm-last'), lastIt = last && NAV.flatMap(g => g.items.flatMap(it => [it, ...(it.kids || [])])).find(x => x.id === last && !x.soon);
  const ico = {
    book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    wheel: '<svg viewBox="0 0 40 40"><g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="9"/><path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32"/></g><circle cx="20" cy="20" r="4" fill="currentColor"/></svg>',
    scroll: '<svg viewBox="0 0 24 24"><path d="M7 3h11a2 2 0 0 1 2 2v2h-4M7 3a2 2 0 0 0-2 2v12a2 2 0 0 1-2 2h11a2 2 0 0 0 2-2V5a2 2 0 0 1 2-2M9 8h4M9 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const secH = (t, c) => `<h3 class="hm-h"><span class="hm-dot ${c}"></span>${t}</h3>`;
  const feat = (id, t, d, ic) => `<a class="hm-feat" href="#${id}"><span class="hm-fi">${ico[ic]}</span><span class="hm-ft"><b>${t}</b><small>${d}</small></span><span class="hm-go">${ico.arrow}</span></a>`;
  return `<div class="hm">
  <section class="hm-hero">
    <span class="hm-kick">${T('විනය පිටකය', 'Vinaya Piṭaka')}</span>
    <h2>${T('පාතිමොක්ඛ අධ්‍යයනය', 'Pātimokkha Study')}</h2>
    <p>${T('කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන් භික්ඛු පාතිමොක්ඛයේ නිදානය සහ සික්ඛාපද, මූල පාළිය, අට්ඨකථා පාඨ සහ සිංහල පරිවර්තනය සමඟ අධ්‍යයනය කරන්න.', 'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and an English translation.')}</p>
    <div class="hm-cta"><a class="hm-btn" href="#bahira-nidana">${T('අධ්‍යයනය අරඹන්න', 'Start reading')} ${ico.arrow}</a>${lastIt ? `<a class="hm-btn ghost" href="#${lastIt.id}">${T('නැවත කියවන්න', 'Continue')}: ${esc(tr(lastIt.t))}</a>` : ''}</div>
    <div class="hm-prog"><div class="hm-pt"><span>${T('සකස් කළ සික්ඛාපද', 'Rules prepared')}</span><b>${done} / ${total}</b></div><div class="hm-bar"><i style="width:${Math.max(2, done / total * 100)}%"></i></div></div>
  </section>

  ${secH(tr('හැඳින්වීම'), 'sp')}
  ${feat('bahira-nidana', tr('බාහිර නිදානය'), T('සමන්තපාසාදිකාව අනුව සංගායනා තුන සහ ලංකාවට විනය පැමිණීම', 'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā'), 'book')}

  ${secH(tr('භික්ඛු පාතිමොක්ඛය'), 'kv')}
  ${feat('nidana-uddesa', tr('නිදාන උද්දේසය'), T('නිදාන පාඨය සහ කඞ්ඛාවිතරණී නිදානවණ්ණනාව', 'The Nidāna text and the Kaṅkhāvitaraṇī commentary'), 'wheel')}
  <div class="hm-grid">${uddesa.filter(u => !['sanghadisesa-uddesa', 'aniyata-uddesa'].includes(u[2]) || hasTr(NAV[1].items.find(x => x.id === u[2]))).map(u => ['nissaggiya-uddesa', 'pacittiya-uddesa'].includes(u[2]) && !hasTr(NAV[1].items.find(x => x.id === u[2])) ? u.slice(0, 2) : u).map(([n, c, id, d]) => { const ready = d > 0, inner = `<span class="hm-n">${c}</span><b>${esc(lang === 'si' ? n : lang === 'hi' ? deva(n) : UDN[n] || n)}</b><small>${T('සික්ඛාපද', 'rules')} ${c}</small><span class="hm-st${ready ? ' on' : ''}">${ready ? `${d} / ${c} ${T('සූදානම්', 'ready')}` : tr('ළඟදී')}</span>`; return id ? `<a class="hm-c${ready ? '' : ' off'}" href="#${id}">${inner}</a>` : `<div class="hm-c off">${inner}</div>`; }).join('')}</div>

  ${secH(T('වර්ණ සංකේත', 'Colour key'), 'pali')}
  <div class="hm-key">
    <span><i style="background:var(--canon)"></i>${T('මූල පාළිය', 'Canonical Pāḷi')}</span>
    <span><i style="background:var(--kv)"></i>${T('කඞ්ඛාවිතරණී අට්ඨකථාව', 'Kaṅkhāvitaraṇī')}</span>
    <span><i style="background:var(--sp)"></i>${T('සමන්තපාසාදිකා අට්ඨකථාව', 'Samantapāsādikā')}</span>
    <span><i style="background:var(--pali)"></i>${T('පාළි පද', 'Pāḷi terms')}</span>
    <span><i style="background:var(--par)"></i>${T('පාරාජික', 'Pārājika')}</span>
    <span><i style="background:var(--sd)"></i>${T('සංඝාදිසේස', 'Saṅghādisesa')}</span>
    <span><i style="background:var(--thu)"></i>${T('ථුල්ලච්චය', 'Thullaccaya')}</span>
    <span><i style="background:var(--duk)"></i>${T('දුක්කට', 'Dukkaṭa')}</span>
    <span><i style="background:var(--ana)"></i>${T('අනාපත්ති', 'No offence')}</span>
  </div>
</div>`;
}

// ───────── සෙසු පිටු ─────────
const ph = (eyebrow, title, sub, body) => `<p class="eyebrow">${eyebrow}</p><h2 class="title">${title}</h2><p class="subtitle">${sub}</p><div class="placeholder">${body}</div>`;
// ───────── පාරාජික උද්දේසයේ අවසානය ─────────
const PU_END = {"p": "උද්දිට්ඨා ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා, යෙසං භික්ඛු අඤ්ඤතරං වා අඤ්ඤතරං වා ආපජ්ජිත්වා න ලභති භික්ඛූහි සද්ධිං සංවාසං, යථා පුරෙ තථා පච්ඡා, පාරාජිකො හොති අසංවාසො. තත්ථායස්මන්තෙ පුච්ඡාමි – ‘‘කච්චිත්ථ පරිසුද්ධා’’? දුතියම්පි පුච්ඡාමි – ‘‘කච්චිත්ථ පරිසුද්ධා’’? තතියම්පි පුච්ඡාමි – ‘‘කච්චිත්ථ පරිසුද්ධා’’? පරිසුද්ධෙත්ථායස්මන්තො, තස්මා තුණ්හී, එවමෙතං ධාරයාමීති.", "s": "ආයුෂ්මතුනි, **පාරාජිකා ධර්ම සතර** උදෙසන ලදී. මේවායින් යම්කිසි එකකට පැමිණි භික්ෂුව **භික්ෂූන් සමඟ සංවාසය නොලබයි;** පෙර (ගිහි කල) යම් සේ ද, පසු ව ද එසේ ම ය (**යථා පුරෙ තථා පච්ඡා**). පාරාජික වේ; අසංවාස වේ.\n\nඑහි ආයුෂ්මතුන්ගෙන් විචාරමි: “**කිම, මේවායින් පිරිසිදු ද?**” (**කච්චිත්ථ පරිසුද්ධා**) දෙවනුව ද විචාරමි: “කිම, මේවායින් පිරිසිදු ද?” තෙවනුව ද විචාරමි: “කිම, මේවායින් පිරිසිදු ද?”\n\nආයුෂ්මත්හු මෙහි පිරිසිදු ය; එබැවින් නිශ්ශබ්ද ය. මෙය මෙසේ දරමි.", "kv": "!! සිව්වන පාරාජික වර්ණනාව නිමි.\n\n**“උද්දිට්ඨා ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා”** (ආයුෂ්මතුනි, පාරාජිකා ධර්ම සතර උදෙසන ලදී) යනු මෙහි උදෙසන ලද පාරාජිකා පමණක් දැක්වීම යි. එකතු කොට ගත් කල වනාහි **සියලු පාරාජිකා විසි හතරක්** යැයි දත යුතු ය. කවර විසි හතර ද?\n\n1. පළමු කොට පාළියෙහි ආ **භික්ෂූන්ගේ පාරාජිකා සතර** ද, **භික්ෂුණීන්ට පමණක් වූ (අසාධාරණ) පාරාජිකා සතර** ද යන **අට** යි.\n2. ඒ අට, **පණ්ඩකාදී එකොළොස් දෙනාගේ** නුසුදුසු බව (**අභබ්බභාව**) නම් වූ පාරාජිකා එකොළොස සමඟ **දහනවය** යි.\n3. ගිහි බව පතන **භික්ෂුණියගේ විබ්භන්ත භාව** (ශාසනයෙන් බැහැර වීම) නම් පාරාජිකය සමඟ **විස්ස** යි.\n4. තවද **ලම්බී, මුදුපිට්ඨික, අනුන්ගේ අංගජාතය මුවින් ගැනීම, අනුන්ගේ අංගජාතය මත හිඳීම** යන මේ සතර වශයෙන් “**අනුලෝම පාරාජිකා සතරක්**” යැයි (ආචාර්යවරු) කියති.\n\nමෙසේ මේ සතර ද පෙර විස්ස ද එකතු කොට සියලු පාරාජිකා **විසි හතරක්** යැයි දත යුතු ය.\n\n### “න ලභති භික්ඛූහි සද්ධිං සංවාසං”\nපොහොය ආදී භේද ඇති **සංවාසය** භික්ෂූන් සමඟ නොලබයි.\n\n### “යථා පුරෙ, තථා පච්ඡා” — පෙර යම් සේ ද, පසු ව ද එසේ ම ය\nපෙර **ගිහි කල** හා **අනුපසම්පන්න කල** යම් සේ ද, පසු ව පාරාජිකයට පැමිණියේ ද එසේ ම **අසංවාස** වේ; ඔහුට භික්ෂූන් සමඟ පොහොය ආදී භේද ඇති සංවාසයක් නැත.\n\n### “තත්ථායස්මන්තෙ පුච්ඡාමි” — එහි ආයුෂ්මතුන්ගෙන් විචාරමි\nඒ පාරාජිකා සතර ගැන ආයුෂ්මතුන්ගෙන් “**කච්චිත්ථ පරිසුද්ධා**” යි විචාරමි.\n\n### “කච්චිත්ථ”\n- **කච්චි එත්ථ** — “මේ පාරාජිකා සතරෙහි කිම, පිරිසිදු ද?” යන අර්ථයි.\n- නොහොත් **කච්චි පරිසුද්ධා අත්ථ** — “කිම, පිරිසිදු වූවහු ද?” යන අර්ථයි (**අත්ථ** = **භවථ**, වූවහු ද).\n\nඉතිරි සියල්ල සෑම තැන ම පැහැදිලි ම ය.\n\n!! කඞ්ඛාවිතරණී නම් වූ පාතිමොක්ඛ වර්ණනාවෙහි පාරාජික වර්ණනාව නිමි.", "kvp": "චතුත්ථපාරාජිකවණ්ණනා නිට්ඨිතා.\n\n**උද්දිට්ඨා** **ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා**තිඉදං ඉධ උද්දිට්ඨපාරාජිකපරිදීපනමෙව. සමොධානෙත්වා පන සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි. කතමානි චතුවීසති? පාළියං ආගතානි තාව භික්ඛූනං චත්තාරි භික්ඛුනීනං අසාධාරණානි චත්තාරීති අට්ඨ, තානි එකාදසන්නං පණ්ඩකාදීනං අභබ්බභාවසඞ්ඛාතෙහි එකාදසහි පාරාජිකෙහි සද්ධිං එකූනවීසති, ගිහිභාවං පත්ථයමානාය භික්ඛුනියා විබ්භන්තභාවපාරාජිකෙන සද්ධිං වීසති, අපරානිපි ලම්බී, මුදුපිට්ඨිකො, පරස්ස අඞ්ගජාතං මුඛෙන ගණ්හාති, පරස්ස අඞ්ගජාතෙ අභිනිසීදතීති ඉමෙසං චතුන්නං වසෙන ‘‘චත්තාරි අනුලොමපාරාජිකානී’’ති වදන්ති, ඉති ඉමානි ච චත්තාරි, පුරිමානි ච වීසතීති සමොධානෙත්වා සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි. **න ලභති භික්ඛූහි සද්ධිං සංවාස**න්ති උපොසථාදිභෙදං සංවාසං භික්ඛූහි සද්ධිං න ලභති. **යථා පුරෙ, තථා පච්ඡා**ති යථා පුබ්බෙ ගිහිකාලෙ අනුපසම්පන්නකාලෙ ච, පච්ඡා පාරාජිකං ආපන්නොපි තථෙව අසංවාසො හොති, නත්ථි තස්ස භික්ඛූහි සද්ධිං උපොසථාදිභෙදො සංවාසොති. **තත්ථායස්මන්තෙ පුච්ඡාමී**ති තෙසු චතූසු පාරාජිකෙසු ආයස්මන්තෙ ‘‘කච්චිත්ථ පරිසුද්ධා’’ති පුච්ඡාමි. **කච්චිත්ථා**ති කච්චි එත්ථ, එතෙසු චතූසු පාරාජිකෙසු කච්චි පරිසුද්ධාති අත්ථො. අථ වා **කච්චිත්ථ පරිසුද්ධා**ති කච්චි පරිසුද්ධා අත්ථ, භවථාති අත්ථො. සෙසං සබ්බත්ථ උත්තානමෙවාති.\n\nකඞ්ඛාවිතරණියා පාතිමොක්ඛවණ්ණනාය\nපාරාජිකවණ්ණනා නිට්ඨිතා.", "sp": {"t": "අභබ්බ පුද්ගලයන් සහ අනුලෝම පාරාජිකා", "s": "- **නුසුදුසු (අභබ්බ) පුද්ගලයන් එකොළොස් දෙනා:**\n  - **පණ්ඩක, තිරච්ඡානගත, උභතොබ්‍යඤ්ජනක** — වස්තුවෙන් විපන්න වූ, අහේතුක ප්‍රතිසන්ධික තිදෙනා යි. ඔවුනට **ස්වර්ගය වළක්වා නැත; මාර්ගය වළක්වා ඇත.** පැවිද්ද ද ඔවුනට තහනම් බැවින් ඔවුහු ද පාරාජිකයෝ ය.\n  - **ථෙය්‍යසංවාසක, තිත්ථියපක්කන්තක, මාතුඝාතක, පිතුඝාතක, අරහන්තඝාතක, භික්ඛුනීදූසක, ලොහිතුප්පාදක, සඞ්ඝභෙදක** — තම ක්‍රියාවෙන් විපන්න ව නුසුදුසු තැනට පැමිණි අට දෙනා යි.\n  - ඔවුන් අතුරෙන් **ථෙය්‍යසංවාසක, තිත්ථියපක්කන්තක, භික්ඛුනීදූසක** යන තිදෙනාට ස්වර්ගය වළක්වා නැත; මාර්ගය වළක්වා ම ඇත. **අනෙක් පස් දෙනාට දෙක ම වළක්වා ඇත;** ඔවුහු අනතුරු භවයේ නිරයෙහි උපදින්නෝ ය.\n- ගිහි වෙසට කැමැත්ත උපදවා ගිහි ඇඳුම් හැඳි **භික්ෂුණිය** අජ්ඣාචාරයක් නොකළත් එපමණකින් ම ශ්‍රමණියක් නොවේ.\n- **අනුලෝම පාරාජිකා** — දෙදෙනාගේ රාගයෙන් සමාන බවට පැමිණි අයගේ ධර්මය “මෛථුන ධර්මය” යි කියනු ලැබේ. මේ සතර ඒ අර්ථයෙන් මෛථුනය සේවනය නොකොට ම, **මාර්ගය මාර්ගයට ඇතුළු කිරීමෙන් ම** සිදු වන බැවින් මෛථුන පාරාජිකයට අනුලෝම වේ.\n- **සංවාසය** — **පොහොය, පවාරණය, පාතිමොක්ඛ උද්දේශය, සංඝකර්ම** යන භේද ඇති සංවාසය යි.", "p": "**උද්දිට්ඨා** **ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා**ති ඉදං ඉධ උද්දිට්ඨපාරාජිකපරිදීපනමෙව. සමොධානෙත්වා පන සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි. කතමානි චතුවීසති? පාළියං ආගතානි තාව භික්ඛූනං චත්තාරි, භික්ඛුනීනං අසාධාරණානි චත්තාරීති අට්ඨ. එකාදස අභබ්බපුග්ගලා, තෙසු පණ්ඩකතිරච්ඡානගතඋභතොබ්‍යඤ්ජනකා, තයො වත්ථුවිපන්නා අහෙතුකපටිසන්ධිකා, තෙසං සග්ගො අවාරිතො මග්ගො පන වාරිතො, අභබ්බා හි තෙ මග්ගප්පටිලාභාය වත්ථුවිපන්නත්තාති. පබ්බජ්ජාපි නෙසං පටික්ඛිත්තා, තස්මා තෙපි පාරාජිකා. ථෙය්‍යසංවාසකො, තිත්ථියපක්කන්තකො, මාතුඝාතකො, පිතුඝාතකො, අරහන්තඝාතකො, භික්ඛුනීදූසකො, ලොහිතුප්පාදකො, සඞ්ඝභෙදකොති ඉමෙ අට්ඨ අත්තනො කිරියාය විපන්නත්තා අභබ්බට්ඨානං පත්තාති පාරාජිකාව. තෙසු ථෙය්‍යසංවාසකො, තිත්ථියපක්කන්තකො, භික්ඛුනීදූසකොති ඉමෙසං තිණ්ණං සග්ගො අවාරිතො මග්ගො පන වාරිතොව. ඉතරෙසං පඤ්චන්නං උභයම්පි වාරිතං. තෙ හි අනන්තරභවෙ නරකෙ නිබ්බත්තනකසත්තා. ඉති ඉමෙ ච එකාදස, පුරිමා ච අට්ඨාති එකූනවීසති. තෙ ගිහිලිඞ්ගෙ රුචිං උප්පාදෙත්වා ගිහිනිවාසනනිවත්ථාය භික්ඛුනියා සද්ධිං වීසති. සා හි අජ්ඣාචාරවීතික්කමං අකත්වාපි එත්තාවතාව අස්සමණීති ඉමානි තාව වීසති පාරාජිකානි.\n\nඅපරානිපි – ලම්බී, මුදුපිට්ඨිකො, පරස්ස අඞ්ගජාතං මුඛෙන ගණ්හාති, පරස්ස අඞ්ගජාතෙ අභිනිසීදතීති ඉමෙසං චතුන්නං වසෙන චත්තාරි අනුලොමපාරාජිකානීති වදන්ති. එතානි හි යස්මා උභින්නං රාගවසෙන සදිසභාවූපගතානං ධම්මො ‘‘මෙථුනධම්මො’’ති වුච්චති. තස්මා එතෙන පරියායෙන මෙථුනධම්මං අප්පටිසෙවිත්වායෙව කෙවලං මග්ගෙන මග්ගප්පවෙසනවසෙන ආපජ්ජිතබ්බත්තා මෙථුනධම්මපාරාජිකස්ස අනුලොමෙන්තීති අනුලොමපාරාජිකානීති වුච්චන්ති. ඉති ඉමානි ච චත්තාරි පුරිමානි ච වීසතීති සමොධානෙත්වා සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි.\n\n**න ලභති භික්ඛූහි සද්ධිං සංවාස**න්ති උපොසථ-පවාරණ-පාතිමොක්ඛුද්දෙස-සඞ්ඝකම්මප්පභෙදං භික්ඛූහි සද්ධිං සංවාසං න ලභති. **යථා පුරෙ තථා පච්ඡා**ති යථා පුබ්බෙ ගිහිකාලෙ අනුපසම්පන්නකාලෙ ච පච්ඡා පාරාජිකං ආපන්නොපි තථෙව අසංවාසො හොති. නත්ථි තස්ස භික්ඛූහි සද්ධිං උපොසථපවාරණපාතිමොක්ඛුද්දෙසසඞ්ඝකම්මප්පභෙදො සංවාසොති භික්ඛූහි සද්ධිං සංවාසං න ලභති. **තත්ථායස්මන්තෙ පුච්ඡාමී**ති තෙසු චතූසු පාරාජිකෙසු ආයස්මන්තෙ ‘‘කච්චිත්ථ පරිසුද්ධා’’ති පුච්ඡාමි. **කච්චිත්ථා**ති කච්චි එත්ථ; එතෙසු චතූසු පාරාජිකෙසු කච්චි පරිසුද්ධාති අත්ථො. අථ වා **කච්චිත්ථ පරිසුද්ධා**ති කච්චි පරිසුද්ධා අත්ථ, භවථාති අත්ථො. සෙසං සබ්බත්ථ උත්තානත්ථමෙවාති."}};
// Translation of the Pārājika uddesa page (window.PU_END_EN in pu-end-en.js, the other languages in pu-end-tr.js) laid over the Sinhala
const puTr = () => lang !== 'si' && window[`PU_END_${lang.toUpperCase()}`] || null;
// label: Sinhala, English, or the `ui` entry of the other languages
const puT = (si, en, k) => { const U = puTr(); return !U ? si : U.ui && U.ui[k] || en; };
// The Kaṅkhāvitaraṇī card of the closing is the same passage as in the fourth pārājika, so those languages reuse it
const puKv = () => { const U = puTr(), P = U && !U.kv && window[`P4_${lang.toUpperCase()}`]; return P ? P.kvGroups[2].items[0] : null; };
function pageUddesaEnd() {
  const K = puKv(), E = { ...enOver(PU_END, puTr()), ...(K ? { kv: K.s } : {}) }, T = puT;
  return `<h3 class="sec" id="pu-end">${T('පාරාජික උද්දේසයේ අවසානය', 'The end of the Pārājika Uddesa', 'end')}</h3><p class="secsrc">${T('මූලාශ්‍රය', 'Source', 'src')}: <span style="color:var(--canon);font-weight:700">${T('පාරාජිකපාළි', 'Pārājikapāḷi', 'canon')}</span> · <span style="color:var(--kv);font-weight:700">${T('කඞ්ඛාවිතරණී', 'Kaṅkhāvitaraṇī', 'ka')}</span> · <span style="color:var(--sp);font-weight:700">${T('සමන්තපාසාදිකා', 'Samantapāsādikā', 'sp')}</span></p>
    <div class="rule"><div class="lab">${T('නිගමන පාඨය', 'Closing text', 'close')}</div><div class="p">${paliInline(E.p)}</div><div class="s">${blocks(E.s)}</div></div>
    <article class="card kv"><div class="hd"><span class="num">${T('කඞ්ඛා', 'Kaṅkhā', 'tag')}</span><h6>${K ? inline(K.t) : T('“උද්දිට්ඨා ඛො…” — පාරාජිකා විසි හතර, සංවාසය සහ “කච්චිත්ථ පරිසුද්ධා”', '“Uddiṭṭhā kho…” — the twenty-four pārājikas, communion, and “kaccittha parisuddhā”')}</h6></div><div class="bd">${blocks(E.kv)}</div>${paliDetails(E.kvp, 'කඞ්ඛාවිතරණී පාළි පාඨය', pTxt('පාරාජිකකණ්ඩ'), false)}</article>
    ${spCard(E.sp)}`;
}

// Labels of the Saṅghādisesa, Aniyata and Nissaggiya opening / closing pages in Chinese and Hindi, keyed by the English label
const ZH_UD = {
  'Bhikkhu Pātimokkha': '比丘波罗提木叉（Bhikkhu Pātimokkha）', 'Source': '出处', 'Recitation text': '诵文', 'Closing text': '结诵文',
  'Saṅghādisesa Uddesa': '僧残诵（Saṅghādisesa Uddesa）', 'Aniyata Uddesa': '不定诵（Aniyata Uddesa）', 'Nissaggiya Pācittiya Uddesa': '舍堕诵（Nissaggiya Pācittiya Uddesa）',
  'The end of the Saṅghādisesa Uddesa': '僧残诵的结尾', 'The end of the Aniyata Uddesa': '不定诵的结尾', 'The end of the Nissaggiya Pācittiya Uddesa': '舍堕诵的结尾',
  'Commentary on the closing (Nigamanavaṇṇanā)': '结诵文的注释（Nigamanavaṇṇanā）', 'Kaṅkhāvitaraṇī commentary on this closing': '此结诵文的《疑惑度脱》（Kaṅkhāvitaraṇī）注释',
  'Saṅghādisesa': '僧残',
};
const HI_UD = {
  'Bhikkhu Pātimokkha': 'भिक्खु पातिमोक्ख (Bhikkhu Pātimokkha)', 'Source': 'स्रोत', 'Recitation text': 'उद्देस पाठ', 'Closing text': 'समापन पाठ',
  'Saṅghādisesa Uddesa': 'संघादिसेस उद्देस (Saṅghādisesa Uddesa)', 'Aniyata Uddesa': 'अनियत उद्देस (Aniyata Uddesa)', 'Nissaggiya Pācittiya Uddesa': 'निस्सग्गिय पाचित्तिय उद्देस (Nissaggiya Pācittiya Uddesa)',
  'The end of the Saṅghādisesa Uddesa': 'संघादिसेस उद्देस का समापन', 'The end of the Aniyata Uddesa': 'अनियत उद्देस का समापन', 'The end of the Nissaggiya Pācittiya Uddesa': 'निस्सग्गिय पाचित्तिय उद्देस का समापन',
  'Commentary on the closing (Nigamanavaṇṇanā)': 'समापन की वण्णना (Nigamanavaṇṇanā)', 'Kaṅkhāvitaraṇī commentary on this closing': 'इस समापन की कङ्खावितरणी वण्णना',
  'Saṅghādisesa': 'संघादिसेस', 'Kaṅkhā': 'कङ्खा', 'Bhikkhupātimokkha Pāḷi': 'भिक्खुपातिमोक्ख पालि', 'Pārājikapāḷi': 'पाराजिक पालि',
  'Saṅghādisesuddeso': 'सङ्घादिसेसुद्देसो', 'Aniyatuddeso': 'अनियतुद्देसो', 'Nissaggiyapācittiyā': 'निस्सग्गियपाचित्तिया',
};
// label: Sinhala when there is no translation X, otherwise English or its Chinese / Hindi
const udT = X => (si, en) => !X ? si : (lang === 'zh' ? ZH_UD[en] : lang === 'hi' ? HI_UD[en] : 0) || en;
// The data laid over the Sinhala: window.<K>_EN, _ZH, _HI
const udX = K => lang !== 'si' && window[`${K}_${lang.toUpperCase()}`] || null;
const sdTr = () => udX('SD_END');
const kaTag = () => udT(sdTr())('කඞ්ඛා', 'Kaṅkhā');
function sdEndKv() {
  if (!window.SD_END) return '';
  const E = enOver(window.SD_END, sdTr());
  return `<h4 class="sub" id="sd-end-kv">${udT(sdTr())('නිගමනවණ්ණනා', 'Commentary on the closing (Nigamanavaṇṇanā)')}</h4>
    ${E.cards.map((c, i) => `<article class="card kv"><div class="hd"><span class="num">${kaTag()}</span><h6>${inline(c.t)}</h6></div><div class="bd">${blocks(c.s)}</div>${paliDetails(c.p, sdTr() ? tr('කඞ්ඛාවිතරණී පාළි පාඨය') : 'කඞ්ඛාවිතරණී අට්ඨකථා පාළි පාඨය', pTxt(`නිගමනවණ්ණනා ${i + 1}`), false)}</article>`).join('')}`;
}
function pageSdEnd() {
  if (!window.SD_END) return '';
  const E = enOver(window.SD_END, sdTr()), T = udT(sdTr());
  return `<h3 class="sec" id="sd-end">${T('සංඝාදිසේස උද්දේසයේ අවසානය', 'The end of the Saṅghādisesa Uddesa')}</h3><p class="secsrc">${T('මූලාශ්‍රය', 'Source')}: <span style="color:var(--canon);font-weight:700">${T('භික්ඛුපාතිමොක්ඛ පාළිය', 'Bhikkhupātimokkha Pāḷi')}</span></p>
    <div class="rule"><div class="lab">${T('නිගමන පාඨය', 'Closing text')}</div><div class="p">${paliInline(E.p)}</div><div class="s">${blocks(E.s)}</div></div>
    <p class="secsrc">${T('නිගමනයේ කඞ්ඛාවිතරණී විවරණය', 'Kaṅkhāvitaraṇī commentary on this closing')}: <a href="#sanghadisesa-13">${T('සංඝාදිසේස', 'Saṅghādisesa')} 13 › ${tr('කඞ්ඛාවිතරණී')}</a></p>`;
}

function pagePjUddesa() {
  const U = (puTr() || {}).ud, T = puT;
  return `<p class="eyebrow">${tr('භික්ඛු පාතිමොක්ඛය')}</p><h2 class="title">${tr('පාරාජික උද්දේසය')}</h2><p class="subtitle">${T('පාරාජිකුද්දෙසො', lang === 'hi' ? 'पाराजिकुद्देसो' : 'Pārājikuddeso')}</p>
    <div class="rule"><div class="lab">${T('උද්දේස පාඨය', 'Recitation text', 'recit')}</div><div class="p">${paliInline('තත්‍රිමෙ චත්තාරො පාරාජිකා ධම්මා උද්දෙසං ආගච්ඡන්ති.')}</div><div class="s">${U ? inline(U.s) : 'එහි මේ පාරාජිකා ධර්ම සතර උද්දේසයට පැමිණෙත්.'}</div></div>
    <article class="card kv"><div class="hd"><span class="num">${T('කඞ්ඛා', 'Kaṅkhā', 'tag')}</span><h6>${U ? inline(U.t) : '“තත්‍රිමෙ චත්තාරො…” පද විවරණය'}</h6></div><div class="bd">${blocks(U ? U.kv : "දැන් නිදානයට අනතුරු ව එන **“තත්‍රිමෙ චත්තාරො”** යනාදි පාරාජික කාණ්ඩය යමක් ද, එහි:\n\n- **“තත්‍ර”** යනු “පාතිමොක්ඛය උදෙසන්නෙමි” යි මෙසේ කියන ලද ඒ පාතිමොක්ඛයෙහි ය.\n- **“ඉමෙ”** යනු දැන් කිය යුතු දේ ඉදිරියට ගෙන හැර දැක්වීම යි.\n- **“චත්තාරො”** යනු ගණන් සීමාව (සතරක් බව) යි.\n- **“පාරාජිකා”** යනු මේ නම ඇත්තෝ ය.\n- **“ධම්මා”** යනු ආපත්තීහු ය.\n- **“උද්දෙසං ආගච්ඡන්ති”** යනු {{r|ඒ ඒ ආපත්තියේ ස්වරූපයෙන් ම උදෙසිය යුතු බවට පැමිණෙති}} යන්න යි. {{s|නිදානයේ මෙන් “යස්ස සියා ආපත්ති” (යමකුට ආපත්තියක් වේ නම්) යන පොදු වචනයෙන් පමණක් නොවේ.}}")}</div>${paliDetails("ඉදානි යදෙතං නිදානානන්තරං **තත්‍රිමෙ චත්තාරො**තිආදි පාරාජිකකණ්ඩං, තත්ථ **තත්‍රා**ති තස්මිං ‘‘පාතිමොක්ඛං උද්දිසිස්සාමී’’ති එවං වුත්තෙ පාතිමොක්ඛෙ. **ඉමෙ**ති ඉදානි වත්තබ්බානං අභිමුඛීකරණං. **චත්තාරො**ති ගණනපරිච්ඡෙදො. **පාරාජිකා**ති එවංනාමකා. **ධම්මා**ති ආපත්තියො. **උද්දෙසං ආගච්ඡන්තී**ති සරූපෙන උද්දිසිතබ්බතං ආගච්ඡන්ති, න නිදානෙ විය ‘‘යස්ස සියා ආපත්තී’’ති සාධාරණවචනමත්තෙන.", 'කඞ්ඛාවිතරණී පාළි පාඨය', pTxt('පාරාජිකකණ්ඩ'), false)}</article>
    <div class="list4">${NAV[1].items[1].kids.map((k, i) => `<a href="#${k.id}" class="${k.soon ? 'off' : ''}"><span class="n">${i + 1}</span><span><b>${esc((U ? tr(k.t) : k.t).replace(/^\d+\.\s*/, ''))}</b>${k.soon ? '<br><small style="color:var(--ink2)">ළඟදී</small>' : `<br><span class="pl">${esc(U ? pTxt(k.pl) : k.pl)}</span>`}</span></a>`).join('')}</div>${pageUddesaEnd()}`;
}

function pageSdUddesa() {
  const U = (sdTr() || {}).ud, T = udT(U);
  return `<p class="eyebrow">${T('භික්ඛු පාතිමොක්ඛය', 'Bhikkhu Pātimokkha')}</p><h2 class="title">${T('සංඝාදිසේස උද්දේසය', 'Saṅghādisesa Uddesa')}</h2><p class="subtitle">${T('සඞ්ඝාදිසෙසුද්දෙසො', 'Saṅghādisesuddeso')}</p>
    <div class="rule"><div class="lab">${T('උද්දේස පාඨය', 'Recitation text')}</div><div class="p">${paliInline('ඉමෙ ඛො පනායස්මන්තො තෙරස සඞ්ඝාදිසෙසා ධම්මා උද්දෙසං ආගච්ඡන්ති.')}</div><div class="s">${U ? inline(U.s) : apTerms(inline('ආයුෂ්මතුනි, මේ සංඝාදිසේස ධර්ම දහතුන උද්දේසයට පැමිණෙත්.'))}</div></div>
    <article class="card kv"><div class="hd"><span class="num">${kaTag()}</span><h6>${U ? inline(U.t) : '“ඉමෙ ඛො පනායස්මන්තො…” පද විවරණය'}</h6></div><div class="bd">${blocks(U ? U.kv : "- **“ඉමෙ ඛො පන”** යනු දැන් කිය යුතු දේ ඉදිරියට ගෙන හැර දැක්වීම යි.\n- **“ආයස්මන්තො”** යනු රැස් ව සිටින භික්ෂූන් වහන්සේලා ප්‍රිය වචනයෙන් ඇමතීම යි.\n- **“තෙරස”** යනු ගණන් සීමාව (දහතුනක් බව) යි.\n- **“සඞ්ඝාදිසෙසා”** යනු මේ නම ඇත්තෝ ය.\n- **“ධම්මා”** යනු ආපත්තීහු ය.\n- **“උද්දෙසං ආගච්ඡන්ති”** යනු {{r|ඒ ඒ ආපත්තියේ ස්වරූපයෙන් ම උදෙසිය යුතු බවට පැමිණෙති}} යන්න යි. {{s|නිදානයේ මෙන් “යස්ස සියා ආපත්ති” (යමකුට ආපත්තියක් වේ නම්) යන පොදු වචනයෙන් පමණක් නොවේ.}}")}</div>${paliDetails("**ඉමෙ** **ඛො පනා**ති ඉදානි වත්තබ්බානං අභිමුඛීකරණං. **ආයස්මන්තො**ති සන්නිපතිතානං පියවචනෙන ආලපනං. **තෙරසා**ති ගණනපරිච්ඡෙදො. **සඞ්ඝාදිසෙසා**ති එවංනාමකා. **ධම්මා**ති ආපත්තියො. **උද්දෙසං ආගච්ඡන්තී**ති සරූපෙන උද්දිසිතබ්බතං ආගච්ඡන්ති, න නිදානෙ විය ‘‘යස්ස සියා ආපත්තී’’ති සාධාරණවචනමත්තෙන.", 'කඞ්ඛාවිතරණී පාළි පාඨය', pTxt('සඞ්ඝාදිසෙසකණ්ඩ'), false)}</article>
    <div class="list4 sd">${NAV[1].items[2].kids.map((k, i) => `<a href="#${k.id}" class="${k.soon ? 'off' : ''}"><span class="n">${i + 1}</span><span><b>${esc((U ? tr(k.t) : k.t).replace(/^\d+\.\s*/, ''))}</b>${k.soon ? '<br><small style="color:var(--ink2)">ළඟදී</small>' : `<br><span class="pl">${esc(U ? pTxt(k.pl) : k.pl)}</span>`}</span></a>`).join('')}</div>${pageSdEnd()}`;
}

// Aniyata opening, list and closing (window.AN_END; window.AN_END_EN / _ZH / _HI laid over it)
function pageAnUddesa() {
  const X = udX('AN_END'), { open: O, end: Z } = enOver(window.AN_END, X), T = udT(X);
  const src = `<p class="secsrc">${T('මූලාශ්‍රය', 'Source')}: <span style="color:var(--canon);font-weight:700">${T('භික්ඛුපාතිමොක්ඛ පාළිය', 'Bhikkhupātimokkha Pāḷi')}</span></p>`;
  const kv = D => `<article class="card kv"><div class="hd"><span class="num">${T('කඞ්ඛා', 'Kaṅkhā')}</span><h6>${inline(D.t)}</h6></div><div class="bd">${blocks(D.kv)}</div>${paliDetails(D.kvp, T('කඞ්ඛාවිතරණී පාළි පාඨය', tr('කඞ්ඛාවිතරණී පාළි පාඨය')), pTxt('අනියතකණ්ඩ'), false)}</article>`;
  return `<p class="eyebrow">${T('භික්ඛු පාතිමොක්ඛය', 'Bhikkhu Pātimokkha')}</p><h2 class="title">${T('අනියත උද්දේසය', 'Aniyata Uddesa')}</h2><p class="subtitle">${T('අනියතුද්දෙසො', 'Aniyatuddeso')}</p>
    ${src}<div class="rule"><div class="lab">${T('උද්දේස පාඨය', 'Recitation text')}</div><div class="p">${paliInline(O.p)}</div><div class="s">${blocks(O.s)}</div></div>${kv(O)}
    <div class="list4">${NAV[1].items.find(x => x.id === 'aniyata-uddesa').kids.map((k, i) => `<a href="#${k.id}"><span class="n">${i + 1}</span><span><b>${esc((X ? tr(k.t) : k.t).replace(/^\d+\.\s*/, ''))}</b><br><span class="pl">${esc(X ? pTxt(k.pl) : k.pl)}</span></span></a>`).join('')}</div>
    <h3 class="sec" id="an-end">${T('අනියත උද්දේසයේ අවසානය', 'The end of the Aniyata Uddesa')}</h3>${src}
    <div class="rule"><div class="lab">${T('නිගමන පාඨය', 'Closing text')}</div><div class="p">${paliInline(Z.p)}</div><div class="s">${blocks(Z.s)}</div></div>${kv(Z)}`;
}

// Nissaggiya Pācittiya opening, list and closing (window.NP_OPEN; window.NP_OPEN_EN / _ZH / _HI laid over it)
function pageNpUddesa() {
  const X = udX('NP_OPEN'), O = enOver(window.NP_OPEN, X), T = udT(X);
  const name = k => { const n = k.t.replace(/^\d+\.\s*/, ''); if (!X) return n; if (lang === 'zh' || lang === 'hi') return tr(k.t).replace(/^\d+\.\s*/, ''); const r = roman(n.replace(/ සික්ඛාපදය$/, '')); return r[0].toUpperCase() + r.slice(1) + ' Sikkhāpada'; };
  return `<p class="eyebrow">${T('භික්ඛු පාතිමොක්ඛය', 'Bhikkhu Pātimokkha')}</p><h2 class="title">${T('නිස්සග්ගිය පාචිත්තිය උද්දේසය', 'Nissaggiya Pācittiya Uddesa')}</h2><p class="subtitle">${T('නිස්සග්ගියපාචිත්තියා', 'Nissaggiyapācittiyā')}</p>
    <p class="secsrc">${T('මූලාශ්‍රය', 'Source')}: <span style="color:var(--canon);font-weight:700">${T('භික්ඛුපාතිමොක්ඛ පාළිය', 'Bhikkhupātimokkha Pāḷi')}</span></p><div class="rule"><div class="lab">${T('උද්දේස පාඨය', 'Recitation text')}</div><div class="p">${paliInline(O.p)}</div><div class="s">${blocks(O.s)}</div></div>
    <article class="card kv"><div class="hd"><span class="num">${T('කඞ්ඛා', 'Kaṅkhā')}</span><h6>${inline(O.t)}</h6></div><div class="bd">${blocks(O.kv)}</div>${paliDetails(O.kvp, T('කඞ්ඛාවිතරණී පාළි පාඨය', tr('කඞ්ඛාවිතරණී පාළි පාඨය')), pTxt('නිස්සග්ගියකණ්ඩ'), false)}</article>
    <div class="list4">${NAV[1].items.find(x => x.id === 'nissaggiya-uddesa').kids.map((k, i) => `<a href="#${k.id}" class="${k.soon ? 'off' : ''}"><span class="n">${i + 1}</span><span><b>${esc(name(k))}</b><br>${k.soon ? `<small style="color:var(--ink2)">${T('ළඟදී', tr('ළඟදී'))}</small>` : `<span class="pl">${esc(X ? pTxt(k.pl) : k.pl)}</span>`}</span></a>`).join('')}</div>
    <h3 class="sec" id="np-end">${T('නිස්සග්ගිය පාචිත්තිය උද්දේසයේ අවසානය', 'The end of the Nissaggiya Pācittiya Uddesa')}</h3><p class="secsrc">${T('මූලාශ්‍රය', 'Source')}: <span style="color:var(--canon);font-weight:700">${T('පාරාජිකපාළි', 'Pārājikapāḷi')}</span></p>
    <div class="rule"><div class="lab">${T('නිගමන පාඨය', 'Closing text')}</div><div class="p">${paliInline(O.e)}</div><div class="s">${blocks(O.es)}</div></div>`;
}

// Pācittiya opening, list by vagga and closing (window.PC_OPEN; Sinhala only so far)
const PC_VAGGA = [['මුසාවාද', 10], ['භූතගාම', 10], ['ඔවාද', 10], ['භොජන', 10], ['අචෙලක', 10], ['සුරාපාන', 10], ['සප්පාණක', 10], ['සහධම්මික', 12], ['රතන', 10]];
function pagePcUddesa() {
  const O = window.PC_OPEN, kids = NAV[1].items.find(x => x.id === 'pacittiya-uddesa').kids, src = '<p class="secsrc">මූලාශ්‍රය: <span style="color:var(--canon);font-weight:700">පාචිත්තියපාළි</span></p>';
  let n = 0;
  return `<p class="eyebrow">භික්ඛු පාතිමොක්ඛය</p><h2 class="title">පාචිත්තිය උද්දේසය</h2><p class="subtitle">සුද්ධපාචිත්තියා</p>
    ${src}<div class="rule"><div class="lab">උද්දේස පාඨය</div><div class="p">${paliInline(O.p)}</div><div class="s">${blocks(O.s)}</div></div>
    ${PC_VAGGA.map(([v, c], vi) => { const ks = kids.slice(n, n + c), from = n; n += c; return `<h3 class="sec" id="pc-v${vi + 1}"><span class="n">${vi + 1}</span>${v} වග්ගය</h3><div class="list4">${ks.map((k, i) => `<a href="#${k.id}" class="${k.soon ? 'off' : ''}"><span class="n">${from + i + 1}</span><span><b>${esc(k.t.replace(/^\d+\.\s*/, ''))}</b><br>${k.soon ? '<small style="color:var(--ink2)">ළඟදී</small>' : `<span class="pl">${esc(k.pl)}</span>`}</span></a>`).join('')}</div>`; }).join('')}
    <h3 class="sec" id="pc-end">පාචිත්තිය උද්දේසයේ අවසානය</h3>${src}
    <div class="rule"><div class="lab">නිගමන පාඨය</div><div class="p">${paliInline(O.e)}</div><div class="s">${blocks(O.es)}</div></div>`;
}

const PAGES = {
  'home': pageHome,
  'bahira-nidana': () => pageBN(window.BN),
  'nidana-uddesa': () => pageNid(window.NID, window.KV_N),
  'sanghadisesa-uddesa': pageSdUddesa,
  'parajika-uddesa': pagePjUddesa,
  'parajika-1': () => pageRule(window.P1, window.KV_P1),
  'parajika-2': () => pageRule(window.P2, window.KV_P2),
  'parajika-3': () => pageRule(window.P3, window.KV_P3),
  'parajika-4': () => pageRule(window.P4, window.KV_P4),
  'sanghadisesa-1': () => pageRule(window.S1, window.KV_S1),
  'sanghadisesa-2': () => pageRule(window.S2, window.KV_S2),
  'sanghadisesa-3': () => pageRule(window.S3, window.KV_S3),
  'sanghadisesa-4': () => pageRule(window.S4, window.KV_S4),
  'sanghadisesa-5': () => pageRule(window.S5, window.KV_S5),
  'sanghadisesa-6': () => pageRule(window.S6, window.KV_S6),
  'sanghadisesa-7': () => pageRule(window.S7, window.KV_S7),
  'sanghadisesa-8': () => pageRule(window.S8, window.KV_S8),
  'sanghadisesa-9': () => pageRule(window.S9, window.KV_S9),
  'sanghadisesa-10': () => pageRule(window.S10, window.KV_S10),
  'sanghadisesa-11': () => pageRule(window.S11, window.KV_S11),
  'sanghadisesa-12': () => pageRule(window.S12, window.KV_S12),
  'sanghadisesa-13': () => pageRule(window.S13, window.KV_S13),
  'aniyata-uddesa': pageAnUddesa,
  'aniyata-1': () => pageRule(window.A1, window.KV_A1),
  'aniyata-2': () => pageRule(window.A2, window.KV_A2),
  'nissaggiya-uddesa': pageNpUddesa,
  'nissaggiya-1': () => pageRule(window.N1, window.KV_N1),
  'nissaggiya-2': () => pageRule(window.N2, window.KV_N2),
  'nissaggiya-3': () => pageRule(window.N3, window.KV_N3),
  'nissaggiya-4': () => pageRule(window.N4, window.KV_N4),
  'nissaggiya-5': () => pageRule(window.N5, window.KV_N5),
  'nissaggiya-6': () => pageRule(window.N6, window.KV_N6),
  'nissaggiya-7': () => pageRule(window.N7, window.KV_N7),
  'nissaggiya-8': () => pageRule(window.N8, window.KV_N8),
  'nissaggiya-9': () => pageRule(window.N9, window.KV_N9),
  'nissaggiya-10': () => pageRule(window.N10, window.KV_N10),
  'nissaggiya-11': () => pageRule(window.N11, window.KV_N11),
  'nissaggiya-12': () => pageRule(window.N12, window.KV_N12),
  'nissaggiya-13': () => pageRule(window.N13, window.KV_N13),
  'nissaggiya-14': () => pageRule(window.N14, window.KV_N14),
  'nissaggiya-15': () => pageRule(window.N15, window.KV_N15),
  'nissaggiya-16': () => pageRule(window.N16, window.KV_N16),
  'nissaggiya-17': () => pageRule(window.N17, window.KV_N17),
  'nissaggiya-18': () => pageRule(window.N18, window.KV_N18),
  'nissaggiya-19': () => pageRule(window.N19, window.KV_N19),
  'nissaggiya-20': () => pageRule(window.N20, window.KV_N20),
  'nissaggiya-21': () => pageRule(window.N21, window.KV_N21),
  'nissaggiya-22': () => pageRule(window.N22, window.KV_N22),
  'nissaggiya-23': () => pageRule(window.N23, window.KV_N23),
  'nissaggiya-24': () => pageRule(window.N24, window.KV_N24),
  'nissaggiya-25': () => pageRule(window.N25, window.KV_N25),
  'nissaggiya-26': () => pageRule(window.N26, window.KV_N26),
  'nissaggiya-27': () => pageRule(window.N27, window.KV_N27),
  'nissaggiya-28': () => pageRule(window.N28, window.KV_N28),
  'nissaggiya-29': () => pageRule(window.N29, window.KV_N29),
  'nissaggiya-30': () => pageRule(window.N30, window.KV_N30),
  'pacittiya-uddesa': pagePcUddesa,
  'pacittiya-1': () => pageRule(window.C1, window.KV_C1),
  'pacittiya-2': () => pageRule(window.C2, window.KV_C2),
  'pacittiya-3': () => pageRule(window.C3, window.KV_C3),
  'pacittiya-4': () => pageRule(window.C4, window.KV_C4),
  'pacittiya-5': () => pageRule(window.C5, window.KV_C5),
  'pacittiya-6': () => pageRule(window.C6, window.KV_C6),
  'pacittiya-7': () => pageRule(window.C7, window.KV_C7),
  'pacittiya-8': () => pageRule(window.C8, window.KV_C8),
  'pacittiya-9': () => pageRule(window.C9, window.KV_C9),
  'pacittiya-10': () => pageRule(window.C10, window.KV_C10),
  'pacittiya-11': () => pageRule(window.C11, window.KV_C11),
  'pacittiya-12': () => pageRule(window.C12, window.KV_C12),
  'pacittiya-13': () => pageRule(window.C13, window.KV_C13),
  'pacittiya-14': () => pageRule(window.C14, window.KV_C14),
  'pacittiya-15': () => pageRule(window.C15, window.KV_C15),
  'pacittiya-16': () => pageRule(window.C16, window.KV_C16),
  'pacittiya-17': () => pageRule(window.C17, window.KV_C17),
  'pacittiya-18': () => pageRule(window.C18, window.KV_C18),
  'pacittiya-19': () => pageRule(window.C19, window.KV_C19),
  'pacittiya-20': () => pageRule(window.C20, window.KV_C20),
  'pacittiya-21': () => pageRule(window.C21, window.KV_C21),
  'pacittiya-22': () => pageRule(window.C22, window.KV_C22),
  'pacittiya-23': () => pageRule(window.C23, window.KV_C23),
  'pacittiya-24': () => pageRule(window.C24, window.KV_C24),
  'pacittiya-25': () => pageRule(window.C25, window.KV_C25),
  'pacittiya-26': () => pageRule(window.C26, window.KV_C26),
  'pacittiya-27': () => pageRule(window.C27, window.KV_C27),
  'pacittiya-28': () => pageRule(window.C28, window.KV_C28),
  'pacittiya-29': () => pageRule(window.C29, window.KV_C29),
  'pacittiya-30': () => pageRule(window.C30, window.KV_C30),
};

// ───────── පටුන ─────────
const side = document.getElementById('side'), main = document.getElementById('main');
let navOpen = null, pendingToc = null;
const topOf = cur => { for (const g of NAV) for (const it of g.items) if (it.id === cur || (it.kids || []).some(k => k.id === cur)) return it.id; return null; };
// තෝරාගත් භාෂාවෙන් පරිවර්තනය ඇති පිටු පමණක් මෙනුවේ පෙන්වීම (සිංහල නම් සියල්ල)
const hasTr = it => {
  if (lang === 'si') return true;
  const U = lang.toUpperCase(), w = k => !!window[`${k}_${U}`];
  const m = it.id.match(/^(parajika|sanghadisesa|aniyata|nissaggiya|pacittiya)-(\d+)$/);
  const own = m ? w(pkey(it.id).toUpperCase()) : it.id === 'bahira-nidana' ? w('BN') : it.id === 'nidana-uddesa' ? w('NID') : false;
  return own || (it.kids || []).some(hasTr);
};
function drawNav(cur) {
  const link = it => `<a href="#${it.id}" class="${it.id === cur ? 'on' : ''} ${it.soon ? 'off' : ''}">${esc(tr(it.t))}${it.soon ? `<span class="soon">${tr('ළඟදී')}</span>` : ''}</a>`;
  const toc = id => `<div class="toc">${tocFor(id).map(([i, t]) => `<a href="#${id}" data-toc="${i}" data-pg="${id}">${esc(tr(t))}</a>`).join('')}</div>`;
  const item = it => {
    const body = it.kids ? `<div class="sub">${it.kids.map(k => link(k) + (k.id === cur && tocFor(k.id) ? toc(k.id) : '')).join('')}</div>` : tocFor(it.id) ? toc(it.id) : '';
    if (!body) return link(it);
    const open = navOpen === it.id;
    return `<div class="nx${open ? ' open' : ''}"><div class="nrow">${link(it)}<button class="ntog" data-tog="${it.id}" aria-expanded="${open}" aria-label="${tr(open ? 'හකුළන්න' : 'දිග හරින්න')}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>${open ? body : ''}</div>`;
  };
  side.innerHTML = `<a href="#home" class="nhome ${cur === 'home' ? 'on' : ''}">${tr('මුල් පිටුව')}</a>` + NAV.map(g => { const its = g.items.filter(hasTr); return its.length ? `<div class="grp">${tr(g.grp)}</div>${its.map(it => item(it.kids ? { ...it, kids: it.kids.filter(k => hasTr(k) && !(k.soon && it.id === 'pacittiya-uddesa')) } : it)).join('')}` : ''; }).join('');
}

let spy;
function route() {
  let id = location.hash.slice(1) || 'home';
  let anchor = null;
  if (!PAGES[id]) { anchor = id; id = 'parajika-1'; }
  if (!anchor && pendingToc) { anchor = pendingToc; pendingToc = null; }
  if (main.dataset.page !== id) {
    navOpen = topOf(id);
    main.innerHTML = trPage(PAGES[id]());
    main.dataset.page = id;
    if (id !== 'home') store.set('pm-last', id);
    bindPage();
    if (!anchor) window.scrollTo(0, 0);
  }
  drawNav(id);
  document.body.classList.remove('navopen');
  if (anchor) reveal(anchor);
  watch();
}
function showTab(k) {
  main.querySelectorAll('section.tab').forEach(x => x.hidden = x.dataset.tab !== k);
  main.querySelectorAll('.tabbtn').forEach(b => b.setAttribute('aria-selected', b.dataset.t === k));
  watch();
}
function reveal(id) {
  const el = document.getElementById(id); if (!el) return;
  const t = el.closest('section.tab'); if (t && t.hidden) showTab(t.dataset.tab);
  el.scrollIntoView();
}
function bindPage() {
  main.querySelectorAll('.tabbtn').forEach(b => b.addEventListener('click', () => { showTab(b.dataset.t); main.querySelector('.tabs').scrollIntoView(); }));
  const sm = main.querySelector('.stmode');
  if (sm) {
    const setMode = m => { document.body.classList.toggle('story-full', m === 'full'); sm.setAttribute('aria-checked', m === 'short'); };
    setMode(store.get('storyMode') || 'short');
    sm.addEventListener('click', () => { const m = document.body.classList.contains('story-full') ? 'short' : 'full'; store.set('storyMode', m); setMode(m); });
  }
  for (const c of main.querySelectorAll('.stack td')) { let i = 0, q = c; while (q = q.previousElementSibling) i++; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; }
  document.getElementById('openAll')?.addEventListener('click', () => main.querySelectorAll('details.pali').forEach(d => d.open = true));
  document.getElementById('closeAll')?.addEventListener('click', () => main.querySelectorAll('details.pali').forEach(d => d.open = false));
}
function watch() {
  spy?.disconnect();
  const pid = main.dataset.page || ''; if (!tocFor(pid)) return;
  const secs = tocFor(pid).map(([id]) => document.getElementById(id)).filter(x => x && !x.closest('section.tab')?.hidden);
  if (!secs.length) return;
  spy = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) side.querySelectorAll('[data-toc]').forEach(a => a.classList.toggle('cur', a.dataset.toc === e.target.id));
  }, { rootMargin: '-70px 0px -70% 0px' });
  secs.forEach(s => spy.observe(s));
}
side.addEventListener('click', e => {
  const t = e.target.closest('[data-tog]');
  if (t) { navOpen = navOpen === t.dataset.tog ? null : t.dataset.tog; drawNav(main.dataset.page); watch(); return; }
  const a = e.target.closest('a[data-toc]');
  if (!a) return;
  e.preventDefault(); document.body.classList.remove('navopen');
  if (a.dataset.pg !== main.dataset.page) { pendingToc = a.dataset.toc; location.hash = a.dataset.pg; }
  else reveal(a.dataset.toc);
});
addEventListener('hashchange', route);

// ───────── සැකසුම් ─────────
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const $ = id => document.getElementById(id);

// භාෂාව
const EN = {
  'පාතිමොක්ඛ අධ්‍යයනය': 'Pātimokkha Study', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': 'Based on the Kaṅkhāvitaraṇī commentary',
  'සිංහල හෝ English අකුරෙන් සොයන්න': 'Search in Sinhala or English letters', 'සොයන්න': 'Search', 'සැකසුම්': 'Settings', 'පටුන': 'Contents',
  'පෙනුම': 'Appearance', 'ආලෝක': 'Light', 'අඳුරු': 'Dark', 'අකුරු ප්‍රමාණය': 'Text size', 'භාෂාව': 'Language', 'යෙදුම': 'App',
  'යෙදුම install කරන්න': 'Install the app', 'Install කරන ආකාරය (Android · iPhone · Windows)': 'How to install (Android · iPhone · Windows)',
  'Offline ZIP ගොනුව බාගන්න': 'Download offline ZIP', 'යාවත්කාලීන පරීක්ෂා කරන්න': 'Check for updates', 'යෙදුම install කරන ආකාරය': 'How to install the app',
  'හැඳින්වීම': 'Introduction', 'භික්ඛු පාතිමොක්ඛය': 'Bhikkhu Pātimokkha', 'බාහිර නිදානය': 'Bāhira Nidāna', 'නිදාන උද්දේසය': 'Nidāna Uddesa',
  'පාරාජික උද්දේසය': 'Pārājika Uddesa', 'සංඝාදිසේස උද්දේසය': 'Saṅghādisesa Uddesa', 'අනියත උද්දේසය': 'Aniyata Uddesa', 'නිස්සග්ගිය පාචිත්තිය උද්දේසය': 'Nissaggiya Pācittiya Uddesa', 'පාචිත්තිය උද්දේසය': 'Pācittiya Uddesa',
  '1. පඨමඅනියත සික්ඛාපදය': '1. Paṭhama-aniyata Sikkhāpada', '2. දුතියඅනියත සික්ඛාපදය': '2. Dutiya-aniyata Sikkhāpada', '1. කථින සික්ඛාපදය': '1. Kathina Sikkhāpada',
  '2. උදොසිත සික්ඛාපදය': '2. Udosita Sikkhāpada',
  '3. අකාලචීවර සික්ඛාපදය': '3. Akālacīvara Sikkhāpada',
  '4. පුරාණචීවර සික්ඛාපදය': '4. Purāṇacīvara Sikkhāpada',
  '5. චීවරපටිග්ගහණ සික්ඛාපදය': '5. Cīvarapaṭiggahaṇa Sikkhāpada',
  '6. අඤ්ඤාතකවිඤ්ඤත්ති සික්ඛාපදය': '6. Aññātakaviññatti Sikkhāpada',
  '7. තතුත්තරි සික්ඛාපදය': '7. Tatuttari Sikkhāpada',
  '8. පඨමඋපක්ඛට සික්ඛාපදය': '8. Paṭhama-upakkhaṭa Sikkhāpada',
  '9. දුතියඋපක්ඛට සික්ඛාපදය': '9. Dutiya-upakkhaṭa Sikkhāpada',
  '10. රාජ සික්ඛාපදය': '10. Rāja Sikkhāpada',
  '11. කොසිය සික්ඛාපදය': '11. Kosiya Sikkhāpada',
  '12. සුද්ධකාළක සික්ඛාපදය': '12. Suddhakāḷaka Sikkhāpada',
  '13. ද්වෙභාග සික්ඛාපදය': '13. Dvebhāga Sikkhāpada',
  '14. ඡබ්බස්ස සික්ඛාපදය': '14. Chabbassa Sikkhāpada',
  '15. නිසීදනසන්ථත සික්ඛාපදය': '15. Nisīdanasanthata Sikkhāpada',
  '16. එළකලොම සික්ඛාපදය': '16. Eḷakaloma Sikkhāpada',
  '17. එළකලොමධොවාපන සික්ඛාපදය': '17. Eḷakalomadhovāpana Sikkhāpada',
  '18. රූපිය සික්ඛාපදය': '18. Rūpiya Sikkhāpada',
  '19. රූපියසංවොහාර සික්ඛාපදය': '19. Rūpiyasaṃvohāra Sikkhāpada',
  '20. කයවික්කය සික්ඛාපදය': '20. Kayavikkaya Sikkhāpada',
  '21. පත්ත සික්ඛාපදය': '21. Patta Sikkhāpada',
  '22. ඌනපඤ්චබන්ධන සික්ඛාපදය': '22. Ūnapañcabandhana Sikkhāpada',
  '23. භෙසජ්ජ සික්ඛාපදය': '23. Bhesajja Sikkhāpada',
  '24. වස්සිකසාටික සික්ඛාපදය': '24. Vassikasāṭika Sikkhāpada',
  '25. චීවරඅච්ඡින්දන සික්ඛාපදය': '25. Cīvara-acchindana Sikkhāpada',
  '26. සුත්තවිඤ්ඤත්ති සික්ඛාපදය': '26. Suttaviññatti Sikkhāpada',
  '27. මහාපෙසකාර සික්ඛාපදය': '27. Mahāpesakāra Sikkhāpada',
  '28. අච්චෙකචීවර සික්ඛාපදය': '28. Accekacīvara Sikkhāpada',
  '29. සාසඞ්ක සික්ඛාපදය': '29. Sāsaṅka Sikkhāpada',
  '30. පරිණත සික්ඛාපදය': '30. Pariṇata Sikkhāpada',
  '1. සුක්කවිස්සට්ඨි සික්ඛාපදය': '1. Sukkavissaṭṭhi Sikkhāpada',
  '2. කායසංසග්ග සික්ඛාපදය': '2. Kāyasaṃsagga Sikkhāpada',
  '3. දුට්ඨුල්ලවාචා සික්ඛාපදය': '3. Duṭṭhullavācā Sikkhāpada',
  '4. අත්තකාමපාරිචරිය සික්ඛාපදය': '4. Attakāmapāricariya Sikkhāpada',
  '5. සඤ්චරිත්ත සික්ඛාපදය': '5. Sañcaritta Sikkhāpada',
  '6. කුටිකාර සික්ඛාපදය': '6. Kuṭikāra Sikkhāpada',
  '7. විහාරකාර සික්ඛාපදය': '7. Vihārakāra Sikkhāpada',
  '8. දුට්ඨදොස සික්ඛාපදය': '8. Duṭṭhadosa Sikkhāpada',
  '9. දුතියදුට්ඨදොස සික්ඛාපදය': '9. Dutiyaduṭṭhadosa Sikkhāpada',
  '10. සඞ්ඝභෙද සික්ඛාපදය': '10. Saṅghabheda Sikkhāpada',
  '11. භෙදානුවත්තක සික්ඛාපදය': '11. Bhedānuvattaka Sikkhāpada',
  '12. දුබ්බච සික්ඛාපදය': '12. Dubbaca Sikkhāpada',
  '13. කුලදූසක සික්ඛාපදය': '13. Kuladūsaka Sikkhāpada',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. Methunadhamma Sikkhāpada', '2. අදින්නාදාන සික්ඛාපදය': '2. Adinnādāna Sikkhāpada',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. Manussaviggaha Sikkhāpada', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. Uttarimanussadhamma Sikkhāpada',
  'ළඟදී': 'Soon', 'මුල් පිටුව': 'Home', 'කථා වස්තුව': 'Origin story', 'පද භාජනීය': 'Word analysis', 'විනීතවත්ථු': 'Case rulings', 'ඇවැත් විනිශ්චය': 'Rulings on offences',
  'කඞ්ඛාවිතරණී වර්ණනාව': 'Kaṅkhāvitaraṇī commentary', 'කඞ්ඛාවිතරණී': 'Kaṅkhāvitaraṇī', 'සප්තදසාකාරය': 'Seventeen aspects',
  'නිදාන පාඨය': 'Nidāna text', '1. නිදාන පාඨය': '1. Nidāna text',
  'මූලාශ්‍රය:': 'Source:', 'කඞ්ඛාවිතරණී පාළි පාඨය': 'Kaṅkhāvitaraṇī Pāḷi text', 'සමන්තපාසාදිකා පාළි පාඨය': 'Samantapāsādikā Pāḷi text',
  'පාළි පාඨය': 'Pāḷi text', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය': 'Samantapāsādikā ruling',
  'පටුන හකුළන්න / දිග හරින්න': 'Collapse / expand contents', 'මකන්න': 'Clear', 'අකුරු කුඩා කරන්න': 'Smaller text', 'අකුරු විශාල කරන්න': 'Larger text', 'අ−': 'A−', 'අ+': 'A+',
  'හකුළන්න': 'Collapse', 'දිග හරින්න': 'Expand', 'වසන්න': 'Close',
};
// 简体中文 UI labels (same keys as EN).
const ZH = {
  'පාතිමොක්ඛ අධ්‍යයනය': '波罗提木叉研习', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': '依据《疑惑度脱》（Kaṅkhāvitaraṇī）注疏',
  'සිංහල හෝ English අකුරෙන් සොයන්න': '以中文、僧伽罗文或罗马字母搜索', 'සොයන්න': '搜索', 'සැකසුම්': '设置', 'පටුන': '目录',
  'පෙනුම': '外观', 'ආලෝක': '浅色', 'අඳුරු': '深色', 'අකුරු ප්‍රමාණය': '字号', 'භාෂාව': '语言', 'යෙදුම': '应用',
  'යෙදුම install කරන්න': '安装应用', 'Install කරන ආකාරය (Android · iPhone · Windows)': '安装方法（Android · iPhone · Windows）',
  'Offline ZIP ගොනුව බාගන්න': '下载离线 ZIP', 'යාවත්කාලීන පරීක්ෂා කරන්න': '检查更新', 'යෙදුම install කරන ආකාරය': '如何安装应用',
  'හැඳින්වීම': '引言', 'භික්ඛු පාතිමොක්ඛය': '比丘波罗提木叉（Bhikkhu Pātimokkha）', 'බාහිර නිදානය': '外因缘（Bāhira Nidāna）', 'නිදාන උද්දේසය': '因缘诵（Nidāna Uddesa）',
  'පාරාජික උද්දේසය': '波罗夷诵（Pārājika Uddesa）', 'සංඝාදිසේස උද්දේසය': '僧残诵（Saṅghādisesa Uddesa）',
  'අනියත උද්දේසය': '不定诵（Aniyata Uddesa）', 'නිස්සග්ගිය පාචිත්තිය උද්දේසය': '舍堕诵（Nissaggiya Pācittiya Uddesa）',
  '1. පඨමඅනියත සික්ඛාපදය': '1. 第一不定学处（Paṭhama-aniyata）',
  '2. දුතියඅනියත සික්ඛාපදය': '2. 第二不定学处（Dutiya-aniyata）',
  '1. කථින සික්ඛාපදය': '1. 迦提那学处（Kathina）',
  '2. උදොසිත සික්ඛාපදය': '2. 离衣宿学处（Udosita）',
  '3. අකාලචීවර සික්ඛාපදය': '3. 非时衣学处（Akālacīvara）',
  '4. පුරාණචීවර සික්ඛාපදය': '4. 旧衣学处（Purāṇacīvara）',
  '5. චීවරපටිග්ගහණ සික්ඛාපදය': '5. 受取衣学处（Cīvarapaṭiggahaṇa）',
  '6. අඤ්ඤාතකවිඤ්ඤත්ති සික්ඛාපදය': '6. 向非亲乞求学处（Aññātakaviññatti）',
  '7. තතුත්තරි සික්ඛාපදය': '7. 过量受取学处（Tatuttari）',
  '8. පඨමඋපක්ඛට සික්ඛාපදය': '8. 第一准备学处（Paṭhama-upakkhaṭa）',
  '9. දුතියඋපක්ඛට සික්ඛාපදය': '9. 第二准备学处（Dutiya-upakkhaṭa）',
  '10. රාජ සික්ඛාපදය': '10. 王学处（Rāja）',
  '11. කොසිය සික්ඛාපදය': '11. 蚕丝学处（Kosiya）',
  '12. සුද්ධකාළක සික්ඛාපදය': '12. 纯黑学处（Suddhakāḷaka）',
  '13. ද්වෙභාග සික්ඛාපදය': '13. 二分学处（Dvebhāga）',
  '14. ඡබ්බස්ස සික්ඛාපදය': '14. 六年学处（Chabbassa）',
  '15. නිසීදනසන්ථත සික්ඛාපදය': '15. 坐垫敷具学处（Nisīdanasanthata）',
  '16. එළකලොම සික්ඛාපදය': '16. 羊毛学处（Eḷakaloma）',
  '17. එළකලොමධොවාපන සික්ඛාපදය': '17. 令洗羊毛学处（Eḷakalomadhovāpana）',
  '18. රූපිය සික්ඛාපදය': '18. 金银学处（Rūpiya）',
  '19. රූපියසංවොහාර සික්ඛාපදය': '19. 金银交易学处（Rūpiyasaṃvohāra）',
  '20. කයවික්කය සික්ඛාපදය': '20. 买卖学处（Kayavikkaya）',
  '21. පත්ත සික්ඛාපදය': '21. 钵学处（Patta）',
  '22. ඌනපඤ්චබන්ධන සික්ඛාපදය': '22. 未满五补学处（Ūnapañcabandhana）',
  '23. භෙසජ්ජ සික්ඛාපදය': '23. 药学处（Bhesajja）',
  '24. වස්සිකසාටික සික්ඛාපදය': '24. 雨浴衣学处（Vassikasāṭika）',
  '25. චීවරඅච්ඡින්දන සික්ඛාපදය': '25. 夺衣学处（Cīvara-acchindana）',
  '26. සුත්තවිඤ්ඤත්ති සික්ඛාපදය': '26. 乞线学处（Suttaviññatti）',
  '27. මහාපෙසකාර සික්ඛාපදය': '27. 大织师学处（Mahāpesakāra）',
  '28. අච්චෙකචීවර සික්ඛාපදය': '28. 急施衣学处（Accekacīvara）',
  '29. සාසඞ්ක සික්ඛාපදය': '29. 有危险学处（Sāsaṅka）',
  '30. පරිණත සික්ඛාපදය': '30. 已转向学处（Pariṇata）',
  '1. සුක්කවිස්සට්ඨි සික්ඛාපදය': '1. 出精学处（Sukkavissaṭṭhi）',
  '2. කායසංසග්ග සික්ඛාපදය': '2. 身触学处（Kāyasaṃsagga）',
  '3. දුට්ඨුල්ලවාචා සික්ඛාපදය': '3. 粗恶语学处（Duṭṭhullavācā）',
  '4. අත්තකාමපාරිචරිය සික්ඛාපදය': '4. 赞自供养学处（Attakāmapāricariya）',
  '5. සඤ්චරිත්ත සික්ඛාපදය': '5. 媒合学处（Sañcaritta）',
  '6. කුටිකාර සික්ඛාපදය': '6. 造小屋学处（Kuṭikāra）',
  '7. විහාරකාර සික්ඛාපදය': '7. 造大寺学处（Vihārakāra）',
  '8. දුට්ඨදොස සික්ඛාපදය': '8. 无根谤学处（Duṭṭhadosa）',
  '9. දුතියදුට්ඨදොස සික්ඛාපදය': '9. 假根谤学处（Dutiyaduṭṭhadosa）',
  '10. සඞ්ඝභෙද සික්ඛාපදය': '10. 破僧学处（Saṅghabheda）',
  '11. භෙදානුවත්තක සික්ඛාපදය': '11. 随破僧学处（Bhedānuvattaka）',
  '12. දුබ්බච සික්ඛාපදය': '12. 恶口学处（Dubbaca）',
  '13. කුලදූසක සික්ඛාපදය': '13. 污家学处（Kuladūsaka）',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. 淫欲法学处（Methunadhamma）', '2. අදින්නාදාන සික්ඛාපදය': '2. 不与取学处（Adinnādāna）',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. 断人命学处（Manussaviggaha）', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. 上人法学处（Uttarimanussadhamma）',
  'ළඟදී': '即将推出', 'මුල් පිටුව': '首页',
  'පාළි පාඨය': '巴利原文', 'කඞ්ඛාවිතරණී පාළි පාඨය': 'Kaṅkhāvitaraṇī 巴利原文', 'සමන්තපාසාදිකා පාළි පාඨය': 'Samantapāsādikā 巴利原文', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය': 'Samantapāsādikā 裁定',
  'කථා වස්තුව': '缘起故事', 'පද භාජනීය': '词句解释', 'විනීතවත්ථු': '判例', 'ඇවැත් විනිශ්චය': '犯戒的判定',
  'කඞ්ඛාවිතරණී වර්ණනාව': '《疑惑度脱》（Kaṅkhāvitaraṇī）注释', 'කඞ්ඛාවිතරණී': '疑惑度脱', 'සප්තදසාකාරය': '十七方面',
  'නිදාන පාඨය': '序分原文', '1. නිදාන පාඨය': '1. 序分原文', 'මූලාශ්‍රය:': '出处:',
  'පටුන හකුළන්න / දිග හරින්න': '收起 / 展开目录', 'මකන්න': '清除', 'අකුරු කුඩා කරන්න': '缩小字号', 'අකුරු විශාල කරන්න': '放大字号',
  'හකුළන්න': '收起', 'දිග හරින්න': '展开', 'වසන්න': '关闭',
};
// Home page in Chinese, keyed by the English text that pageHome passes to T().
const ZH_EN = {
  'Vinaya Piṭaka': '律藏（Vinaya Piṭaka）', 'Pātimokkha Study': '波罗提木叉研习',
  'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and an English translation.': '依据《疑惑度脱》（Kaṅkhāvitaraṇī）注疏研习比丘波罗提木叉（Bhikkhu Pātimokkha）：巴利原文、注疏与中文译文。',
  'Start reading': '开始阅读', 'Continue': '继续阅读', 'Rules prepared': '已完成的学处',
  'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': '依《普端严》（Samantapāsādikā）：三次结集与律藏传入兰卡',
  'The Nidāna text and the Kaṅkhāvitaraṇī commentary': '因缘诵原文与《疑惑度脱》（Kaṅkhāvitaraṇī）注疏',
  'rules': '学处', 'ready': '已完成', 'Colour key': '颜色说明', 'Canonical Pāḷi': '巴利圣典', 'Kaṅkhāvitaraṇī': '《疑惑度脱》（Kaṅkhāvitaraṇī）',
  'Samantapāsādikā': '《普端严》（Samantapāsādikā）', 'Pāḷi terms': '巴利词语', 'Pārājika': '波罗夷（Pārājika）', 'Thullaccaya': '偷兰遮（Thullaccaya）',
  'Dukkaṭa': '恶作（Dukkaṭa）', 'No offence': '无犯（Anāpatti）',
};
// हिन्दी UI labels (same keys as EN). A page without Hindi shows the English text with a short note.
const HI = {
  'පාතිමොක්ඛ අධ්‍යයනය': 'पातिमोक्ख अध्ययन', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': 'कङ्खावितरणी अट्ठकथा के आधार पर',
  'සිංහල හෝ English අකුරෙන් සොයන්න': 'हिन्दी, रोमन या सिंहल अक्षरों में खोजें', 'සොයන්න': 'खोजें', 'සැකසුම්': 'सेटिंग्स', 'පටුන': 'विषय-सूची',
  'පෙනුම': 'रूप-रंग', 'ආලෝක': 'हल्का', 'අඳුරු': 'गहरा', 'අකුරු ප්‍රමාණය': 'अक्षरों का आकार', 'භාෂාව': 'भाषा', 'යෙදුම': 'ऐप',
  'යෙදුම install කරන්න': 'ऐप इंस्टॉल करें', 'Install කරන ආකාරය (Android · iPhone · Windows)': 'इंस्टॉल करने का तरीका (Android · iPhone · Windows)',
  'Offline ZIP ගොනුව බාගන්න': 'ऑफ़लाइन ZIP डाउनलोड करें', 'යාවත්කාලීන පරීක්ෂා කරන්න': 'अपडेट जाँचें', 'යෙදුම install කරන ආකාරය': 'ऐप इंस्टॉल करने का तरीका',
  'හැඳින්වීම': 'परिचय', 'භික්ඛු පාතිමොක්ඛය': 'भिक्खु पातिमोक्ख', 'බාහිර නිදානය': 'बाहिर निदान (Bāhira Nidāna)', 'නිදාන උද්දේසය': 'निदान उद्देस (Nidāna Uddesa)',
  'පාරාජික උද්දේසය': 'पाराजिक उद्देस (Pārājika Uddesa)', 'සංඝාදිසේස උද්දේසය': 'संघादिसेस उद्देस (Saṅghādisesa Uddesa)',
  'අනියත උද්දේසය': 'अनियत उद्देस (Aniyata Uddesa)', 'නිස්සග්ගිය පාචිත්තිය උද්දේසය': 'निस्सग्गिय पाचित्तिय उद्देस (Nissaggiya Pācittiya Uddesa)',
  '1. පඨමඅනියත සික්ඛාපදය': '1. पठम-अनियत सिक्खापद',
  '2. දුතියඅනියත සික්ඛාපදය': '2. दुतिय-अनियत सिक्खापद',
  '1. කථින සික්ඛාපදය': '1. कथिन सिक्खापद',
  '2. උදොසිත සික්ඛාපදය': '2. उदोसित सिक्खापद',
  '3. අකාලචීවර සික්ඛාපදය': '3. अकालचीवर सिक्खापद',
  '4. පුරාණචීවර සික්ඛාපදය': '4. पुराणचीवर सिक्खापद',
  '5. චීවරපටිග්ගහණ සික්ඛාපදය': '5. चीवरपटिग्गहण सिक्खापद',
  '6. අඤ්ඤාතකවිඤ්ඤත්ති සික්ඛාපදය': '6. अञ्ञातकविञ्ञत्ति सिक्खापद',
  '7. තතුත්තරි සික්ඛාපදය': '7. ततुत्तरि सिक्खापद',
  '8. පඨමඋපක්ඛට සික්ඛාපදය': '8. पठम-उपक्खट सिक्खापद',
  '9. දුතියඋපක්ඛට සික්ඛාපදය': '9. दुतिय-उपक्खट सिक्खापद',
  '10. රාජ සික්ඛාපදය': '10. राज सिक्खापद',
  '11. කොසිය සික්ඛාපදය': '11. कोसिय सिक्खापद',
  '12. සුද්ධකාළක සික්ඛාපදය': '12. सुद्धकाळक सिक्खापद',
  '13. ද්වෙභාග සික්ඛාපදය': '13. द्वेभाग सिक्खापद',
  '14. ඡබ්බස්ස සික්ඛාපදය': '14. छब्बस्स सिक्खापद',
  '15. නිසීදනසන්ථත සික්ඛාපදය': '15. निसीदनसन्थत सिक्खापद',
  '16. එළකලොම සික්ඛාපදය': '16. एळकलोम सिक्खापद',
  '17. එළකලොමධොවාපන සික්ඛාපදය': '17. एळकलोमधोवापन सिक्खापद',
  '18. රූපිය සික්ඛාපදය': '18. रूपिय सिक्खापद',
  '19. රූපියසංවොහාර සික්ඛාපදය': '19. रूपियसंवोहार सिक्खापद',
  '20. කයවික්කය සික්ඛාපදය': '20. कयविक्कय सिक्खापद',
  '21. පත්ත සික්ඛාපදය': '21. पत्त सिक्खापद',
  '22. ඌනපඤ්චබන්ධන සික්ඛාපදය': '22. ऊनपञ्चबन्धन सिक्खापद',
  '23. භෙසජ්ජ සික්ඛාපදය': '23. भेसज्ज सिक्खापद',
  '24. වස්සිකසාටික සික්ඛාපදය': '24. वस्सिकसाटिक सिक्खापद',
  '25. චීවරඅච්ඡින්දන සික්ඛාපදය': '25. चीवर-अच्छिन्दन सिक्खापद',
  '26. සුත්තවිඤ්ඤත්ති සික්ඛාපදය': '26. सुत्तविञ्ञत्ति सिक्खापद',
  '27. මහාපෙසකාර සික්ඛාපදය': '27. महापेसकार सिक्खापद',
  '28. අච්චෙකචීවර සික්ඛාපදය': '28. अच्चेकचीवर सिक्खापद',
  '29. සාසඞ්ක සික්ඛාපදය': '29. सासङ्क सिक्खापद',
  '30. පරිණත සික්ඛාපදය': '30. परिणत सिक्खापद',
  '1. සුක්කවිස්සට්ඨි සික්ඛාපදය': '1. सुक्कविस्सट्ठि सिक्खापद',
  '2. කායසංසග්ග සික්ඛාපදය': '2. कायसंसग्ग सिक्खापद',
  '3. දුට්ඨුල්ලවාචා සික්ඛාපදය': '3. दुट्ठुल्लवाचा सिक्खापद',
  '4. අත්තකාමපාරිචරිය සික්ඛාපදය': '4. अत्तकामपारिचरिय सिक्खापद',
  '5. සඤ්චරිත්ත සික්ඛාපදය': '5. सञ्चरित्त सिक्खापद',
  '6. කුටිකාර සික්ඛාපදය': '6. कुटिकार सिक्खापद',
  '7. විහාරකාර සික්ඛාපදය': '7. विहारकार सिक्खापद',
  '8. දුට්ඨදොස සික්ඛාපදය': '8. दुट्ठदोस सिक्खापद',
  '9. දුතියදුට්ඨදොස සික්ඛාපදය': '9. दुतियदुट्ठदोस सिक्खापद',
  '10. සඞ්ඝභෙද සික්ඛාපදය': '10. सङ्घभेद सिक्खापद',
  '11. භෙදානුවත්තක සික්ඛාපදය': '11. भेदानुवत्तक सिक्खापद',
  '12. දුබ්බච සික්ඛාපදය': '12. दुब्बच सिक्खापद',
  '13. කුලදූසක සික්ඛාපදය': '13. कुलदूसक सिक्खापद',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. मेथुनधम्म सिक्खापद', '2. අදින්නාදාන සික්ඛාපදය': '2. अदिन्नादान सिक्खापद',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. मनुस्सविग्गह सिक्खापद', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. उत्तरिमनुस्सधम्म सिक्खापद',
  'ළඟදී': 'जल्द ही', 'මුල් පිටුව': 'मुखपृष्ठ',
  'පාළි පාඨය': 'पालि पाठ', 'කඞ්ඛාවිතරණී පාළි පාඨය': 'कङ्खावितरणी पालि पाठ', 'සමන්තපාසාදිකා පාළි පාඨය': 'समन्तपासादिका पालि पाठ', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය': 'समन्तपासादिका अट्ठकथा का निर्णय',
  'කථා වස්තුව': 'निदान कथा', 'පද භාජනීය': 'पद-व्याख्या', 'විනීතවත්ථු': 'विनीतवत्थु', 'ඇවැත් විනිශ්චය': 'आपत्ति-निर्णय',
  'කඞ්ඛාවිතරණී වර්ණනාව': 'कङ्खावितरणी वण्णना', 'කඞ්ඛාවිතරණී': 'कङ्खावितरणी', 'සප්තදසාකාරය': 'सत्रह प्रकार',
  'නිදාන පාඨය': 'निदान पाठ', '1. නිදාන පාඨය': '1. निदान पाठ', 'මූලාශ්‍රය:': 'स्रोत:',
  'පටුන හකුළන්න / දිග හරින්න': 'विषय-सूची समेटें / फैलाएँ', 'මකන්න': 'मिटाएँ', 'අකුරු කුඩා කරන්න': 'अक्षर छोटे करें', 'අකුරු විශාල කරන්න': 'अक्षर बड़े करें',
  'හකුළන්න': 'समेटें', 'දිග හරින්න': 'फैलाएँ', 'වසන්න': 'बंद करें',
};
// Home page in Hindi, keyed by the English text that pageHome passes to T().
const HI_EN = {
  'Vinaya Piṭaka': 'विनय पिटक (Vinaya Piṭaka)', 'Pātimokkha Study': 'पातिमोक्ख अध्ययन',
  'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and an English translation.': 'कङ्खावितरणी के साथ भिक्खु पातिमोक्ख का अध्ययन: देवनागरी पालि पाठ, अट्ठकथा और हिन्दी अनुवाद।',
  'Start reading': 'पढ़ना शुरू करें', 'Continue': 'आगे पढ़ें', 'Rules prepared': 'तैयार सिक्खापद',
  'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': 'समन्तपासादिका के अनुसार तीन संगीतियाँ और लंका में विनय का आगमन',
  'The Nidāna text and the Kaṅkhāvitaraṇī commentary': 'निदान पाठ और कङ्खावितरणी अट्ठकथा',
  'rules': 'सिक्खापद', 'ready': 'तैयार', 'Colour key': 'रंग संकेत', 'Canonical Pāḷi': 'मूल पालि', 'Kaṅkhāvitaraṇī': 'कङ्खावितरणी',
  'Samantapāsādikā': 'समन्तपासादिका', 'Pāḷi terms': 'पालि शब्द', 'Pārājika': 'पाराजिक (Pārājika)', 'Thullaccaya': 'थुल्लच्चय (Thullaccaya)',
  'Dukkaṭa': 'दुक्कट (Dukkaṭa)', 'No offence': 'अनापत्ति (Anāpatti)',
};
// ───────── Tiếng Việt · 日本語 · Bahasa Indonesia · Русский ─────────
// UI only. Content pages show the English text (with Roman Pāḷi) and a short note until a translation exists.
// m: keyed by the English text (EN values, the home page and page labels), so one map covers menus, home and page labels.
const LX = {
  vi: {
    btn: 'VI', loc: 'vi-VN',
    note: 'Trang này chưa có bản dịch tiếng Việt, nên tạm hiển thị bằng tiếng Anh.',
    rule: (u, t, n, of) => `${u} · ${t} (điều học ${n} / ${of})`,
    m: {
      'Pātimokkha Study': 'Học Pātimokkha', 'Based on the Kaṅkhāvitaraṇī commentary': 'Theo chú giải Kaṅkhāvitaraṇī',
      'Search in Sinhala or English letters': 'Tìm bằng chữ Latinh hoặc chữ Sinhala', 'Search': 'Tìm', 'Settings': 'Cài đặt', 'Contents': 'Mục lục',
      'Appearance': 'Giao diện', 'Light': 'Sáng', 'Dark': 'Tối', 'Text size': 'Cỡ chữ', 'Language': 'Ngôn ngữ', 'App': 'Ứng dụng',
      'Install the app': 'Cài đặt ứng dụng', 'How to install (Android · iPhone · Windows)': 'Cách cài đặt (Android · iPhone · Windows)',
      'Download offline ZIP': 'Tải tệp ZIP ngoại tuyến', 'Check for updates': 'Kiểm tra cập nhật', 'How to install the app': 'Cách cài đặt ứng dụng',
      'Introduction': 'Giới thiệu', 'Bhikkhu Pātimokkha': 'Bhikkhu Pātimokkha (Giới bổn Tỳ-khưu)', 'Bāhira Nidāna': 'Ngoại duyên khởi (Bāhira Nidāna)', 'Nidāna Uddesa': 'Phần Duyên khởi (Nidāna Uddesa)',
      'Pārājika Uddesa': 'Phần Bất cộng trụ (Pārājika Uddesa)', 'Saṅghādisesa Uddesa': 'Phần Tăng tàn (Saṅghādisesa Uddesa)',
      '1. Methunadhamma Sikkhāpada': '1. Hành dâm (Methunadhamma)', '2. Adinnādāna Sikkhāpada': '2. Trộm cắp (Adinnādāna)',
      '3. Manussaviggaha Sikkhāpada': '3. Giết người (Manussaviggaha)', '4. Uttarimanussadhamma Sikkhāpada': '4. Pháp thượng nhân (Uttarimanussadhamma)',
      '1. Sukkavissaṭṭhi Sikkhāpada': '1. Xuất tinh (Sukkavissaṭṭhi)', '2. Kāyasaṃsagga Sikkhāpada': '2. Xúc chạm thân thể (Kāyasaṃsagga)',
      '3. Duṭṭhullavācā Sikkhāpada': '3. Lời nói thô tục (Duṭṭhullavācā)', '4. Attakāmapāricariya Sikkhāpada': '4. Đòi hầu hạ dục lạc (Attakāmapāricariya)',
      '5. Sañcaritta Sikkhāpada': '5. Mai mối (Sañcaritta)', '6. Kuṭikāra Sikkhāpada': '6. Xây cốc (Kuṭikāra)', '7. Vihārakāra Sikkhāpada': '7. Xây trú xá (Vihārakāra)',
      '8. Duṭṭhadosa Sikkhāpada': '8. Vu khống vô căn cứ (Duṭṭhadosa)', '9. Dutiyaduṭṭhadosa Sikkhāpada': '9. Vu khống mượn cớ (Dutiyaduṭṭhadosa)',
      '10. Saṅghabheda Sikkhāpada': '10. Chia rẽ Tăng (Saṅghabheda)', '11. Bhedānuvattaka Sikkhāpada': '11. Ủng hộ chia rẽ (Bhedānuvattaka)',
      '12. Dubbaca Sikkhāpada': '12. Khó dạy (Dubbaca)', '13. Kuladūsaka Sikkhāpada': '13. Làm hư gia đình (Kuladūsaka)',
      'Soon': 'Sắp có', 'Home': 'Trang chủ', 'Origin story': 'Duyên khởi', 'Word analysis': 'Phân tích từ ngữ', 'Case rulings': 'Các trường hợp phán quyết',
      'Kaṅkhāvitaraṇī commentary': 'Chú giải Kaṅkhāvitaraṇī', 'Kaṅkhāvitaraṇī': 'Kaṅkhāvitaraṇī', 'Seventeen aspects': 'Mười bảy phương diện',
      'Nidāna text': 'Văn Duyên khởi', '1. Nidāna text': '1. Văn Duyên khởi', '1. The Nidāna text': '1. Văn Duyên khởi', 'The Nidāna text': 'Văn Duyên khởi',
      'Source:': 'Nguồn:', 'Source': 'Nguồn', 'Kaṅkhāvitaraṇī Pāḷi text': 'Văn Pāḷi Kaṅkhāvitaraṇī', 'Samantapāsādikā Pāḷi text': 'Văn Pāḷi Samantapāsādikā',
      'Pāḷi text': 'Văn Pāḷi', 'Samantapāsādikā ruling': 'Phán quyết của Samantapāsādikā', 'Collapse': 'Thu gọn', 'Expand': 'Mở rộng', 'Close': 'Đóng',
      'Vinaya Piṭaka': 'Tạng Luật (Vinaya Piṭaka)',
      'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and an English translation.': 'Học Giới bổn Tỳ-khưu (Bhikkhu Pātimokkha) theo chú giải Kaṅkhāvitaraṇī: văn Pāḷi, chú giải và bản dịch tiếng Việt.',
      'Start reading': 'Bắt đầu đọc', 'Continue': 'Đọc tiếp', 'Rules prepared': 'Điều học đã soạn',
      'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': 'Ba kỳ kết tập và Luật truyền đến Laṅkā, theo Samantapāsādikā',
      'The Nidāna text and the Kaṅkhāvitaraṇī commentary': 'Văn Duyên khởi và chú giải Kaṅkhāvitaraṇī',
      'rules': 'điều học', 'ready': 'đã xong', 'Colour key': 'Chú thích màu', 'Canonical Pāḷi': 'Pāḷi Tam tạng', 'Samantapāsādikā': 'Samantapāsādikā',
      'Pāḷi terms': 'Thuật ngữ Pāḷi', 'Pārājika': 'Bất cộng trụ (Pārājika)', 'Saṅghādisesa': 'Tăng tàn (Saṅghādisesa)', 'Thullaccaya': 'Trọng tội (Thullaccaya)',
      'Dukkaṭa': 'Tác ác (Dukkaṭa)', 'No offence': 'Vô tội (Anāpatti)',
      'Short story': 'Truyện tóm tắt', 'Short': 'Tóm tắt', 'Full': 'Đầy đủ', 'Word': 'Từ', 'Meaning': 'Ý nghĩa', 'Aspect': 'Phương diện', 'Details': 'Chi tiết',
      'Further rulings from the Samantapāsādikā': 'Phán quyết bổ sung từ Samantapāsādikā',
      'Pārājikapāḷi (canonical text)': 'Pārājikapāḷi (văn Tam tạng)', 'Kaṅkhāvitaraṇī Commentary': 'Chú giải Kaṅkhāvitaraṇī',
      'Samantapāsādikā Commentary · Bāhiranidānakathā': 'Chú giải Samantapāsādikā · Bāhiranidānakathā', 'Kaṅkhāvitaraṇī Commentary · Nidānavaṇṇanā': 'Chú giải Kaṅkhāvitaraṇī · Nidānavaṇṇanā',
      'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso': 'Pāḷi Bhikkhu Pātimokkha · Nidānuddeso',
      'Part added by the supplementary rule': 'Phần thêm vào bởi điều chế định bổ sung', 'Part added by the first supplementary rule': 'Phần thêm vào bởi điều chế định bổ sung thứ nhất', 'Part added by the second supplementary rule': 'Phần thêm vào bởi điều chế định bổ sung thứ hai',
    },
    msg: { installed: 'Đã cài đặt ứng dụng.', ready: 'Sẵn sàng dùng ngoại tuyến · phiên bản ', updated: n => `Đã tải bản cập nhật (${n} phần).`, reload: 'Tải lại', uptodate: 'Ứng dụng đã là bản mới nhất.', offline: 'Ngoại tuyến: không thể kiểm tra cập nhật.', zip: 'Bản sao ngoại tuyến (ZIP).', results: n => `${n} kết quả`, none: 'Không có kết quả.' },
    install: [
      ['Android (Chrome)', ['Chạm vào menu ⋮ ở góc trên bên phải.', 'Chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.', 'Chạm “Cài đặt”. Ứng dụng sẽ xuất hiện trên màn hình chính và trong danh sách ứng dụng.']],
      ['iPhone / iPad (Safari)', ['Mở trang này bằng Safari.', 'Chạm nút Chia sẻ (⬆︎).', 'Chọn “Thêm vào MH chính” rồi chạm “Thêm”.']],
      ['Windows / Mac (Chrome · Edge)', ['Bấm biểu tượng cài đặt (⊕ hoặc ▭↓) ở bên phải thanh địa chỉ.', 'Hoặc menu ⋮ → “Truyền, lưu và chia sẻ” / “Ứng dụng” → “Cài đặt”.', 'Ứng dụng mở trong cửa sổ riêng và có trong menu Start.']],
      ['Offline ZIP', ['Cài đặt → “Tải tệp ZIP ngoại tuyến”.', 'Giải nén tệp ZIP.', 'Mở tệp index.html bên trong bằng bất kỳ trình duyệt nào. Không cần Internet.']],
    ],
  },
  ja: {
    btn: '日', loc: 'ja-JP',
    note: 'このページの日本語訳はまだないため、英語で表示しています。',
    rule: (u, t, n, of) => `${u} · ${t}（第 ${n} / ${of} 学処）`,
    m: {
      'Pātimokkha Study': 'パーティモッカ学習', 'Based on the Kaṅkhāvitaraṇī commentary': '注釈書『カンカーヴィタラニー』に基づく',
      'Search in Sinhala or English letters': 'ローマ字またはシンハラ文字で検索', 'Search': '検索', 'Settings': '設定', 'Contents': '目次',
      'Appearance': '外観', 'Light': 'ライト', 'Dark': 'ダーク', 'Text size': '文字サイズ', 'Language': '言語', 'App': 'アプリ',
      'Install the app': 'アプリをインストール', 'How to install (Android · iPhone · Windows)': 'インストール方法（Android · iPhone · Windows）',
      'Download offline ZIP': 'オフライン用 ZIP をダウンロード', 'Check for updates': '更新を確認', 'How to install the app': 'アプリのインストール方法',
      'Introduction': '序論', 'Bhikkhu Pātimokkha': '比丘波羅提木叉（Bhikkhu Pātimokkha）', 'Bāhira Nidāna': '外の因縁（Bāhira Nidāna）', 'Nidāna Uddesa': '序の誦出（Nidāna Uddesa）',
      'Pārājika Uddesa': '波羅夷の誦出（Pārājika Uddesa）', 'Saṅghādisesa Uddesa': '僧残の誦出（Saṅghādisesa Uddesa）',
      '1. Methunadhamma Sikkhāpada': '1. 婬戒（Methunadhamma）', '2. Adinnādāna Sikkhāpada': '2. 盗戒（Adinnādāna）',
      '3. Manussaviggaha Sikkhāpada': '3. 殺人戒（Manussaviggaha）', '4. Uttarimanussadhamma Sikkhāpada': '4. 大妄語戒（Uttarimanussadhamma）',
      '1. Sukkavissaṭṭhi Sikkhāpada': '1. 故出精戒（Sukkavissaṭṭhi）', '2. Kāyasaṃsagga Sikkhāpada': '2. 触女人戒（Kāyasaṃsagga）',
      '3. Duṭṭhullavācā Sikkhāpada': '3. 麁語戒（Duṭṭhullavācā）', '4. Attakāmapāricariya Sikkhāpada': '4. 嘆身索供養戒（Attakāmapāricariya）',
      '5. Sañcaritta Sikkhāpada': '5. 媒嫁戒（Sañcaritta）', '6. Kuṭikāra Sikkhāpada': '6. 造小房戒（Kuṭikāra）', '7. Vihārakāra Sikkhāpada': '7. 造大寺戒（Vihārakāra）',
      '8. Duṭṭhadosa Sikkhāpada': '8. 無根謗戒（Duṭṭhadosa）', '9. Dutiyaduṭṭhadosa Sikkhāpada': '9. 仮根謗戒（Dutiyaduṭṭhadosa）',
      '10. Saṅghabheda Sikkhāpada': '10. 破僧違諫戒（Saṅghabheda）', '11. Bhedānuvattaka Sikkhāpada': '11. 助破僧違諫戒（Bhedānuvattaka）',
      '12. Dubbaca Sikkhāpada': '12. 悪性拒僧違諫戒（Dubbaca）', '13. Kuladūsaka Sikkhāpada': '13. 汚家擯謗違諫戒（Kuladūsaka）',
      'Soon': '近日公開', 'Home': 'ホーム', 'Origin story': '制戒の因縁', 'Word analysis': '語句の分別', 'Case rulings': '判例（Vinītavatthu）',
      'Kaṅkhāvitaraṇī commentary': '『カンカーヴィタラニー』注', 'Kaṅkhāvitaraṇī': 'Kaṅkhāvitaraṇī', 'Seventeen aspects': '十七の観点',
      'Nidāna text': '序の本文', '1. Nidāna text': '1. 序の本文', '1. The Nidāna text': '1. 序の本文', 'The Nidāna text': '序の本文',
      'Source:': '出典：', 'Source': '出典', 'Kaṅkhāvitaraṇī Pāḷi text': '『カンカーヴィタラニー』パーリ原文', 'Samantapāsādikā Pāḷi text': '『サマンタパーサーディカー』パーリ原文',
      'Pāḷi text': 'パーリ原文', 'Samantapāsādikā ruling': '『サマンタパーサーディカー』の判定', 'Collapse': '折りたたむ', 'Expand': '展開する', 'Close': '閉じる',
      'Vinaya Piṭaka': '律蔵（Vinaya Piṭaka）',
      'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and an English translation.': '注釈書『カンカーヴィタラニー』とともに比丘波羅提木叉を学ぶ：パーリ原文、注釈、日本語訳。',
      'Start reading': '読み始める', 'Continue': '続きを読む', 'Rules prepared': '準備済みの学処',
      'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': '『サマンタパーサーディカー』による三回の結集とランカーへの律の伝来',
      'The Nidāna text and the Kaṅkhāvitaraṇī commentary': '序の本文と『カンカーヴィタラニー』注',
      'rules': '学処', 'ready': '完了', 'Colour key': '色の説明', 'Canonical Pāḷi': 'パーリ聖典', 'Samantapāsādikā': '『サマンタパーサーディカー』',
      'Pāḷi terms': 'パーリ語', 'Pārājika': '波羅夷（Pārājika）', 'Saṅghādisesa': '僧残（Saṅghādisesa）', 'Thullaccaya': '偸蘭遮（Thullaccaya）',
      'Dukkaṭa': '突吉羅（Dukkaṭa）', 'No offence': '無犯（Anāpatti）',
      'Short story': '短い因縁譚', 'Short': '簡略', 'Full': '全文', 'Word': '語句', 'Meaning': '意味', 'Aspect': '観点', 'Details': '詳細',
      'Further rulings from the Samantapāsādikā': '『サマンタパーサーディカー』による補足の判定',
      'Pārājikapāḷi (canonical text)': 'Pārājikapāḷi（聖典本文）', 'Kaṅkhāvitaraṇī Commentary': '『カンカーヴィタラニー』注',
      'Samantapāsādikā Commentary · Bāhiranidānakathā': '『サマンタパーサーディカー』注 · Bāhiranidānakathā', 'Kaṅkhāvitaraṇī Commentary · Nidānavaṇṇanā': '『カンカーヴィタラニー』注 · Nidānavaṇṇanā',
      'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso': '比丘波羅提木叉パーリ · Nidānuddeso',
      'Part added by the supplementary rule': '随制によって加えられた部分', 'Part added by the first supplementary rule': '第一の随制によって加えられた部分', 'Part added by the second supplementary rule': '第二の随制によって加えられた部分',
    },
    msg: { installed: 'アプリをインストールしました。', ready: 'オフラインで利用可能 · バージョン ', updated: n => `更新をダウンロードしました（${n} 件）。`, reload: '再読み込み', uptodate: 'すでに最新です。', offline: 'オフライン：更新を確認できません。', zip: 'オフライン用コピー（ZIP）。', results: n => `${n} 件の結果`, none: '結果はありません。' },
    install: [
      ['Android (Chrome)', ['右上の ⋮ メニューをタップします。', '「アプリをインストール」または「ホーム画面に追加」を選びます。', '「インストール」をタップします。アプリがホーム画面とアプリ一覧に表示されます。']],
      ['iPhone / iPad (Safari)', ['このページを Safari で開きます。', '共有（⬆︎）ボタンをタップします。', '「ホーム画面に追加」を選び、「追加」をタップします。']],
      ['Windows / Mac (Chrome · Edge)', ['アドレスバー右側のインストールアイコン（⊕ または ▭↓）をクリックします。', 'または ⋮ メニュー →「キャスト、保存、共有」/「アプリ」→「インストール」を選びます。', 'アプリは専用のウィンドウで開き、スタートメニューにも表示されます。']],
      ['Offline ZIP', ['設定 →「オフライン用 ZIP をダウンロード」。', 'ZIP ファイルを展開します。', '中の index.html を任意のブラウザで開きます。インターネットは不要です。']],
    ],
  },
  id: {
    btn: 'ID', loc: 'id-ID',
    note: 'Halaman ini belum diterjemahkan ke bahasa Indonesia, jadi untuk sementara ditampilkan dalam bahasa Inggris.',
    rule: (u, t, n, of) => `${u} · ${t} (aturan latihan ${n} dari ${of})`,
    m: {
      'Pātimokkha Study': 'Studi Pātimokkha', 'Based on the Kaṅkhāvitaraṇī commentary': 'Berdasarkan kitab komentar Kaṅkhāvitaraṇī',
      'Search in Sinhala or English letters': 'Cari dengan huruf Latin atau Sinhala', 'Search': 'Cari', 'Settings': 'Pengaturan', 'Contents': 'Daftar isi',
      'Appearance': 'Tampilan', 'Light': 'Terang', 'Dark': 'Gelap', 'Text size': 'Ukuran teks', 'Language': 'Bahasa', 'App': 'Aplikasi',
      'Install the app': 'Pasang aplikasi', 'How to install (Android · iPhone · Windows)': 'Cara memasang (Android · iPhone · Windows)',
      'Download offline ZIP': 'Unduh ZIP luring', 'Check for updates': 'Periksa pembaruan', 'How to install the app': 'Cara memasang aplikasi',
      'Introduction': 'Pendahuluan', 'Bhikkhu Pātimokkha': 'Bhikkhu Pātimokkha', 'Bāhira Nidāna': 'Bāhira Nidāna', 'Nidāna Uddesa': 'Nidāna Uddesa',
      'Pārājika Uddesa': 'Pārājika Uddesa', 'Saṅghādisesa Uddesa': 'Saṅghādisesa Uddesa',
      '1. Methunadhamma Sikkhāpada': '1. Hubungan seksual (Methunadhamma)', '2. Adinnādāna Sikkhāpada': '2. Mengambil yang tidak diberikan (Adinnādāna)',
      '3. Manussaviggaha Sikkhāpada': '3. Membunuh manusia (Manussaviggaha)', '4. Uttarimanussadhamma Sikkhāpada': '4. Mengaku pencapaian adimanusiawi (Uttarimanussadhamma)',
      '1. Sukkavissaṭṭhi Sikkhāpada': '1. Mengeluarkan air mani (Sukkavissaṭṭhi)', '2. Kāyasaṃsagga Sikkhāpada': '2. Sentuhan badan (Kāyasaṃsagga)',
      '3. Duṭṭhullavācā Sikkhāpada': '3. Ucapan cabul (Duṭṭhullavācā)', '4. Attakāmapāricariya Sikkhāpada': '4. Meminta layanan nafsu (Attakāmapāricariya)',
      '5. Sañcaritta Sikkhāpada': '5. Perjodohan (Sañcaritta)', '6. Kuṭikāra Sikkhāpada': '6. Membangun pondok (Kuṭikāra)', '7. Vihārakāra Sikkhāpada': '7. Membangun vihāra (Vihārakāra)',
      '8. Duṭṭhadosa Sikkhāpada': '8. Tuduhan tanpa dasar (Duṭṭhadosa)', '9. Dutiyaduṭṭhadosa Sikkhāpada': '9. Tuduhan dengan dalih (Dutiyaduṭṭhadosa)',
      '10. Saṅghabheda Sikkhāpada': '10. Memecah Saṅgha (Saṅghabheda)', '11. Bhedānuvattaka Sikkhāpada': '11. Pendukung perpecahan (Bhedānuvattaka)',
      '12. Dubbaca Sikkhāpada': '12. Sulit dinasihati (Dubbaca)', '13. Kuladūsaka Sikkhāpada': '13. Perusak keluarga (Kuladūsaka)',
      'Soon': 'Segera', 'Home': 'Beranda', 'Origin story': 'Kisah asal-usul', 'Word analysis': 'Analisis kata', 'Case rulings': 'Putusan kasus',
      'Kaṅkhāvitaraṇī commentary': 'Komentar Kaṅkhāvitaraṇī', 'Kaṅkhāvitaraṇī': 'Kaṅkhāvitaraṇī', 'Seventeen aspects': 'Tujuh belas aspek',
      'Nidāna text': 'Teks Nidāna', '1. Nidāna text': '1. Teks Nidāna', '1. The Nidāna text': '1. Teks Nidāna', 'The Nidāna text': 'Teks Nidāna',
      'Source:': 'Sumber:', 'Source': 'Sumber', 'Kaṅkhāvitaraṇī Pāḷi text': 'Teks Pāḷi Kaṅkhāvitaraṇī', 'Samantapāsādikā Pāḷi text': 'Teks Pāḷi Samantapāsādikā',
      'Pāḷi text': 'Teks Pāḷi', 'Samantapāsādikā ruling': 'Putusan Samantapāsādikā', 'Collapse': 'Ciutkan', 'Expand': 'Bentangkan', 'Close': 'Tutup',
      'Vinaya Piṭaka': 'Vinaya Piṭaka',
      'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and an English translation.': 'Pelajari Bhikkhu Pātimokkha bersama Kaṅkhāvitaraṇī: teks Pāḷi, kitab komentar, serta terjemahan bahasa Indonesia.',
      'Start reading': 'Mulai membaca', 'Continue': 'Lanjutkan', 'Rules prepared': 'Aturan yang sudah siap',
      'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': 'Tiga konsili dan tibanya Vinaya di Laṅkā, menurut Samantapāsādikā',
      'The Nidāna text and the Kaṅkhāvitaraṇī commentary': 'Teks Nidāna dan komentar Kaṅkhāvitaraṇī',
      'rules': 'aturan', 'ready': 'siap', 'Colour key': 'Keterangan warna', 'Canonical Pāḷi': 'Pāḷi kanon', 'Samantapāsādikā': 'Samantapāsādikā',
      'Pāḷi terms': 'Istilah Pāḷi', 'Pārājika': 'Pārājika', 'Saṅghādisesa': 'Saṅghādisesa', 'Thullaccaya': 'Thullaccaya',
      'Dukkaṭa': 'Dukkaṭa', 'No offence': 'Tidak ada pelanggaran (Anāpatti)',
      'Short story': 'Kisah singkat', 'Short': 'Singkat', 'Full': 'Lengkap', 'Word': 'Kata', 'Meaning': 'Arti', 'Aspect': 'Aspek', 'Details': 'Rincian',
      'Further rulings from the Samantapāsādikā': 'Putusan tambahan dari Samantapāsādikā',
      'Pārājikapāḷi (canonical text)': 'Pārājikapāḷi (teks kanon)', 'Kaṅkhāvitaraṇī Commentary': 'Komentar Kaṅkhāvitaraṇī',
      'Samantapāsādikā Commentary · Bāhiranidānakathā': 'Komentar Samantapāsādikā · Bāhiranidānakathā', 'Kaṅkhāvitaraṇī Commentary · Nidānavaṇṇanā': 'Komentar Kaṅkhāvitaraṇī · Nidānavaṇṇanā',
      'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso': 'Pāḷi Bhikkhu Pātimokkha · Nidānuddeso',
      'Part added by the supplementary rule': 'Bagian yang ditambahkan oleh aturan tambahan', 'Part added by the first supplementary rule': 'Bagian yang ditambahkan oleh aturan tambahan pertama', 'Part added by the second supplementary rule': 'Bagian yang ditambahkan oleh aturan tambahan kedua',
    },
    msg: { installed: 'Aplikasi terpasang.', ready: 'Siap dipakai luring · versi ', updated: n => `Pembaruan telah diunduh (${n} bagian).`, reload: 'Muat ulang', uptodate: 'Aplikasi sudah versi terbaru.', offline: 'Luring: tidak dapat memeriksa pembaruan.', zip: 'Salinan luring (ZIP).', results: n => `${n} hasil`, none: 'Tidak ada hasil.' },
    install: [
      ['Android (Chrome)', ['Ketuk menu ⋮ di kanan atas.', 'Pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.', 'Ketuk “Instal”. Aplikasi muncul di layar utama dan daftar aplikasi.']],
      ['iPhone / iPad (Safari)', ['Buka halaman ini di Safari.', 'Ketuk tombol Bagikan (⬆︎).', 'Pilih “Tambah ke Layar Utama”, lalu ketuk “Tambah”.']],
      ['Windows / Mac (Chrome · Edge)', ['Klik ikon instal (⊕ atau ▭↓) di sisi kanan bilah alamat.', 'Atau menu ⋮ → “Transmisikan, simpan, dan bagikan” / “Aplikasi” → “Instal”.', 'Aplikasi terbuka di jendelanya sendiri dan muncul di menu Start.']],
      ['Offline ZIP', ['Pengaturan → “Unduh ZIP luring”.', 'Ekstrak berkas ZIP.', 'Buka index.html di dalamnya dengan peramban apa pun. Tidak perlu internet.']],
    ],
  },
  ru: {
    btn: 'РУ', loc: 'ru-RU',
    note: 'Перевода этой страницы на русский пока нет, поэтому она показана на английском.',
    rule: (u, t, n, of) => `${u} · ${t} (правило ${n} из ${of})`,
    m: {
      'Pātimokkha Study': 'Изучение Патимоккхи', 'Based on the Kaṅkhāvitaraṇī commentary': 'По комментарию Kaṅkhāvitaraṇī',
      'Search in Sinhala or English letters': 'Поиск латиницей или сингальским письмом', 'Search': 'Поиск', 'Settings': 'Настройки', 'Contents': 'Содержание',
      'Appearance': 'Оформление', 'Light': 'Светлая', 'Dark': 'Тёмная', 'Text size': 'Размер текста', 'Language': 'Язык', 'App': 'Приложение',
      'Install the app': 'Установить приложение', 'How to install (Android · iPhone · Windows)': 'Как установить (Android · iPhone · Windows)',
      'Download offline ZIP': 'Скачать ZIP для офлайна', 'Check for updates': 'Проверить обновления', 'How to install the app': 'Как установить приложение',
      'Introduction': 'Введение', 'Bhikkhu Pātimokkha': 'Бхиккху-патимоккха (Bhikkhu Pātimokkha)', 'Bāhira Nidāna': 'Внешнее введение (Bāhira Nidāna)', 'Nidāna Uddesa': 'Вступление (Nidāna Uddesa)',
      'Pārājika Uddesa': 'Параджики (Pārājika Uddesa)', 'Saṅghādisesa Uddesa': 'Сангхадисеса (Saṅghādisesa Uddesa)',
      '1. Methunadhamma Sikkhāpada': '1. Половая связь (Methunadhamma)', '2. Adinnādāna Sikkhāpada': '2. Взятие неданного (Adinnādāna)',
      '3. Manussaviggaha Sikkhāpada': '3. Лишение человека жизни (Manussaviggaha)', '4. Uttarimanussadhamma Sikkhāpada': '4. Сверхчеловеческие состояния (Uttarimanussadhamma)',
      '1. Sukkavissaṭṭhi Sikkhāpada': '1. Испускание семени (Sukkavissaṭṭhi)', '2. Kāyasaṃsagga Sikkhāpada': '2. Телесный контакт (Kāyasaṃsagga)',
      '3. Duṭṭhullavācā Sikkhāpada': '3. Непристойные речи (Duṭṭhullavācā)', '4. Attakāmapāricariya Sikkhāpada': '4. Служение своей похоти (Attakāmapāricariya)',
      '5. Sañcaritta Sikkhāpada': '5. Сводничество (Sañcaritta)', '6. Kuṭikāra Sikkhāpada': '6. Постройка хижины (Kuṭikāra)', '7. Vihārakāra Sikkhāpada': '7. Постройка обители (Vihārakāra)',
      '8. Duṭṭhadosa Sikkhāpada': '8. Беспочвенное обвинение (Duṭṭhadosa)', '9. Dutiyaduṭṭhadosa Sikkhāpada': '9. Обвинение под предлогом (Dutiyaduṭṭhadosa)',
      '10. Saṅghabheda Sikkhāpada': '10. Раскол Сангхи (Saṅghabheda)', '11. Bhedānuvattaka Sikkhāpada': '11. Сторонники раскола (Bhedānuvattaka)',
      '12. Dubbaca Sikkhāpada': '12. Неподатливость к увещеваниям (Dubbaca)', '13. Kuladūsaka Sikkhāpada': '13. Порча мирян (Kuladūsaka)',
      'Soon': 'Скоро', 'Home': 'Главная', 'Origin story': 'Предыстория', 'Word analysis': 'Разбор слов', 'Case rulings': 'Разбор случаев',
      'Kaṅkhāvitaraṇī commentary': 'Комментарий Kaṅkhāvitaraṇī', 'Kaṅkhāvitaraṇī': 'Kaṅkhāvitaraṇī', 'Seventeen aspects': '17 аспектов',
      'Nidāna text': 'Текст вступления', '1. Nidāna text': '1. Текст вступления', '1. The Nidāna text': '1. Текст вступления', 'The Nidāna text': 'Текст вступления',
      'Source:': 'Источник:', 'Source': 'Источник', 'Kaṅkhāvitaraṇī Pāḷi text': 'Текст Kaṅkhāvitaraṇī на пали', 'Samantapāsādikā Pāḷi text': 'Текст Samantapāsādikā на пали',
      'Pāḷi text': 'Текст на пали', 'Samantapāsādikā ruling': 'Решение Samantapāsādikā', 'Collapse': 'Свернуть', 'Expand': 'Развернуть', 'Close': 'Закрыть',
      'Vinaya Piṭaka': 'Виная-питака (Vinaya Piṭaka)',
      'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and an English translation.': 'Изучайте Бхиккху-патимоккху по комментарию Kaṅkhāvitaraṇī: текст на пали, комментарий и перевод на русский язык.',
      'Start reading': 'Начать чтение', 'Continue': 'Продолжить', 'Rules prepared': 'Готовые правила',
      'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': 'Три собора и приход Винаи на Ланку, по Samantapāsādikā',
      'The Nidāna text and the Kaṅkhāvitaraṇī commentary': 'Текст вступления и комментарий Kaṅkhāvitaraṇī',
      'rules': 'правил', 'ready': 'готово', 'Colour key': 'Цветовые обозначения', 'Canonical Pāḷi': 'Канон на пали', 'Samantapāsādikā': 'Samantapāsādikā',
      'Pāḷi terms': 'Термины пали', 'Pārājika': 'Параджика (Pārājika)', 'Saṅghādisesa': 'Сангхадисеса (Saṅghādisesa)', 'Thullaccaya': 'Тхуллаччая (Thullaccaya)',
      'Dukkaṭa': 'Дукката (Dukkaṭa)', 'No offence': 'Нет нарушения (Anāpatti)',
      'Short story': 'Краткая история', 'Short': 'Кратко', 'Full': 'Полностью', 'Word': 'Слово', 'Meaning': 'Значение', 'Aspect': 'Аспект', 'Details': 'Подробности',
      'Further rulings from the Samantapāsādikā': 'Дополнительные решения из Samantapāsādikā',
      'Pārājikapāḷi (canonical text)': 'Pārājikapāḷi (канонический текст)', 'Kaṅkhāvitaraṇī Commentary': 'Комментарий Kaṅkhāvitaraṇī',
      'Samantapāsādikā Commentary · Bāhiranidānakathā': 'Комментарий Samantapāsādikā · Bāhiranidānakathā', 'Kaṅkhāvitaraṇī Commentary · Nidānavaṇṇanā': 'Комментарий Kaṅkhāvitaraṇī · Nidānavaṇṇanā',
      'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso': 'Бхиккху-патимоккха на пали · Nidānuddeso',
      'Part added by the supplementary rule': 'Часть, добавленная дополнительным правилом', 'Part added by the first supplementary rule': 'Часть, добавленная первым дополнительным правилом', 'Part added by the second supplementary rule': 'Часть, добавленная вторым дополнительным правилом',
    },
    msg: { installed: 'Приложение установлено.', ready: 'Готово к работе офлайн · версия ', updated: n => `Обновление загружено (частей: ${n}).`, reload: 'Перезагрузить', uptodate: 'Установлена последняя версия.', offline: 'Нет сети: не удалось проверить обновления.', zip: 'Офлайн-копия (ZIP).', results: n => `Найдено: ${n}`, none: 'Ничего не найдено.' },
    install: [
      ['Android (Chrome)', ['Нажмите меню ⋮ в правом верхнем углу.', 'Выберите «Установить приложение» или «Добавить на главный экран».', 'Нажмите «Установить». Приложение появится на главном экране и в списке приложений.']],
      ['iPhone / iPad (Safari)', ['Откройте эту страницу в Safari.', 'Нажмите кнопку «Поделиться» (⬆︎).', 'Выберите «На экран „Домой“» и нажмите «Добавить».']],
      ['Windows / Mac (Chrome · Edge)', ['Нажмите значок установки (⊕ или ▭↓) справа в адресной строке.', 'Или меню ⋮ → «Трансляция, сохранение и отправка» / «Приложения» → «Установить».', 'Приложение откроется в отдельном окне и появится в меню «Пуск».']],
      ['Offline ZIP', ['Настройки → «Скачать ZIP для офлайна».', 'Распакуйте ZIP-файл.', 'Откройте index.html из архива в любом браузере. Интернет не нужен.']],
    ],
  },
};
// English text → current language (or the English text itself).
const ux = s => LX[lang] && LX[lang].m[s] || s;
// Chinese / Hindi mode: pages that are not yet translated show the English text, with this note.
const zhNote = () => LX[lang] ? `<p class="zhnote">${LX[lang].note}</p>` : lang === 'zh' ? '<p class="zhnote">本页尚无中文译文，暂以英文显示。</p>' : lang === 'hi' ? '<p class="zhnote">इस पृष्ठ का हिन्दी अनुवाद अभी उपलब्ध नहीं है, इसलिए यह अंग्रेज़ी में दिखाया गया है।</p>' : '';
let lang = ['en', 'zh', 'hi', ...Object.keys(LX)].includes(store.get('pm-lang')) ? store.get('pm-lang') : 'si';
tr = s => lang === 'zh' && ZH[s] || lang === 'hi' && HI[s] || LX[lang] && (LX[lang].m[EN[s]] || LX[lang].m[s]) || lang !== 'si' && EN[s] || s;
const LABELS = ['කඞ්ඛාවිතරණී පාළි පාඨය', 'සමන්තපාසාදිකා පාළි පාඨය', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය', 'පාළි පාඨය', 'මූලාශ්‍රය:'];
trPage = h => lang !== 'si' ? LABELS.reduce((x, k) => x.split(`>${k}`).join(`>${tr(k)}`).split(`${k}<`).join(`${tr(k)}<`), h) : h;
const applyLang = () => {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = tr(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = tr(e.dataset.i18nPh));
  document.querySelectorAll('[data-i18n-label]').forEach(e => e.setAttribute('aria-label', tr(e.dataset.i18nLabel)));
  document.querySelectorAll('[data-i18n-title]').forEach(e => e.title = tr(e.dataset.i18nTitle));
  $('langSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
};
const setLang = l => { lang = l; store.set('pm-lang-chosen', '1'); window.pmAsk && window.pmAsk(); setZip(); INDEX = null; store.set('pm-lang', l); applyLang(); const p = main.dataset.page; main.dataset.page = ''; const y = scrollY; route(); if (p) scrollTo(0, y); };
// පළමු වරට විවෘත කළ විට භාෂාව තෝරන popup එක (සැකසුම් තුළින් පසුව වෙනස් කළ හැක)
const LANG_CHOICES = [['si', 'සිංහල'], ['en', 'English'], ['zh', '中文'], ['hi', 'हिन्दी'], ['vi', 'Tiếng Việt'], ['ja', '日本語'], ['id', 'Bahasa Indonesia'], ['ru', 'Русский']];
if (!store.get('pm-lang-chosen')) {
  const ov = document.createElement('div');
  ov.className = 'langpop'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  ov.innerHTML = '<div class="lp-box"><h2>භාෂාව තෝරන්න · Choose language</h2><div class="lp-grid">' + LANG_CHOICES.map(([c, n]) => `<button type="button" data-lp="${c}">${n}</button>`).join('') + '</div></div>';
  ov.addEventListener('click', e => { const b = e.target.closest('[data-lp]'); if (!b) return; store.set('pm-lang-chosen', '1'); setLang(b.dataset.lp); ov.remove(); });
  document.body.appendChild(ov);
}
$('langSeg').addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });

// අකුරු ප්‍රමාණය
let fs = +store.get('pm-fs') || 17;
const applyFs = () => { document.documentElement.style.setProperty('--fs', fs + 'px'); $('fsVal').textContent = fs; };
applyFs();
$('fsUp').addEventListener('click', () => { fs = Math.min(24, fs + 1); applyFs(); store.set('pm-fs', fs); });
$('fsDown').addEventListener('click', () => { fs = Math.max(13, fs - 1); applyFs(); store.set('pm-fs', fs); });

// තේමාව
const setTheme = t => {
  document.documentElement.dataset.theme = t;
  $('themeSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.th === t));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#2a1a10' : '#7a320a');
};
setTheme(store.get('pm-theme') === 'dark' ? 'dark' : 'light');
$('themeSeg').addEventListener('click', e => { const b = e.target.closest('[data-th]'); if (b) { setTheme(b.dataset.th); store.set('pm-theme', b.dataset.th); } });

// සැකසුම් පැනලය
const setPanel = $('setPanel'), setBtn = $('setBtn');
const openSet = o => { setPanel.hidden = !o; setBtn.setAttribute('aria-expanded', o); };
setBtn.addEventListener('click', e => { e.stopPropagation(); openSet(setPanel.hidden); closeSearch(); });
document.addEventListener('click', e => { if (!setPanel.hidden && !setPanel.contains(e.target)) openSet(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { openSet(false); closeSearch(); $('installModal').hidden = true; } });

// පටුන: desktop හි හකුළයි / දිග හරියි (මතක තබා ගනී), කුඩා තිරවල ලිස්සා එයි
const isDesk = () => matchMedia('(min-width:961px)').matches;
const syncNavBtn = () => $('menuBtn').setAttribute('aria-expanded', isDesk() ? !document.body.classList.contains('navhide') : document.body.classList.contains('navopen'));
if (store.get('pm-nav') === 'hide') document.body.classList.add('navhide');
$('menuBtn').addEventListener('click', () => {
  if (isDesk()) store.set('pm-nav', document.body.classList.toggle('navhide') ? 'hide' : 'show');
  else document.body.classList.toggle('navopen');
  syncNavBtn();
});
syncNavBtn(); matchMedia('(min-width:961px)').addEventListener('change', syncNavBtn);
$('scrim').addEventListener('click', () => document.body.classList.remove('navopen'));

// ───────── ටෝස්ට් ─────────
const toast = (msg, btn, fn, ms = 6000) => {
  const t = $('toast'); $('toastMsg').textContent = msg; const b = $('toastBtn');
  b.hidden = !btn; if (btn) { b.textContent = btn; b.onclick = () => { t.hidden = true; fn(); }; }
  t.hidden = false; clearTimeout(toast.h); if (!btn) toast.h = setTimeout(() => t.hidden = true, ms);
};

// ───────── Install ─────────
let deferredPrompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; $('installBtn').hidden = false; });
addEventListener('appinstalled', () => { $('installBtn').hidden = true; toast(LX[lang] ? LX[lang].msg.installed : lang === 'zh' ? '应用已安装。' : lang === 'hi' ? 'ऐप इंस्टॉल हो गया।' : lang === 'en' ? 'App installed.' : 'යෙදුම install විය.'); });
$('installBtn').addEventListener('click', async () => { if (!deferredPrompt) return showInstallHelp(); deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('installBtn').hidden = true; openSet(false); });
const INSTALL = {
  si: [
    ['Android (Chrome)', ['ඉහළ දකුණු කෙළවරේ ⋮ මෙනුව ඔබන්න.', '“යෙදුම install කරන්න” හෝ “Add to Home screen” තෝරන්න.', '“Install” ඔබන්න. යෙදුම මුල් තිරයේ හා යෙදුම් ලැයිස්තුවේ පෙනේ.']],
    ['iPhone / iPad (Safari)', ['මෙම පිටුව Safari වලින් විවෘත කරන්න.', 'පහළ ඇති Share (⬆︎) බොත්තම ඔබන්න.', '“Add to Home Screen” තෝරා “Add” ඔබන්න.']],
    ['Windows / Mac (Chrome · Edge)', ['ලිපින තීරුවේ දකුණු පස ඇති install (⊕ හෝ ▭↓) අයිකනය ඔබන්න.', 'නැතහොත් ⋮ මෙනුව → “Cast, save and share” / “Apps” → “Install” තෝරන්න.', 'යෙදුම වෙනම කවුළුවක, Start මෙනුවේ හා desktop එකේ ලැබේ.']],
    ['Offline ZIP', ['සැකසුම් → “Offline ZIP ගොනුව බාගන්න”.', 'ZIP ගොනුව extract කරන්න.', 'ඇතුළත ඇති index.html ගොනුව ඕනෑම browser එකකින් විවෘත කරන්න. අන්තර්ජාලය අවශ්‍ය නැත.']],
  ],
  zh: [
    ['Android (Chrome)', ['点按右上角的 ⋮ 菜单。', '选择“安装应用”或“添加到主屏幕”。', '应用图标会出现在主屏幕上，无需网络也能打开。']],
    ['iPhone / iPad (Safari)', ['用 Safari 打开本页。', '点按“分享”（⬆︎）按钮。', '选择“添加到主屏幕”，然后点“添加”。']],
    ['Windows / Mac (Chrome · Edge)', ['点按地址栏右侧的安装图标（⊕ 或 ▭↓）。', '或在 ⋮ 菜单 →“投放、保存和分享”/“应用”→“安装”。', '应用会在独立窗口中打开，并出现在开始菜单中。']],
    ['Offline ZIP', ['设置 →“下载离线 ZIP”。', '解压 ZIP 文件。', '用任意浏览器打开其中的 index.html，无需网络。']],
  ],
  hi: [
    ['Android (Chrome)', ['ऊपर दाईं ओर ⋮ मेनू पर टैप करें।', '“ऐप इंस्टॉल करें” या “होम स्क्रीन में जोड़ें” चुनें।', '“इंस्टॉल” पर टैप करें। ऐप होम स्क्रीन और ऐप सूची में दिखेगा।']],
    ['iPhone / iPad (Safari)', ['यह पृष्ठ Safari में खोलें।', 'शेयर (⬆︎) बटन पर टैप करें।', '“Add to Home Screen” चुनें, फिर “Add” पर टैप करें।']],
    ['Windows / Mac (Chrome · Edge)', ['पता बार के दाईं ओर इंस्टॉल आइकन (⊕ या ▭↓) पर क्लिक करें।', 'या ⋮ मेनू → “Cast, save and share” / “Apps” → “Install” चुनें।', 'ऐप अपनी अलग विंडो में खुलता है और स्टार्ट मेनू में दिखता है।']],
    ['Offline ZIP', ['सेटिंग्स → “ऑफ़लाइन ZIP डाउनलोड करें”।', 'ZIP फ़ाइल को extract करें।', 'उसके अंदर की index.html किसी भी ब्राउज़र में खोलें। इंटरनेट की ज़रूरत नहीं है।']],
  ],
  en: [
    ['Android (Chrome)', ['Tap the ⋮ menu at the top right.', 'Choose “Install app” or “Add to Home screen”.', 'Tap “Install”. The app appears on your home screen and app list.']],
    ['iPhone / iPad (Safari)', ['Open this page in Safari.', 'Tap the Share (⬆︎) button.', 'Choose “Add to Home Screen”, then “Add”.']],
    ['Windows / Mac (Chrome · Edge)', ['Click the install icon (⊕ or ▭↓) at the right of the address bar.', 'Or ⋮ menu → “Cast, save and share” / “Apps” → “Install”.', 'The app opens in its own window and appears in the Start menu.']],
    ['Offline ZIP', ['Settings → “Download offline ZIP”.', 'Extract the ZIP file.', 'Open index.html inside it in any browser. No internet is needed.']],
  ],
};
const showInstallHelp = () => {
  openSet(false);
  const ua = navigator.userAgent, cur = /iPhone|iPad|iPod/.test(ua) ? 1 : /Android/.test(ua) ? 0 : 2;
  $('imBody').innerHTML = (deferredPrompt ? `<button class="btn-pri" id="imInstall">⬇ ${esc(tr('යෙදුම install කරන්න'))}</button>` : '') +
    (LX[lang] && LX[lang].install || INSTALL[lang] || INSTALL.en).map(([h, st], i) => `<details class="im"${i === cur ? ' open' : ''}><summary>${esc(h)}</summary><ol>${st.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`).join('');
  $('imInstall')?.addEventListener('click', () => { $('installModal').hidden = true; $('installBtn').click(); });
  $('installModal').hidden = false;
};
$('installHelpBtn').addEventListener('click', showInstallHelp);
$('imClose').addEventListener('click', () => $('installModal').hidden = true);
$('installModal').addEventListener('click', e => { if (e.target.id === 'installModal') $('installModal').hidden = true; });
const setZip = () => {
  const n = lang === 'si' ? 'kv-study-offline.zip' : `kv-study-offline-${lang}.zip`;
  $('zipLink').href = !/github\.io$|^localhost$|^127\./.test(location.hostname) ? 'https://forestmonastery.github.io/Patimokkha/' + n : n;
};
if (location.protocol === 'file:') $('zipLink').hidden = true; else setZip();

// ───────── Offline හා ස්වයංක්‍රීය යාවත්කාලීන කිරීම ─────────
const updStatus = m => $('updStatus').textContent = m;
const fmtDate = d => new Date(d).toLocaleString(LX[lang] ? LX[lang].loc : lang === 'zh' ? 'zh-CN' : lang === 'hi' ? 'hi-IN' : lang === 'en' ? 'en-GB' : 'si-LK', { dateStyle: 'medium', timeStyle: 'short' });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    const sw = () => navigator.serviceWorker.controller || reg.active;
    const ask = () => sw()?.postMessage({ type: 'check', lang }); window.pmAsk = ask;
    navigator.serviceWorker.addEventListener('message', ({ data }) => {
      if (data.type === 'status') updStatus((LX[lang] ? LX[lang].msg.ready : lang === 'zh' ? '可离线使用 · 版本 ' : lang === 'hi' ? 'ऑफ़लाइन उपयोग के लिए तैयार · संस्करण ' : lang === 'en' ? 'Offline ready · version ' : 'Offline භාවිතයට සූදානම් · අනුවාදය ') + data.v + (data.t ? ` · ${fmtDate(data.t)}` : ''));
      // පිටුව විවෘත කළ විගසම යාවත්කාලීනයක් ලැබුණොත් ස්වයංක්‍රීයව නැවුම් කරයි; පසුව නම් බොත්තමක් පෙන්වයි
      if (data.type === 'updated' && (performance.now() < 10000 || !store.get('pm-lang-chosen')) && !sessionStorage.getItem('pm-reloaded')) { sessionStorage.setItem('pm-reloaded', '1'); location.reload(); return; }
      if (data.type === 'updated') toast(LX[lang] ? LX[lang].msg.updated(data.files.length) : lang === 'zh' ? `已下载更新（${data.files.length} 个部分）。` : lang === 'hi' ? `अपडेट डाउनलोड हो गया (${data.files.length} भाग)।` : lang === 'en' ? `Update downloaded (${data.files.length} part${data.files.length > 1 ? 's' : ''}).` : `නව යාවත්කාලීනයක් ලැබුණා (කොටස් ${data.files.length}).`, LX[lang] ? LX[lang].msg.reload : lang === 'zh' ? '重新加载' : lang === 'hi' ? 'फिर से लोड करें' : lang === 'en' ? 'Reload' : 'නැවුම් කරන්න', () => location.reload());
      if (data.type === 'uptodate' && data.manual) toast(LX[lang] ? LX[lang].msg.uptodate : lang === 'zh' ? '已是最新版本。' : lang === 'hi' ? 'ऐप पहले से अद्यतन है।' : lang === 'en' ? 'Already up to date.' : 'යෙදුම යාවත්කාලීනයි.');
      if (data.type === 'offline' && data.manual) toast(LX[lang] ? LX[lang].msg.offline : lang === 'zh' ? '离线：无法检查更新。' : lang === 'hi' ? 'ऑफ़लाइन: अपडेट जाँच नहीं सके।' : lang === 'en' ? 'Offline: could not check for updates.' : 'අන්තර්ජාලය නැත. යාවත්කාලීන පරීක්ෂා කළ නොහැක.');
    });
    navigator.serviceWorker.ready.then(() => { sw()?.postMessage({ type: 'status' }); ask(); });
    addEventListener('online', ask);
    setInterval(ask, 30 * 60 * 1000);
    $('updBtn').addEventListener('click', () => { sw() ? sw().postMessage({ type: 'check', manual: true, lang }) : reg.update(); });
  }).catch(() => { $('updBtn').hidden = true; });
} else { $('updBtn').hidden = true; updStatus(location.protocol === 'file:' ? (LX[lang] ? LX[lang].msg.zip : lang === 'zh' ? '离线副本（ZIP）。' : lang === 'hi' ? 'ऑफ़लाइन प्रति (ZIP)।' : lang === 'en' ? 'Offline copy (ZIP).' : 'Offline පිටපත (ZIP).') : ''); }

// ───────── සෙවුම ─────────
const strip = s => String(s || '').replace(/\{\{\w+\|/g, '').replace(/\}\}|\[\[|\]\]|\*\*|^#+ |^!! |^\s*[-|]/gm, '').replace(/-{3,}|:?-{2,}:?/g, ' ').replace(/[*|]/g, ' ').replace(/[\u200c\u200d]/g, '').replace(/\s+/g, ' ').trim();
const norm = s => strip(s).toLowerCase();
// සිංහල / පාළි / Singlish → පොදු ලතින් "හැඩය" (සෙවීම සඳහා)
const ROM = (() => {
  const C = { 'ක':'k','ඛ':'k','ග':'g','ඝ':'g','ඞ':'n','ඟ':'ng','ච':'c','ඡ':'c','ජ':'j','ඣ':'j','ඤ':'n','ඥ':'gn','ඦ':'nj','ට':'t','ඨ':'t','ඩ':'d','ඪ':'d','ණ':'n','ඬ':'nd','ත':'t','ථ':'t','ද':'d','ධ':'d','න':'n','ඳ':'nd','ප':'p','ඵ':'p','බ':'b','භ':'b','ම':'m','ඹ':'mb','ය':'y','ර':'r','ල':'l','ව':'v','ශ':'s','ෂ':'s','ස':'s','හ':'h','ළ':'l','ෆ':'f' };
  const V = { 'අ':'a','ආ':'a','ඇ':'a','ඈ':'a','ඉ':'i','ඊ':'i','උ':'u','ඌ':'u','ඍ':'ri','ඎ':'ri','එ':'e','ඒ':'e','ඓ':'ai','ඔ':'o','ඕ':'o','ඖ':'au' };
  const S = { 'ා':'a','ැ':'a','ෑ':'a','ි':'i','ී':'i','ු':'u','ූ':'u','ෘ':'ru','ෲ':'ru','ෙ':'e','ේ':'e','ෛ':'ai','ො':'o','ෝ':'o','ෞ':'au','ෟ':'lu' };
  const isV = ch => 'aeiou'.includes(ch);
  return str => {
    const out = []; // [ch, srcIndex]
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (C[ch]) {
        for (const c of C[ch]) out.push([c, i]);
        let j = i + 1; while (s[j] === '\u200d' || s[j] === '\u200c') j++;
        const nx = s[j];
        if (nx === '්') { i = j; continue; }
        if (S[nx]) { for (const c of S[nx]) out.push([c, j]); i = j; continue; }
        out.push(['a', i]); continue;
      }
      if (V[ch]) { for (const c of V[ch]) out.push([c, i]); continue; }
      if (ch === 'ං') { out.push(['m', i]); continue; }
      if (ch === 'ඃ') { out.push(['h', i]); continue; }
      if (S[ch] || ch === '්' || ch === '\u200d' || ch === '\u200c') continue;
      let l = ch.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (l === 'w') l = 'v'; else if (l === 'ŋ') l = 'm'; else if (l === 'x') l = 'ks'; else if (l === 'z') l = 's'; else if (l === 'q') l = 'k';
      if (/[a-z0-9]/.test(l)) { for (const c of l) out.push([c, i]); }
      else out.push([' ', i]);
    }
    // h ව්‍යඤ්ජනයකට පසු ඉවත් කිරීම (kh→k, th→t, sh→s …) සහ දෙවරක් ආ අකුරු එකක් කිරීම
    const r = [];
    for (const p of out) {
      const prev = r[r.length - 1];
      if (p[0] === 'h' && prev && !isV(prev[0]) && prev[0] !== ' ') continue;
      if (prev && prev[0] === p[0]) continue;
      r.push(p);
    }
    for (let k = 0; k < r.length - 1; k++) if (r[k][0] === 'm' && 'kg'.includes(r[k + 1][0])) r[k] = ['n', r[k][1]];
    let t = '', m = [];
    for (const [c, i] of r) { if (c === ' ' && (t.endsWith(' ') || !t)) continue; t += c; m.push(i); }
    return { s: t, m };
  };
})();
let INDEX = null;
let LISTS = [];
const LMARK = /^\s*(?:- |\d+(?:–\d+)?\. |\(\d+\) |\*\*[කඛගඝඞචඡජඣඤටඨඩඪණ]\.\*\*\s*)/;
const extractLists = (L, raw, title, pg, id, crumb) => {
  let cur = null, last = '';
  const flush = () => { if (cur && cur.items.length >= 2) L.push({ pg, id, crumb, label: cur.label, items: cur.items, n: norm(cur.label + ' ' + cur.items.join(' ')), nl: norm(cur.label + ' ' + title) }); cur = null; };
  String(raw || '').split('\n').forEach(ln => {
    if (/^\|/.test(ln)) { flush(); return; }
    if (LMARK.test(ln)) { (cur = cur || { label: last || strip(title), items: [] }).items.push(strip(ln.replace(LMARK, ''))); }
    else if (ln.trim()) { flush(); last = strip(ln).slice(0, 140); }
  });
  flush();
};
const buildIndex = () => {
  const I = [], add = (pg, id, crumb, title, text, pali) => { I.push({ pg, id, crumb, title: strip(title), text: strip(text), pali: strip(pali), n: norm(title + ' ' + text + ' ' + (pali || '')), nt: norm(title + ' ' + text) }); extractLists(LISTS, text, title, pg, id, crumb); };
  LISTS = [];
  const fin = () => I.forEach(e => { e.rr = ROM(e.nt).s; e.rt = ROM(e.title).s; });
  const nm = id => tr(NAV.flatMap(g => g.items.flatMap(it => [it, ...(it.kids || [])])).find(x => x.id === id)?.t || id);
  if (window.BN) {
    add('bahira-nidana', 'main', nm('bahira-nidana'), nm('bahira-nidana'), window.BN.intro.b, window.BN.intro.p);
    window.BN.tabs.forEach((t, ti) => t.secs.forEach((x, si) => add('bahira-nidana', `bn-${t.k}-${si + 1}`, `${nm('bahira-nidana')} › ${t.t}`, `${ti + 1}.${si + 1} ${x.h}`, x.b, x.p)));
    const Z = lang === 'zh' && window.BN_ZH || lang === 'hi' && window.BN_HI || LX[lang] && window[`BN_${lang.toUpperCase()}`];
    if (Z) { add('bahira-nidana', 'main', nm('bahira-nidana'), Z.title, Z.intro.b); Z.tabs.forEach((t, ti) => t.secs.forEach((x, si) => add('bahira-nidana', `bn-${window.BN.tabs[ti].k}-${si + 1}`, `${nm('bahira-nidana')} › ${t.t}`, `${ti + 1}.${si + 1} ${x.h}`, x.b))); }
  }
  if (window.NID) {
    window.NID.text.forEach(t => add('nidana-uddesa', 'nid-text', nm('nidana-uddesa'), t.lab, t.s, t.p));
    window.NID.kvGroups.forEach((g, gi) => g.items.forEach(it => add('nidana-uddesa', `kv-${it.i[0] + 1}`, `${nm('nidana-uddesa')} › ${g.h}`, it.t, it.s, it.i.map(i => window.KV_N[i].t).join(' '))));
    const Z = lang === 'zh' && window.NID_ZH || lang === 'hi' && window.NID_HI || LX[lang] && window[`NID_${lang.toUpperCase()}`];
    if (Z) { Z.text.forEach(t => add('nidana-uddesa', 'nid-text', nm('nidana-uddesa'), t.lab, t.s)); Z.kvGroups.forEach((g, gi) => g.items.forEach((it, ii) => add('nidana-uddesa', `kv-${window.NID.kvGroups[gi].items[ii].i[0] + 1}`, `${nm('nidana-uddesa')} › ${g.h}`, it.t, it.s))); }
  }
  for (const [pg, f] of Object.entries(PAGE_DATA)) {
    const [P, KV] = f(); if (!P) continue; const K = ruleKey(P), x = K.toLowerCase(), c = nm(pg);
    P.stories.forEach(st => add(pg, `${x}-st-${st.id}`, `${c} › ${tr('කථා වස්තුව')}`, st.title, st.stages.map(sg => sg.h + ' ' + sg.b).join(' ') + ' ' + st.rule.s, st.rule.p));
    P.pada.forEach(r => add(pg, `${x}-pada`, `${c} › ${tr('පද භාජනීය')}`, r.w, r.s, r.p));
    (P.vinita || []).forEach((g, gi) => add(pg, `${x}-vv-${gi + 1}`, `${c} › ${tr(vvTitle(P))}`, g.h, g.b, g.p));
    P.kvGroups.forEach(g => g.items.forEach(it => add(pg, `kv-${it.i + 1}`, `${c} › ${g.h}`, it.t, it.s, KV[it.i].t)));
    [...(P.padaSp || []), ...(P.kvSp || []), ...P.stories.flatMap(s => s.sp || []), ...(P.vinita || []).flatMap(g => g.sp || [])].forEach(n => add(pg, n.kv >= 0 ? `kv-${n.kv + 1}` : `${x}-kv`, `${c} › සමන්තපාසාදිකා`, n.t, n.s, n.p));
    P.s17.forEach((r, i) => add(pg, `${x}-s17`, `${c} › ${tr('සප්තදසාකාරය')}`, `${i + 1}. ${r.t}`, r.s, r.p));
    const Z = lang === 'zh' && window[`${K}_ZH`] || lang === 'hi' && window[`${K}_HI`] || LX[lang] && window[`${K}_${lang.toUpperCase()}`];
    if (Z) {
      const Q = enOver(P, Z);
      Q.stories.forEach(st => add(pg, `${x}-st-${st.id}`, `${c} › ${tr('කථා වස්තුව')}`, st.title, st.stages.map(sg => sg.h + ' ' + sg.b).join(' ') + ' ' + st.rule.s));
      Q.pada.forEach(r => add(pg, `${x}-pada`, `${c} › ${tr('පද භාජනීය')}`, r.w, r.s));
      (Q.vinita || []).forEach((g, gi) => add(pg, `${x}-vv-${gi + 1}`, `${c} › ${tr('විනීතවත්ථු')}`, g.h, g.b));
      Q.kvGroups.forEach(g => g.items.forEach(it => add(pg, `kv-${it.i + 1}`, `${c} › ${g.h}`, it.t, it.s)));
      [...(Q.padaSp || []), ...(Q.kvSp || []), ...Q.stories.flatMap(s => s.sp || []), ...(Q.vinita || []).flatMap(g => g.sp || [])].forEach(n => add(pg, n.kv >= 0 ? `kv-${n.kv + 1}` : `${x}-kv`, `${c} › ${lang === 'hi' ? 'समन्तपासादिका' : 'Samantapāsādikā'}`, n.t, n.s));
      Q.s17.forEach((r, i) => add(pg, `${x}-s17`, `${c} › ${tr('සප්තදසාකාරය')}`, `${i + 1}. ${r.t}`, r.s));
    }
  }
  fin();
  return I;
};
const hsQ = $('hsQ'), hsPanel = $('hsPanel');
// t පාඨයේ [a,b) කොටස mark කර කෙටි උපුටනයක්
const cut = (t, a, b) => { let s0 = Math.max(0, a - 60); while (s0 > 0 && /[\u0DCA-\u0DDF\u0DF2\u0DF3\u200c\u200d\u0D82\u0D83]/.test(t[s0])) s0--; return (s0 ? '…' : '') + esc(t.slice(s0, a)) + `<mark>${esc(t.slice(a, b))}</mark>` + esc(t.slice(b, b + 110)) + (b + 110 < t.length ? '…' : ''); };
const isLat = w => /[a-z]/.test(w);
const wkey = w => isLat(w) ? ROM(w).s.trim() : w;
const has = (e, w, k) => isLat(w) ? e.r.includes(k) : e.n.includes(w);
// පාඨය තුළ වචනය සොයා පරාසය දෙයි (Singlish නම් ROM සිතියම මගින්)
const find = (t, w, k) => {
  if (!t) return null;
  if (!isLat(w)) { const i = t.toLowerCase().indexOf(w); return i < 0 ? null : [i, i + w.length]; }
  const R = ROM(t), i = R.s.indexOf(k); if (i < 0) return null;
  let a = R.m[i], b = R.m[i + k.length - 1] + 1;
  while (b < t.length && /[\u0DCA-\u0DDF\u0DF2\u0DF3\u200c\u200d\u0D82\u0D83]/.test(t[b])) b++;
  return [a, b];
};
let hits = [];
const st = (si, en) => lang === 'si' ? si : en;
let smode = store.get('pm-smode') || 'name', spali = store.get('pm-spali') === '1';
if (!['name', 'text', 'list'].includes(smode)) smode = 'name';
const OPEN = {};
// ----- නම් (ශික්ෂාපද නාම) -----
let NAMES = null;
const buildNames = () => {
  const N = [];
  NAV.forEach(g => g.items.forEach(it => {
    const kids = it.kids && it.kids.length ? it.kids : [it];
    kids.forEach(k => {
      if (!hasTr(k) || k.soon) return;
      const title = tr(k.t), sub = (k.pl || '').replace(/…/g, ' ').slice(0, 90);
      const e = { pg: k.id, id: 'main', crumb: it.kids ? tr(it.t) : tr(g.grp), title, sub, n: norm(k.t + ' ' + title + ' ' + (k.pl || '') + ' ' + (k.id.replace(/-/g, ' '))) };
      e.r = ROM(e.n).s; e.rt = ROM(k.t + ' ' + title).s; N.push(e);
    });
  }));
  return N;
};
// ----- ලැයිස්තු (ගණන් ලැයිස්තු) -----
const NUMW = {
  2: 'දෙක දෙකක් දෙකකි දෙකකින් දෙදෙනා දෙවැදෑරුම් ද්වි ද්වෙ two dve dvi', 3: 'තුන තුනක් තුනකි තුනකින් තුන් ත්‍රි තයො ති three tayo tisso', 4: 'සතර සතරක් සතරකි හතර හතරක් සිව් චතු චත්තාරො four cattaro catu',
  5: 'පහ පහක් පහකි පස් පඤ්ච five panca', 6: 'සය සයක් හය හයක් ඡ six cha', 7: 'සත සතක් හත හතක් සප්ත සත්ත seven satta', 8: 'අට අටක් අට්ඨ eight attha',
  9: 'නවය නවයක් නව nine nava', 10: 'දහය දහයක් දස දසය දසයක් ten dasa', 11: 'එකොළොස එකොළහ එකාදස eleven ekadasa', 12: 'දොළොස දොළහ ද්වාදස twelve dvadasa',
  13: 'දහතුන තෙළෙස් තෙරස thirteen terasa', 14: 'දහහතර තුදුස් චුද්දස fourteen cuddasa', 15: 'පහළොව පසළොස් පන්නරස fifteen pannarasa', 16: 'දහසය සොළොස් සොළස sixteen solasa',
  17: 'දහහත සත්තරස සප්තදස seventeen sattarasa', 18: 'දහඅට අටළොස් අට්ඨාරස eighteen attharasa', 20: 'විස්ස විසි වීසති twenty visati'
};
const W2N = {}; for (const n in NUMW) NUMW[n].split(' ').forEach(w => { W2N[w.toLowerCase()] = +n; });
const toks = s => s.split(/[\s,.;:!?()“”"'‘’\-—–·/]+/).filter(Boolean);
const labNum = s => { const r = new Set(); toks(s.toLowerCase()).forEach(w => { if (W2N[w]) r.add(W2N[w]); }); return r; };
const QUICK = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 17];
// ----- UI -----
const modeBar = () => {
  const b = (m, si, en) => `<button type="button" role="tab" data-sm="${m}" aria-selected="${smode === m}" class="${smode === m ? 'on' : ''}">${st(si, en)}</button>`;
  return b('name', 'නාම', 'Names') + b('text', 'අන්තර්ගතය', 'Content') + b('list', 'ලැයිස්තු', 'Lists') + (smode === 'text' ? `<label class="hs-pali"><input type="checkbox" data-spali ${spali ? 'checked' : ''}><span>${st('පාළි ද', '+ Pāḷi')}</span></label>` : '');
};
const phText = () => smode === 'text' ? st('පෙළ තුළ වචනයක් සොයන්න…', 'Search inside the text…') : smode === 'list' ? st('අංකයක් — උදා. 10, දස…', 'A number — e.g. 10, ten…') : st('ශික්ෂාපදයේ නම සොයන්න…', 'Search by rule name…');
let needR = false;
const ensureR = () => { if (needR) return; needR = true; INDEX.forEach(e => { e.r = ROM(e.n).s; }); };
const meta = n => n ? (LX[lang] ? LX[lang].msg.results(`${n}`) : lang === 'zh' ? `${n} 条结果` : lang === 'hi' ? `${n} परिणाम` : lang === 'en' ? `${n} results` : `ප්‍රතිඵල ${n}`) : (LX[lang] ? LX[lang].msg.none : lang === 'zh' ? '没有结果。' : lang === 'hi' ? 'कोई परिणाम नहीं।' : lang === 'en' ? 'No results.' : 'ප්‍රතිඵල නැත.');
const hl = (t, w, k) => { const r = find(t, w, k); return r ? esc(t.slice(0, r[0])) + `<mark>${esc(t.slice(r[0], r[1]))}</mark>` + esc(t.slice(r[1])) : esc(t); };
const showPanel = html => { $('hsRes').innerHTML = html; hsPanel.hidden = false; };
const runSearch = () => {
  $('hsModes').innerHTML = modeBar(); hsQ.placeholder = phText();
  const raw = hsQ.value; $('hsX').hidden = !raw;
  const q = norm(raw);
  const words = q.split(' ').filter(Boolean).map(w => [w, wkey(w)]).filter(([w, k]) => k.length >= (isLat(w) ? 1 : 1));
  hits = [];
  if (smode === 'list') return runList(q, raw);
  if (!words.length || (smode === 'text' && q.length < 2)) { $('hsMeta').textContent = smode === 'text' ? st('පෙළ තුළ වචනයක් ලියන්න (අකුරු දෙකක් හෝ වැඩි).', 'Type a word to find inside the text (2+ letters).') : st('ශික්ෂාපදයක නමින් සොයන්න.', 'Search by the name of a rule.'); showPanel(''); return; }
  const [w0, k0] = words[0], full = isLat(q) ? ROM(q).s.trim() : q;
  if (smode === 'name') {
    NAMES = NAMES || buildNames();
    hits = NAMES.map(e => { if (!words.every(([w, k]) => isLat(w) ? e.r.includes(k) : e.n.includes(w))) return null; let sc = 0; if (isLat(q) ? e.rt.includes(full) : e.title.toLowerCase().includes(q)) sc += 10; return [sc, e]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    $('hsMeta').textContent = meta(hits.length);
    return showPanel(hits.map((e, i) => `<li><a href="#${e.pg}" data-hit="${i}"><span class="hs-c">${esc(e.crumb)}</span><b>${hl(e.title, w0, k0)}</b><span class="hs-s">${esc(e.sub)}</span></a></li>`).join(''));
  }
  INDEX = INDEX || buildIndex(); if (spali) ensureR();
  const hasT = (e, w, k) => isLat(w) ? (spali ? e.r : e.rr).includes(k) : (spali ? e.n : e.nt).includes(w);
  hits = INDEX.map(e => { if (!words.every(([w, k]) => hasT(e, w, k))) return null; let sc = 0; if (isLat(q) ? e.rt.includes(full) : e.title.toLowerCase().includes(q)) sc += 10; if (isLat(q) ? (spali ? e.r : e.rr).includes(full) : (spali ? e.n : e.nt).includes(q)) sc += 3; return [sc, e]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 400).map(x => x[1]);
  const G = new Map(); hits.forEach((e, i) => { if (!G.has(e.pg)) G.set(e.pg, []); G.get(e.pg).push(i); });
  $('hsMeta').textContent = hits.length ? st(`ස්ථාන ${hits.length}${hits.length === 400 ? '+' : ''} · පිටු ${G.size}`, `${hits.length}${hits.length === 400 ? '+' : ''} places · ${G.size} pages`) : meta(0);
  const nm = id => tr(NAV.flatMap(g => g.items.flatMap(it => [it, ...(it.kids || [])])).find(x => x.id === id)?.t || id);
  const row = i => { const e = hits[i]; let pl = false, r = find(e.text, w0, k0), src = e.text; if (!r && spali && (r = find(e.pali, w0, k0))) { src = e.pali; pl = true; } const sn = r ? cut(src, r[0], r[1]) : esc(e.text.slice(0, 160)) + (e.text.length > 160 ? '…' : ''); return `<li><a href="#${e.pg}" data-hit="${i}"><span class="hs-c">${esc(e.crumb)}</span><b>${hl(e.title, w0, k0)}</b><span class="hs-s${pl ? ' pl' : ''}">${sn}</span></a></li>`; };
  showPanel([...G.entries()].map(([pg, ix]) => { const show = OPEN[pg] ? ix : ix.slice(0, 3); return `<li class="hs-g"><div class="hs-gh"><b>${esc(nm(pg))}</b><span class="hs-cnt">${ix.length}</span></div><ol class="hs-sub">${show.map(row).join('')}${ix.length > show.length ? `<li><button type="button" class="hs-more" data-more="${pg}">${st(`මෙම පිටුවේ තවත් ${ix.length - show.length} ක්`, `${ix.length - show.length} more on this page`)}</button></li>` : ''}</ol></li>`; }).join(''));
};
const runList = (q, raw) => {
  INDEX = INDEX || buildIndex();
  const toks0 = toks(q); let n = null; const rest = [];
  toks0.forEach(w => { if (n == null && /^\d{1,2}$/.test(w)) n = +w; else if (n == null && W2N[w]) n = W2N[w]; else rest.push(w); });
  const chips = `<li class="hs-nums">${QUICK.map(k => `<button type="button" data-sq="${k}" class="${n === k ? 'on' : ''}">${k}</button>`).join('')}</li>`;
  if (n == null && !rest.length) { $('hsMeta').textContent = st('ගණන් ලැයිස්තු: අංකයක් තෝරන්න — උදා. "දස", "10", "අර්ථ දහය".', 'Numbered lists: pick a number — e.g. "ten", "10".'); return showPanel(chips); }
  const res = [];
  LISTS.forEach((l, i) => {
    const nums = labNum(l.nl);
    if (n != null && l.items.length !== n && !nums.has(n)) return;
    if (rest.length && !rest.every(w => isLat(w) ? ROM(l.n).s.includes(wkey(w)) : l.n.includes(w))) return;
    res.push([n != null ? (l.items.length === n ? 5 : 0) + (nums.has(n) ? 2 : 0) : 0, i]);
  });
  res.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  hits = res.slice(0, 80).map(([, i]) => LISTS[i]);
  $('hsMeta').textContent = hits.length ? st(`ලැයිස්තු ${res.length}`, `${res.length} lists`) : meta(0);
  showPanel(chips + hits.map((l, i) => `<li><a href="#${l.pg}" data-hit="${i}" class="hs-list"><span class="hs-c">${esc(l.crumb)}</span><b><span class="hs-n">${l.items.length}</span>${esc(l.label)}</b><ol class="hs-items">${l.items.slice(0, 12).map(s => `<li>${esc(s.slice(0, 120))}</li>`).join('')}</ol>${l.items.length > 12 ? `<small>+${l.items.length - 12}</small>` : ''}</a></li>`).join(''));
};
const closeSearch = () => { hsPanel.hidden = true; document.body.classList.remove('searching'); if (document.activeElement === hsQ) hsQ.blur(); };
const goHit = e => {
  closeSearch(); hsQ.blur(); document.body.classList.remove('navopen');
  const flash = () => { const el = document.getElementById(e.id); if (el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); } };
  if (main.dataset.page !== e.pg) { pendingToc = e.id === 'main' ? null : e.id; location.hash = e.pg; setTimeout(flash, 60); }
  else if (e.id !== 'main') { reveal(e.id); flash(); } else scrollTo(0, 0);
};
let hsT;
hsQ.addEventListener('input', () => { clearTimeout(hsT); hsT = setTimeout(runSearch, 120); });
hsQ.addEventListener('focus', () => { openSet(false); hsQ.placeholder = phText(); runSearch(); });
$('hsForm').addEventListener('submit', e => { e.preventDefault(); runSearch(); if (hits[0]) goHit(hits[0]); });
$('hsX').addEventListener('click', () => { hsQ.value = ''; $('hsX').hidden = true; hsPanel.hidden = true; hsQ.focus(); });
hsQ.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });
$('hsRes').addEventListener('click', e => {
  const mo = e.target.closest('[data-more]'); if (mo) { e.stopPropagation(); OPEN[mo.dataset.more] = 1; const y = $('hsPanel').querySelector('.hs-in').scrollTop; runSearch(); $('hsPanel').querySelector('.hs-in').scrollTop = y; return; }
  const sq = e.target.closest('[data-sq]'); if (sq) { e.stopPropagation(); hsQ.value = sq.dataset.sq; runSearch(); hsQ.focus(); return; }
  const a = e.target.closest('[data-hit]'); if (a) { e.preventDefault(); goHit(hits[+a.dataset.hit]); }
});
$('hsModes').addEventListener('click', e => {
  e.stopPropagation();
  const m = e.target.closest('[data-sm]'); if (m) { smode = m.dataset.sm; store.set('pm-smode', smode); hsQ.placeholder = phText(); runSearch(); hsQ.focus(); return; }
  const p = e.target.closest('[data-spali]'); if (p) { spali = p.checked; store.set('pm-spali', spali ? '1' : '0'); runSearch(); }
});
$('hsOpen').addEventListener('click', () => { openSet(false); document.body.classList.add('searching'); runSearch(); hsQ.focus(); });
// පිටුවේ වෙනත් තැනක click කළ විට සෙවුම පෙර ප්‍රමාණයට
document.addEventListener('click', e => { if (document.body.classList.contains('searching') && !hsPanel.contains(e.target) && !e.target.closest('#hsForm,#hsOpen')) closeSearch(); });
applyLang();

const topEl = document.querySelector('header.top');
const setTopH = () => document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px');
setTopH(); new ResizeObserver(setTopH).observe(topEl);
route();
}
