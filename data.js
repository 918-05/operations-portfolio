/* ==========================================================================
 *  运营岗位作品集 · 内容配置（独立投递版）
 * --------------------------------------------------------------------------
 *  张欣瑜 · 四川大学档案学 2024 级在读
 *  数据来源：原始作品集（folders/data.js，源自简历与产品作品集 PDF）
 *  整理原则：
 *    1. 完整保留原始事实、作品名称、素材路径与真实数据，不作虚构
 *    2. 以运营岗位视角重排结构，按「目标 / 执行动作 / 结果 / 复盘」表达
 *    3. 原始材料未提供的指标不作虚构补写，直接删去占位说明
 *    4. 删除与运营投递弱相关的绘画练习等纯技能内容
 *  本文件仅属于 operations-portfolio 副本，原始作品集 folders/ 未作修改。
 * ========================================================================== */

window.ARCHIVE = {
  /* 站点与首页文案 */
  site: {
    brandMark: "",
    partLabel: "",
    homeTitle: "个人作品集",
    homeSubtitle: "PERSONAL PORTFOLIO",
    credit: ""
  },

  folders: [
    /* ---------- 01 关于我 ---------- */
    {
      id: "about",
      index: "01",
      title: "关于我",
      subtitle: "profile & contact",
      en: "ABOUT",
      folder: "#f6d7dd",
      tab: "#f0c4cf",
      accent: "#c2185b",
      sticky: "#ffe9a8",
      note: "关于我",
      count: 2,
      _aboutRev: 3,
      clips: ["📎", "🍒"],
      items: [
        {
          type: "PROFILE · 运营岗",
          title: "自我介绍",
          meta: "四川大学 · 档案学 · 2024 级在读｜应聘运营岗",
          image: "assets/about/profile-id-card.png",
          cover: { from: "#F3A6BC", to: "#FBD9E2", icon: "🌷" },
          fields: [
            { k: "标语", v: "以用户洞察定义内容，用执行与复盘把流量转化为留资与成交。" },
            {
              k: "自我介绍",
              v: "四川大学公共管理学院档案学 2024 级在读，求职方向为运营岗。具备信息检索、信息分析与数据库基础；3 个月新媒体运营实习中负责素人达人与医生 KOS 账号全链路运营，产出 18 条浏览破万视频、涨粉破千、累计成交额超 6 万，并沉淀可复用投流 SOP。在校期间担任新媒体中心设计部部长、学生会调研服务部干事，累计策划 6 项校园活动覆盖 500 余人，并形成需求排期与交付规范。习惯从用户需求出发组织内容与活动，通过数据监测与复盘持续优化转化链路。"
            },
            { k: "所在地", v: "四川 · 成都" },
            { k: "当前状态", v: "2024 级在读 · 求职方向：内容运营 / 用户运营 / 活动运营 / 增长运营" },
            {
              k: "概况",
              v: ["GPA 3.79 / 4.0", "综测排名 8 / 245", "实习累计成交额 6 万+"]
            }
          ],
          tags: ["用户洞察", "内容运营", "活动策划", "数据分析与复盘", "增长转化", "沟通协作", "项目推进"]
        },
        {
          type: "CONTACT",
          title: "联系方式",
          fields: [
            { k: "邮箱", v: "2014930416@qq.com" },
            { k: "电话", v: "19508152441" }
          ],
          qr: "assets/about/wechat-qr.jpg"
        }
      ]
    },

    /* ---------- 02 实践经历 ---------- */
    {
      id: "experience",
      index: "02",
      title: "实践经历",
      subtitle: "internship & campus",
      en: "EXPERIENCE",
      folder: "#e7f0dc",
      tab: "#d3e3bd",
      accent: "#5c8a3c",
      sticky: "#ffe9a8",
      note: "实践经历",
      count: 7,
      _expRev: 5,
      clips: ["🧷", "🍃"],
      items: [
        {
          type: "EXP · 实习",
          title: "成都美尔贝公司",
          meta: "新媒体运营 · 2026.06 – 2026.09",
          cover: { from: "#8FD3C7", to: "#DFF3EE", icon: "📱" },
          fields: [
            { k: "目标", v: "以用户转化为核心目标，负责素人达人账号与医生 KOS 账号的内容供给、获客承接与转化复盘。" },
            {
              k: "执行动作",
              v: [
                "内容侧：完成内容规划、脚本产出、达人沟通与排期发布，结合竞品对标分析与数据监测持续迭代内容方向",
                "转化侧：承接医生 KOS 账号运营，以用户转化为目标设计内容方案，优化获客工具实现客资转化",
                "沉淀侧：将验证有效的投放与内容方法整理为可复用投流 SOP"
              ]
            },
            { k: "结果", v: "产出 18 条浏览破万视频，涨粉破千；医生 KOS 账号累计成交额超 6 万；形成可复用投流 SOP。" },
            { k: "复盘", v: "完整走过内容曝光、用户兴趣、留资到成交的转化链路，积累用户需求挖掘、转化链路复盘经验。" }
          ],
          tags: ["用户洞察", "内容运营", "达人合作", "数据监测", "增长转化"]
        },
        {
          type: "EXP · 校园",
          title: "新媒体中心 · 设计部",
          meta: "部长 · 2025.09 – 至今",
          cover: { from: "#F3B7CF", to: "#FCE4EF", icon: "🎨" },
          fields: [
            { k: "目标", v: "统筹活动运营物料的需求排期与交付质量，保障各场次活动按节点落地。" },
            {
              k: "执行动作",
              v: [
                "对接多方需求，统筹需求排期、分工与交付标准，把控物料输出质量",
                "结合活动目标推进视觉方案策划，协调资源推进落地",
                "沉淀规范与交付流程，提升团队产出效率"
              ]
            },
            { k: "结果", v: "每月交付物料二十多件，含校庆、迎新、毕业季等重大活动的全套物料，以及学院日常活动的海报、背喷设计与公众号推文设计等；沉淀交付规范提升团队效率。" },
            { k: "复盘", v: "把零散需求转化为可排期、可验收的执行清单，锻炼需求管理、跨方沟通与项目推进能力。" }
          ],
          tags: ["需求排期", "跨方协作", "物料把控", "规范沉淀"]
        },
        {
          type: "EXP · 项目",
          title: "小红书 AI 小工具搭建",
          cover: { from: "#6fb99a", to: "#f4c2d7", icon: "✦" },
          page: "assets/cases/ascii-sticker.html",
          fields: [
            { k: "目标", v: "解决站内 ASCII 素材生产过程中跳转第三方、手动抠图、导出不可控的长链路问题，让用户零门槛生成贴纸并直接保存发帖。" },
            {
              k: "执行动作",
              v: [
                "机会判断：结合站内 ASCII 艺术风格素材的高频装饰需求与小红书创服官方小工具容器能力，定义「上传图片或输入文字，一键生成、直接保存」的 MVP",
                "范围收敛：聚焦图片模式亮度矩阵采样与文字模式多行 slogan 贴纸，主动不接容器新增的 share、赞赏、定位等与核心场景无关 API",
                "质量与迭代：修复导出与预览不一致的 P0 问题，新增清晰度倍率与 6 种字符风格，按官方规范完成 6 项整改，审计 0 warning 后打包上架",
                "视觉打磨：将参考图拆为配色 / 字阶 / 装饰 / 阴影四项可核对特征，10+ 轮视觉原型每轮截图确认后再进开发"
              ]
            },
            { k: "结果", v: "2026.11 首周内完成上架；上线两周累计使用 500+（平台自然流量，未投放）；13 个功能迭代版本，10+ 轮视觉原型，官方审计 0 warning。" },
            { k: "复盘", v: "导出正确性优先于功能堆叠，预览固定 1x 保证流畅、保存时按倍率离屏重绘并设 4096px 上限；兼容基线取 Chrome 61、参数 localStorage / 容器 Storage 双写，保证低端安卓与新旧容器行为一致。" }
          ],
          tags: ["需求洞察", "MVP 收敛", "自然流量", "内容工具", "合规上架"]
        },
        {
          type: "EXP · 项目",
          title: "院庆头像框互动 H5 网页制作",
          cover: { from: "#b4231c", to: "#f2c14e", icon: "◈" },
          page: "assets/cases/anniversary-frame.html",
          fields: [
            { k: "目标", v: "为川大 130 周年校庆提供轻量的校友互动与分享玩法，服务校友、学院与朋友圈三类传播场景。" },
            {
              k: "执行动作",
              v: [
                "设计用户上传照片 → 选模板 → 头像叠进模板 → 保存结果的完整互动流程",
                "头像层与模板层分开实现，换模板时头像保留；生成后停在结果页再提示保存",
                "按校友 / 学院 / 朋友圈三种用法各做一款，共 3 款模板，主动克制模板数量保证流程简单稳定"
              ]
            },
            { k: "结果", v: "按时上线，产出可扫码访问的互动页面。" },
            { k: "复盘", v: "活动类 H5 的完成率取决于路径长度与稳定性，模板数量服务于传播场景而非堆量。" }
          ],
          tags: ["活动运营", "互动玩法", "传播场景", "H5"]
        },
        {
          type: "EXP · 项目",
          title: "省级大创项目",
          meta: "第二排位核心成员",
          cover: { from: "#F6D89A", to: "#FDF0CF", icon: "📊" },
          fields: [
            { k: "目标", v: "基于回收问卷与文本材料开展定量分析，为项目结论提供数据支撑。" },
            { k: "执行动作", v: "使用 SPSS、Python 开展数据清洗、描述统计、信效度检验与相关性分析，挖掘数据特征。" },
            { k: "结果", v: "项目获省级立项，数据分析为项目结论提供支撑。" },
            { k: "复盘", v: "熟悉调研流程与定性定量分析思路，能把数据结论转化为可表达的观点。" }
          ],
          tags: ["SPSS", "Python", "数据清洗", "信效度检验", "相关性分析"]
        },
        {
          type: "EXP · 校园",
          title: "学院学生会 · 调研服务部",
          meta: "干事 · 2024.09 – 2025.06",
          cover: { from: "#A8C8EC", to: "#E6F1FB", icon: "📋" },
          fields: [
            { k: "目标", v: "围绕校园用户需求策划并执行活动，提升活动参与度与现场体验。" },
            {
              k: "执行动作",
              v: [
                "统筹校园活动项目策划，完成需求调研、方案设计、宣传落地",
                "持续收集反馈优化活动流程与环节安排"
              ]
            },
            { k: "结果", v: "累计策划 6 项校园活动，覆盖用户 500 余人，获评学院团委学生会「先进个人」。" },
            { k: "复盘", v: "形成从用户调研、方案设计到反馈迭代的活动闭环，锻炼用户洞察、项目策划与多方沟通能力。" }
          ],
          tags: ["用户调研", "活动策划", "宣传落地", "用户洞察"]
        },
        {
          type: "EXP · 校园",
          title: "兰台研习社",
          meta: "副社长 · 2025.09 – 至今",
          cover: { from: "#D6C4F0", to: "#F1E7FB", icon: "📚" },
          fields: [
            { k: "目标", v: "组织学院师生学术交流活动，做好活动宣发与内容输出。" },
            {
              k: "执行动作",
              v: [
                "组织学院师生学术交流活动，统筹活动流程与资源协调",
                "负责活动新闻稿统筹与宣发，把控内容输出质量"
              ]
            },
            { k: "结果", v: "完成师生学术交流活动组织与新闻稿统筹宣发。" },
            { k: "复盘", v: "锻炼组织沟通、活动策划与内容输出能力。" }
          ],
          tags: ["活动组织", "新闻宣发", "沟通协调"]
        }
      ]
    },

    /* ---------- 03 作品展示 ---------- */
    {
      id: "skills",
      index: "03",
      title: "作品展示",
      subtitle: "content & campaign",
      en: "CONTENT",
      folder: "#e6dff3",
      tab: "#d3c8ea",
      accent: "#6f4fb0",
      sticky: "#f3e4ff",
      note: "作品展示",
      count: 4,
      _skillRev: 10,
      clips: ["📎", "✦"],
      items: [
        {
          type: "CONTENT · 公众号",
          title: "公众号推文",
          meta: "内容策划与图文排版 · 4 篇",
          cover: { from: "#DCEBD8", to: "#EDF6EA", icon: "📱" },
          fields: [
            { k: "工作内容", v: ["图片拍摄 / 视觉素材", "图文排版 / 版式设计", "封面与配图制作"] },
            { k: "运营视角", v: "覆盖节日创意、迎新攻略与校园纪实等主题，围绕活动节点产出适配公众号阅读场景的图文内容。" }
          ],
          tags: ["图文排版", "内容运营", "视觉设计"],
          works: [
            { name: "今日如昨——重走我们的童年时光", link: "https://mp.weixin.qq.com/s/W7qxsw2v8G9BiHKu-sk93Q" },
            { name: "迎新季｜沉浸式解锁！你的江安商业街漫游攻略", link: "https://mp.weixin.qq.com/s/r7_uHQ6M38QRwYXGvam_4w" },
            { name: "迎新季｜报到不迷路！江安校区可交互导览地图上线啦～", link: "https://mp.weixin.qq.com/s/YETRzpW0mAHelvb9HBW5Dg" },
            { name: "赛博打孔器 | 拾起川大的秋日画片", link: "https://mp.weixin.qq.com/s/1DopetOtET5ToV4LkhfGlg" }
          ]
        },
        {
          type: "CONTENT · 短视频",
          title: "视频剪辑",
          meta: "动态影像与叙事节奏 · 4 条",
          cover: { from: "#BFD8F0", to: "#E4F0FB", icon: "🎬" },
          fields: [
            { k: "工作内容", v: ["素材整理", "镜头组接", "字幕包装与配乐"] },
            { k: "运营视角", v: "用剪辑节奏讲清内容重点，适配小红书短视频的信息密度与观看习惯。常用工具：Premiere Pro / 剪映。" }
          ],
          tags: ["镜头组接", "字幕包装", "节奏叙事"],
          works: [
            { name: "恋姐不是问题 · TWICE Sana 剪辑", kind: "video", cover: "assets/skills/video-cover-lianjie.png", link: "https://www.xiaohongshu.com/discovery/item/698c3cca000000000c035a45?source=webshare&xhsshare=pc_web&xsec_token=ABtP6Hr7Kh2mdJcEr_lf8xlQ5hL4vFhzuDhN7shqAll9U=&xsec_source=pc_share" },
            { name: "毫无争议的地表最强樱花line", kind: "video", cover: "assets/skills/video-cover-sakura.png", link: "https://www.xiaohongshu.com/discovery/item/69aa7f940000000022032abf?source=webshare&xhsshare=pc_web&xsec_token=ABHEVvCSHGzkuM60FglmOy2vUBZKFL3BLDHj555bt_w0c=&xsec_source=pc_share" },
            { name: "tell me~", kind: "video", cover: "assets/skills/video-cover-tellme.png", link: "https://www.xiaohongshu.com/discovery/item/69a137a1000000002202dbe0?source=webshare&xhsshare=pc_web&xsec_token=ABKQ3_ExHUYVJ1UK00rbCkChu3NtXOHigpNjdKZgdqZN4=&xsec_source=pc_share" },
            { name: "金发南永远的神", kind: "video", cover: "assets/skills/video-cover-blonde.png", link: "https://www.xiaohongshu.com/discovery/item/699bebfb000000000a030c23?source=webshare&xhsshare=pc_web&xsec_token=ABJ6O8Dh4ozVB7-zlmIriGvlP4qKe_AmMhnnuVoffKRxI=&xsec_source=pc_share" }
          ]
        },
        {
          type: "CAMPAIGN · 物料",
          title: "物料设计",
          meta: "品牌与运营物料制作 · 10 件",
          cover: { from: "#F5C9D8", to: "#FCE6EE", icon: "🎁" },
          fields: [
            { k: "工作内容", v: "面向活动与运营场景制作系列物料，统一视觉规范，兼顾实用性与识别度。" },
            { k: "常用工具", v: "Photoshop / Canva / Figma" }
          ],
          tags: ["运营物料", "品牌视觉", "系列化设计"],
          works: [
            { name: "杏遇公管·新程序章 迎新主题物料", src: "assets/skills/material-01-xingyu-banner.jpg" },
            { name: "你好，新同学 迎新海报物料", src: "assets/skills/material-02-welcome-poster.jpg" },
            { name: "公心问道·研思致远 迎新氛围物料", src: "assets/skills/material-03-panda-standee.jpg" },
            { name: "你好！新同学 迎新拍照框", src: "assets/skills/material-04-photo-frame.jpg" },
            { name: "新媒体中心成员工作证", src: "assets/skills/material-05-name-tag.jpg" },
            { name: "公共管理学院团委学生会 工作证", src: "assets/skills/material-06-work-id.png" },
            { name: "百廿风华·萃文启新 25周年拍照框", src: "assets/skills/material-07-anniversary-frame.jpg" },
            { name: "四川大学130周年·我爱公管 迎新晚会拍照框", src: "assets/skills/material-08-gala-frame.jpg" },
            { name: "话尚成蝶·主持人大赛 宣传物料", src: "assets/skills/material-09-host-contest.jpg" },
            { name: "一缕光影·定格校园与青春 院庆文创设计参赛物料", src: "assets/skills/material-10-campus-creative.png" }
          ]
        },
        {
          type: "CAMPAIGN · 海报",
          title: "海报设计",
          meta: "活动视觉与信息层级 · 5 张",
          cover: { from: "#D9C7F0", to: "#EFE6FA", icon: "🖼️" },
          fields: [
            { k: "工作内容", v: "围绕活动主题、品牌调性与信息层级做视觉表达，从需求理解到版式落地完成海报设计。" },
            { k: "常用工具", v: "Photoshop / Canva / Figma" }
          ],
          tags: ["主题海报", "版式设计", "视觉传达"],
          works: [
            { name: "春日青柠 · 人像拼贴海报", src: "assets/skills/poster-01-layering.png" },
            { name: "拾叶成画 · 共植心间活动海报", src: "assets/skills/poster-02-leaves.png" },
            { name: "盛夏践初心 · 暑期实践成果报告会海报", src: "assets/skills/poster-03-summer.png" },
            { name: "第二届「明远杯」公共管理案例分析大赛海报", src: "assets/skills/poster-04-case.jpg" },
            { name: "「荧」燃夜色 · 荧光夜跑竞标书海报", src: "assets/skills/poster-05-night.jpg" }
          ]
        }
      ]
    },

    /* ---------- 04 奖状证书 ---------- */
    {
      id: "honors",
      index: "04",
      title: "奖状证书",
      subtitle: "capability & awards",
      en: "HONORS",
      folder: "#f2e0e6",
      tab: "#e7c6d2",
      accent: "#a84168",
      sticky: "#ffe9a8",
      note: "奖状证书",
      count: 4,
      _certsRev: 3,
      clips: ["🧷", "🍒"],
      items: [
        {
          type: "OPS · 能力总览",
          title: "运营核心能力总结",
          fields: [
            { k: "用户洞察", v: "美尔贝实习中通过竞品对标、数据监测与用户需求挖掘持续迭代内容方向；省级大创项目中基于问卷与文本材料开展数据清洗、信效度检验与相关性分析，为结论提供支撑。" },
            { k: "内容与活动策划", v: "产出 18 条浏览破万视频、4 篇公众号推文、5 张活动海报、10 件活动物料、4 条剪辑视频；策划执行 6 项校园活动覆盖 500 余人；独立设计川大 130 周年校庆头像框互动 H5。" },
            { k: "数据分析与复盘", v: "对 18 条破万视频与 6 万+ 成交额做转化链路复盘并沉淀投流 SOP；使用 SPSS / Python 完成数据清洗、描述统计与相关性分析；掌握 SPSS / Python / MySQL。" },
            { k: "增长与转化", v: "医生 KOS 账号以转化为目标设计内容方案并优化获客工具，累计成交额超 6 万；小红书 ASCII 贴纸首周上架、零投放两周获得 500+ 自然使用。" },
            { k: "沟通协作与项目推进", v: "担任新媒体中心设计部部长，统筹需求排期、人员分工与交付标准并对接多方需求；学生会调研服务部完成 6 项活动策划落地；省级大创项目第二排位核心成员，与团队协作完成数据分析。" },
            { k: "工具与知识", v: "Word / Excel / PPT、数据复盘与汇报输出、竞品调研、项目进度管理；Photoshop / Canva / Figma、Premiere Pro / 剪映；SPSS / Python / MySQL。持有英语四级、英语六级、计算机二级。" }
          ],
          tags: ["目标拆解", "执行落地", "数据复盘", "转化意识"]
        },
        {
          type: "CERTIFICATE · 6 张",
          title: "学习能力",
          meta: "英语能力 · 学习能力",
          _certsRev: 2,
          certs: [
            { name: "全国大学英语四级（CET-4）", image: "assets/certs/english-cet4.png" },
            { name: "全国大学英语六级（CET-6）", image: "assets/certs/english-cet6.png" },
            { name: "全国大学生英语竞赛 C类二等奖", image: "assets/certs/english-contest.png" },
            { name: "国家奖学金", image: "assets/certs/national-scholarship.png" },
            { name: "四川大学「优秀学生」", image: "assets/certs/scu-excellent.png" },
            { name: "团校「优秀学员」", image: "assets/certs/league-excellent.png" }
          ]
        },
        {
          type: "CERTIFICATE · 3 张",
          title: "工作能力",
          meta: "学生工作 · 先进个人",
          _certsRev: 2,
          certs: [
            { name: "团委学生会先进个人", image: "assets/certs/work-advanced-1.png" },
            { name: "新媒体中心设计部干事", image: "assets/certs/work-advanced-2.png" },
            { name: "新媒体中心先进个人", image: "assets/certs/media-advanced.png" }
          ]
        },
        {
          type: "CERTIFICATE · 5 张",
          title: "实践能力",
          meta: "实践能力 · 技能能力",
          _certsRev: 3,
          certs: [
            { name: "实践活动优秀个人", image: "assets/certs/politics-first.png" },
            { name: "思政主题实践一等奖", image: "assets/certs/practice-excellent.png" },
            { name: "省级大创立项证明", image: "assets/certs/provincial-project.png" },
            { name: "全国计算机等级考试二级", image: "assets/certs/computer-level2.png" },
            { name: "院庆文创设计大赛二等奖", image: "assets/certs/design-contest.png" }
          ]
        }
      ]
    }
  ]
};

/* 派生种子，保持与展示数据一致 */
window.__ABOUT_SEED = JSON.parse(JSON.stringify(
  window.ARCHIVE.folders.filter(function (f) { return f.id === "about"; })[0].items
));
window.__HONORS_SEED = JSON.parse(JSON.stringify(
  window.ARCHIVE.folders.filter(function (f) { return f.id === "honors"; })[0].items
));
window.__EXPERIENCE_SEED = JSON.parse(JSON.stringify(
  window.ARCHIVE.folders.filter(function (f) { return f.id === "experience"; })[0].items
));
window.__SKILLS_SEED = JSON.parse(JSON.stringify(
  window.ARCHIVE.folders.filter(function (f) { return f.id === "skills"; })[0].items
));
