# UE5 实时游戏特效作品集（Real-Time VFX Portfolio）

本作品集直接采自 Unreal Engine 5 工程 **`FourArcanePowers`**（关卡 `/Game/Map/Map/DefaultMap`），共收录 **10 套独立展示的自制 Niagara 实时特效**（含角色动作联动技能、风格化元素、战斗爆发、立体魔法阵与四元素属性球系列）。

![四元素属性球对比横幅](assets/00_orbs_group/hero.png)

## 快速打开与面试演示方式
1. **交互式网页作品集（最推荐面试投屏）**：直接双击打开 [`index.html`](index.html)（无需安装服务器，离线可用）：
   - 支持**分类筛选**与**实时动态循环预览**；
   - 点击任意作品卡片进入**逐帧拆解检视器**：支持 `0.25× / 0.5× / 1.0× / 1.5×` 变速播放、时间轴拖拽、`← / →` 逐帧步进（方便面试官细看起手、爆发帧与消散曲线）以及 1360×765 无损爆发定格原图切换；
   - 点击右上角 **「▶ 影院轮播 Showreel」** 可一键进入全屏连续轮播模式，适合腾讯会议/飞书面试直接共享屏幕展示；
   - 点击 **「导出 PDF / 打印」** 可直接保存为排版整洁的简历附件 PDF。
2. **独立素材分发（适合上传 ArtStation / 站酷 / 简历 PPT / 微信直发）**：
   - 每个特效在 `assets/<编号_名称>/` 下均已独立整理：
     - `hero.png`：1360×765 无图标纯净高清爆发定格图
     - `preview.png`：640×360 真彩色 24-bit 无损渐变循环动图（APNG，无 GIF 色带断层）
     - `frames/`：完整 960×540 序列帧
     - `breakdown.md`：独立技术拆解文档

## 收录作品总览（10 套）

| 编号 | 作品名称 | UE5 资产名 | 分类 | 核心发射器 | 文件位置 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | **雷电重击 · 角色技能联动** | `Ns_雷电` | 角色技能 & 战斗爆发 | 13 组 | [目录](assets/01_lightning_slam/) · [技术拆解](assets/01_lightning_slam/breakdown.md) |
| 02 | **风格化水元素 · 凝聚爆发** | `Ns_风格化-水` | 风格化元素 | 16 组 | [目录](assets/02_stylized_water/) · [技术拆解](assets/02_stylized_water/breakdown.md) |
| 03 | **风格化暗风龙卷** | `Ns_风格化-风` | 风格化元素 | 3 组 | [目录](assets/03_stylized_wind/) · [技术拆解](assets/03_stylized_wind/breakdown.md) |
| 04 | **黑洞吸力爆炸** | `Ns_吸力爆炸` | 角色技能 & 战斗爆发 | 9 组 | [目录](assets/04_blackhole_explosion/) · [技术拆解](assets/04_blackhole_explosion/breakdown.md) |
| 05 | **炽金刀光斩击** | `Ns_刀光` | 角色技能 & 战斗爆发 | 6 组 | [目录](assets/05_blade_slash/) · [技术拆解](assets/05_blade_slash/breakdown.md) |
| 06 | **神圣立体魔法阵 · 角色星光觉醒** | `Ns_魔法阵 + Ns_玩家身上闪光` | 魔法阵法 | 8 组 | [目录](assets/06_magic_circle/) · [技术拆解](assets/06_magic_circle/breakdown.md) |
| 07 | **元素属性球 · 烈焰** | `Ns_属性火球` | 元素属性球系列 | 6 组 | [目录](assets/07_orb_fire/) · [技术拆解](assets/07_orb_fire/breakdown.md) |
| 08 | **元素属性球 · 碧水** | `Ns_属性水球` | 元素属性球系列 | 7 组 | [目录](assets/08_orb_water/) · [技术拆解](assets/08_orb_water/breakdown.md) |
| 09 | **元素属性球 · 风格化雷电** | `Ns_属性电球` | 元素属性球系列 | 6 组 | [目录](assets/09_orb_electric_stylized/) · [技术拆解](assets/09_orb_electric_stylized/breakdown.md) |
| 10 | **元素属性球 · 写实等离子电球** | `Ns_属性电球_真实风格` | 元素属性球系列 | 7 组 | [目录](assets/10_orb_electric_realistic/) · [技术拆解](assets/10_orb_electric_realistic/breakdown.md) |

## 程序化特效贴图资产制作（Adobe Substance 3D Designer）

| 编号 | 节点图名称 | 输出规格 | 暴露参数（`.sbsar`） | 截图文件 |
| :--- | :--- | :--- | :--- | :--- |
| **SD-01** | **程序化星芒与高光闪光生成器**（`Substance_graph`） | 2048 × 2048 · 16bpc | `光束 (整数)`、`中心扭曲 (浮点)` | [sd_01_star_flare.png](assets/sd_textures/sd_01_star_flare.png) |
| **SD-02** | **程序化多层能量波 / 等离子电弧贴图**（`Substance_graph_1`） | 2048 × 2048 · 16bpc | `线条移动 (浮点)` | [sd_02_energy_wave.png](assets/sd_textures/sd_02_energy_wave.png) |
| **SD-03** | **程序化纵向分叉闪电条带生成器**（`Substance_graph_2`） | 512 × 2048 · 16bpc (1:4) | `移动 (浮点)` | [sd_03_lightning_bolt.png](assets/sd_textures/sd_03_lightning_bolt.png) |
