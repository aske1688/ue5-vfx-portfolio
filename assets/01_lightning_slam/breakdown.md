# 01 · 雷电重击 · 角色技能联动

> **Thunder Hammer Slam (Character Montage Sync)**  
> UE5 资产路径：`/Game/文件/特效/Ns_雷电` · 分类：角色技能 & 战斗爆发  
> 联动上下文：角色蓝图 (角色蓝图) + 战锤静态网格体 (SM_FX_Hammer_A) + 技能蒙太奇 (AN_FX_Skill02_Attack_Montage · 2.77s)

![高清爆发定格](hero.png)

*动态循环预览文件：`preview.png`（640×360 真彩色 24-bit APNG，支持浏览器与看图工具直接循环播放）；逐帧序列位于 `frames/`（共 18 帧 960×540）。*

## 效果概述
与角色战锤技能蒙太奇（AN_FX_Skill02_Attack_Montage）深度绑定的完整战斗技能特效。角色携锤跃起下砸瞬间通过 NiagaraAnimNotify 触发爆发：天降主雷柱、地面冰蓝冲击波环、空气折射球、动态点光源照亮地面、GPU 物理碎石与翻涌烟尘同步联动，并挂载专属 CameraShake 增强打击反馈。

## 美术设计与技术亮点
- 动作与帧节奏精准卡点：起跳留白蓄势 → 砸地 1 帧强白闪与天降雷柱 → 环状冲击波外扩与残余电弧，层次清晰
- 多渲染器协同架构：综合运用 Sprite、Mesh（空气冲击波/折射球/碎石）、Light（实时动态照亮地面）与 Component Renderer（触发 CS_Lightning_HammerHit 镜头震动）
- CPU/GPU 合理分层：高密度打击粒子、地面粒子、烟雾、碎石与残留电火花放入 GPUComputeSim，核心电弧与镜头控制走 CPUSim 保证精确时序
- 自定义 Niagara 模块 NM_DP3ToEmissive 驱动动态自发光强度，兼顾 HDR Bloom 爆发张力与衰减过渡

## Niagara 发射器架构
| 发射器名称 | 模拟目标 | 渲染器类型 |
| :--- | :--- | :--- |
| 打击粒子 | `GPU` | Sprite |
| 光斑 | `CPU` | Sprite |
| 雷电球爆炸 | `CPU` | Sprite |
| 冲击波_地面空气 | `CPU` | Sprite |
| 冲击波_空气 | `CPU` | Mesh |
| 地面粒子 | `GPU` | Sprite |
| 闪电 | `CPU` | Sprite |
| 地面烟雾 | `GPU` | Sprite |
| 光 | `CPU` | Light |
| 石块 | `GPU` | Mesh |
| 相机抖动 | `CPU` | Component |
| 能量折射特效 | `CPU` | Mesh |
| 粒子残留 | `GPU` | Sprite |

## 材质实例与关联资产
- **材质实例**：
  - `冲击 / 冲击_Inst / 冲击波`
  - `闪电1_Inst / 闪电2_Inst / 闪电3_Inst`
  - `光斑材质_Inst / 基础粒子 / 烟雾`
  - `M_FX_Rock_Base（碎石材质）`
- **网格体 / 模块 / 扩展组件**：
  - `SM_FX_ShockWave_007 · SM_FX_Circle_001 · SM_FX_Rock_001`
  - `CS_Lightning_HammerHit（CameraShake）`
  - `NM_DP3ToEmissive（自定义 Niagara Module）`
