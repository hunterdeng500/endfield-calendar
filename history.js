// 历史档案；北京时间。start/end 为本地时间（end 为不含的右端点）；只有开启日的项目使用 null。
const historyVersions = [
  {
    "label": "1.0 零号委托",
    "start": "2026-01-22"
  },
  {
    "label": "1.1 新潮起，故渊离",
    "start": "2026-03-12"
  },
  {
    "label": "1.2 春晓时",
    "start": "2026-04-17"
  },
  {
    "label": "1.3 寻遗散记",
    "start": "2026-06-05"
  },
  {
    "label": "1.4 向渊行",
    "start": "2026-07-16"
  },
  {
    "label": "1.5 雪凇幽梦",
    "start": "2026-09-02"
  },
  {
    "label": "1.6 丹青渡",
    "start": "2026-10-15"
  },
  {
    "label": "1.7 穿越甚大蘑境与你相逢",
    "start": "2026-11-25"
  },
  {
    "label": "2.0 苍白的终结者",
    "start": "2027-01-07"
  }
];
const historyEvents = [
  {
    "id": "hist-launch",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "全球公测开启",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "iOS、Android、PS5、PC 同步开放",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/7231"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-lava",
    "category": 1,
    "version": "1.0 零号委托",
    "title": "莱万汀 · 熔火灼痕",
    "date": "2026-01-22 11:00 — 2026-02-07 11:59",
    "a": "特许寻访（结束 11:59）",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/1188"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": "2026-02-07T12:00:00",
    "archive": true
  },
  {
    "id": "hist-lava-sign",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "行火留烬签到",
    "date": "2026-01-22 11:00 — 2026-02-07 12:00",
    "a": "7日签到，专用寻访凭证5张",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/1188"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": "2026-02-07T12:00:00",
    "archive": true
  },
  {
    "id": "hist-lava-w",
    "category": 2,
    "version": "1.0 零号委托",
    "title": "熔铸火焰 · 熔铸申领",
    "date": "2026-01-22 11:00 — 2026-03-12 06:00",
    "a": "从熔火灼痕起跨三期特许寻访；结束按版本维护推算",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9352"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": "2026-03-12T06:00:00",
    "archive": true
  },
  {
    "id": "hist-gil",
    "category": 1,
    "version": "1.0 零号委托",
    "title": "洁尔佩塔 · 轻飘飘的信使",
    "date": "2026-02-07 12:00 — 2026-02-24 11:59",
    "a": "特许寻访（结束 11:59）",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/8561"
      ]
    ],
    "start": "2026-02-07T12:00:00",
    "end": "2026-02-24T12:00:00",
    "archive": true
  },
  {
    "id": "hist-gil-sign",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "灵动信使签到",
    "date": "2026-02-07 12:00 — 2026-02-24 12:00",
    "a": "7日签到，专用寻访凭证5张",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/8561"
      ]
    ],
    "start": "2026-02-07T12:00:00",
    "end": "2026-02-24T12:00:00",
    "archive": true
  },
  {
    "id": "hist-gil-w",
    "category": 2,
    "version": "1.0 零号委托",
    "title": "使命必达 · 迅行申领",
    "date": "2026-02-07 12:00 — 2026-03-29 12:00",
    "a": "跨三期特许寻访；以相邻池顺序推算结束",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2673"
      ]
    ],
    "start": "2026-02-07T12:00:00",
    "end": "2026-03-29T12:00:00",
    "archive": true
  },
  {
    "id": "hist-yv",
    "category": 1,
    "version": "1.0 零号委托",
    "title": "伊冯 · 热烈色彩",
    "date": "2026-02-24 12:00 — 2026-03-12 06:00",
    "a": "特许寻访，至新潮起维护前",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/7226"
      ]
    ],
    "start": "2026-02-24T12:00:00",
    "end": "2026-03-12T06:00:00",
    "archive": true
  },
  {
    "id": "hist-yv-sign",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "异彩斑斓签到",
    "date": "2026-02-24 12:00 — 2026-03-12 06:00",
    "a": "7日签到，专用寻访凭证5张",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/7226"
      ]
    ],
    "start": "2026-02-24T12:00:00",
    "end": "2026-03-12T06:00:00",
    "archive": true
  },
  {
    "id": "hist-yv-w",
    "category": 2,
    "version": "1.0 零号委托",
    "title": "艺术暴君 · 绘涂申领",
    "date": "2026-02-24 12:00 — 2026-04-17 06:00",
    "a": "跨三期特许寻访；以相邻池顺序推算结束",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/3811"
      ]
    ],
    "start": "2026-02-24T12:00:00",
    "end": "2026-04-17T06:00:00",
    "archive": true
  },
  {
    "id": "hist-newyear",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "宏运连连乐 · 新春邮件",
    "date": "2026-02-15 00:00 — 2026-02-24 00:00",
    "a": "9日邮件，含刮奖道具、理智补给；末封接收截止3月9日00:00",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2660"
      ]
    ],
    "start": "2026-02-15T00:00:00",
    "end": "2026-02-24T00:00:00",
    "archive": true
  },
  {
    "id": "hist-newyear-card",
    "category": 5,
    "version": "1.0 零号委托",
    "title": "暖笺贺春",
    "date": "2026-02-15 12:00 — 2026-03-04 04:00",
    "a": "制作干员贺卡，分享与完成任务获奖励",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2660"
      ]
    ],
    "start": "2026-02-15T12:00:00",
    "end": "2026-03-04T04:00:00",
    "archive": true
  },
  {
    "id": "hist-newyear-mail-1",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "步步登糕 · 第一封",
    "date": "2026-02-16 20:00 — 仅记开启/更新节点",
    "a": "新春邮件，含春时酥点、痕迹与礼物",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2660"
      ]
    ],
    "start": "2026-02-16T20:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-newyear-mail-2",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "步步登糕 · 第二封",
    "date": "2026-02-17 20:00 — 仅记开启/更新节点",
    "a": "新春祝福邮件；接收截止3月3日20时",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2660"
      ]
    ],
    "start": "2026-02-17T20:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-newyear-mail-3",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "步步登糕 · 第三封",
    "date": "2026-02-21 20:00 — 仅记开启/更新节点",
    "a": "新春祝福邮件；接收截止3月7日20时",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2660"
      ]
    ],
    "start": "2026-02-21T20:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-tool-sign",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "官方工具每日签到",
    "date": "2026-01-22 00:00 — 仅记开启/更新节点",
    "a": "首次绑定角色并签到三天得300嵌晶玉，常驻工具",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5906"
      ]
    ],
    "start": "2026-01-22T00:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-test-return",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "全面测试充值返还",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "符合历史付费条件的账号领取；公测后365日内",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2675"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-first-sign",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "唤醒签到",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "开服常驻新手签到，14日可得艾尔黛拉、沧溟星梦等",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-level",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "权限等阶奖励",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "开服常驻新手奖励",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-wolf-story",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "离群之狼",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "狼卫叙事，按版本资料记录开放节点",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-lava-story",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "燃尽记忆之灰",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "莱万汀叙事，按版本资料记录开放节点",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-yv-story",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "爱，呐喊和原型机",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "伊冯叙事，具体首日以游戏内为准",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-gil-story",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "信使的信",
    "date": "2026-01-22 11:00 — 仅记开启/更新节点",
    "a": "洁尔佩塔叙事，具体首日以游戏内为准",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-kali-valley",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "卡莉的谷地童话",
    "date": "2026-02-07 12:00 — 2026-02-24 04:00",
    "a": "按要求拍照获得奖励",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/卡莉的谷地童话"
      ]
    ],
    "start": "2026-02-07T12:00:00",
    "end": "2026-02-24T04:00:00",
    "archive": true
  },
  {
    "id": "hist-wuling",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "烟光武陵",
    "date": "2026-02-07 12:00 — 2026-02-24 04:00",
    "a": "武陵引入活动，完成指定任务",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/烟光武陵"
      ]
    ],
    "start": "2026-02-07T12:00:00",
    "end": "2026-02-24T04:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-old",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "丰碑留名·旧创",
    "date": "2026-02-12 12:00 — 2026-03-12 维护前",
    "a": "限时挑战；2月22日12时追加无机造物（官方调整）",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://www.sina.cn/news/detail/5266553647663238.html"
      ]
    ],
    "start": "2026-02-12T12:00:00",
    "end": "2026-03-12T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-first",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "影拓丰碑·大地的弃子",
    "date": "2026-02-12 12:00 — 仅记开启/更新节点",
    "a": "挑战系列常驻开放",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://www.sina.cn/news/detail/5265105354230872.html"
      ]
    ],
    "start": "2026-02-12T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-monument-machine",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "影拓丰碑·无机造物",
    "date": "2026-02-22 12:00 — 仅记开启/更新节点",
    "a": "官方提前至2月22日，常驻",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://www.sina.cn/news/detail/5266553647663238.html"
      ]
    ],
    "start": "2026-02-22T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-first-puzzle",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "密境行者·密境初显",
    "date": "2026-02-24 12:00 — 仅记开启/更新节点",
    "a": "常驻解谜开放",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/密境行者"
      ]
    ],
    "start": "2026-02-24T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-feb-supply",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "特别补给物资",
    "date": "2026-02-24 18:00 — 仅记开启/更新节点",
    "a": "开服版本邮件赠礼",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-02-24T18:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-first-cost",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "理智减耗",
    "date": "2026-03-02 12:00 — 2026-03-12 04:00",
    "a": "每日3次，指定关卡减耗40点",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-03-02T12:00:00",
    "end": "2026-03-12T04:00:00",
    "archive": true
  },
  {
    "id": "hist-qingbopre",
    "category": 3,
    "version": "1.0 零号委托",
    "title": "清波将起签到",
    "date": "2026-03-05 12:00 — 2026-03-12 维护前",
    "a": "新版本预热签到",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-03-05T12:00:00",
    "end": "2026-03-12T06:00:00",
    "archive": true
  },
  {
    "id": "hist-pass-boost",
    "category": 4,
    "version": "1.0 零号委托",
    "title": "协议通行证·提速任务",
    "date": "2026-03-05 04:00 — 2026-03-12 维护前",
    "a": "额外通行证经验",
    "b": "社区资料补充，具体以当时官方公告为准。",
    "links": [
      [
        "社区资料",
        "https://wiki.biligame.com/zmd/零号委托"
      ]
    ],
    "start": "2026-03-05T04:00:00",
    "end": "2026-03-12T06:00:00",
    "archive": true
  },
  {
    "id": "hist-weibo-launch",
    "category": 5,
    "version": "1.0 零号委托",
    "title": "公测纪念 · 微博主页套装",
    "date": "2026-01-22 00:00 — 2026-02-05 00:00",
    "a": "官方微博纪念活动截至2月4日23:59",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://www.sina.cn/news/detail/5257895345917519.html"
      ]
    ],
    "start": "2026-01-22T00:00:00",
    "end": "2026-02-05T00:00:00",
    "archive": true
  },
  {
    "id": "hist-weibo-emoji",
    "category": 5,
    "version": "1.0 零号委托",
    "title": "公测纪念 · 微博表情",
    "date": "2026-01-22 00:00 — 2026-01-27 00:00",
    "a": "截至1月26日23:59",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://www.sina.cn/news/detail/5257895345917519.html"
      ]
    ],
    "start": "2026-01-22T00:00:00",
    "end": "2026-01-27T00:00:00",
    "archive": true
  },
  {
    "id": "hist-weibo-sign",
    "category": 5,
    "version": "1.0 零号委托",
    "title": "公测纪念 · 超话签到",
    "date": "2026-01-22 11:00 — 2026-01-29 00:00",
    "a": "截至1月28日23:59",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://www.sina.cn/news/detail/5257895345917519.html"
      ]
    ],
    "start": "2026-01-22T11:00:00",
    "end": "2026-01-29T00:00:00",
    "archive": true
  },
  {
    "id": "hist-newbie",
    "category": 3,
    "version": "1.1 新潮起，故渊离",
    "title": "新手特许赠礼",
    "date": "2026-03-12 更新后 — 仅记开启/更新节点",
    "a": "指定任务累计10张特许寻访凭证，常驻",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-12T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-tangtang",
    "category": 1,
    "version": "1.1 新潮起，故渊离",
    "title": "汤汤 · 河流的女儿",
    "date": "2026-03-12 更新后 — 2026-03-29 11:59",
    "a": "特许寻访，3月29日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-12T12:00:00",
    "end": "2026-03-29T12:00:00",
    "archive": true
  },
  {
    "id": "hist-tangtang-w",
    "category": 2,
    "version": "1.1 新潮起，故渊离",
    "title": "落草 · 新芽申领",
    "date": "2026-03-12 更新后 — 2026-05-22 12:00",
    "a": "跨三期特许寻访；按卡池顺序推算",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-12T12:00:00",
    "end": "2026-05-22T12:00:00",
    "archive": true
  },
  {
    "id": "hist-qingbo",
    "category": 3,
    "version": "1.1 新潮起，故渊离",
    "title": "清波静流签到",
    "date": "2026-03-12 更新后 — 2026-03-29 12:00",
    "a": "7日签到获5张专用寻访凭证",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-12T12:00:00",
    "end": "2026-03-29T12:00:00",
    "archive": true
  },
  {
    "id": "hist-spring-river",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "泉流无声",
    "date": "2026-03-12 更新后 — 2026-04-02 04:00",
    "a": "任务奖励嵌晶玉、存续的痕迹",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-12T12:00:00",
    "end": "2026-04-02T04:00:00",
    "archive": true
  },
  {
    "id": "hist-pioneer",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "物资供给·开拓节",
    "date": "2026-03-19 12:00 — 2026-04-02 04:00",
    "a": "供给任务，贴纸、嵌晶玉等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-19T12:00:00",
    "end": "2026-04-02T04:00:00",
    "archive": true
  },
  {
    "id": "hist-cost1",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "理智减耗 · 第一期",
    "date": "2026-03-22 12:00 — 2026-03-29 04:00",
    "a": "指定关卡消耗降低，每日有次数上限",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-22T12:00:00",
    "end": "2026-03-29T04:00:00",
    "archive": true
  },
  {
    "id": "hist-cost2",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "理智减耗 · 第二期",
    "date": "2026-04-10 12:00 — 2026-04-17 04:00",
    "a": "指定关卡消耗降低",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-04-10T12:00:00",
    "end": "2026-04-17T04:00:00",
    "archive": true
  },
  {
    "id": "hist-rossi-original",
    "category": 1,
    "version": "1.1 新潮起，故渊离",
    "title": "洛茜 · 狼珀",
    "date": "2026-03-29 12:00 — 2026-04-17 维护前",
    "a": "特许寻访",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-29T12:00:00",
    "end": "2026-04-17T06:00:00",
    "archive": true
  },
  {
    "id": "hist-rossi-w-original",
    "category": 2,
    "version": "1.1 新潮起，故渊离",
    "title": "狼之绯 · 绯珀申领",
    "date": "2026-03-29 12:00 — 2026-06-26 12:00",
    "a": "跨三期特许寻访；按卡池顺序推算",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-29T12:00:00",
    "end": "2026-06-26T12:00:00",
    "archive": true
  },
  {
    "id": "hist-wolf-sign",
    "category": 3,
    "version": "1.1 新潮起，故渊离",
    "title": "狼群瑰宝签到",
    "date": "2026-03-29 12:00 — 2026-04-17 维护前",
    "a": "7日签到获5张专用寻访凭证",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-29T12:00:00",
    "end": "2026-04-17T06:00:00",
    "archive": true
  },
  {
    "id": "hist-redknight",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "红骑士",
    "date": "2026-03-29 12:00 — 2026-04-17 维护前",
    "a": "支线叙事奖励嵌晶玉、武器检查套组；支线仍可后补",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-29T12:00:00",
    "end": "2026-04-17T06:00:00",
    "archive": true
  },
  {
    "id": "hist-clean",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "净流涤尘",
    "date": "2026-03-29 12:00 — 2026-04-19 04:00",
    "a": "清扫任务，头像与嵌晶玉等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-29T12:00:00",
    "end": "2026-04-19T04:00:00",
    "archive": true
  },
  {
    "id": "hist-survival",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "生存特训",
    "date": "2026-04-09 12:00 — 2026-04-30 04:00",
    "a": "挑战关卡，头像与嵌晶玉等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-04-09T12:00:00",
    "end": "2026-04-30T04:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-scar",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "丰碑留名·炽痕",
    "date": "2026-03-26 12:00 — 2026-04-09 04:00",
    "a": "影拓丰碑限时挑战",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-26T12:00:00",
    "end": "2026-04-09T04:00:00",
    "archive": true
  },
  {
    "id": "hist-cave",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "密境行者 · 行探险窟",
    "date": "2026-03-29 12:00 — 仅记开启/更新节点",
    "a": "新空间组开放，挑战可获嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-29T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-ruin-4",
    "category": 4,
    "version": "1.1 新潮起，故渊离",
    "title": "蚀像寻遗 · 像差区域4",
    "date": "2026-03-12 更新后 — 仅记开启/更新节点",
    "a": "开放新区域与行动刻度奖励",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-12T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-maintenance-6003",
    "category": 3,
    "version": "1.1 新潮起，故渊离",
    "title": "版本更新补偿 · 新潮起，故渊离",
    "date": "2026-03-12 更新后 — 2026-04-17 维护前",
    "a": "维护及修复补偿各900嵌晶玉，面向维护前创建角色，邮件到下次维护失效",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6003"
      ]
    ],
    "start": "2026-03-12T12:00:00",
    "end": "2026-04-17T06:00:00",
    "archive": true
  },
  {
    "id": "hist-zhuang-original",
    "category": 1,
    "version": "1.2 春晓时",
    "title": "庄方宜 · 春雷动，万物生",
    "date": "2026-04-17 更新后 — 2026-05-22 11:59",
    "a": "特许寻访，5月22日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-17T12:00:00",
    "end": "2026-05-22T12:00:00",
    "archive": true
  },
  {
    "id": "hist-zhuang-w-original",
    "category": 2,
    "version": "1.2 春晓时",
    "title": "孤舟 · 行舟申领",
    "date": "2026-04-17 更新后 — 2026-07-16 06:00",
    "a": "跨三期特许寻访；按池序推算，不计特殊寻访",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-17T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-luminous",
    "category": 1,
    "version": "1.2 春晓时",
    "title": "辉光庆典",
    "date": "2026-05-14 12:00 — 2026-06-05 维护前",
    "a": "特殊寻访：莱万汀、洁尔佩塔、艾尔黛拉、骏卫",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-14T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-luminous-lava",
    "category": 2,
    "version": "1.2 春晓时",
    "title": "熔铸火焰 · 熔灼申领",
    "date": "2026-05-14 12:00 — 2026-06-05 维护前",
    "a": "随辉光庆典结束",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-14T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-luminous-gil",
    "category": 2,
    "version": "1.2 春晓时",
    "title": "使命必达 · 疾行申领",
    "date": "2026-05-14 12:00 — 2026-06-05 维护前",
    "a": "随辉光庆典结束",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-14T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monthcard",
    "category": 3,
    "version": "1.2 春晓时",
    "title": "焕新月卡赠礼",
    "date": "2026-04-17 更新后 — 2026-05-18 04:00",
    "a": "最多6000嵌晶玉、30应急理智加强剂、120理智消耗许可",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-17T12:00:00",
    "end": "2026-05-18T04:00:00",
    "archive": true
  },
  {
    "id": "hist-training",
    "category": 3,
    "version": "1.2 春晓时",
    "title": "干员培养助力",
    "date": "2026-04-17 更新后 — 仅记开启/更新节点",
    "a": "新手培养返还，常驻",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-17T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-thunder-sign",
    "category": 3,
    "version": "1.2 春晓时",
    "title": "春雷醒物签到",
    "date": "2026-04-17 更新后 — 2026-05-22 12:00",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-17T12:00:00",
    "end": "2026-05-22T12:00:00",
    "archive": true
  },
  {
    "id": "hist-tidal",
    "category": 4,
    "version": "1.2 春晓时",
    "title": "镇绥蚀海",
    "date": "2026-04-17 更新后 — 2026-05-14 04:00",
    "a": "首墩引入任务",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-17T12:00:00",
    "end": "2026-05-14T04:00:00",
    "archive": true
  },
  {
    "id": "hist-space-photo",
    "category": 5,
    "version": "1.2 春晓时",
    "title": "镌宇铭星·留影",
    "date": "2026-04-24 12:00 — 2026-06-05 维护前",
    "a": "拍照联动，启明驻留平台模型等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-24T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-space-sign",
    "category": 3,
    "version": "1.2 春晓时",
    "title": "镌宇铭星签到",
    "date": "2026-04-24 12:00 — 2026-06-05 维护前",
    "a": "贴纸、佩丽卡信物、头像框和嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-24T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-aid-mini",
    "category": 4,
    "version": "1.2 春晓时",
    "title": "集成援助·掌中救星",
    "date": "2026-04-28 12:00 — 2026-05-13 16:00",
    "a": "生产援助物品；兑换处5月19日04:00关闭",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-28T12:00:00",
    "end": "2026-05-13T16:00:00",
    "archive": true
  },
  {
    "id": "hist-spring-sanity1",
    "category": 4,
    "version": "1.2 春晓时",
    "title": "理智补给 · 第一期",
    "date": "2026-05-07 04:00 — 2026-05-14 04:00",
    "a": "按日任务领理智消耗许可和加强剂",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-07T04:00:00",
    "end": "2026-05-14T04:00:00",
    "archive": true
  },
  {
    "id": "hist-spring-sanity2",
    "category": 4,
    "version": "1.2 春晓时",
    "title": "理智补给 · 第二期",
    "date": "2026-05-29 04:00 — 2026-06-05 04:00",
    "a": "按日任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-29T04:00:00",
    "end": "2026-06-05T04:00:00",
    "archive": true
  },
  {
    "id": "hist-luminous-sign",
    "category": 3,
    "version": "1.2 春晓时",
    "title": "流光庆时签到",
    "date": "2026-05-14 12:00 — 2026-06-05 维护前",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-14T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-chef",
    "category": 4,
    "version": "1.2 春晓时",
    "title": "物资供给·武陵特厨",
    "date": "2026-05-14 12:00 — 2026-06-05 维护前",
    "a": "供给任务，贴纸与嵌晶玉等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-14T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-soil",
    "category": 4,
    "version": "1.2 春晓时",
    "title": "息壤妙用",
    "date": "2026-05-14 12:00 — 2026-06-05 维护前",
    "a": "试验园区指定任务获嵌晶玉等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-14T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-flow",
    "category": 4,
    "version": "1.2 春晓时",
    "title": "丰碑留名·秽流",
    "date": "2026-05-08 12:00 — 2026-05-22 04:00",
    "a": "影拓丰碑限时挑战",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-05-08T12:00:00",
    "end": "2026-05-22T04:00:00",
    "archive": true
  },
  {
    "id": "hist-maintenance-9343",
    "category": 3,
    "version": "1.2 春晓时",
    "title": "版本更新补偿 · 春晓时",
    "date": "2026-04-17 更新后 — 2026-06-05 维护前",
    "a": "维护及修复补偿各900嵌晶玉，面向维护前创建角色，邮件到下次维护失效",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9343"
      ]
    ],
    "start": "2026-04-17T12:00:00",
    "end": "2026-06-05T06:00:00",
    "archive": true
  },
  {
    "id": "hist-mifu",
    "category": 1,
    "version": "1.3 寻遗散记",
    "title": "弭弗 · 拳出无悔",
    "date": "2026-06-05 更新后 — 2026-06-26 11:59",
    "a": "特许寻访，6月26日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-05T12:00:00",
    "end": "2026-06-26T12:00:00",
    "archive": true
  },
  {
    "id": "hist-mifu-w",
    "category": 2,
    "version": "1.3 寻遗散记",
    "title": "赤缨 · 绛结申领",
    "date": "2026-06-05 更新后 — 2026-08-09 12:00",
    "a": "跨三期特许寻访；按池序推算",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-05T12:00:00",
    "end": "2026-08-09T12:00:00",
    "archive": true
  },
  {
    "id": "hist-camus",
    "category": 1,
    "version": "1.3 寻遗散记",
    "title": "卡缪 · 逐罪者",
    "date": "2026-06-26 12:00 — 2026-07-16 维护前",
    "a": "特许寻访",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-26T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-camus-w",
    "category": 2,
    "version": "1.3 寻遗散记",
    "title": "镀红祝福 · 染赤申领",
    "date": "2026-06-26 12:00 — 2026-09-02 06:00",
    "a": "跨三期特许寻访；按池序推算",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-26T12:00:00",
    "end": "2026-09-02T06:00:00",
    "archive": true
  },
  {
    "id": "hist-valley",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "寻剑幽谷",
    "date": "2026-06-05 更新后 — 2026-06-26 12:00",
    "a": "藏剑谷引入任务",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-05T12:00:00",
    "end": "2026-06-26T12:00:00",
    "archive": true
  },
  {
    "id": "hist-fist-sign",
    "category": 3,
    "version": "1.3 寻遗散记",
    "title": "拳与心合签到",
    "date": "2026-06-05 更新后 — 2026-06-26 12:00",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-05T12:00:00",
    "end": "2026-06-26T12:00:00",
    "archive": true
  },
  {
    "id": "hist-fist-story",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "以拳问心",
    "date": "2026-06-05 更新后 — 2026-07-16 维护前",
    "a": "支线叙事，奖励嵌晶玉及培养素材",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-05T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-crisis-pre",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "危机筹备",
    "date": "2026-06-12 04:00 — 2026-06-19 04:00",
    "a": "指定任务得理智补给、武陵精锻助剂等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-12T04:00:00",
    "end": "2026-06-19T04:00:00",
    "archive": true
  },
  {
    "id": "hist-crisis-red",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "危机合约·重燃测试作战",
    "date": "2026-06-19 12:00 — 2026-07-16 维护前",
    "a": "战斗挑战；机密圣所至7月23日04:00",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-19T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-night-sign",
    "category": 3,
    "version": "1.3 寻遗散记",
    "title": "夜趋逐罪签到",
    "date": "2026-06-26 12:00 — 2026-07-16 维护前",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-26T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-dance",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "亡者之舞",
    "date": "2026-06-26 12:00 — 2026-07-16 维护前",
    "a": "支线叙事，奖励嵌晶玉与培养素材",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-26T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-kali-wuling",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "卡莉的武陵童话",
    "date": "2026-07-02 12:00 — 2026-07-16 维护前",
    "a": "拍照任务，头像框、嵌晶玉等",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-07-02T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-summer-sanity",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "理智补给",
    "date": "2026-07-09 04:00 — 2026-07-16 04:00",
    "a": "每日做任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-07-09T04:00:00",
    "end": "2026-07-16T04:00:00",
    "archive": true
  },
  {
    "id": "hist-sword-challenge",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "选剑演武限时挑战",
    "date": "2026-06-12 12:00 — 2026-07-16 维护前",
    "a": "对应挑战奖励嵌晶玉、培养素材",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-12T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-rage",
    "category": 4,
    "version": "1.3 寻遗散记",
    "title": "丰碑留名·忿声",
    "date": "2026-07-02 12:00 — 2026-07-16 维护前",
    "a": "死寂争鸣系列限时挑战",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-07-02T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-maintenance-0439",
    "category": 3,
    "version": "1.3 寻遗散记",
    "title": "版本更新补偿 · 寻遗散记",
    "date": "2026-06-05 更新后 — 2026-07-16 维护前",
    "a": "维护及修复补偿各900嵌晶玉，面向维护前创建角色，邮件到下次维护失效",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/0439"
      ]
    ],
    "start": "2026-06-05T12:00:00",
    "end": "2026-07-16T06:00:00",
    "archive": true
  },
  {
    "id": "hist-jue",
    "category": 1,
    "version": "1.4 向渊行",
    "title": "诀 · 临渊望北",
    "date": "2026-07-16 更新后 — 2026-08-09 11:59",
    "a": "特许寻访，8月9日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-08-09T12:00:00",
    "archive": true
  },
  {
    "id": "hist-jue-w",
    "category": 2,
    "version": "1.4 向渊行",
    "title": "四二式·肃阵 · 军列申领",
    "date": "2026-07-16 更新后 — 2026-09-30 12:00",
    "a": "跨三期特许寻访；按池序推算",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-09-30T12:00:00",
    "archive": true
  },
  {
    "id": "hist-lino",
    "category": 1,
    "version": "1.4 向渊行",
    "title": "梨诺 · 晨星于此闪耀",
    "date": "2026-08-09 12:00 — 2026-09-02 维护前",
    "a": "特许寻访",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-09T12:00:00",
    "end": "2026-09-02T06:00:00",
    "archive": true
  },
  {
    "id": "hist-lino-w",
    "category": 2,
    "version": "1.4 向渊行",
    "title": "曜夜的首演 · 明曜申领",
    "date": "2026-08-09 12:00 — 2026-11-05 12:00",
    "a": "跨三期特许寻访；按池序推算",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-09T12:00:00",
    "end": "2026-11-05T12:00:00",
    "archive": true
  },
  {
    "id": "hist-half-gift",
    "category": 3,
    "version": "1.4 向渊行",
    "title": "相伴赠礼",
    "date": "2026-07-16 更新后 — 2026-08-09 12:00",
    "a": "3日签到：3000嵌晶玉、5基础凭证、遥望",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-08-09T12:00:00",
    "archive": true
  },
  {
    "id": "hist-half-scratch",
    "category": 3,
    "version": "1.4 向渊行",
    "title": "宏运连连乐",
    "date": "2026-07-16 更新后 — 2026-07-31 04:00",
    "a": "14次刮奖至少5000嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-07-31T04:00:00",
    "archive": true
  },
  {
    "id": "hist-early-wuling",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "主线先行解锁：武陵",
    "date": "2026-07-16 更新后 — 仅记开启/更新节点",
    "a": "常驻，完成修缮进展后可提前进入武陵",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-north",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "北观禁土",
    "date": "2026-07-16 更新后 — 2026-08-09 12:00",
    "a": "应龙关与北部禁区任务，1200嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-08-09T12:00:00",
    "archive": true
  },
  {
    "id": "hist-jue-sign",
    "category": 3,
    "version": "1.4 向渊行",
    "title": "踞渊北眺签到",
    "date": "2026-07-16 更新后 — 2026-08-09 12:00",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-08-09T12:00:00",
    "archive": true
  },
  {
    "id": "hist-meteor",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "如同流星飞越边界",
    "date": "2026-08-09 12:00 — 2026-09-02 维护前",
    "a": "支线叙事，600嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-09T12:00:00",
    "end": "2026-09-02T06:00:00",
    "archive": true
  },
  {
    "id": "hist-lino-sign",
    "category": 3,
    "version": "1.4 向渊行",
    "title": "明耀晨星签到",
    "date": "2026-08-09 12:00 — 2026-09-02 维护前",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-09T12:00:00",
    "end": "2026-09-02T06:00:00",
    "archive": true
  },
  {
    "id": "hist-arena-hot",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "炽燃！竞技大会！",
    "date": "2026-07-30 12:00 — 2026-08-13 04:00",
    "a": "挑战得1200嵌晶玉、头像框",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-30T12:00:00",
    "end": "2026-08-13T04:00:00",
    "archive": true
  },
  {
    "id": "hist-abyss-sanity1",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "理智补给 · 第一期",
    "date": "2026-08-02 04:00 — 2026-08-09 04:00",
    "a": "每日任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-02T04:00:00",
    "end": "2026-08-09T04:00:00",
    "archive": true
  },
  {
    "id": "hist-abyss-sanity2",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "理智补给 · 第二期",
    "date": "2026-08-26 04:00 — 2026-09-02 04:00",
    "a": "每日任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-26T04:00:00",
    "end": "2026-09-02T04:00:00",
    "archive": true
  },
  {
    "id": "hist-rootland",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "根脉奇境",
    "date": "2026-08-09 12:00 — 2026-09-02 维护前",
    "a": "收集醚质残块，1600嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-09T12:00:00",
    "end": "2026-09-02T06:00:00",
    "archive": true
  },
  {
    "id": "hist-season-mem",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "战争回响·追忆赛季",
    "date": "2026-07-16 更新后 — 2026-08-09 12:00",
    "a": "6关卡普通难度合计600嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-08-09T12:00:00",
    "archive": true
  },
  {
    "id": "hist-season-del",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "战争回响·谵妄赛季",
    "date": "2026-08-09 12:00 — 2026-09-02 维护前",
    "a": "2新增关卡普通难度200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-09T12:00:00",
    "end": "2026-09-02T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-beast",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "丰碑留名·兽犼",
    "date": "2026-08-06 12:00 — 2026-08-20 04:00",
    "a": "影拓丰碑限时挑战，1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-06T12:00:00",
    "end": "2026-08-20T04:00:00",
    "archive": true
  },
  {
    "id": "hist-puzzle-six",
    "category": 4,
    "version": "1.4 向渊行",
    "title": "密境行者·六方巧境",
    "date": "2026-08-19 12:00 — 仅记开启/更新节点",
    "a": "6个协议空间分批开放，合计1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-08-19T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-maintenance-9335",
    "category": 3,
    "version": "1.4 向渊行",
    "title": "版本更新补偿 · 向渊行",
    "date": "2026-07-16 更新后 — 2026-09-02 维护前",
    "a": "维护及修复补偿各900嵌晶玉，面向维护前创建角色，邮件到下次维护失效",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/9335"
      ]
    ],
    "start": "2026-07-16T12:00:00",
    "end": "2026-09-02T06:00:00",
    "archive": true
  },
  {
    "id": "hist-tifo",
    "category": 1,
    "version": "1.5 雪凇幽梦",
    "title": "提弗洛斯 · 冬猎",
    "date": "2026-09-02 更新后 — 2026-09-30 11:59",
    "a": "特许寻访，9月30日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-02T12:00:00",
    "end": "2026-09-30T12:00:00",
    "archive": true
  },
  {
    "id": "hist-tifo-w",
    "category": 2,
    "version": "1.5 雪凇幽梦",
    "title": "寒夜幽影 · 幽寒申领",
    "date": "2026-09-02 更新后 — 2026-11-25 06:00",
    "a": "跨三期特许寻访；按池序推算",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-02T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-yv-rerun",
    "category": 1,
    "version": "1.5 雪凇幽梦",
    "title": "伊冯 · 绚丽异彩",
    "date": "2026-09-24 12:00 — 2026-10-15 维护前",
    "a": "重构寻访",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-24T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-yv-w-rerun",
    "category": 2,
    "version": "1.5 雪凇幽梦",
    "title": "艺术暴君 · 点绘申领",
    "date": "2026-09-24 12:00 — 2026-10-15 维护前",
    "a": "重构申领",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-24T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-winter-story",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "雾隐冬梦深林中",
    "date": "2026-09-02 更新后 — 2026-10-15 维护前",
    "a": "支线叙事，600嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-02T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-winter-intro",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "雪降深林",
    "date": "2026-09-02 更新后 — 2026-09-30 12:00",
    "a": "雪松林任务，1200嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-02T12:00:00",
    "end": "2026-09-30T12:00:00",
    "archive": true
  },
  {
    "id": "hist-bow",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "挽弓试炼",
    "date": "2026-09-09 12:00 — 2026-10-15 维护前",
    "a": "模拟训练及任务，1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-09T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-bubble",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "集成援助·泡泡出击",
    "date": "2026-09-16 12:00 — 2026-09-30 16:00",
    "a": "援助券兑换1600嵌晶玉及素材，兑换期限另见公告",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-16T12:00:00",
    "end": "2026-09-30T16:00:00",
    "archive": true
  },
  {
    "id": "hist-winter-sanity1",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "理智补给 · 第一期",
    "date": "2026-09-17 04:00 — 2026-09-24 04:00",
    "a": "每日任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-17T04:00:00",
    "end": "2026-09-24T04:00:00",
    "archive": true
  },
  {
    "id": "hist-winter-sanity2",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "理智补给 · 第二期",
    "date": "2026-10-08 04:00 — 2026-10-15 04:00",
    "a": "每日任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-10-08T04:00:00",
    "end": "2026-10-15T04:00:00",
    "archive": true
  },
  {
    "id": "hist-felin",
    "category": 3,
    "version": "1.5 雪凇幽梦",
    "title": "我们的大菲林！来袭！",
    "date": "2026-09-24 12:00 — 2026-10-15 维护前",
    "a": "噗切娜、5信物、6把点心时刻",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-24T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-oldcity",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "于钟鸣的旧城",
    "date": "2026-09-24 12:00 — 2026-10-15 维护前",
    "a": "遂明任务，1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-24T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-autumn-sign",
    "category": 3,
    "version": "1.5 雪凇幽梦",
    "title": "陵水渡秋签到",
    "date": "2026-10-01 12:00 — 2026-10-15 维护前",
    "a": "7日累计1500嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-10-01T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-runner",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "跑者运动会",
    "date": "2026-10-01 12:00 — 2026-10-15 维护前",
    "a": "3星挑战与赛道收集，1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-10-01T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-mergehill",
    "category": 5,
    "version": "1.5 雪凇幽梦",
    "title": "融合！山团团！",
    "date": "2026-10-01 12:00 — 2026-10-15 维护前",
    "a": "网页小游戏，300嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-10-01T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-season-phantom",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "战争回响·虚像赛季",
    "date": "2026-09-02 更新后 — 2026-09-24 12:00",
    "a": "3新增关卡普通难度300嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-02T12:00:00",
    "end": "2026-09-24T12:00:00",
    "archive": true
  },
  {
    "id": "hist-season-illusion",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "战争回响·错视赛季",
    "date": "2026-09-24 12:00 — 2026-10-15 维护前",
    "a": "3新增关卡普通难度300嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-24T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-shade",
    "category": 4,
    "version": "1.5 雪凇幽梦",
    "title": "丰碑留名·刻影",
    "date": "2026-10-05 12:00 — 2026-10-19 04:00",
    "a": "影拓丰碑限时挑战，1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-10-05T12:00:00",
    "end": "2026-10-19T04:00:00",
    "archive": true
  },
  {
    "id": "hist-maintenance-2653",
    "category": 3,
    "version": "1.5 雪凇幽梦",
    "title": "版本更新补偿 · 雪凇幽梦",
    "date": "2026-09-02 更新后 — 2026-10-15 维护前",
    "a": "维护及修复补偿各900嵌晶玉，面向维护前创建角色，邮件到下次维护失效",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/2653"
      ]
    ],
    "start": "2026-09-02T12:00:00",
    "end": "2026-10-15T06:00:00",
    "archive": true
  },
  {
    "id": "hist-si",
    "category": 1,
    "version": "1.6 丹青渡",
    "title": "祀 · 万物更新",
    "date": "2026-10-15 更新后 — 2026-11-05 11:59",
    "a": "特许寻访，11月5日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-15T12:00:00",
    "end": "2026-11-05T12:00:00",
    "archive": true
  },
  {
    "id": "hist-si-w",
    "category": 2,
    "version": "1.6 丹青渡",
    "title": "玉中身 · 篆玉申领",
    "date": "2026-10-15 更新后 — 2026-12-23 12:00",
    "a": "跨三期特许寻访；按池序推算",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-15T12:00:00",
    "end": "2026-12-23T12:00:00",
    "archive": true
  },
  {
    "id": "hist-tang-rerun",
    "category": 1,
    "version": "1.6 丹青渡",
    "title": "汤汤 · 祖泉的新流",
    "date": "2026-10-29 12:00 — 2026-11-19 11:59",
    "a": "重构寻访，11月19日11:59结束",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-29T12:00:00",
    "end": "2026-11-19T12:00:00",
    "archive": true
  },
  {
    "id": "hist-tang-w-rerun",
    "category": 2,
    "version": "1.6 丹青渡",
    "title": "落草 · 细枝申领",
    "date": "2026-10-29 12:00 — 2026-11-19 11:59",
    "a": "重构申领，11月19日11:59结束",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-29T12:00:00",
    "end": "2026-11-19T12:00:00",
    "archive": true
  },
  {
    "id": "hist-minghe",
    "category": 1,
    "version": "1.6 丹青渡",
    "title": "明河 · 烟火邀星河",
    "date": "2026-11-05 12:00 — 2026-11-25 维护前",
    "a": "特许寻访",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-05T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-minghe-w",
    "category": 2,
    "version": "1.6 丹青渡",
    "title": "唤月 · 月映申领",
    "date": "2026-11-05 12:00 — 2027-01-28 12:00",
    "a": "跨三期特许寻访；按池序推算至华法琳结束",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-05T12:00:00",
    "end": "2027-01-28T12:00:00",
    "archive": true
  },
  {
    "id": "hist-inn",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "烟火生缘",
    "date": "2026-10-15 更新后 — 2026-11-25 维护前",
    "a": "经营缘缘庄，1000嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-15T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-si-sign",
    "category": 3,
    "version": "1.6 丹青渡",
    "title": "万物有灵签到",
    "date": "2026-10-15 更新后 — 2026-11-05 12:00",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-15T12:00:00",
    "end": "2026-11-05T12:00:00",
    "archive": true
  },
  {
    "id": "hist-ink-intro",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "墨分诸彩",
    "date": "2026-10-15 更新后 — 2026-11-05 12:00",
    "a": "祀的画任务，1200嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-15T12:00:00",
    "end": "2026-11-05T12:00:00",
    "archive": true
  },
  {
    "id": "hist-kali-flower",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "卡莉的芳菲童话",
    "date": "2026-10-22 12:00 — 2026-11-05 04:00",
    "a": "拍照任务，1500嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-22T12:00:00",
    "end": "2026-11-05T04:00:00",
    "archive": true
  },
  {
    "id": "hist-ink-crisis-pre",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "危机筹备",
    "date": "2026-10-29 04:00 — 2026-11-05 04:00",
    "a": "每日指定任务，理智和培养补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-29T04:00:00",
    "end": "2026-11-05T04:00:00",
    "archive": true
  },
  {
    "id": "hist-martial",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "百趣演武",
    "date": "2026-10-29 12:00 — 2026-11-19 04:00",
    "a": "挑战积分，1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-29T12:00:00",
    "end": "2026-11-19T04:00:00",
    "archive": true
  },
  {
    "id": "hist-movie",
    "category": 5,
    "version": "1.6 丹青渡",
    "title": "予众魂的新光影",
    "date": "2026-10-31 12:00 — 2026-11-14 04:00",
    "a": "网页故事拍摄，300嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-31T12:00:00",
    "end": "2026-11-14T04:00:00",
    "archive": true
  },
  {
    "id": "hist-return-field",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "归野",
    "date": "2026-11-05 12:00 — 2026-11-25 维护前",
    "a": "支线叙事，600嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-05T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-minghe-sign",
    "category": 3,
    "version": "1.6 丹青渡",
    "title": "星河共我签到",
    "date": "2026-11-05 12:00 — 2026-11-25 维护前",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-05T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-crisis-blue",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "危机合约·浸蓝测试作战",
    "date": "2026-11-05 12:00 — 2026-11-25 维护前",
    "a": "挑战；机密圣所至12月2日04:00，兑换2000嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-05T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-ink-sanity",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "理智补给",
    "date": "2026-11-18 04:00 — 2026-11-25 04:00",
    "a": "每日指定任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-18T04:00:00",
    "end": "2026-11-25T04:00:00",
    "archive": true
  },
  {
    "id": "hist-season-fantasy",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "战争回响·异想赛季",
    "date": "2026-10-15 更新后 — 2026-11-05 12:00",
    "a": "3新增关卡普通难度300嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-15T12:00:00",
    "end": "2026-11-05T12:00:00",
    "archive": true
  },
  {
    "id": "hist-season-fever",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "战争回响·狂热赛季",
    "date": "2026-11-05 12:00 — 2026-11-25 维护前",
    "a": "3新增关卡普通难度300嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-05T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-forest",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "丰碑留名·魇林",
    "date": "2026-10-22 12:00 — 2026-11-05 04:00",
    "a": "限时挑战，1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-22T12:00:00",
    "end": "2026-11-05T04:00:00",
    "archive": true
  },
  {
    "id": "hist-puzzle-paint",
    "category": 4,
    "version": "1.6 丹青渡",
    "title": "密境行者·画外遗光",
    "date": "2026-11-12 12:00 — 仅记开启/更新节点",
    "a": "6个空间分批开放，合计1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-11-12T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-maintenance-6094",
    "category": 3,
    "version": "1.6 丹青渡",
    "title": "版本更新补偿 · 丹青渡",
    "date": "2026-10-15 更新后 — 2026-11-25 维护前",
    "a": "维护及修复补偿各900嵌晶玉，面向维护前创建角色，邮件到下次维护失效",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/6094"
      ]
    ],
    "start": "2026-10-15T12:00:00",
    "end": "2026-11-25T06:00:00",
    "archive": true
  },
  {
    "id": "hist-ceobe",
    "category": 1,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "小刻 · 锻砧、行囊与蜜糖",
    "date": "2026-11-25 更新后 — 2026-12-23 11:59",
    "a": "特许寻访，12月23日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2026-12-23T12:00:00",
    "archive": true
  },
  {
    "id": "hist-ceobe-w",
    "category": 2,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "甜美交易 · 恣游申领",
    "date": "2026-11-25 更新后 — 南契池结束（日期待定）",
    "a": "跨小刻、华法琳、南契三期；实际结束时间待定，时间轴仅显示到1月31日",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2027-02-01T00:00:00",
    "archive": true
  },
  {
    "id": "hist-gil-rerun",
    "category": 1,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "洁尔佩塔 · 致每一个飘游之愿",
    "date": "2026-11-25 更新后 — 2026-12-16 11:59",
    "a": "重构寻访，12月16日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2026-12-16T12:00:00",
    "archive": true
  },
  {
    "id": "hist-gil-w-rerun",
    "category": 2,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "使命必达 · 飘行申领",
    "date": "2026-11-25 更新后 — 2026-12-16 11:59",
    "a": "重构申领，12月16日11:59结束",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2026-12-16T12:00:00",
    "archive": true
  },
  {
    "id": "hist-honey",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "蜜饼是我的祈愿",
    "date": "2026-11-25 更新后 — 2027-01-07 维护前",
    "a": "支线叙事600嵌晶玉；页面下线后支线仍可补",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。 2.0维护时刻尚待正式公告。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2027-01-07T06:00:00",
    "archive": true
  },
  {
    "id": "hist-array",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "阵列建设：旧伤弥合",
    "date": "2026-11-25 更新后 — 2027-01-07 维护前",
    "a": "建设任务1000嵌晶玉；期限至维护前，建设进度奖励保留",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。 2.0维护时刻尚待正式公告。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2027-01-07T06:00:00",
    "archive": true
  },
  {
    "id": "hist-ceobe-sign",
    "category": 3,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "漫野探奇签到",
    "date": "2026-11-25 更新后 — 2026-12-23 12:00",
    "a": "累计7天5张专用凭证",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2026-12-23T12:00:00",
    "archive": true
  },
  {
    "id": "hist-mushroom",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "蘑菇！蕈类！真菌！",
    "date": "2026-11-25 更新后 — 2026-12-23 12:00",
    "a": "旧水坝任务，1200嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2026-12-23T12:00:00",
    "archive": true
  },
  {
    "id": "hist-shroom-sanity",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "理智补给 · 第一期",
    "date": "2026-12-09 04:00 — 2026-12-16 04:00",
    "a": "每日任务领补给",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-12-09T04:00:00",
    "end": "2026-12-16T04:00:00",
    "archive": true
  },
  {
    "id": "hist-arena",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "方兴！竞技大会！",
    "date": "2026-12-16 12:00 — 2027-01-07 维护前",
    "a": "挑战奖励1200嵌晶玉、头像框",
    "b": "依据官方公告整理。 2.0维护时刻尚待正式公告。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-12-16T12:00:00",
    "end": "2027-01-07T06:00:00",
    "archive": true
  },
  {
    "id": "hist-radish",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "幸运萝卜的妙趣游乐",
    "date": "2026-12-16 12:00 — 2027-01-07 维护前",
    "a": "萝卜大钞兑换1000嵌晶玉",
    "b": "依据官方公告整理。 2.0维护时刻尚待正式公告。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-12-16T12:00:00",
    "end": "2027-01-07T06:00:00",
    "archive": true
  },
  {
    "id": "hist-sorting",
    "category": 5,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "分拣吧！管礼员",
    "date": "2026-12-23 12:00 — 2027-01-07 维护前",
    "a": "网页分拣，300嵌晶玉",
    "b": "依据官方公告整理。 2.0维护时刻尚待正式公告。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5977"
      ]
    ],
    "start": "2026-12-23T12:00:00",
    "end": "2027-01-07T06:00:00",
    "archive": true
  },
  {
    "id": "hist-season-free",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "战争回响·游离赛季",
    "date": "2026-11-25 更新后 — 2026-12-16 12:00",
    "a": "3新增关卡普通难度300嵌晶玉",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2026-12-16T12:00:00",
    "archive": true
  },
  {
    "id": "hist-season-alert",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "战争回响·警觉赛季",
    "date": "2026-12-16 12:00 — 2027-01-07 维护前",
    "a": "3新增关卡普通难度300嵌晶玉",
    "b": "依据官方公告整理。 2.0维护时刻尚待正式公告。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-12-16T12:00:00",
    "end": "2027-01-07T06:00:00",
    "archive": true
  },
  {
    "id": "hist-monument-tyrant",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "丰碑揭示·暴虐",
    "date": "2026-12-02 12:00 — 2026-12-23 04:00",
    "a": "影拓丰碑限时挑战1200嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-12-02T12:00:00",
    "end": "2026-12-23T04:00:00",
    "archive": true
  },
  {
    "id": "hist-puzzle-fungi",
    "category": 4,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "密境行者·菌类秘事",
    "date": "2026-12-27 12:00 — 仅记开启/更新节点",
    "a": "3个协议空间，合计600嵌晶玉",
    "b": "依据官方公告整理。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-12-27T12:00:00",
    "end": null,
    "archive": true
  },
  {
    "id": "hist-maintenance-5979",
    "category": 3,
    "version": "1.7 穿越甚大蘑境与你相逢",
    "title": "版本更新补偿 · 穿越甚大蘑境与你相逢",
    "date": "2026-11-25 更新后 — 2027-01-07 维护前",
    "a": "维护及修复补偿各900嵌晶玉，面向维护前创建角色，邮件到下次维护失效",
    "b": "依据官方公告整理。 开放以版本实际更新完毕为准。 2.0维护时刻尚待正式公告。",
    "links": [
      [
        "公告来源",
        "https://endfield.hypergryph.com/news/5979"
      ]
    ],
    "start": "2026-11-25T12:00:00",
    "end": "2027-01-07T06:00:00",
    "archive": true
  }
];

