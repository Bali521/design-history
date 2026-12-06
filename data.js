const KNOWLEDGE = {
  "groups": {
    "fair": "博览会",
    "democracity": "民主城市",
    "futurama": "Futurama",
    "finnish": "芬兰馆"
  },
  "sources": [
    {
      "id": "margolin",
      "kind": "研究著作",
      "title": "维克多·马格林，《世界设计史》第2卷，江苏凤凰美术出版社，2020，ISBN 9787558045202",
      "url": "—",
      "locator": "纸书印刷页与图号；根据读书记录摘录自写要点",
      "limit": "作者综合叙述，不等同展品实物证据"
    },
    {
      "id": "nypl",
      "kind": "档案目录",
      "title": "纽约公共图书馆：New York World's Fair 1939 and 1940 Incorporated Records",
      "url": "https://archives.nypl.org/mss/2233",
      "locator": "馆方目录描述；本库使用检索可见的目录摘要",
      "limit": "不把目录视为已经查阅原始文件"
    },
    {
      "id": "nypl-demo",
      "kind": "原件目录",
      "title": "纽约公共图书馆：Democracity (1939)",
      "url": "https://old-digitalcollections.nypl.org/items/9b7b92b2-59e5-8860-e040-e00a1806304e",
      "locator": "档案编号 9b7b92b2-59e5-8860-e040-e00a1806304e，目录题名",
      "limit": "只著录文字档案题名，不从中引述未读正文"
    },
    {
      "id": "loc",
      "kind": "照片目录",
      "title": "美国国会图书馆：Futurama 未来城市模型照片",
      "url": "https://www.loc.gov/pictures/item/2012645722/",
      "locator": "目录编号 2012645722；题名与图像内容摘要",
      "limit": "单个视角及馆方描述，不代表整个展项"
    },
    {
      "id": "newschool",
      "kind": "档案目录",
      "title": "新学院档案馆：General Motors “Futurama”, 1939",
      "url": "https://findingaids.archives.newschool.edu/repositories/3/archival_objects/10003",
      "locator": "KA-0067，Box 1 Folder 41；Box 3 Folders 6–7，“Scope and Contents”",
      "limit": "馆方列出分工和文件，不宣称已查阅手稿"
    },
    {
      "id": "moma",
      "kind": "实物编目",
      "title": "纽约现代艺术博物馆：芬兰馆灯具",
      "url": "https://www.moma.org/collection/works/2089",
      "locator": "作品号 97.1943；作者、年代、材质、捐赠信息字段",
      "limit": "馆藏编号不等于设计或展出年份"
    },
    {
      "id": "bie",
      "kind": "机构回顾",
      "title": "国际展览局：A to Z of Artists at Expos: Alvar Aalto",
      "url": "https://sjc-static-208.bie-paris.org/site/en/latest/blog/entry/a-to-z-of-artists-at-expos-alvar-aalto",
      "locator": "2024年10月29日文章；纽约展区段",
      "limit": "事后回顾，不能据此推断1939年观众反应"
    },
    {
      "id": "aalto-archive",
      "kind": "机构回顾",
      "title": "阿尔托大学档案馆：The world on display",
      "url": "https://www.aalto.fi/en/aalto-university-archives/the-world-on-display-worlds-fairs-as-seen-through-the-aalto-university-archives",
      "locator": "关于1939纽约馆征集计划的段落",
      "limit": "现有馆藏范围不是全部设计档案"
    }
  ],
  "units": [
    {
      "id": "fair",
      "type": "事件",
      "title": "1939–1940 年纽约世界博览会",
      "date": "1939–1940",
      "group": "fair",
      "summary": "纽约世博会为三个展项提供了同一比较场域。",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏题名及历史说明"
        }
      ]
    },
    {
      "id": "queens",
      "type": "地点",
      "title": "纽约皇后区法拉盛草原",
      "date": "1939–1940",
      "group": "fair",
      "summary": "世博会会址；不要和展项中虚构的未来城市混同。",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ]
    },
    {
      "id": "democracity",
      "type": "作品",
      "title": "民主城市 Democracity",
      "date": "1939–1940",
      "group": "democracity",
      "summary": "世博会主题展项，藏于球体内，以缩尺模型呈现虚构的未来都会。",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        },
        {
          "source": "margolin",
          "locator": "第28章 pp.473–478"
        }
      ]
    },
    {
      "id": "perisphere",
      "type": "作品",
      "title": "球体 Perisphere",
      "date": "1939–1940",
      "group": "democracity",
      "summary": "承载民主城市展项的建筑。建筑、展项和模型是不同对象。",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        },
        {
          "source": "margolin",
          "locator": "第28章 pp.473–478，图28.23"
        }
      ]
    },
    {
      "id": "dreyfuss",
      "type": "人物",
      "title": "亨利·德雷弗斯 Henry Dreyfuss",
      "date": "1939",
      "group": "democracity",
      "summary": "纽约公共图书馆目录列其为民主城市模型的设计者。",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ]
    },
    {
      "id": "theme-model",
      "type": "作品",
      "title": "民主城市缩尺模型",
      "date": "1939",
      "group": "democracity",
      "summary": "模型所呈现的都会是想象方案，不是实际建成城市。",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ]
    },
    {
      "id": "demo-doc",
      "type": "出版物",
      "title": "Democracity (1939) 文字档案",
      "date": "1939",
      "group": "democracity",
      "summary": "按馆方题名著录的文字材料；当前未采入其正文。",
      "evidence": [
        {
          "source": "nypl-demo",
          "locator": "目录题名"
        }
      ]
    },
    {
      "id": "futurama",
      "type": "作品",
      "title": "未来世界 Futurama",
      "date": "1939–1940",
      "group": "futurama",
      "summary": "通用汽车展项中的未来城市模型展示，不能和主办方的民主城市合并。",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        },
        {
          "source": "loc",
          "locator": "题名与摘要"
        },
        {
          "source": "margolin",
          "locator": "第28章 pp.473–478"
        }
      ]
    },
    {
      "id": "gm",
      "type": "机构",
      "title": "通用汽车 General Motors",
      "date": "1939",
      "group": "futurama",
      "summary": "新学院档案目录记录其为 Futurama 项目的委托方。",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ]
    },
    {
      "id": "geddes",
      "type": "人物",
      "title": "诺曼·贝尔·盖迪斯 Norman Bel Geddes",
      "date": "1939",
      "group": "futurama",
      "summary": "新学院目录将其列为受委托设计与建造展项的人员之一。",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        },
        {
          "source": "loc",
          "locator": "照片目录题名"
        }
      ]
    },
    {
      "id": "wittbold",
      "type": "人物",
      "title": "乔治·维特博尔德 George Wittbold",
      "date": "1939",
      "group": "futurama",
      "summary": "新学院目录将其与盖迪斯共同列为项目受委托方。",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ]
    },
    {
      "id": "orrick",
      "type": "人物",
      "title": "米尔德里德·奥里克 Mildred Orrick",
      "date": "1939",
      "group": "futurama",
      "summary": "新学院以她的草图为线索，记载其负责展项中的微缩人像设计。",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ]
    },
    {
      "id": "mini-figures",
      "type": "作品",
      "title": "Futurama 微缩人像",
      "date": "1939",
      "group": "futurama",
      "summary": "模型项目中的细部分项，不与城市整体署名混用。",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ]
    },
    {
      "id": "future-photo",
      "type": "作品",
      "title": "Futurama 模型照片（LOC）",
      "date": "1939",
      "group": "futurama",
      "summary": "档案目录描述照片中的分层道路、车辆、楼宇和低层屋顶绿化。",
      "evidence": [
        {
          "source": "loc",
          "locator": "2012645722 题名与摘要"
        }
      ]
    },
    {
      "id": "future-network",
      "type": "术语",
      "title": "分层道路",
      "date": "模型设定 1960",
      "group": "futurama",
      "summary": "目录将车辆与道路分层作为模型图像中可识别的交通要素，不是历史上的道路建设记录。",
      "evidence": [
        {
          "source": "loc",
          "locator": "2012645722 内容摘要"
        }
      ]
    },
    {
      "id": "future-guide",
      "type": "出版物",
      "title": "Futurama 宣传册（教材图版）",
      "date": "1940",
      "group": "futurama",
      "summary": "以教材图注记载的宣传册为对象；1940是图版所引材料的年代，不前移或替换1939年展览。",
      "evidence": [
        {
          "source": "margolin",
          "locator": "第28章图28.24"
        }
      ]
    },
    {
      "id": "finnish",
      "type": "作品",
      "title": "芬兰馆",
      "date": "1939–1940",
      "group": "finnish",
      "summary": "在既有建筑内部组织展陈；木墙、巨幅照片、陈列品进入同一观看序列。",
      "evidence": [
        {
          "source": "margolin",
          "locator": "第26章 pp.332–335，图26.16"
        },
        {
          "source": "bie",
          "locator": "纽约段"
        }
      ]
    },
    {
      "id": "aalto",
      "type": "人物",
      "title": "阿尔瓦·阿尔托 Alvar Aalto",
      "date": "1938–1939",
      "group": "finnish",
      "summary": "国际展览局回顾记其赢得芬兰馆设计竞赛；MoMA 将该馆灯具编为他的作品。",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        },
        {
          "source": "aalto-archive",
          "locator": "1939设计征集段"
        },
        {
          "source": "moma",
          "locator": "作品题名及作者"
        }
      ]
    },
    {
      "id": "competition",
      "type": "事件",
      "title": "芬兰馆设计征集",
      "date": "1938–1939",
      "group": "finnish",
      "summary": "馆方回顾可确认该馆采用设计竞赛；本库未核原始竞赛方案全文。",
      "evidence": [
        {
          "source": "aalto-archive",
          "locator": "1939征集计划段"
        },
        {
          "source": "bie",
          "locator": "纽约段"
        }
      ]
    },
    {
      "id": "wall",
      "type": "作品",
      "title": "芬兰馆起伏木条展示墙",
      "date": "1939",
      "group": "finnish",
      "summary": "墙面兼具空间组织和图像陈列功能；并非单纯用木材装饰建筑外立面。",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        },
        {
          "source": "margolin",
          "locator": "第26章图26.16"
        }
      ]
    },
    {
      "id": "photo-bands",
      "type": "方法",
      "title": "分层陈列与巨幅照片",
      "date": "1939",
      "group": "finnish",
      "summary": "以各组大幅照片将地理、人群、劳动与产品分开编排。",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        }
      ]
    },
    {
      "id": "lamp",
      "type": "作品",
      "title": "芬兰馆灯具",
      "date": "1938–1939",
      "group": "finnish",
      "summary": "MoMA 以油漆钢制品著录这一灯具，由芬兰委员会捐赠。",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943 的 Medium、Credit"
        }
      ]
    },
    {
      "id": "commission",
      "type": "机构",
      "title": "纽约世博会芬兰委员会",
      "date": "1939–1940",
      "group": "finnish",
      "summary": "馆藏信用项所载捐赠方；不据此推出其承担灯具制造。",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943 的 Credit"
        }
      ]
    },
    {
      "id": "museum",
      "type": "机构",
      "title": "纽约现代艺术博物馆 MoMA",
      "date": "—",
      "group": "finnish",
      "summary": "芬兰馆灯具的收藏机构，记录号 97.1943。",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943"
        }
      ]
    },
    {
      "id": "steel",
      "type": "术语",
      "title": "涂漆钢材",
      "date": "1938–1939",
      "group": "finnish",
      "summary": "MoMA 对灯具材质的著录，与木展示墙要分开。",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943 的 Medium"
        }
      ]
    },
    {
      "id": "city-model",
      "type": "方法",
      "title": "缩尺城市模型",
      "date": "1939",
      "group": "fair",
      "summary": "本专题用于比较两个城市类展项的展示方法，而非二者有同一方案的证明。",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        },
        {
          "source": "loc",
          "locator": "2012645722 内容摘要"
        }
      ]
    },
    {
      "id": "competition-program",
      "type": "出版物",
      "title": "芬兰馆征集计划档案",
      "date": "1938–1939",
      "group": "finnish",
      "summary": "阿尔托大学回顾指出纽约展相关文件夹保存了征集计划，本库只登记目录线索。",
      "evidence": [
        {
          "source": "aalto-archive",
          "locator": "1939征集计划段"
        }
      ]
    }
  ],
  "relations": [
    {
      "subject": "fair",
      "predicate": "举办于",
      "object": "queens",
      "kind": "事实",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ],
      "limit": "目录记载会址",
      "id": "rel-001"
    },
    {
      "subject": "democracity",
      "predicate": "展出于",
      "object": "fair",
      "kind": "事实",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ],
      "limit": "主办方中心主题展项",
      "id": "rel-002"
    },
    {
      "subject": "democracity",
      "predicate": "位于",
      "object": "perisphere",
      "kind": "事实",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ],
      "limit": "模型展项在球体内",
      "id": "rel-003"
    },
    {
      "subject": "democracity",
      "predicate": "包含",
      "object": "theme-model",
      "kind": "事实",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ],
      "limit": "模型是展项的一部分",
      "id": "rel-004"
    },
    {
      "subject": "dreyfuss",
      "predicate": "设计",
      "object": "theme-model",
      "kind": "事实",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ],
      "limit": "归属仅指模型",
      "id": "rel-005"
    },
    {
      "subject": "demo-doc",
      "predicate": "记录",
      "object": "democracity",
      "kind": "目录线索",
      "evidence": [
        {
          "source": "nypl-demo",
          "locator": "目录题名"
        }
      ],
      "limit": "仅题名已核",
      "id": "rel-006"
    },
    {
      "subject": "perisphere",
      "predicate": "展出于",
      "object": "fair",
      "kind": "事实",
      "evidence": [
        {
          "source": "margolin",
          "locator": "第28章图28.23"
        }
      ],
      "limit": "教材记录其为场馆建筑",
      "id": "rel-007"
    },
    {
      "subject": "theme-model",
      "predicate": "采用",
      "object": "city-model",
      "kind": "事实",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        }
      ],
      "limit": "条目描述其为虚构都市缩尺模型",
      "id": "rel-008"
    },
    {
      "subject": "futurama",
      "predicate": "展出于",
      "object": "fair",
      "kind": "事实",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        },
        {
          "source": "loc",
          "locator": "2012645722 题名"
        }
      ],
      "limit": "两个机构目录均指此展览",
      "id": "rel-009"
    },
    {
      "subject": "gm",
      "predicate": "委托",
      "object": "futurama",
      "kind": "事实",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ],
      "limit": "目录记录委托关系",
      "id": "rel-010"
    },
    {
      "subject": "geddes",
      "predicate": "参与设计",
      "object": "futurama",
      "kind": "事实",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        },
        {
          "source": "loc",
          "locator": "2012645722 题名"
        }
      ],
      "limit": "不排除其他参与者",
      "id": "rel-011"
    },
    {
      "subject": "wittbold",
      "predicate": "参与设计",
      "object": "futurama",
      "kind": "事实",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ],
      "limit": "目录与盖迪斯并列记载",
      "id": "rel-012"
    },
    {
      "subject": "orrick",
      "predicate": "设计",
      "object": "mini-figures",
      "kind": "事实",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ],
      "limit": "设计微缩人像，不是整体署名",
      "id": "rel-013"
    },
    {
      "subject": "futurama",
      "predicate": "包含",
      "object": "mini-figures",
      "kind": "事实",
      "evidence": [
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ],
      "limit": "人像属于展项微缩构件",
      "id": "rel-014"
    },
    {
      "subject": "future-photo",
      "predicate": "记录",
      "object": "futurama",
      "kind": "事实",
      "evidence": [
        {
          "source": "loc",
          "locator": "2012645722 题名及内容摘要"
        }
      ],
      "limit": "照片记录模型单一视角",
      "id": "rel-015"
    },
    {
      "subject": "futurama",
      "predicate": "采用",
      "object": "city-model",
      "kind": "事实",
      "evidence": [
        {
          "source": "loc",
          "locator": "2012645722 内容摘要"
        }
      ],
      "limit": "照片目录识别为都市模型",
      "id": "rel-016"
    },
    {
      "subject": "futurama",
      "predicate": "呈现",
      "object": "future-network",
      "kind": "事实",
      "evidence": [
        {
          "source": "loc",
          "locator": "2012645722 内容摘要"
        }
      ],
      "limit": "模型可见分层道路",
      "id": "rel-017"
    },
    {
      "subject": "future-guide",
      "predicate": "记录",
      "object": "futurama",
      "kind": "事实",
      "evidence": [
        {
          "source": "margolin",
          "locator": "第28章图28.24"
        }
      ],
      "limit": "只著录教材可见宣传图版",
      "id": "rel-018"
    },
    {
      "subject": "finnish",
      "predicate": "展出于",
      "object": "fair",
      "kind": "事实",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        },
        {
          "source": "margolin",
          "locator": "第26章图26.16"
        }
      ],
      "limit": "展会与展馆对应",
      "id": "rel-019"
    },
    {
      "subject": "aalto",
      "predicate": "参与设计",
      "object": "finnish",
      "kind": "事实",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        },
        {
          "source": "aalto-archive",
          "locator": "1939征集计划段"
        }
      ],
      "limit": "不据此推断独立完成全馆",
      "id": "rel-020"
    },
    {
      "subject": "competition",
      "predicate": "指向",
      "object": "finnish",
      "kind": "事实",
      "evidence": [
        {
          "source": "aalto-archive",
          "locator": "1939征集计划段"
        },
        {
          "source": "bie",
          "locator": "纽约段"
        }
      ],
      "limit": "征集为该馆举办",
      "id": "rel-021"
    },
    {
      "subject": "competition-program",
      "predicate": "记录",
      "object": "competition",
      "kind": "目录线索",
      "evidence": [
        {
          "source": "aalto-archive",
          "locator": "1939征集计划段"
        }
      ],
      "limit": "只核对了档案机构公开介绍",
      "id": "rel-022"
    },
    {
      "subject": "finnish",
      "predicate": "包含",
      "object": "wall",
      "kind": "事实",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        },
        {
          "source": "margolin",
          "locator": "第26章图26.16"
        }
      ],
      "limit": "墙是展陈构件",
      "id": "rel-023"
    },
    {
      "subject": "wall",
      "predicate": "采用",
      "object": "photo-bands",
      "kind": "事实",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        }
      ],
      "limit": "木墙承载主题分组",
      "id": "rel-024"
    },
    {
      "subject": "aalto",
      "predicate": "设计",
      "object": "lamp",
      "kind": "事实",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943 作者字段"
        }
      ],
      "limit": "馆藏明确署名",
      "id": "rel-025"
    },
    {
      "subject": "lamp",
      "predicate": "用于",
      "object": "finnish",
      "kind": "事实",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943 作品题名"
        }
      ],
      "limit": "为该馆设计；不推论安装位置",
      "id": "rel-026"
    },
    {
      "subject": "lamp",
      "predicate": "材质为",
      "object": "steel",
      "kind": "事实",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943 Medium"
        }
      ],
      "limit": "仅指此件灯具",
      "id": "rel-027"
    },
    {
      "subject": "museum",
      "predicate": "收藏",
      "object": "lamp",
      "kind": "事实",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943"
        }
      ],
      "limit": "馆藏锚点",
      "id": "rel-028"
    },
    {
      "subject": "commission",
      "predicate": "捐赠",
      "object": "lamp",
      "kind": "事实",
      "evidence": [
        {
          "source": "moma",
          "locator": "97.1943 Credit"
        }
      ],
      "limit": "捐赠不等于委托或制造",
      "id": "rel-029"
    },
    {
      "subject": "democracity",
      "predicate": "可比较",
      "object": "futurama",
      "kind": "研究解释",
      "evidence": [
        {
          "source": "nypl",
          "locator": "馆藏历史说明"
        },
        {
          "source": "loc",
          "locator": "2012645722 内容摘要"
        },
        {
          "source": "newschool",
          "locator": "Scope and Contents"
        }
      ],
      "limit": "都用缩尺城市，但话语主体不同；不是影响关系",
      "id": "rel-030"
    },
    {
      "subject": "finnish",
      "predicate": "可比较",
      "object": "futurama",
      "kind": "研究解释",
      "evidence": [
        {
          "source": "bie",
          "locator": "纽约段"
        },
        {
          "source": "loc",
          "locator": "2012645722 内容摘要"
        }
      ],
      "limit": "前者组织对象和照片，后者布置可俯视的模型空间；不能据此确认受众反应",
      "id": "rel-031"
    }
  ],
  "stats": {
    "sources": 8,
    "units": 27,
    "relations": 31,
    "types": {
      "事件": 2,
      "地点": 1,
      "作品": 9,
      "人物": 5,
      "出版物": 3,
      "机构": 3,
      "术语": 2,
      "方法": 2
    },
    "kinds": {
      "事实": 27,
      "目录线索": 2,
      "研究解释": 2
    },
    "unlinked": [],
    "used_sources": 8,
    "evidence_refs": 78
  }
};
