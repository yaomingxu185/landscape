import { provinceMap } from "@/data/provinces";
import {
  getMountainCoverImage,
  getMountainReferenceLinks,
  MountainReferenceLink,
} from "@/lib/mountain-research";
import {
  getMountainAddress,
  getMountainIntro,
  getMountainSystemsDisplay,
  getMountainTicketPrice,
} from "@/lib/mountain-profile";
import { MountainRecord } from "@/lib/types";

export type MountainDetailSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type MountainDetailContent = {
  heroImage: string;
  intro: string;
  address: string;
  ticketPrice: string;
  systems: string[];
  sections: MountainDetailSection[];
  references: MountainReferenceLink[];
};

function joinList(values: string[]) {
  return values.join("、");
}

function getTerrainTone(mountain: MountainRecord) {
  const text = `${mountain.tags.join(" ")} ${mountain.systems.join(" ")}`;

  if (/(雪峰|雪山|冰川|八千米|世界高峰)/.test(text)) {
    return "高海拔雪峰、冰川和极端天气共同构成了它的核心气质。";
  }

  if (/(云海|奇松|怪石|花岗岩)/.test(text)) {
    return "岩体、松林和云海一起塑造了它最具代表性的山岳轮廓。";
  }

  if (/(海岛|海岸|海上|海天)/.test(text)) {
    return "山体与海气关系很近，是典型的山海景观型名山。";
  }

  if (/(丹霞|石窟|岩画|赤壁)/.test(text)) {
    return "红色岩壁、洞窟或丹霞地貌让它的视觉记忆点非常直接。";
  }

  if (/(佛教|道教|五岳|朝圣|神山)/.test(text)) {
    return "自然景观之外，它还有非常稳定的人文秩序与精神象征。";
  }

  return "它属于自然景观和步行体验都很均衡的综合型山岳。";
}

function getSeasonTone(mountain: MountainRecord) {
  const seasons = mountain.bestSeasons.join(" / ");

  if (mountain.elevationM >= 5000) {
    return `更适合把出行窗口放在${seasons}，因为这类高山真正决定体验的是能见度、风力、体感温度和高原适应情况。`;
  }

  if (mountain.bestSeasons.includes("冬")) {
    return `它在${seasons}都值得去看，尤其冬季会把雪线、清晨光线和山体秩序表现得更完整。`;
  }

  return `通常以${seasons}最稳妥，这几个季节更容易在视野、温度和步行舒适度之间取得平衡。`;
}

function getRouteTone(mountain: MountainRecord) {
  if (mountain.difficulty <= 2) {
    return "建议把行程理解成主线观景加重点停留，不要急着赶点，把体力留给观景台、寺观、栈道或核心视野段。";
  }

  if (mountain.difficulty === 3) {
    return "如果时间只够一天，优先保证主景段完整体验；如果能住一晚，晨昏两个时段往往比白天中段更有层次。";
  }

  if (mountain.difficulty === 4) {
    return "更适合把路线拆成进山、核心段、返程三个阶段评估，上升节奏、补给和回撤时间都应该前置。";
  }

  return "对大多数用户来说，更适合以远观、科普、景区观景台或外围成熟线路为主，真正深入核心区域时应以专业团队方案为准。";
}

function getPreparationTone(mountain: MountainRecord) {
  if (mountain.elevationM >= 5000 || mountain.difficulty === 5) {
    return "行前最重要的是风险边界：高原反应、昼夜温差、交通距离、许可制度和专业组织资质都要先确认。";
  }

  if (mountain.elevationM >= 3000 || mountain.difficulty >= 4) {
    return "建议至少准备好防风保暖层、抓地力可靠的徒步鞋、头灯、基础补给和天气预案。";
  }

  return "常规准备重点放在防滑、防晒、饮水和节奏控制上，真正影响体验的往往是排队、返程过晚和体力分配。";
}

export function getMountainDetailContent(
  mountain: MountainRecord,
): MountainDetailContent {
  const province = provinceMap.get(mountain.provinceSlug);
  const intro = getMountainIntro(mountain);
  const address = getMountainAddress(mountain);
  const ticketPrice = getMountainTicketPrice(mountain);
  const systems = getMountainSystemsDisplay(mountain);
  const references = getMountainReferenceLinks(mountain.id);

  const sections: MountainDetailSection[] = [
    {
      id: "overview",
      title: "山峰概况",
      paragraphs: [
        `${intro} 如果把它放进${province?.name ?? mountain.provinceName}这一带的山地格局里看，它往往也是最能代表当地气质的一座山。`,
        `对很多人来说，第一次记住它，往往来自${joinList(mountain.tags)}这些高辨识度意象；真正走近以后，才会意识到它吸引人的地方并不止一两个打卡点，而是一整套从山体轮廓、步道节奏到观景秩序逐层展开的山岳体验。`,
      ],
    },
    {
      id: "terrain",
      title: "地理与景观",
      paragraphs: [
        `${mountain.name}位于${address}，海拔约${mountain.elevationM.toLocaleString("zh-CN")}米。${getTerrainTone(mountain)}`,
        `${mountain.description} 对游客来说，最容易建立记忆的瞬间通常不是到达终点，而是路线中段开始抬头看见山势完整展开的时候。`,
      ],
    },
    {
      id: "season",
      title: "季节与游览体验",
      paragraphs: [
        `${getSeasonTone(mountain)} 推荐季节之外，还要看当天光线和天气，因为清晨和傍晚往往比白天中段更容易把山体层次、云海或雾气拍完整。`,
        `如果是第一次去，不必试图把所有小景点塞进同一天，把主要时间留给最有代表性的几段路线，反而更容易看懂这座山。`,
      ],
    },
    {
      id: "route",
      title: "经典路线",
      paragraphs: [
        `${mountain.route} ${getRouteTone(mountain)}`,
        `如果只安排一天，建议优先保证成熟主线和一两个重点节点；如果能留出两天，行程会从完成打卡升级到真正理解这座山是怎么展开的。`,
      ],
    },
    {
      id: "tips",
      title: "出行准备",
      paragraphs: [
        `${getPreparationTone(mountain)} 当前门票参考为：${ticketPrice}。`,
        `更稳妥的做法是在出发前把天气、交通接驳、核心节点开放时间、是否需要预约以及返程节奏都确认一遍。`,
      ],
    },
  ];

  return {
    heroImage: getMountainCoverImage(mountain.id),
    intro,
    address,
    ticketPrice,
    systems,
    sections,
    references,
  };
}
