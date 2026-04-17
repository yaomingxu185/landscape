export type MountainSupplement = {
  address?: string;
  ticketPrice?: string;
  location?: string;
  systems?: string[];
  intro?: string;
};

export const mountainSupplementMap: Record<string, MountainSupplement> = {
  taishan: {
    address: "山东省泰安市泰山区红门路泰山风景名胜区",
    ticketPrice: "旺季115元起，淡季100元起，索道另计",
    location: "山东 · 泰安",
    systems: ["五岳"],
  },
  laoshan: {
    address: "山东省青岛市崂山区崂山风景名胜区",
    ticketPrice: "120-150元起，分游览区和索道组合收费",
    location: "山东 · 青岛",
    systems: ["海上名山", "道教名山"],
  },
  "beiyue-hengshan": {
    address: "山西省大同市浑源县恒山南路恒山风景名胜区",
    ticketPrice: "45元起，悬空寺联游另计",
    location: "山西 · 大同",
    systems: ["五岳"],
  },
  wutaishan: {
    address: "山西省忻州市五台县台怀镇五台山风景名胜区",
    ticketPrice: "135元起，景区交通另计",
    location: "山西 · 忻州",
    systems: ["佛教名山"],
  },
  songshan: {
    address: "河南省郑州市登封市嵩山风景名胜区",
    ticketPrice: "80元起，少林景区联票另计",
    location: "河南 · 登封",
    systems: ["五岳"],
  },
  "laojunshan-henan": {
    address: "河南省洛阳市栾川县七里坪村老君山景区",
    ticketPrice: "100元起，索道另计",
    location: "河南 · 洛阳栾川",
    systems: ["道教名山"],
  },
  "nanyue-hengshan": {
    address: "湖南省衡阳市南岳区南岳镇衡山路南岳衡山风景区",
    ticketPrice: "110元起，环保车另计",
    location: "湖南 · 衡阳",
    systems: ["五岳"],
  },
  tianmenshan: {
    address: "湖南省张家界市永定区天门山索道站及天门山景区",
    ticketPrice: "278元起，索道套票为主",
    location: "湖南 · 张家界",
    systems: ["张家界名峰"],
  },
  wudangshan: {
    address: "湖北省十堰市丹江口市武当山旅游经济特区",
    ticketPrice: "259元左右，含门票与车票参考",
    location: "湖北 · 十堰",
    systems: ["道教名山"],
  },
  shennongding: {
    address: "湖北省神农架林区木鱼镇神农顶景区",
    ticketPrice: "130元左右，联票分景区计",
    location: "湖北 · 神农架",
    systems: ["神农架核心峰"],
  },
  huashan: {
    address: "陕西省渭南市华阴市玉泉路华山风景名胜区",
    ticketPrice: "160元起，索道另计",
    location: "陕西 · 渭南华阴",
    systems: ["五岳"],
  },
  taibaishan: {
    address: "陕西省宝鸡市眉县汤峪镇太白山国家森林公园",
    ticketPrice: "150元左右，景区交通和索道另计",
    location: "陕西 · 宝鸡眉县",
    systems: ["秦岭名峰"],
  },
  huangshan: {
    address: "安徽省黄山市黄山区汤口镇黄山风景区",
    ticketPrice: "190元起，索道另计",
    location: "安徽 · 黄山",
    systems: ["世界名山"],
    intro:
      "黄山位于安徽省黄山市黄山区汤口镇，主峰莲花峰海拔1864米，是中国最具代表性的山岳景区之一，素以奇松、怪石、云海、温泉、冬雪闻名于世，被誉为“天下第一奇山”，也是很多人第一次真正理解中国名山之美的起点。",
  },
  jiuhuashan: {
    address: "安徽省池州市青阳县九华山风景区",
    ticketPrice: "160元起，景区交通另计",
    location: "安徽 · 池州青阳",
    systems: ["佛教名山"],
  },
  lushan: {
    address: "江西省九江市庐山市牯岭镇庐山风景名胜区",
    ticketPrice: "160元起，观光车另计",
    location: "江西 · 九江庐山",
    systems: ["世界名山"],
  },
  sanqingshan: {
    address: "江西省上饶市玉山县三清乡三清山风景区",
    ticketPrice: "120元起，索道另计",
    location: "江西 · 上饶玉山",
    systems: ["道教名山", "世界自然遗产"],
  },
  longhushan: {
    address: "江西省鹰潭市贵溪市龙虎山大道龙虎山风景区",
    ticketPrice: "135元左右，竹筏和观光车按线路另计",
    location: "江西 · 鹰潭贵溪",
    systems: ["道教名山"],
  },
  yandangshan: {
    address: "浙江省温州市乐清市雁荡镇响岭头村雁荡山风景区",
    ticketPrice: "分景区购票，常见50元起，联游套票另计",
    location: "浙江 · 温州乐清",
    systems: ["东南名山"],
    intro:
      "雁荡山位于浙江省温州市乐清市雁荡镇，海拔约1150米，以灵峰夜景、灵岩飞渡、大龙湫瀑布和峰林奇观著称，是江南山水里辨识度极高的一座名山。它不靠极限海拔取胜，而是用更轻盈、更细腻的山水秩序和极高审美回报，成为非常适合旅行和爬山入门的一站。",
  },
  putuoshan: {
    address: "浙江省舟山市普陀区普陀山镇普陀山风景区",
    ticketPrice: "160元起，船票与小交通另计",
    location: "浙江 · 舟山",
    systems: ["佛教名山"],
  },
  tiantaishan: {
    address: "浙江省台州市天台县天台山风景区",
    ticketPrice: "国清寺免费，核心景区分点售票",
    location: "浙江 · 台州天台",
    systems: ["东南名山"],
  },
  wuyishan: {
    address: "福建省南平市武夷山市武夷山国家公园景区",
    ticketPrice: "140元左右，九曲溪竹筏另计",
    location: "福建 · 南平武夷山",
    systems: ["世界名山"],
  },
  taimushan: {
    address: "福建省宁德市福鼎市太姥山镇太姥山风景区",
    ticketPrice: "140元左右，景区交通另计",
    location: "福建 · 宁德福鼎",
    systems: ["东南名山"],
  },
  danxiashan: {
    address: "广东省韶关市仁化县丹霞山风景名胜区",
    ticketPrice: "100元左右，48小时票常见",
    location: "广东 · 韶关仁化",
    systems: ["世界自然遗产"],
  },
  luofushan: {
    address: "广东省惠州市博罗县长宁镇罗浮山风景区",
    ticketPrice: "54元起，索道另计",
    location: "广东 · 惠州博罗",
    systems: ["道教名山"],
  },
  fanjingshan: {
    address: "贵州省铜仁市江口县梵净山景区",
    ticketPrice: "门票100元左右，观光车20元参考，索道另计",
    location: "贵州 · 铜仁江口",
    systems: ["世界自然遗产"],
  },
  leigongshan: {
    address: "贵州省黔东南州雷山县雷公山国家森林公园",
    ticketPrice: "无统一热门套票，以景区实时开放和线路公示为准",
    location: "贵州 · 黔东南雷山",
    systems: ["自然保护区名山"],
  },
  cangshan: {
    address: "云南省大理州大理市苍山景区",
    ticketPrice: "门票和索道分开收费，常见40元起，索道另计",
    location: "云南 · 大理",
    systems: ["大理名山"],
  },
  yulongxueshan: {
    address: "云南省丽江市玉龙纳西族自治县玉龙雪山景区",
    ticketPrice: "进山费与索道组合收费，常见100元以上",
    location: "云南 · 丽江玉龙",
    systems: ["雪山名峰"],
  },
  meilixueshan: {
    address: "云南省迪庆州德钦县飞来寺观景台及梅里雪山景区",
    ticketPrice: "飞来寺观景多免费，雨崩和徒步线路费用另计",
    location: "云南 · 迪庆德钦",
    systems: ["雪山名峰"],
  },
  habaxueshan: {
    address: "云南省迪庆州香格里拉市哈巴雪山景区",
    ticketPrice: "景区和登山线路分开收费，以营地与向导费用为主",
    location: "云南 · 迪庆香格里拉",
    systems: ["雪山进阶线"],
  },
  emeishan: {
    address: "四川省乐山市峨眉山市黄湾镇峨眉山景区",
    ticketPrice: "160元起，观光车与索道另计",
    location: "四川 · 乐山峨眉山",
    systems: ["佛教名山"],
  },
  qingchengshan: {
    address: "四川省成都市都江堰市青城山镇青城山景区",
    ticketPrice: "前山80元左右，后山80元左右，索道另计",
    location: "四川 · 成都都江堰",
    systems: ["道教名山"],
  },
  siguniangshan: {
    address: "四川省阿坝州小金县四姑娘山镇四姑娘山景区",
    ticketPrice: "双桥沟、长坪沟、海子沟分沟售票，常见60-150元区间",
    location: "四川 · 阿坝小金",
    systems: ["川西雪山线"],
  },
  gonggashan: {
    address: "四川省甘孜州康定市贡嘎山观景及外围徒步区域",
    ticketPrice: "海螺沟或外围观景景区分开收费，以实时公示为准",
    location: "四川 · 甘孜康定",
    systems: ["川西雪山线"],
  },
  everest: {
    address: "西藏自治区日喀则市定日县扎西宗乡珠峰景区与珠峰大本营",
    ticketPrice: "珠峰景区门票与观光车分开，常见160元+区间车参考",
    location: "西藏 · 日喀则定日",
    systems: ["世界高峰", "喜马拉雅"],
    intro:
      "珠穆朗玛峰位于西藏自治区日喀则市定日县珠峰景区一带，海拔8848米，是世界最高峰，也是中国名山坐标系里的终极高点。它不是普通意义上的大众景区，而是一座兼具极端高度、地理象征和高山精神意义的世界级山峰，大多数人会以珠峰景区和珠峰大本营作为最现实的接近方式。",
  },
  namjagbarwa: {
    address: "西藏自治区林芝市米林市派镇雅鲁藏布大峡谷观景区",
    ticketPrice: "观景平台多为景区联票或酒店观景点，以实时公示为准",
    location: "西藏 · 林芝米林",
    systems: ["喜马拉雅", "神山体系"],
  },
  gangrenboqi: {
    address: "西藏自治区阿里地区普兰县巴嘎乡冈仁波齐转山起点",
    ticketPrice: "无统一景区门票，转山、交通、住宿费用另计",
    location: "西藏 · 阿里普兰",
    systems: ["神山体系", "朝圣路线"],
  },
  shishapangma: {
    address: "西藏自治区日喀则市聂拉木县希夏邦马峰保护区域",
    ticketPrice: "无常规大众景区门票，以专业许可和线路安排为准",
    location: "西藏 · 日喀则聂拉木",
    systems: ["世界高峰", "喜马拉雅"],
  },
  "muztagh-ata": {
    address: "新疆克州阿克陶县喀拉库勒湖与慕士塔格峰观景区域",
    ticketPrice: "无统一常规景区票，观景点和交通费用另计",
    location: "新疆 · 克州阿克陶",
    systems: ["帕米尔高峰"],
  },
  "tomur-peak": {
    address: "新疆阿克苏地区温宿县托木尔峰国家级自然保护区",
    ticketPrice: "无统一常规景区票，以保护区和向导线路安排为准",
    location: "新疆 · 阿克苏温宿",
    systems: ["天山高峰"],
  },
  "bogda-peak": {
    address: "新疆昌吉州阜康市天山天池景区博格达峰观景区域",
    ticketPrice: "天山天池景区门票参考155元起，深度线路另计",
    location: "新疆 · 昌吉阜康",
    systems: ["天山名峰"],
  },
  riyueshan: {
    address: "青海省西宁市湟源县日月山景区",
    ticketPrice: "40元左右",
    location: "青海 · 西宁湟源",
    systems: ["青海门户"],
  },
  "amne-machin": {
    address: "青海省果洛州玛沁县阿尼玛卿雪山观景与朝山区域",
    ticketPrice: "无统一大众景区票，朝山和转山线路费用另计",
    location: "青海 · 果洛玛沁",
    systems: ["神山体系", "青藏高原"],
  },
  kongtongshan: {
    address: "甘肃省平凉市崆峒区崆峒山景区",
    ticketPrice: "110元左右",
    location: "甘肃 · 平凉",
    systems: ["道教名山"],
  },
  maijishan: {
    address: "甘肃省天水市麦积区麦积山石窟景区",
    ticketPrice: "80元左右，石窟单独或联票以公示为准",
    location: "甘肃 · 天水",
    systems: ["石窟名山"],
  },
  helanshan: {
    address: "宁夏回族自治区银川市贺兰县苏峪口国家森林公园",
    ticketPrice: "60-80元左右，苏峪口等景区分别售票",
    location: "宁夏 · 银川贺兰",
    systems: ["西北山脊"],
  },
  changbaishan: {
    address: "吉林省延边州安图县二道白河镇长白山北景区",
    ticketPrice: "北景区225元左右，含门票与车票参考",
    location: "吉林 · 延边安图",
    systems: ["火山名山"],
  },
  qianshan: {
    address: "辽宁省鞍山市铁东区千山风景区",
    ticketPrice: "80元左右",
    location: "辽宁 · 鞍山",
    systems: ["东北名山"],
  },
  wulingshan: {
    address: "河北省承德市兴隆县雾灵山景区",
    ticketPrice: "90元左右",
    location: "河北 · 承德兴隆",
    systems: ["燕山山系"],
  },
  wuzhishan: {
    address: "海南省五指山市水满乡五指山热带雨林景区",
    ticketPrice: "40元左右，核心徒步线路及向导另计",
    location: "海南 · 五指山",
    systems: ["热带雨林名山"],
  },
};
