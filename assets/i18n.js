(() => {
  'use strict';

  const messages = {
    "楊梅高中 · 校園圖誌 Campus Atlas": "Yangmei Senior High School · Campus Atlas",
    "校園圖誌": "Campus Atlas",
    "導覽": "Navigation",
    "地圖探索": "Explore",
    "衛星與模型同步對照": "Compare the satellite image and model in sync",
    "衛星對照": "Satellite",
    "校園誌": "Journal",
    "操作指南": "Help",
    "互動校園模型": "Interactive campus model",
    "桃園市": "Taoyuan",
    "楊梅區": "Yangmei District",
    "楊梅高中": "Yangmei Senior High School",
    "3D 校園地圖": "3D campus map",
    "三維校園全景，可拖曳旋轉，使用方向鍵旋轉或加減鍵縮放": "3D campus overview. Drag or use the arrow keys to orbit. Use plus and minus to zoom.",
    "虛擬校園動物": "Virtual campus animals",
    "校園環境": "Campus environment",
    "環境": "Environment",
    "切換正北俯視": "Show the north-up plan",
    "俯視": "Top view",
    "近地視角": "Ground view",
    "地標標示": "Landmarks",
    "動物圖鑑": "Animal guide",
    "動物": "Animals",
    "關閉校園環境": "Close campus environment",
    "自動輪播": "Auto tour",
    "下一景": "Next scene",
    "依序播放日出、白天、夕陽與夜晚": "Cycle through sunrise, daylight, sunset and night",
    "目前情境的輪播進度": "Progress through the current scene",
    "季節": "Season",
    "春天": "Spring",
    "夏天": "Summer",
    "秋天": "Autumn",
    "冬天": "Winter",
    "時段": "Time of day",
    "日出": "Sunrise",
    "白天": "Daylight",
    "夕陽": "Sunset",
    "夜晚": "Night",
    "天氣": "Weather",
    "晴天": "Clear",
    "陰天": "Overcast",
    "雨天": "Rain",
    "觀察前庭積水": "View puddles in the forecourt",
    "地方太陽時": "Local solar time",
    "日照時刻": "Solar time",
    "太陽高度角": "Sun elevation",
    "理論影長／物高": "Shadow length / object height",
    "以北緯約 25° 的平地與二分二至推算。天空、天氣和植栽為情境示意。": "Solar positions are estimated for a level site at about 25° N on the equinoxes and solstices. The sky, weather and vegetation are illustrative.",
    "地標索引": "Landmarks",
    "關閉近地視角": "Close ground view",
    "站點": "Viewpoints",
    "轉向正北": "Face north",
    "放大": "Zoom in",
    "縮小": "Zoom out",
    "回到全景": "Return to overview",
    "開啟蘊慧樓前庭實景觀察": "Open the archival Yunhui forecourt photo",
    "前庭實景": "Forecourt photo",
    "2015 年・蘊慧樓": "2015 · Yunhui Building",
    "開啟悅知樓圖書館立體剖面": "Open the 3D section of Yuezhi Library",
    "圖書館剖面": "Library section",
    "悅知樓・借閱導覽": "Yuezhi Building · Borrowing guide",
    "結束跟拍": "Stop following",
    "播放校園漫遊": "Play campus walk",
    "校園漫遊": "Campus walk",
    "校門入口至田徑場": "Main gate to athletics field",
    "步行導覽": "Walking tour",
    "漫遊進度": "Tour progress",
    "校園地標索引": "Campus landmark index",
    "關閉索引": "Close landmark index",
    "依地標種類篩選": "Filter landmarks by type",
    "全部": "All",
    "校舍": "Buildings",
    "戶外": "Outdoors",
    "地理位置": "Location",
    "在 Google 地圖開啟楊梅高中": "Open Yangmei Senior High School in Google Maps",
    "桃園市楊梅區高獅路 5 號": "No. 5, Gaoshi Rd., Yangmei District, Taoyuan",
    "3D 互動地圖": "Interactive 3D map",
    "3D 近地模型": "Ground-level 3D model",
    "拖曳旋轉": "Drag to orbit",
    "拖曳轉頭": "Drag to look around",
    "滾輪縮放": "Scroll to zoom",
    "點選地標": "Select a landmark",
    "選擇站點": "Choose a viewpoint",
    "圖資與來源": "Map data and sources",
    "關閉": "Close",
    "關閉校園誌": "Close campus journal",
    "校園誌章節": "Journal sections",
    "關閉衛星對照": "Close satellite comparison",
    "同步俯視圖，方向鍵平移、加減鍵縮放，Home 恢復目前觀察範圍": "Synced overhead views. Use arrows to pan, plus and minus to zoom, and Home to reset the current view.",
    "楊梅高中衛星影像與模型共用相同方位與比例的對照圖": "Satellite image and 3D model of Yangmei Senior High School at the same orientation and scale",
    "衛星影像": "Satellite image",
    "模型俯視": "Model top view",
    "衛星影像顯示比例": "Share of satellite image shown",
    "左右拖曳分隔線": "Drag the divider left or right",
    "北方朝上": "North is up",
    "放大對照圖": "Zoom in on the comparison",
    "縮小對照圖": "Zoom out of the comparison",
    "恢復此觀察位置的範圍": "Reset the current observation area",
    "恢復觀察範圍": "Reset view",
    "拖曳分隔線比對，拖曳圖面平移。兩側會同步縮放。": "Drag the divider to compare and the map to pan. Both views zoom together.",
    "讀圖筆記": "Map notes",
    "觀察位置": "Observation area",
    "衛星影像取自資料夾中的 Google 地圖截圖。模型依影像比例描繪，校舍輪廓、植栽與街屋均有簡化。": "The satellite image is a supplied Google Maps screenshot. The model follows its scale and simplifies buildings, vegetation and nearby houses.",
    "請啟用 JavaScript 以操作 3D 校園地圖。": "Enable JavaScript to use the 3D campus map.",
    "蘊慧樓": "Yunhui Building",
    "行政與教學": "Administration and teaching",
    "校園南側": "South campus",
    "蘊慧樓面向校門前庭，是校園南側的行政與教學建築。從空中可以看到，它和兩側校舍一同圍出中央庭院。": "Yunhui Building faces the entry forecourt and houses administrative and teaching spaces on the south side. From above, you can see how it and the buildings on either side enclose the central courtyard.",
    "御風樓": "Yufeng Building",
    "教學空間": "Teaching spaces",
    "中庭西側": "West side of the courtyard",
    "御風樓沿著中庭西側延伸，設有教室、社團活動空間與健康中心。從這裡往北，便能看到田徑場的紅色跑道。": "Yufeng Building runs along the west side of the courtyard. It contains classrooms, club rooms and the health center. Look north from here to see the red running track.",
    "迎曦樓": "Yingxi Building",
    "中庭東側": "East side of the courtyard",
    "迎曦樓位在中庭東側，與西面的御風樓相望。校舍外側是高獅路，內側則面向綠意環繞的庭院。": "Yingxi Building faces Yufeng across the courtyard. Gaoshi Road lies on its outer side, and the planted courtyard is on its inner side.",
    "日新樓": "Rixin Building",
    "綜合教學": "Teaching facilities",
    "校園西北側": "Northwest campus",
    "日新樓座落在田徑場西側，順著梅岡巷的街廓排列。樓內有藝術、音樂與家政等專科教室。": "Rixin Building stands west of the athletics field and follows Meigang Lane. It contains specialist classrooms for art, music and home economics.",
    "田徑場": "Athletics field",
    "運動場域": "Sports facilities",
    "校園北側": "North campus",
    "紅色環形跑道勾勒出北側運動區的輪廓。跑道內的草地與球場提供多種運動空間，是從空中辨認梅高最鮮明的地標。": "The red oval track outlines the northern sports area. Turf and courts inside the track serve several sports and make the field easy to pick out from the air.",
    "禮堂": "Auditorium",
    "集會空間": "Assembly space",
    "校門東側": "East of the main gate",
    "禮堂位在校門通往教學區的動線旁，供校內集會與成果發表使用。它的長形屋頂在南側入口附近十分醒目。": "The auditorium sits along the route from the gate to the teaching area and hosts assemblies and presentations. Its long roof stands out beside the south entrance.",
    "悅知樓": "Yuezhi Building",
    "教學與圖書館": "Teaching and library",
    "中庭北側": "North side of the courtyard",
    "悅知樓座落在中庭與運動區之間，結合教學空間與新圖書館。從北側看，長形校舍沿著樹蔭步道延伸。": "Yuezhi Building sits between the courtyard and the sports area and combines teaching rooms with the new library. From the north, its long facade follows the shaded walkway.",
    "榕蔭大道": "Banyan Walk",
    "校園綠地": "Campus green space",
    "悅知樓北側": "North of Yuezhi Building",
    "教學區與跑道之間的樹蔭是校園裡的休憩空間。榕蔭大道與中庭，都被校方收錄在「梅高八景」之中。": "The shade between the teaching area and the track offers a place to rest. Banyan Walk and the courtyard are both named in the school's Eight Campus Sights.",
    "高 獅 路": "Gaoshi Rd.",
    "梅 岡 巷": "Meigang Ln.",
    "嫩綠樹冠間可見點綴的春花。": "Spring blossoms appear among the fresh green canopies.",
    "樹冠濃綠。正午的太陽位置最高。": "The canopies deepen to green, and the midday sun reaches its highest elevation.",
    "金黃與橙褐樹冠穿插在常綠植栽間。": "Golden and russet canopies are mixed with evergreen foliage.",
    "植栽轉為灰綠。正午日影比夏天長。": "Foliage turns gray-green, and midday shadows are longer than in summer.",
    "高獅路": "Gaoshi Road",
    "梅岡巷": "Meigang Lane",
    "蘊慧樓前庭": "Yunhui forecourt",
    "從入口看弧形窗帶與前庭椰樹。雨天可低頭看積水，入夜後能看到窗光與步道燈。": "From the entrance, look for the curved window band and the palms. Look down for puddles on rainy days, or watch windows and path lights glow after dark.",
    "校舍中庭": "Central courtyard",
    "轉向中庭兩側，比較校舍的走廊、樹蔭與中央通道。": "Turn toward either side to compare the galleries, shade and central passage.",
    "沿著悅知樓北側看去，榕樹連成一排，田徑場在樹梢另一側。": "Along the north side of Yuezhi Building, the banyans form a row with the athletics field just beyond them.",
    "在跑道南側看球架、跑道標線，以及草地和球場的位置。": "From the south edge of the track you can see the hoops, lane markings, turf and courts.",
    "（相容模式以低角度呈現）": "(Low-angle view in compatibility mode)",
    "校園近地模型，拖曳或使用方向鍵轉頭，加減鍵縮放，Home 鍵回到全景": "Ground-level campus model. Drag or use arrows to look around, plus and minus to zoom, and Home to return to the overview.",
    "企鵝": "Penguin",
    "田徑場南側": "South edge of the athletics field",
    "企鵝不會飛，翅膀在水中像鰭一樣推進。": "Penguins cannot fly. Their wings work like flippers to propel them underwater.",
    "無尾熊": "Koala",
    "無尾熊是澳洲的有袋類，主要吃尤加利樹葉。": "Koalas are Australian marsupials that principally eat eucalyptus leaves.",
    "熊貓": "Giant panda",
    "熊貓（大貓熊）的主食是竹子，會吃竹葉、竹稈和嫩筍。": "Giant pandas eat mostly bamboo, including its leaves, stems and shoots.",
    "麋鹿": "Père David’s deer",
    "麋鹿又叫「四不像」。雄鹿有分枝鹿角，外形和雌鹿容易區分。": "Père David’s deer is also known as milu. Males have branching antlers and are easy to distinguish from females.",
    "散步": "Walking",
    "休息": "Resting",
    "覓食": "Foraging",
    "前往相聚": "Heading to the meetup",
    "等候朋友": "Waiting for friends",
    "打招呼": "Saying hello",
    "一起玩耍": "Playing together",
    "跑去躲雨": "Running for shelter",
    "躲雨": "Sheltering",
    "返回活動區": "Returning to the activity area",
    "啄小魚": "Pecking at fish",
    "吃尤加利葉": "Eating eucalyptus leaves",
    "啃竹子": "Chewing bamboo",
    "低頭吃草": "Grazing",
    "觀察": "Watch",
    "榕蔭大道樹下": "Under the trees along Banyan Walk",
    "步道西側榕樹下": "Under the banyan west of the path",
    "悅知樓通廊": "Yuezhi Building passage",
    "中庭樹下": "Under the courtyard trees",
    "蘊慧樓前庭樹下": "Under the trees in the Yunhui forecourt",
    "御風樓北側步道": "Path north of Yufeng Building",
    "前往": "Heading to",
    "校園步道": "Campus paths",
    "各自在校園活動": "Exploring campus individually",
    "前往相聚地點": "Heading to the meetup",
    "互相打招呼": "Greeting each other",
    "追逐與玩耍": "Chasing and playing",
    "返回各自的活動區": "Returning to their own areas",
    "跑向樹下或通廊": "Running to trees or a covered passage",
    "在樹下或通廊躲雨": "Sheltering under trees or in a covered passage",
    "校園各處": "Across campus",
    "動物相聚": "Animal meetup",
    "跟拍": "Following",
    "秒，共 40 秒": "seconds, of 40 seconds",
    "校門入口": "Main gate",
    "御風樓旁步道": "Path beside Yufeng Building",
    "前往田徑場": "Heading to the athletics field",
    "已抵達田徑場": "Arrived at the athletics field",
    "暫停校園漫遊": "Pause campus walk",
    "探索": "Explore",
    "地標詳情": "Landmark details",
    "返回索引": "Back to landmarks",
    "所在位置": "Location",
    "對照前庭實景": "Compare the archival forecourt photo",
    "探索圖書館剖面": "Explore the library section",
    "立體": "3D view",
    "切換立體全景": "Return to the 3D overview",
    "切換近地視角": "Switch to ground view",
    "點選「近地視角」後，從四個站點選擇觀察位置。拖曳或用方向鍵轉頭，滾輪或雙指捏合可改變視野。": "Open Ground view and choose one of four viewpoints. Drag or use arrows to look around, then scroll or pinch to change the view.",
    "從地圖上的「圖書館剖面」或悅知樓詳情進入。選擇樓層或借閱步驟，拖曳即可轉動模型。": "Open Library section on the map or from Yuezhi Building's details. Pick a floor or borrowing step, then drag to turn the model.",
    "衛星影像與模型對照": "Satellite image and model comparison",
    "選擇運動區、中庭或梅岡巷，左右移動分隔線。滾輪或雙指可同步縮放。分隔線聚焦後可用方向鍵微調。": "Pick the sports area, courtyard or Meigang Lane and move the divider. Scroll or pinch to zoom both sides. Focus the divider and use the arrow keys for finer adjustments.",
    "切換季節、日夜與天氣": "Change season, daylight and weather",
    "開啟校園環境，輪播日出、白天、夕陽與夜晚，或用全天時間軸調整。雨天可切到近地視角看積水倒影。": "Open Campus environment to cycle through sunrise, daylight, sunset and night, or use the 24-hour slider. On rainy days, switch to Ground view to see puddle reflections.",
    "跟著虛擬動物走": "Follow the virtual animals",
    "開啟動物圖鑑，選擇企鵝、無尾熊、熊貓或麋鹿。點地圖上的動物標記也能跟拍。可跟拍個別活動，也可從圖鑑觀看四隻動物相聚；雨天會改為就近避雨。": "Open the Animal guide to choose a penguin, koala, giant panda or Père David’s deer. Select a marker to follow one animal, or use the guide to watch all four meet. When it rains, they seek nearby shelter.",
    "切換俯視": "Switch to the overhead view",
    "點選「俯視」後，北方位於畫面上方，方便和校園誌內的衛星圖對照。": "Top view puts north at the top, matching the satellite image in the journal.",
    "旋轉視角": "Orbit the model",
    "用滑鼠或單指拖曳模型，從不同方向觀察校園。": "Drag the model with a mouse or one finger to see it from different directions.",
    "放大與縮小": "Zoom in and out",
    "滾動滑鼠滾輪或用雙指捏合，也可以使用地圖上的加減按鈕。": "Scroll, pinch, or use the plus and minus buttons on the map.",
    "探索校園地標": "Explore campus landmarks",
    "點選校舍、地標標籤或右側索引，即可拉近鏡頭並閱讀說明。": "Select a building, marker or item in the index to move closer and read its notes.",
    "按下播放鍵，跟著人物從校門走向田徑場。可隨時暫停或拖曳進度。": "Press Play to follow the walker from the main gate to the athletics field. Pause or scrub through the tour at any time.",
    "按「回到全景」重設視角。鍵盤聚焦地圖後，可用方向鍵旋轉、加減鍵縮放、Home 鍵重設。": "Return to overview resets the camera. With the map focused, use arrows to orbit, plus and minus to zoom, or Home to reset.",
    "校園方位、校舍輪廓與鄰近道路依據資料夾中的 Google 地圖街道圖及衛星圖（楊梅高中1.png、楊梅高中2.png）描繪。校舍名稱及用途參考校方公開資料。": "The campus orientation, buildings and neighboring roads follow the supplied Google Maps street and satellite images (楊梅高中1.png and 楊梅高中2.png). Building names and uses come from public school records.",
    "建物高度、立面材質、植栽與街屋採示意比例。漫遊路線用來呈現校園空間關係。": "Heights, facade materials, vegetation and houses are represented schematically. The walking route illustrates the campus layout.",
    "桃園市立楊梅高中校網": "Yangmei Senior High School website",
    "校方校舍配置及教學空間圖": "School building and classroom plans",
    "校園配置圖與交通位置圖（附件三）": "Campus layout and directions (Appendix 3)",
    "在 Google 地圖查看校址": "View the school on Google Maps",
    "前庭照片・Lineagesheep（2015，CC BY-SA 4.0）": "Forecourt photo by Lineagesheep (2015, CC BY-SA 4.0)",
    "日照模型參考・NOAA 太陽位置計算": "Solar model reference · NOAA solar position calculations",
    "認識梅岡": "About Meigang",
    "梅高八景": "Eight Campus Sights",
    "實景觀察": "Archival photo",
    "圖書館": "Library",
    "校史年表": "Timeline",
    "圖資對照": "Source maps",
    "到校資訊": "Visitor info",
    "好漢坡": "Haohan Slope",
    "好漢坡是校方收錄的八景之一。校史以「梅岡」稱呼高山里這片校地。": "Haohan Slope is one of the school's Eight Campus Sights. The school history uses Meigang as the name of this campus in Gaoshan Village.",
    "梅岡石": "Meigang Stone",
    "校友的導覽提到，校門口豎立著刻有「梅岡」的石碑，也是記憶中的迎賓地標。": "An alumni guide describes the stone inscribed with “Meigang” at the gate, a familiar landmark welcoming visitors.",
    "鼎園": "Ding Garden",
    "前院松林裡的戶外教學園區，為紀念省立梅高首任校長史振鼎而設。松林裡也立有梅岡精神堡壘。": "This outdoor learning area in the forecourt pine grove honors Shi Zhending, the first principal of the provincial senior high school. The grove also contains the Meigang Spirit Monument.",
    "鏡池": "Mirror Pond",
    "校方將鏡池列為學務處前的景點。校史記載，闢建時在池畔栽植了垂柳。": "The school lists Mirror Pond in front of the Student Affairs Office. Its history records that weeping willows were planted around it when it was built.",
    "流水荷花池": "Flowing Lotus Pond",
    "學校簡介將它列在教務處前，可和學務處前的鏡池一起認識校園的水景。": "The school introduction places it in front of the Academic Affairs Office. Together with Mirror Pond it illustrates two campus water features.",
    "中庭": "Courtyard",
    "校友以木棉開花、飄絮和兩座圓形植栽園環記錄中庭的四季。可從近地視角看兩側校舍如何圍出庭院。": "Alumni recall kapok blossoms and seed fluff, along with two circular planters. At ground level you can see how the surrounding buildings form the courtyard.",
    "省立高中設校初期，校方在後棟教學大樓旁種下 27 棵榕樹。樹列後來成為悅知樓與田徑場之間的乘涼空間。": "In the early provincial school years, 27 banyans were planted beside the rear teaching building. Their shade now lies between Yuezhi Building and the athletics field.",
    "夢湖": "Dream Lake",
    "校友記載的小湖位在運動場東側。從後排教室高處望去，曾能看見水面映著雲影。": "Alumni place the small lake east of the sports ground. From the upper rear classrooms, they once watched clouds reflected in its water.",
    "從校門看前庭": "Entering the forecourt",
    "走進高獅路校門，大王椰子的樹列將視線帶向蘊慧樓。校史記載，前棟行政大樓在 1992 年改建，前庭椰樹也在這段時期種下。": "The royal palms lead your eye from the Gaoshi Road gate toward Yunhui Building. The school history dates the rebuilding of the front administration block to 1992 and places the planting of the palms around that time.",
    "在校舍之間讀出方位": "Finding your bearings among the buildings",
    "從正北俯視看，迎曦樓在東、御風樓在西。向北跨過中庭，便是設有新圖書館的悅知樓，再往前則是運動區。": "From the north-up view, Yingxi is east and Yufeng is west. Cross the courtyard northward to reach Yuezhi Building and its new library, then continue toward the sports area.",
    "尋找榕樹的綠帶": "Finding the line of banyans",
    "早期校史記下後棟教學大樓旁種植的一排榕樹。沿著模型中的綠帶走，一側是教室，另一側是開闊的田徑場。": "Early school records note a line of banyans beside the rear teaching block. Follow that green strip in the model, with classrooms on one side and open track on the other.",
    "從楊梅初中起步": "The junior high school opens",
    "縣立楊梅初級中學於八月創校，校址在今日楊梅國中。1951 年增設高中部。": "Yangmei Junior High School opened in August at the site of today's Yangmei Junior High School. A senior high division followed in 1951.",
    "來到梅岡": "Moving to Meigang",
    "省立楊梅高中在原啟明初中校地設校，接收縣立楊梅中學高中部學生。這裡成為今日的校址。": "The provincial Yangmei senior high school was established on the former Qiming Junior High site and took in the senior high students of county-run Yangmei Middle School. This is the current campus.",
    "加入職業類科": "Vocational programs are added",
    "學校附設職業類科，普通教育與技術教育開始在同一座校園並行。": "New vocational programs brought general and technical education together on the same campus.",
    "運動場擴建": "The sports ground expands",
    "原運動場擴建為四百公尺標準田徑場。": "The sports ground was rebuilt as a regulation 400-meter track.",
    "改制為國立高中": "The school becomes nationally administered",
    "二月一日由省立改制為國立楊梅高級中學。": "On February 1, the provincial school became National Yangmei Senior High School.",
    "日新樓落成": "Rixin Building opens",
    "六月落成的日新樓，將藝術與生活應用等專科教室帶進校園西側。": "Opened in June, Rixin Building brought art and applied living classrooms to the west side of campus.",
    "成為桃園市立高中": "The school joins the city system",
    "一月一日起改隸桃園市，定名為桃園市立楊梅高級中等學校。": "On January 1, the school transferred to Taoyuan City and became Taoyuan Municipal Yangmei Senior High School.",
    "悅知樓落成": "Yuezhi Building opens",
    "十二月二十三日，綜合教學大樓暨新圖書館舉行落成典禮，命名為悅知樓。": "On December 23, the new teaching and library building was inaugurated and named Yuezhi Building.",
    "跑道與閱讀空間更新": "Upgrades to the track and reading spaces",
    "一月完成跑道及周邊設施整建，八月完成新圖書館內裝，十二月完成光電風雨球場。": "Track and perimeter work finished in January, the library fit-out in August, and the covered solar sports court in December.",
    "資料來源": "Sources",
    "播放": "Play",
    "暫停": "Pause",
    "動物移動": "animal movement",
    "模型活動區・": "Model activity area ·",
    "在地圖上觀察": "Watch on the map",
    "物種資料": "Species information",
    "校園動物圖鑑": "Campus animal guide",
    "觀察動物相聚": "Watch the animals meet",
    "四位虛擬訪客會沿步道相聚，互相打招呼並追逐玩耍。下雨時，牠們會就近跑到樹下或通廊，雨停後返回活動區。也可點選任一動物單獨跟拍。": "The four virtual visitors meet along the paths, greet each other and play chase. When it rains, they run to a tree or covered passage nearby and return to their areas when skies clear. You can follow any animal on its own.",
    "沿著校史和校友的記錄，從校門、前庭走到中庭與運動區。中庭與榕蔭大道提供近地視角，可直接觀察周圍空間。": "Follow school and alumni records from the gate and forecourt to the courtyard and sports area. Open the courtyard or Banyan Walk in ground view to look around.",
    "從近地視角觀察": "Observe from ground level",
    "校方學校簡介": "School introduction",
    "校友會梅岡校園美景導覽": "Alumni guide to campus sights",
    "桃園市立楊梅高級中等學校": "Taoyuan Municipal Yangmei Senior High School",
    "校址與聯絡方式": "Address and contact",
    "326 桃園市楊梅區高獅路 5 號": "No. 5, Gaoshi Rd., Yangmei District, Taoyuan 326",
    "校門改建後命名為「梅岡鹿鳴」。門柱上的梅花與鹿角，分別呼應校名與《詩經・鹿鳴》。": "After renovation, the gate was named “Meigang Luming.” Its plum blossoms and antlers refer to the school name and the “Deer Calling” poem in the Book of Songs.",
    "Google 地圖規劃路線": "Get directions in Google Maps",
    "校門的故事": "Story of the school gate",
    "學生通勤": "Student transport",
    "學生專車的路線、時刻與申請方式依學期公告，可到校方專區查詢。": "Student shuttle routes, schedules and application details vary by semester. Check the school's shuttle page for the current announcement.",
    "學生專車專區": "Student shuttle information",
    "社區共讀站": "Community reading room",
    "楊梅區居民與學生家長等讀者可查詢圖書館的共讀站服務。開放時段與入校方式以校方公告為準。": "Yangmei residents, students' families and other eligible readers can check the library's community reading service. Consult the school notice for hours and entry details.",
    "社區共讀站公告": "Community reading room notice",
    "楊梅高中校網": "Yangmei Senior High School website",
    "梅岡上的校園": "The campus at Meigang",
    "高山里・高獅路 5 號": "Gaoshan Village · No. 5, Gaoshi Road",
    "「梅岡」是楊梅高中校地的別稱。這片約 5.4 公頃的校園，北側留給跑道與球場，南側由教學樓圍出中庭。認識它，可以從每天走過的樹蔭開始。": "Meigang is a name for the school campus. The roughly 5.4-hectare grounds have sports facilities in the north and a courtyard enclosed by teaching buildings in the south. The shaded paths make a good place to start exploring.",
    "在模型中查看": "View in the model",
    "從楊梅初中到市立梅高": "From junior high to municipal senior high",
    "查看": "View",
    "從上空辨認校園": "Reading the campus from above",
    "楊梅高中衛星圖，可見北側操場、南側校舍及周邊街區": "Satellite image of Yangmei Senior High School showing the northern field, southern buildings and neighboring streets",
    "Google 街道圖中標記的楊梅高中、蘊慧樓、御風樓、迎曦樓與高獅路": "Google street map showing Yangmei Senior High School, Yunhui, Yufeng, Yingxi and Gaoshi Road",
    "Google 地圖・使用者提供的": "Google Maps · Supplied",
    "衛星圖": "Satellite image",
    "街道圖": "Street map",
    "先找紅色跑道，再往圖片下方找長方形中庭。兩者之間的一列校舍和樹蔭，正好分出運動區與教學區。": "Find the red track first, then look toward the bottom of the image for the rectangular courtyard. A row of buildings and trees separates the sports area from the teaching area.",
    "沿著東側的高獅路找迎曦樓，再向西辨認蘊慧樓與御風樓。街道圖放大了校舍一帶，方便核對建築名稱。": "Follow Gaoshi Road on the east side to locate Yingxi Building, then look west for Yunhui and Yufeng. The street map zooms in on the buildings so their names are easier to check.",
    "開啟衛星對照": "Open satellite comparison",
    "查看正北俯視模型": "View the north-up model",
    "前庭的大王椰子": "Royal palms in the forecourt",
    "站在模型南側，順著兩排棕櫚望去，會看到蘊慧樓中央凸出的弧形量體。": "From the south side, look along the two rows of palms toward the projecting curved facade of Yunhui Building.",
    "讀懂中庭": "Reading the courtyard",
    "順時針旋轉模型，就能看出御風樓如何沿著中庭西緣，連接前後兩排校舍。": "Turn the model clockwise to see how Yufeng Building lines the west edge and connects the front and rear rows of buildings.",
    "辨認東側校界": "Finding the east boundary",
    "把畫面切到正北俯視，迎曦樓與高獅路的平行關係最容易辨認。": "The north-up view makes it easy to see that Yingxi Building runs parallel to Gaoshi Road.",
    "西側的高樓": "The tall building on the west",
    "日新樓在 2014 年落成。建築沿梅岡巷轉向，和中庭兩側校舍的軸線不同。": "Rixin Building opened in 2014. It follows the angle of Meigang Lane rather than the axis of the courtyard buildings.",
    "從跑道辨認方位": "Using the track to find your bearings",
    "從衛星圖最容易先找到紅色跑道。跑道南側的樹列，標出運動區與教學區的交界。": "The red track is the easiest place to start in the satellite image. The trees along its south edge mark the boundary between sport and teaching areas.",
    "校門旁的集會空間": "An assembly space by the gate",
    "入口右側可以看到禮堂的長形量體。校史記有 1977 年禮堂兼體育館落成，以及後續改建。": "The auditorium's long form stands to the right of the main entrance. School records date the opening of the original combined auditorium and gym to 1977 and record later renovations.",
    "閱讀與教學": "Reading and teaching",
    "悅知樓在 2021 年落成，結合教學空間與新圖書館。從樓後往北看，會先經過樹列，再看到跑道。": "Yuezhi Building opened in 2021 with classrooms and a new library. Looking north from behind it, you see a row of trees before the track.",
    "校史中的樹蔭": "Shade in the school records",
    "校史記載，省立高中設校初期在後棟教學樓旁種下一排榕樹。它們也成了校友辨認校園生活空間的線索。": "In the early provincial school years, banyans were planted beside the rear teaching block. Alumni use those trees to recognize familiar places on campus.",
    "閱讀校園誌": "Read the campus journal",
    "弧形窗帶": "Curved band of windows",
    "立面轉彎處的窗戶沿弧線逐格排開，窗間細柱把曲面分成一段段。模型保留這個弧形量體，從側面也能認出蘊慧樓。": "Windows around the curved facade sit between thin columns. The model retains that curved form so Yunhui Building is recognizable even from the side.",
    "樹列與走廊": "Trees and galleries",
    "椰樹筆直的樹幹，襯出後方走廊一道道水平樓板。切換模型的日照時段，可以觀察樹影與走廊簷下陰影的差異。": "Straight palm trunks frame the horizontal lines of the galleries behind them. Change the solar time to compare shadows cast by the palms and by the overhangs.",
    "前庭花臺": "Forecourt planter",
    "車道順著低矮花臺轉彎，灌木圍住中央雕塑。從上方看，這座花臺也標出了入口步道抵達主樓前的轉折。": "The drive bends around a low planter with shrubs surrounding a sculpture. From above, it marks the turn in the approach to the main building.",
    "的立體模型近景": "close-up in the 3D model",
    "2015 年 2 月 8 日": "February 8, 2015",
    "蘊慧樓前庭舊照，可見弧形窗帶、椰樹、走廊與圓形花臺": "Archival Yunhui forecourt photo with curved windows, palms, galleries and a circular planter",
    "攝影　Lineagesheep　·": "Photo by Lineagesheep ·",
    "照片觀察點": "Photo observation points",
    "在模型中觀察": "Observe in the model",
    "照片攝於國立楊梅高中時期，立面上的校名保留了當年的樣貌。模型參考照片重現量體、窗帶與植栽配置。": "The photo dates to the national school era, and the facade preserves the school name from that period. The model uses it as a reference for the building form, windows and planting.",
    "暫停輪播": "Pause auto tour",
    "步道燈與校舍窗光亮起。": "Path lights and windows light up.",
    "晨光由東方升起。": "Morning light rises in the east.",
    "西方夕照漸暗，步道燈逐漸亮起。": "The western light fades and path lights gradually turn on.",
    "近地視角可看積水倒影。": "Switch to Ground view to see reflections in puddles.",
    "路面可見積水與亮紋。": "Puddles and highlights appear on the ground.",
    "北": "north",
    "東北": "northeast",
    "東": "east",
    "東南": "southeast",
    "南": "south",
    "西南": "southwest",
    "西": "west",
    "西北": "northwest",
    "倍": "×",
    "太陽位於地平線下。": "The sun is below the horizon.",
    "樹木與校舍的影子朝": "Tree and building shadows extend",
    "方延伸。": ".",
    "雲層讓直射光變弱，模型以柔和光線呈現。": "Cloud cover reduces direct sunlight, giving the model softer lighting.",
    "校園環境・": "Campus environment ·",
    "全校": "Entire campus",
    "先找跑道，再找中庭": "Find the track, then the courtyard",
    "在衛星影像上找出紅色跑道，再沿著它的南緣往下看。樹帶、長條校舍與中庭依序出現，勾勒出校園由運動區過渡到教學區的樣子。": "Find the red track in the satellite image, then trace its south edge. You will see trees, a long building and the courtyard in order as the campus changes from sports to teaching spaces.",
    "把分隔線停在校園中央，觀察同一道屋脊或道路如何從影像延續到模型。": "Stop the divider in the middle of campus and follow the same roof ridge or road from the photo into the model.",
    "運動區": "Sports area",
    "跑道裡還有什麼？": "What is inside the track?",
    "跑道南半部的球場排成兩列。先看球場的中圈和端線，再往北看開闊草地，可以讀出這塊場地容納了不同的運動。": "Courts in the southern half form two rows. Look for their center circles and end lines, then compare them with the open turf to the north to see how the space supports different sports.",
    "校史記載，運動場於 1976 年擴建為四百公尺田徑場。此處模型用來對照場地配置。": "School history records that the sports ground was expanded into a 400-meter track in 1976. The model helps compare the layout.",
    "從屋頂讀出兩座庭院": "Two courtyards from above",
    "先沿著蘊慧樓的長屋頂往兩端看，西面接近御風樓，東面接近迎曦樓。南北向的中央穿廊，將兩側庭院分開。": "Follow the long Yunhui roof toward both ends, approaching Yufeng in the west and Yingxi in the east. A north–south passage divides the two courtyards.",
    "拖動分隔線穿過中庭，對照影像中的樹冠與模型中的步道。屋頂比立面更適合用來辨認建築的方向。": "Drag the divider across the courtyard to compare the treetops in the image with the paths in the model. Roofs make the buildings' orientation easier to see.",
    "屋頂跟著街廓轉向": "Roofs follow the street",
    "沿著校園西北側的梅岡巷移動視線，住宅屋頂與日新樓大致順著道路排列。回頭看中庭周圍的校舍，建築軸線又轉向了另一邊。": "Along Meigang Lane on the northwest side, homes and Rixin Building follow the street. The classroom buildings around the courtyard turn onto a different axis.",
    "街屋在模型中以簡化量體呈現。對照時可先看道路走向，再比較校園與街區交界處的形狀。": "The model simplifies nearby houses. Start with the road, then compare the boundary between the campus and the neighborhood.",
    "%，模型": "%, model",
    "回到校園全景": "Return to the campus overview",
    "悅知樓圖書館": "Yuezhi Library",
    "從檢索一筆館藏，到把書借回家。": "From finding a title to taking it home.",
    "校園位置": "Campus location",
    "圖書館立體剖面。左右拖曳或使用方向鍵轉動，Home 回正。": "3D library section. Drag or use arrows to rotate. Press Home to reset.",
    "圖中樓層": "Floors shown",
    "向左轉動剖面": "Rotate the section left",
    "恢復剖面初始角度": "Reset the section to its starting angle",
    "回正": "Reset angle",
    "向右轉動剖面": "Rotate the section right",
    "顯示樓層": "Display floors",
    "選擇圖書館樓層": "Choose a library floor",
    "雙層": "Both floors",
    "一樓": "First floor",
    "二樓": "Second floor",
    "借一本書": "Borrow a book",
    "查館藏": "Search the catalog",
    "到架找書": "Find the book on the shelf",
    "辦理借閱": "Check out the book",
    "悅知樓於 2021 年落成，結合綜合教學大樓與新圖書館。剖面呈現兩個圖書館樓層的用途，家具位置與尺寸採示意配置。": "Yuezhi Building opened in 2021 with both classrooms and the new library. The section shows how the two library floors are used, with illustrative furniture positions and dimensions.",
    "校方圖書館利用教育": "Library orientation",
    "學校簡介": "School introduction",
    "館藏檢索": "Catalog search",
    "先記下索書號": "Note the call number",
    "在一樓用書名或作者查詢館藏。確認書可借後，記下索書號，接著到二樓書庫找書。": "Search by title or author on the first floor. Once you confirm the book is available, note its call number and go to the second-floor stacks.",
    "書庫": "Stacks",
    "沿著書脊找書": "Follow the spine labels",
    "二樓設有書庫和閱覽區。對照索書號與書脊標籤，找到想讀的書，就能在館內翻閱或帶到櫃檯。": "The second floor has stacks and reading space. Match the call number to the spine label to find a book, then read it there or take it to the service desk.",
    "服務櫃檯": "Service desk",
    "帶書回到一樓": "Take the book downstairs",
    "帶著書和學生證到一樓服務櫃檯辦理借閱。離開前看一下到期日，歸還或續借時就用得上。": "Bring your book and student ID to the first-floor service desk to check it out. Look at the due date before you leave so you know when to return or renew it.",
    "圖書館的兩個樓層": "Two library floors",
    "一樓有讀者服務、檢索和閱覽空間，二樓設有書庫與閱覽區。點選樓層標籤可以拆開觀察。": "The first floor houses services, catalog search and reading space. The second floor has the stacks and more reading space. Select a floor to view it separately.",
    "一樓・服務與閱覽": "First floor · Services and reading",
    "找資料、翻期刊、閱讀梅高特藏，都可以從一樓開始。這裡也設有借還書的服務櫃檯。": "Start on the first floor to research, browse periodicals or read the school's special collection. The service desk handles both borrowing and returns.",
    "二樓・書庫與閱覽": "Second floor · Stacks and reading",
    "多列書架組成書庫，讀者可依索書號取書，再到閱覽區閱讀。": "The stacks are organized by call number. Find a book among the shelves and take it to the reading area.",
    "一": "one",
    "二": "two",
    "樓": "floor",
    "立體模型": "3D model",
    "從西南側望向校舍中庭與北側運動區的立體模型": "3D model from the southwest, looking toward the courtyard and the sports area to the north",
    "校友會學校簡史": "Alumni history summary",
    "Wikimedia Commons 原圖": "Original on Wikimedia Commons",
    "播放動物移動": "Resume animal movement",
    "暫停動物移動": "Pause animal movement",
    "校園導覽": "Campus guide",
    "安裝": "Install",
    "安裝校園圖誌": "Install Campus Atlas",
    "關閉安裝說明": "Close installation instructions",
    "安裝應用程式": "Install the app",
    "離線內容準備中。": "Preparing the offline site.",
    "離線內容已就緒。": "The offline site is ready.",
    "離線功能暫時無法啟用，可重新整理後再試。": "Offline setup is unavailable. Reload the page to try again.",
    "已安裝校園圖誌。": "Campus Atlas is installed.",
    "校園圖誌已有新版。": "A new version of Campus Atlas is ready.",
    "套用更新": "Apply update",
    "新版載入中。": "Loading the new version.",
    "可使用瀏覽器的安裝功能將校園圖誌加入主畫面。": "Use your browser’s install option to add Campus Atlas to your home screen.",
    "Chrome 或 Edge 可在網址列或瀏覽器選單找「安裝應用程式」。": "In Chrome or Edge, look for Install in the address bar or browser menu.",
    "iPhone 或 iPad 的 Safari 可點「分享」，再選「加入主畫面」。": "In Safari on iPhone or iPad, tap Share and choose Add to Home Screen.",
    "從本機檔案開啟時可直接瀏覽。透過 HTTPS 網站或 localhost 開啟，即可使用安裝與離線快取功能。": "You can browse directly from the local files. Open the site over HTTPS or on localhost to enable installation and offline caching.",
    "第一次連線並完成離線準備後，即可在沒有網路的情況下開啟地圖。": "Open the site online once and wait for offline setup to finish. Then reopen the map without a connection."
  };

  const savedKey = 'ymhs-campus-language';
  const han = /\p{Script=Han}/u;
  const attributes = ['aria-label', 'aria-valuetext', 'title', 'alt', 'placeholder'];
  const rootsToSkip = 'script, style, code, [translate="no"]';
  const textHistory = new WeakMap();
  const attributeHistory = new WeakMap();
  const root = document.documentElement;
  let locale = readLocale();
  root.lang = locale;

  function readLocale() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'en') return 'en';
    if (requested === 'zh' || requested === 'zh-Hant' || requested === 'zh-Hant-TW') return 'zh-Hant-TW';
    try {
      return localStorage.getItem(savedKey) === 'en' ? 'en' : 'zh-Hant-TW';
    } catch {
      return 'zh-Hant-TW';
    }
  }

  const composedMessages = [
    [/^(.+)（(\d+)／(\d+)）$/u, (text, a, b) => `${english(text)} (${a}/${b})`],
    [/^(.+)（相容模式以低角度呈現）$/u, text => english(text) + ' (Low-angle view in compatibility mode)'],
    [/^(\d+) 秒，共 40 秒$/u, seconds => `${seconds} ${seconds === '1' ? 'second' : 'seconds'} of 40`],
    [/^衛星影像 (\d+)%，模型 (\d+)%$/u, (satellite, model) => `Satellite image ${satellite}%, model ${model}%`],
    [/^地方太陽時 (\d\d:\d\d)$/u, time => 'Local solar time ' + time],
    [/^([\d.]+) 倍$/u, ratio => ratio + '×'],
    [/^樹木與校舍的影子朝(北|東北|東|東南|南|西南|西|西北)方延伸。$/u, direction => `Tree and building shadows extend toward the ${messages[direction]}.`],
    [/^(.+)的立體模型近景$/u, name => '3D close-up of ' + english(name)],
    [/^(.+)立體模型$/u, name => '3D model of ' + english(name)],
    [/^查看([一二])樓$/u, floor => floor === '一' ? 'View the first floor' : 'View the second floor'],
    [/^在模型中查看(.+)$/u, name => 'View ' + english(name) + ' in the model'],
    [/^查看(.+)$/u, name => 'View ' + english(name)],
    [/^探索([^，]+)(?:，(.+))?$/u, (name, type) => 'Explore ' + english(name) + (type ? ', ' + english(type).toLowerCase() : '')],
    [/^觀察([^，]+)(?:，(.+))?$/u, (name, state) => (state ? 'Watch ' : 'Observe ') + english(name) + (state ? ', ' + english(state).toLowerCase() : '')],
    [/^跟拍(.+)$/u, name => 'Following ' + english(name)],
    [/^前往(.+)$/u, name => {
      const place = english(name);
      return place.startsWith('Under ') ? 'Heading for shelter ' + place.toLowerCase() : 'Heading to ' + place;
    }],
    [/^模型活動區・(.+)$/u, area => 'Model activity area · ' + english(area)],
    [/^Google 地圖・使用者提供的(衛星圖|街道圖)$/u, kind => 'Google Maps · Supplied ' + english(kind).toLowerCase()]
  ];

  function english(source) {
    const key = source.trim();
    if (!han.test(key)) return key;
    if (Object.hasOwn(messages, key)) return messages[key];
    for (const [pattern, format] of composedMessages) {
      const match = key.match(pattern);
      if (match) return format(...match.slice(1));
    }
    const sentences = key.match(/[^。！？]+[。！？]?/gu);
    if (sentences?.length > 1 || /[。！？]$/u.test(key)) {
      return (sentences || [key]).map(sentence => {
        if (Object.hasOwn(messages, sentence)) return messages[sentence];
        const base = sentence.replace(/[。！？]$/u, '');
        if (base === key) return sentence;
        const translated = english(base);
        return translated === base ? sentence : translated + '.';
      }).join(' ');
    }
    if (key.includes('・')) return key.split('・').map(english).join(' · ');
    return key;
  }

  function translate(value) {
    if (locale !== 'en' || !han.test(value)) return value;
    const start = value.match(/^\s*/u)[0];
    const end = value.match(/\s*$/u)[0];
    return start + english(value) + end;
  }

  function updateText(node) {
    const live = node.nodeValue;
    const prior = textHistory.get(node);
    const source = prior && prior.rendered === live ? prior.source : live;
    if (!han.test(source)) {
      textHistory.delete(node);
      return;
    }
    const rendered = translate(source);
    textHistory.set(node, { source, rendered });
    if (rendered !== live) node.nodeValue = rendered;
  }

  function updateAttribute(element, attribute) {
    const live = element.getAttribute(attribute);
    let history = attributeHistory.get(element);
    const prior = history?.get(attribute);
    const source = prior && prior.rendered === live ? prior.source : live;
    if (source === null || !han.test(source)) {
      history?.delete(attribute);
      return;
    }
    if (!history) {
      history = new Map();
      attributeHistory.set(element, history);
    }
    const rendered = translate(source);
    history.set(attribute, { source, rendered });
    if (rendered !== live) element.setAttribute(attribute, rendered);
  }

  function translateTree(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement && !node.parentElement.closest(rootsToSkip)) updateText(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest(rootsToSkip)) return;
    for (const name of attributes) if (node.hasAttribute(name)) updateAttribute(node, name);
    for (const child of node.childNodes) translateTree(child);
  }

  function refreshSwitch() {
    const button = document.getElementById('languageSwitch');
    if (!button) return;
    const englishPage = locale === 'en';
    button.textContent = englishPage ? '中文' : 'EN';
    button.lang = englishPage ? 'zh-Hant-TW' : 'en';
    button.setAttribute('aria-label', englishPage ? '切換至繁體中文' : 'Switch to English');
    button.title = button.getAttribute('aria-label');
  }

  function setLocale(next) {
    if (next !== 'en' && next !== 'zh-Hant-TW') return;
    locale = next;
    root.lang = locale;
    try { localStorage.setItem(savedKey, locale); } catch { /* Local browsing may disable storage. */ }
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', locale === 'en' ? 'en' : 'zh');
      try { history.replaceState(null, '', url); } catch { /* Keep the working language in this view. */ }
    }
    translateTree(root);
    refreshSwitch();
    document.dispatchEvent(new Event('campuslanguagechange'));
  }

  function initialize() {
    translateTree(root);
    refreshSwitch();
    document.getElementById('languageSwitch')?.addEventListener('click', () => setLocale(locale === 'en' ? 'zh-Hant-TW' : 'en'));
    const observer = new MutationObserver(records => {
      const additions = new Set();
      for (const record of records) {
        if (record.type === 'childList') {
          for (const node of record.addedNodes) if (node.isConnected) additions.add(node);
        } else if (record.type === 'characterData') {
          if (record.target.isConnected) additions.add(record.target);
        } else if (record.target.isConnected && !record.target.closest(rootsToSkip)) {
          updateAttribute(record.target, record.attributeName);
        }
      }
      for (const node of additions) translateTree(node);
    });
    observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attributes });
  }

  window.CampusLanguage = { translate };
  document.addEventListener('DOMContentLoaded', initialize, { once: true });
})();
