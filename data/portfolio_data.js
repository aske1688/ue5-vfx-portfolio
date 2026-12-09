// Auto-extracted & curated from UE5 Project: FourArcanePowers (UE 5.6 / 5.8)
// Level: /Game/Map/Map/DefaultMap
window.VFX_PORTFOLIO = {
  meta: {
    title: "实时游戏特效作品集",
    subtitle: "REAL-TIME VFX PORTFOLIO · UNREAL ENGINE 5",
    project: "FourArcanePowers (UE5 Niagara)",
    engine: "Unreal Engine 5 · Niagara · Custom Shaders",
    date: "2026",
    groupHero: "assets/00_orbs_group/hero.png",
    summary: "精选 10 套独立制作的 UE5 Niagara 实时游戏特效，涵盖角色动作联动重击技能、风格化水/风元素、黑洞引力折射爆炸、刀光斩击、立体魔法阵及多风格元素属性球系列。全部画面均为 UE5 实时视口纯净渲染实录，附带完整 Niagara 发射器架构与材质/网格体技术拆解。"
  },
  categories: [
    { id: "all", label: "全部作品", count: 10 },
    { id: "combat", label: "角色技能 & 战斗爆发", count: 3 },
    { id: "stylized", label: "风格化元素", count: 2 },
    { id: "magic", label: "魔法阵法", count: 1 },
    { id: "orbs", label: "元素属性球系列", count: 4 }
  ],
  items: [
    {
      id: "01_lightning_slam",
      index: "01",
      title: "雷电重击 · 角色技能联动",
      enTitle: "Thunder Hammer Slam (Character Montage Sync)",
      assetName: "Ns_雷电",
      assetPath: "/Game/文件/特效/Ns_雷电",
      category: "combat",
      categoryLabel: "角色技能 & 战斗爆发",
      accent: "#60a5fa",
      tags: ["角色动作联动", "NiagaraAnimNotify", "镜头震动", "动态光源", "GPU粒子"],
      frameCount: 18,
      heroFrame: 10,
      defaultFps: 6,
      keyframes: [
        { frame: 4, label: "跃起蓄力" },
        { frame: 9, label: "凌空下砸" },
        { frame: 10, label: "雷柱爆发" },
        { frame: 11, label: "冲击波扩散" },
        { frame: 13, label: "烟尘碎石" }
      ],
      overview: "与角色战锤技能蒙太奇（AN_FX_Skill02_Attack_Montage）深度绑定的完整战斗技能特效。角色携锤跃起下砸瞬间通过 NiagaraAnimNotify 触发爆发：天降主雷柱、地面冰蓝冲击波环、空气折射球、动态点光源照亮地面、GPU 物理碎石与翻涌烟尘同步联动，并挂载专属 CameraShake 增强打击反馈。",
      highlights: [
        "动作与帧节奏精准卡点：起跳留白蓄势 → 砸地 1 帧强白闪与天降雷柱 → 环状冲击波外扩与残余电弧，层次清晰",
        "多渲染器协同架构：综合运用 Sprite、Mesh（空气冲击波/折射球/碎石）、Light（实时动态照亮地面）与 Component Renderer（触发 CS_Lightning_HammerHit 镜头震动）",
        "CPU/GPU 合理分层：高密度打击粒子、地面粒子、烟雾、碎石与残留电火花放入 GPUComputeSim，核心电弧与镜头控制走 CPUSim 保证精确时序",
        "自定义 Niagara 模块 NM_DP3ToEmissive 驱动动态自发光强度，兼顾 HDR Bloom 爆发张力与衰减过渡"
      ],
      linkage: "角色蓝图 (角色蓝图) + 战锤静态网格体 (SM_FX_Hammer_A) + 技能蒙太奇 (AN_FX_Skill02_Attack_Montage · 2.77s)",
      emitters: [
        { name: "打击粒子", sim: "GPU", renderers: ["Sprite"] },
        { name: "光斑", sim: "CPU", renderers: ["Sprite"] },
        { name: "雷电球爆炸", sim: "CPU", renderers: ["Sprite"] },
        { name: "冲击波_地面空气", sim: "CPU", renderers: ["Sprite"] },
        { name: "冲击波_空气", sim: "CPU", renderers: ["Mesh"] },
        { name: "地面粒子", sim: "GPU", renderers: ["Sprite"] },
        { name: "闪电", sim: "CPU", renderers: ["Sprite"] },
        { name: "地面烟雾", sim: "GPU", renderers: ["Sprite"] },
        { name: "光", sim: "CPU", renderers: ["Light"] },
        { name: "石块", sim: "GPU", renderers: ["Mesh"] },
        { name: "相机抖动", sim: "CPU", renderers: ["Component"] },
        { name: "能量折射特效", sim: "CPU", renderers: ["Mesh"] },
        { name: "粒子残留", sim: "GPU", renderers: ["Sprite"] }
      ],
      materials: [
        "冲击 / 冲击_Inst / 冲击波",
        "闪电1_Inst / 闪电2_Inst / 闪电3_Inst",
        "光斑材质_Inst / 基础粒子 / 烟雾",
        "M_FX_Rock_Base（碎石材质）"
      ],
      meshesAndOther: [
        "SM_FX_ShockWave_007 · SM_FX_Circle_001 · SM_FX_Rock_001",
        "CS_Lightning_HammerHit（CameraShake）",
        "NM_DP3ToEmissive（自定义 Niagara Module）"
      ]
    },
    {
      id: "02_stylized_water",
      index: "02",
      title: "风格化水元素 · 凝聚爆发",
      enTitle: "Stylized Water Element Burst",
      assetName: "Ns_风格化-水",
      assetPath: "/Game/文件/特效/Ns_风格化-水",
      category: "stylized",
      categoryLabel: "风格化元素",
      accent: "#38bdf8",
      tags: ["25发射器复杂系统", "风格化二次元", "事件触发水坑", "自定义User参数", "Mesh+Sprite"],
      frameCount: 18,
      heroFrame: 10,
      defaultFps: 6,
      keyframes: [
        { frame: 3, label: "水球凝聚" },
        { frame: 8, label: "水滴坠落" },
        { frame: 10, label: "浪花冲天" },
        { frame: 13, label: "漩涡波纹" },
        { frame: 16, label: "气泡消散" }
      ],
      overview: "面向二次元/卡通渲染风格的完整水系技能演武特效（共 25 个发射器，24 个启用）。经历“高空水球旋转凝聚 → 坠落水滴激起地面涟漪 → 延迟触发巨型风格化水柱浪花冲天 → 地面漩涡水坑与泡沫消散”四段式叙事节奏，并暴露 User.水花延迟 参数供 Sequencer 与蓝图灵活控时。",
      highlights: [
        "极强动静对比与造型剪影：凝聚期纤细水滴连线引导视线，爆发期通过定制水浪网格体 + 渐起水花贴片打出尖锐利落的卡通水柱剪影",
        "Niagara Event 事件联动：水滴下落触发「事件-生成水滴下落的水坑」，实现真实感与风格化兼备的落地涟漪反馈",
        "明暗层次塑造体积感：专门拆分「旋转光斑 / 旋转暗斑」「水坑暗部 / 地面光亮」「暗波纹」发射器，避免亮色水效在强光下发白发平",
        "工程化参数暴露：暴露 User.水花延迟 用户变量，并配套独立关卡序列（/Game/文件/序列/风格化-水）便于镜头编排"
      ],
      linkage: "配套 Sequencer 序列 (/Game/文件/序列/风格化-水 · 60fps) + 暴露参数 User.水花延迟",
      emitters: [
        { name: "水球网格体", sim: "CPU", renderers: ["Mesh"] },
        { name: "水球网格体背光", sim: "CPU", renderers: ["Sprite"] },
        { name: "旋转气泡", sim: "GPU", renderers: ["Sprite"] },
        { name: "旋转光斑", sim: "GPU", renderers: ["Sprite"] },
        { name: "旋转暗斑", sim: "GPU", renderers: ["Sprite"] },
        { name: "水滴", sim: "CPU", renderers: ["Sprite"] },
        { name: "水坑暗部", sim: "CPU", renderers: ["Sprite"] },
        { name: "暗波纹 / 暗波纹001", sim: "CPU", renderers: ["Mesh"] },
        { name: "水坑001", sim: "CPU", renderers: ["Sprite"] },
        { name: "水花 / 水花001", sim: "CPU", renderers: ["Mesh"] },
        { name: "渐起的水花 / 垂直", sim: "CPU", renderers: ["Sprite"] },
        { name: "地面光亮 / 地面暗亮", sim: "CPU", renderers: ["Sprite"] },
        { name: "水面气泡 ×2", sim: "GPU", renderers: ["Sprite"] },
        { name: "水花溅起的水滴 ×2", sim: "CPU", renderers: ["Sprite"] },
        { name: "事件-生成水滴下落的水坑", sim: "CPU", renderers: ["Sprite"] },
        { name: "闪光 / 亮度 / 渐起粒子", sim: "CPU", renderers: ["Sprite"] }
      ],
      materials: [
        "水球_Inst / 发光水 / 碰撞高光",
        "水波_Inst / 水波_Inst1 / 水坑波纹",
        "水坑 / 水坑1 / 小水坑 / 暗斑",
        "渐起的水花 / 渐起的小水花 / 渐起的浪花",
        "气泡 / 水滴 / 发光点 / 发光点1"
      ],
      meshesAndOther: [
        "水浪网格体 · 漏斗形2 · 圆环 · 圆盘2",
        "User Variable: User.水花延迟"
      ]
    },
    {
      id: "03_stylized_wind",
      index: "03",
      title: "风格化暗风龙卷",
      enTitle: "Stylized Arcane Tornado",
      assetName: "Ns_风格化-风",
      assetPath: "/Game/文件/特效/Ns_风格化-风",
      category: "stylized",
      categoryLabel: "风格化元素",
      accent: "#a855f7",
      tags: ["极简高效架构", "多层Mesh嵌套", "UV流动溶解", "暗紫风格化"],
      frameCount: 20,
      heroFrame: 10,
      defaultFps: 8,
      keyframes: [
        { frame: 0, label: "气流初生" },
        { frame: 2, label: "风柱成型" },
        { frame: 10, label: "高速旋涡" },
        { frame: 14, label: "内外光交织" },
        { frame: 19, label: "持续狂卷" }
      ],
      overview: "以极简高性能架构打造的大型风格化暗紫龙卷风特效。仅使用 3 个定制 Mesh 发射器嵌套组合（外层主风壳、内层高能发光核、次级扰动风带），通过多层不同速率的 UV 流动、黑紫明暗反差与边缘溶解塑造出极具压迫感的魔幻旋风体积感。",
      highlights: [
        "极致性能控制：仅 3 个 Mesh 发射器即可呈现数层交错的高速旋风体积感，Overdraw 与 Draw Call 开销极低，适合中大型实机场景常驻",
        "内外分层光影：外层黑紫高速风带做暗部轮廓与速度感，「龙卷风内部光」作为高饱和紫白核心透出，极大提升立体层次",
        "定制模型匹配 UV 走势：复用定制网格体「龙卷网格体2」，配合三套参数差异化的材质实例完成螺旋扭曲与顶部/底部平滑过渡"
      ],
      linkage: "搭配比例参照人偶 (SK_Mannequin2) 与 Sequencer 序列 (/Game/文件/序列/风格化-风 · 30fps)",
      emitters: [
        { name: "龙卷风（主风壳）", sim: "CPU", renderers: ["Mesh"] },
        { name: "龙卷风内部光（核心能量）", sim: "CPU", renderers: ["Mesh"] },
        { name: "龙卷风001（次级风带）", sim: "CPU", renderers: ["Mesh"] }
      ],
      materials: [
        "龙卷风基础_1Inst",
        "龙卷风基础_2内部光",
        "龙卷风基础_3Inst1"
      ],
      meshesAndOther: [
        "龙卷网格体2（定制螺旋风柱静态网格体）"
      ]
    },
    {
      id: "04_blackhole_explosion",
      index: "04",
      title: "黑洞吸力爆炸",
      enTitle: "Singularity Gravity Implosion & Burst",
      assetName: "Ns_吸力爆炸",
      assetPath: "/Game/文件/特效/Ns_吸力爆炸",
      category: "combat",
      categoryLabel: "角色技能 & 战斗爆发",
      accent: "#cbd5e1",
      tags: ["引力内吸", "光学折射扭曲", "星空黑洞核", "强节奏反差", "15发射器"],
      frameCount: 22,
      heroFrame: 16,
      defaultFps: 7,
      keyframes: [
        { frame: 0, label: "引力起吸" },
        { frame: 5, label: "奇点坍缩" },
        { frame: 10, label: "一瞬寂静" },
        { frame: 13, label: "黑洞展开" },
        { frame: 16, label: "星空视界" },
        { frame: 21, label: "空间复原" }
      ],
      overview: "以“引力坍缩 → 极致静默停顿 → 星空事件视界展开”为核心节奏设计的高级黑洞爆发特效（15 发射器）。前期通过高速向心粒子与「吸力汇聚折射」扭曲周围空间，经短暂停顿拉满张力后，骤然展开深邃漆黑、内嵌璀璨星点的黑洞球体与多层引力光环，最终随折射波纹缓缓消散。",
      highlights: [
        "教科书级呼吸感节奏：先“收”（向心吸力粒子 + 奇点高亮压缩）→ 顿帧留白（F8–F10 真空感）→ 骤“放”（漆黑星空视界与多层爆炸威力圆环）",
        "真实光学空间扭曲：独立配置「吸力汇聚折射」「光线折射_Inst」「爆炸圆环折射_Inst」，让棋盘格地面随黑洞边缘产生强烈的引力透镜弯曲感",
        "极致黑白反差美学：在灰暗写实环境下用纯白奇点 + 纯黑事件视界 + 微光星尘形成强视觉焦点，不靠高饱和霓虹也能瞬间抓眼"
      ],
      linkage: "独立场景 Niagara 系统（/Game/文件/特效/Ns_吸力爆炸）",
      emitters: [
        { name: "吸力粒子", sim: "GPU", renderers: ["Sprite"] },
        { name: "吸力光斑", sim: "CPU", renderers: ["Sprite"] },
        { name: "吸力汇聚折射", sim: "CPU", renderers: ["Sprite"] },
        { name: "爆炸粒子", sim: "GPU", renderers: ["Sprite"] },
        { name: "爆炸黑洞", sim: "CPU", renderers: ["Sprite"] },
        { name: "爆炸圆环 / 引力圆环", sim: "CPU", renderers: ["Sprite"] },
        { name: "爆炸威力圆环 ×4", sim: "CPU", renderers: ["Sprite"] },
        { name: "爆炸原点 / 起始原点 ×2", sim: "CPU", renderers: ["Sprite"] },
        { name: "Minimal（辅助闪烁）", sim: "CPU", renderers: ["Sprite"] }
      ],
      materials: [
        "爆炸主光环 / 爆炸原点_Inst / 爆炸圆环_Inst",
        "光线折射_Inst / 爆炸圆环折射_Inst",
        "圆形_Inst / 魔法阵波纹2_Inst_Inst"
      ],
      meshesAndOther: [
        "折射材质 + 黑洞视界动态缩放曲线组合"
      ]
    },
    {
      id: "05_blade_slash",
      index: "05",
      title: "炽金刀光斩击",
      enTitle: "Golden Crescent Blade Slash",
      assetName: "Ns_刀光",
      assetPath: "/Game/文件/特效/Ns_刀光",
      category: "combat",
      categoryLabel: "角色技能 & 战斗爆发",
      accent: "#facc15",
      tags: ["ACT打击感", "Mesh刀光", "明暗双层叠加", "色温渐变溶解", "星芒拖尾"],
      frameCount: 11,
      heroFrame: 0,
      defaultFps: 7,
      keyframes: [
        { frame: 0, label: "炽白破空" },
        { frame: 2, label: "金焰横扫" },
        { frame: 4, label: "橙红灼烧" },
        { frame: 6, label: "暗红蚀解" },
        { frame: 8, label: "星芒残火" }
      ],
      overview: "干脆凌厉的动作游戏（ACT）挥砍刀光特效（6 发射器）。基于定制半圆刀光网格体，采用“明光刃 + 暗部衬底”双层叠加方案，在极短生命周期内完成“高能炽白金 → 灼热橙红 → 深红纹理溶解”的色温演变，并伴随高速 GPU 火花与星芒残粒飞散。",
      highlights: [
        "明暗双层立体刃口：独立设置「刀光暗部」Mesh 发射器衬托高发光主刀光，即便在亮色地面或混战场景中依然轮廓清晰锐利",
        "丝滑色温衰减曲线：从挥出瞬间的高亮白金核心平滑过渡至橙红、暗红侵蚀消散，赋予劈砍极强的热能与力量感",
        "轻量高效战斗资产：仅 6 个发射器（2 Mesh + 4 GPU Sprite），兼顾帧率表现与爆发张力，可直接挂载到角色武器挥砍 AnimNotify"
      ],
      linkage: "独立战斗挥砍 Niagara 系统（/Game/文件/特效/Ns_刀光）",
      emitters: [
        { name: "Minimal（主亮面刀光）", sim: "CPU", renderers: ["Mesh"] },
        { name: "刀光暗部（暗衬托层）", sim: "CPU", renderers: ["Mesh"] },
        { name: "Minimal002（爆发火花）", sim: "GPU", renderers: ["Sprite"] },
        { name: "Minimal004（高速火星）", sim: "GPU", renderers: ["Sprite"] },
        { name: "Minimal005（星芒残粒）", sim: "GPU", renderers: ["Sprite"] },
        { name: "Minimal006（微光余烬）", sim: "GPU", renderers: ["Sprite"] }
      ],
      materials: [
        "刀光材质_Inst / 刀光材质_Inst1",
        "星星_Inst（星芒粒子材质）"
      ],
      meshesAndOther: [
        "半圆-max（定制弧形刀光网格体）"
      ]
    },
    {
      id: "06_magic_circle",
      index: "06",
      title: "神圣立体魔法阵 · 角色星光觉醒",
      enTitle: "Sacred 3D Magic Circle & Character Aura",
      assetName: "Ns_魔法阵 + Ns_玩家身上闪光",
      assetPath: "/Game/文件/特效/Ns_魔法阵 (+ Ns_玩家身上闪光)",
      category: "magic",
      categoryLabel: "魔法阵法",
      accent: "#fbbf24",
      tags: ["24发射器双系统联动", "Ribbon环绕丝带", "角色背光气场", "符文圆环", "圆柱光幕"],
      frameCount: 20,
      heroFrame: 12,
      defaultFps: 8,
      keyframes: [
        { frame: 0, label: "法阵初启" },
        { frame: 5, label: "背光绽放" },
        { frame: 10, label: "丝带缠绕" },
        { frame: 12, label: "星光全盛" },
        { frame: 17, label: "稳定循环" }
      ],
      overview: "由「Ns_魔法阵」（15 发射器）与「Ns_玩家身上闪光」（9 发射器）配套联动的角色神圣觉醒/咏唱特效（共 24 发射器）。地面多层旋转魔法符文、扩散波纹与圆柱光幕向上托举，双组螺旋 Ribbon 丝带环绕角色升腾，同时角色背部绽放出强烈的金色圣光气场、放射光线与爆开星芒，形成完整的角色中心立体光效包裹。",
      highlights: [
        "脚底法阵 + 角色躯干双系统协同：地面法阵稳住视觉重心，角色背部高能「背光 / 射线 / 三层气场 / 星星爆开」强化人物轮廓剪影，极具 RPG 抽卡/觉醒/开大仪式感",
        "双引擎渲染协同：双组「条带 + 条带-星星」组合同时挂载 Sprite 与 Ribbon 渲染器，让拖尾头部光点与流光轨迹严格同步",
        "丰富的 CPU/GPU 分层细节：8 个 GPU 发射器承载密集光斑、上升波纹、光束与星尘，16 个 CPU 发射器精准控制法阵主结构、丝带轨道与背光星芒"
      ],
      linkage: "Ns_魔法阵 + Ns_玩家身上闪光 + 场景角色人偶 (SK_Mannequin) 完整联动展示",
      emitters: [
        { name: "魔法符文（地面主阵）", sim: "CPU", renderers: ["Sprite"] },
        { name: "魔法符文001（立体圆柱符文）", sim: "CPU", renderers: ["Mesh"] },
        { name: "条带 / 条带001（双螺旋流光）", sim: "CPU", renderers: ["Sprite", "Ribbon"] },
        { name: "条带-星星 / 旋转光斑 ×4", sim: "CPU", renderers: ["Sprite"] },
        { name: "波纹 / 上升波纹 / 光束 / 星星", sim: "GPU", renderers: ["Sprite"] },
        { name: "角色背光光斑（玩家闪光）", sim: "GPU", renderers: ["Sprite"] },
        { name: "射线 / 气场 ×3（角色背光气场）", sim: "CPU", renderers: ["Sprite"] },
        { name: "星星 / 星星爆开 / 星星跟随 / 圆点", sim: "CPU", renderers: ["Sprite"] }
      ],
      materials: [
        "法阵圆环_Inst / 魔法阵光斑_Inst / 魔法阵光束_Inst / 魔法阵波纹_Inst",
        "背光_Inst / 背光2_Inst / 光色线_Inst / 星星气场_Inst / 星星气场2_Inst",
        "条带1_Inst / 星星_Inst / 圆形_Inst / 光斑_Inst"
      ],
      meshesAndOther: [
        "圆柱（立体法阵光幕网格体）",
        "魔法阵光圈旋转（自定义旋转资产）",
        "配套资产：/Game/文件/特效/Ns_玩家身上闪光"
      ]
    },
    {
      id: "07_orb_fire",
      index: "07",
      title: "元素属性球 · 烈焰",
      enTitle: "Elemental Orb — Fire",
      assetName: "Ns_属性火球",
      assetPath: "/Game/文件/特效/Ns_属性火球",
      category: "orbs",
      categoryLabel: "元素属性球系列",
      accent: "#f97316",
      tags: ["属性球系列", "多层火焰叠加", "升腾烟雾火星", "球体轮廓光环"],
      frameCount: 18,
      heroFrame: 6,
      defaultFps: 9,
      keyframes: [
        { frame: 0, label: "火核脉动" },
        { frame: 6, label: "烈焰盛放" },
        { frame: 11, label: "火星升腾" },
        { frame: 15, label: "烟焰翻涌" }
      ],
      overview: "四元素属性球系列中的烈焰火球（9 发射器）。通过炽白中心火核、多层翻涌火焰纹理、双层热浪轮廓光环、暗部基础烟雾以及持续向上飘散的热烟与火星，完整刻画出高温灼热的球形能量体。",
      highlights: [
        "清晰的球体结构语言：白热核心 → 橙红主焰 → 双层边缘光环锁定球形轮廓 → 向上逸散的烟雾与火星打破呆板感",
        "多套火焰材质实例分层驱动（火焰_Inst / 火焰2_Inst / 火焰3_Inst），错开流速与扰动频率避免循环感",
        "与水球、电球共享标准化尺度与光环框架，体现工业化系列资产的统一设计规范"
      ],
      linkage: "元素属性球系列（与水球、风格化电球、写实电球组成完整对比矩阵）",
      emitters: [
        { name: "火焰中心光", sim: "CPU", renderers: ["Sprite"] },
        { name: "火焰光", sim: "CPU", renderers: ["Sprite"] },
        { name: "基础火焰", sim: "CPU", renderers: ["Sprite"] },
        { name: "火焰光环 / 火焰光环001", sim: "CPU", renderers: ["Sprite"] },
        { name: "基础烟雾 / 烟雾上升", sim: "CPU", renderers: ["Sprite"] },
        { name: "粒子上升 / 粒子上升001", sim: "CPU", renderers: ["Sprite"] }
      ],
      materials: [
        "火焰_Inst / 火焰2_Inst / 火焰3_Inst",
        "火焰光环_Inst",
        "烟雾_Inst / 烟雾纹理_Inst"
      ],
      meshesAndOther: [
        "标准化 Sprite 分层粒子架构（9 CPU Emitters）"
      ]
    },
    {
      id: "08_orb_water",
      index: "08",
      title: "元素属性球 · 碧水",
      enTitle: "Elemental Orb — Water",
      assetName: "Ns_属性水球",
      assetPath: "/Game/文件/特效/Ns_属性水球",
      category: "orbs",
      categoryLabel: "元素属性球系列",
      accent: "#22d3ee",
      tags: ["属性球系列", "通透水雾感", "气泡水滴细节", "三层水光环"],
      frameCount: 18,
      heroFrame: 6,
      defaultFps: 9,
      keyframes: [
        { frame: 0, label: "清透水核" },
        { frame: 6, label: "气泡浮游" },
        { frame: 11, label: "水环流转" },
        { frame: 15, label: "微雾环绕" }
      ],
      overview: "四元素属性球系列中的水属性球体（10 发射器）。以清透青白色高光核心为中心，叠加三层动态水光环、柔和流动水雾以及清晰可读的游离气泡与晶莹水滴，在保持系列统一球体结构的同时准确传达出水的清润、流动与通透质感。",
      highlights: [
        "材质质感精准区分：相比火球的燥热升腾，水球通过「气泡」「水滴」高光轮廓与三层柔和「水光环」营造湿润通透的流体视觉",
        "双层基础烟雾做柔光水汽打底，提升球体内部的通透景深与柔和边界",
        "跨资产复用烟雾母材质实例，有效控制项目着色器变体数量"
      ],
      linkage: "元素属性球系列（统一规格、差异化流体动态语言）",
      emitters: [
        { name: "水球中心光", sim: "CPU", renderers: ["Sprite"] },
        { name: "水光", sim: "CPU", renderers: ["Sprite"] },
        { name: "基础水泡粒子", sim: "CPU", renderers: ["Sprite"] },
        { name: "水光环 / 001 / 002", sim: "CPU", renderers: ["Sprite"] },
        { name: "气泡", sim: "CPU", renderers: ["Sprite"] },
        { name: "水滴", sim: "CPU", renderers: ["Sprite"] },
        { name: "基础烟雾 / 基础烟雾001", sim: "CPU", renderers: ["Sprite"] }
      ],
      materials: [
        "气泡 / 气泡_Inst / 水滴",
        "水环_Inst1",
        "烟雾_Inst（水球/通用雾效实例）"
      ],
      meshesAndOther: [
        "10 层 Sprite 流体混合架构"
      ]
    },
    {
      id: "09_orb_electric_stylized",
      index: "09",
      title: "元素属性球 · 风格化雷电",
      enTitle: "Elemental Orb — Stylized Lightning",
      assetName: "Ns_属性电球",
      assetPath: "/Game/文件/特效/Ns_属性电球",
      category: "orbs",
      categoryLabel: "元素属性球系列",
      accent: "#3b82f6",
      tags: ["属性球系列", "风格化电弧", "黑色反差粒子", "高爆发闪动"],
      frameCount: 18,
      heroFrame: 2,
      defaultFps: 9,
      keyframes: [
        { frame: 2, label: "锋利电弧" },
        { frame: 4, label: "交叉放电" },
        { frame: 6, label: "电环跃动" },
        { frame: 11, label: "核爆闪光" }
      ],
      overview: "风格化渲染取向的雷电属性球（11 发射器）。强调干净利落的块面感与高频跳动节奏：三组错峰闪动的风格化闪电电弧围绕刺眼核心跃动，配合双层电光环、背光散射以及「黑色粒子发散」暗部点缀，让高能蓝电呈现出鲜明的二次元动漫张力。",
      highlights: [
        "黑粒子反向压暗技巧：在纯蓝白高亮电弧中刻意加入「黑色粒子发散」，大幅提升电流边缘的对比度与漫画打击感",
        "三组独立电弧发射器（基础闪电 / 001 / 002）错开生命周期与随机旋转，形成不可预测的高频脉冲放电节奏",
        "与同系列写实版电球形成鲜明艺术风格对照，展示跨美术风格的适应能力"
      ],
      linkage: "元素属性球系列 · 与「写实风格电球」构成同题材双风格对比案例",
      emitters: [
        { name: "闪电中心光 / 闪电光", sim: "CPU", renderers: ["Sprite"] },
        { name: "基础闪电 / 001 / 002", sim: "CPU", renderers: ["Sprite"] },
        { name: "闪电光环 / 闪电光环001", sim: "CPU", renderers: ["Sprite"] },
        { name: "火焰光环001（复用外环）", sim: "CPU", renderers: ["Sprite"] },
        { name: "基础烟雾", sim: "CPU", renderers: ["Sprite"] },
        { name: "粒子发散 / 黑色粒子发散", sim: "CPU", renderers: ["Sprite"] }
      ],
      materials: [
        "闪电_Inst / 闪电光环_Inst / 闪电光环_Inst1",
        "闪电背光_Inst / 闪电背光线_Inst",
        "闪电颗粒纹理_Inst1 / 烟雾_Inst"
      ],
      meshesAndOther: [
        "11 层风格化高频脉冲 Sprite 架构"
      ]
    },
    {
      id: "10_orb_electric_realistic",
      index: "10",
      title: "元素属性球 · 写实等离子电球",
      enTitle: "Elemental Orb — Realistic Plasma",
      assetName: "Ns_属性电球_真实风格",
      assetPath: "/Game/文件/特效/Ns_属性电球_真实风格",
      category: "orbs",
      categoryLabel: "元素属性球系列",
      accent: "#0ea5e9",
      tags: ["属性球系列", "写实物理感", "序列帧电弧", "Mesh气场护罩", "13发射器"],
      frameCount: 18,
      heroFrame: 4,
      defaultFps: 9,
      keyframes: [
        { frame: 0, label: "电浆球壳" },
        { frame: 4, label: "细密分叉" },
        { frame: 8, label: "高频脉动" },
        { frame: 15, label: "气场护罩" }
      ],
      overview: "同一电球题材的写实风格进阶迭代版本（13 发射器）。在风格化版本基础上引入真实高频序列帧电弧（闪电序列）、噪波扰动、三层精细电晕圆环以及独立的「气场」Mesh 渲染器，营造出类似高压特斯拉线圈与科幻等离子能量场的真实物理质感。",
      highlights: [
        "同题材跨风格对比力作：与 09 号风格化电球并排对比，直观展现从“块面手绘感”到“精细写实高频电浆感”的视觉转译能力",
        "引入「气场」Mesh 发射器：为球体包裹一层具有 Fresnel/噪波边缘的真实能量罩，显著增强 3D 体积感与边界细节",
        "细密序列帧闪电 + 多层圆环叠加：共 9 个专属与复用材质实例协同，构建出由内而外逐层衰减的真实高压电晕层次"
      ],
      linkage: "元素属性球系列 · 与 09 号风格化电球形成直接风格对比",
      emitters: [
        { name: "基础闪电中心 / 闪电中心光", sim: "CPU", renderers: ["Sprite"] },
        { name: "闪电光 / 闪电光001", sim: "CPU", renderers: ["Sprite"] },
        { name: "基础闪电 / 基础闪电001", sim: "CPU", renderers: ["Sprite"] },
        { name: "闪电光环 / 001 / 002", sim: "CPU", renderers: ["Sprite"] },
        { name: "火焰光环001（复用外环）", sim: "CPU", renderers: ["Sprite"] },
        { name: "气场（3D能量球壳）", sim: "CPU", renderers: ["Mesh"] },
        { name: "基础烟雾 / 粒子发散", sim: "CPU", renderers: ["Sprite"] }
      ],
      materials: [
        "闪电球-真实/闪电_Inst / 闪电序列 / 噪波 / 背景光斑",
        "闪电球-真实/闪电圆环_Inst1 / 闪电圆环_Inst2",
        "闪电背光_Inst / 闪电背光线_Inst / 烟雾_Inst"
      ],
      meshesAndOther: [
        "12 Sprite + 1 Mesh（气场护罩）混合写实架构"
      ]
    }
  ],
  substanceTextures: [
    {
      id: "sd_01_star_flare",
      index: "SD-01",
      graphName: "Substance_graph",
      title: "程序化星芒与高光闪光生成器",
      enTitle: "Procedural Star Flare & Glint Generator",
      resolution: "2048 × 2048 · 16bpc Grayscale",
      image: "assets/sd_textures/sd_01_star_flare.png",
      exposedParams: ["光束 (整数)", "中心扭曲 (浮点)"],
      usage: "用于打击闪光、魔法阵星芒、属性球核心高光与刀光残粒",
      desc: "在 Substance 3D Designer 中从零搭建的程序化星芒/高光核心节点图，输出 16-bit 灰度图避免渐变断层，并打包为 .sbsar 资产暴露「光束数量」与「中心扭曲」参数，可在 UE5 或 Substance 中一键迭代多种星芒变体。"
    },
    {
      id: "sd_02_energy_wave",
      index: "SD-02",
      graphName: "Substance_graph_1",
      title: "程序化多层能量波 / 等离子电弧贴图",
      enTitle: "Procedural Multi-Strand Plasma & Energy Wave",
      resolution: "2048 × 2048 · 16bpc Grayscale",
      image: "assets/sd_textures/sd_02_energy_wave.png",
      exposedParams: ["线条移动 (浮点)"],
      usage: "用于刀光流动、电球表面电弧、能量环与 UV 滚动 Shader 贴图",
      desc: "由三条独立频率的波形与扭曲分支并行混合而成，呈现出主光带与细碎支流交织的高能电流质感；通过暴露「线条移动」浮点参数，支持无缝偏移生成多组不重复的特效流动纹理。"
    },
    {
      id: "sd_03_lightning_bolt",
      index: "SD-03",
      graphName: "Substance_graph_2",
      title: "程序化纵向分叉闪电条带生成器",
      enTitle: "Procedural Vertical Branching Lightning Strip",
      resolution: "512 × 2048 · 16bpc Grayscale (1:4)",
      image: "assets/sd_textures/sd_03_lightning_bolt.png",
      exposedParams: ["移动 (浮点)"],
      usage: "用于天降雷柱、Ribbon 拖尾、闪电链与电击束流特效",
      desc: "针对条带/雷柱特效专门设计的 1:4 窄长比例（512×2048）程序化闪电节点图，集成四路分叉支流与双通道输出（output / output_1），兼顾高清晰度与显存利用率，并打包为可复用 .sbsar 资产。"
    }
  ]
};
