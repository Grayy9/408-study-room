# 考研学习室 Implementation Plan

> **For agentic workers:** Use executing-plans for shared application changes; independent curriculum data tasks follow dispatching-parallel-agents. Steps use checkboxes.

**Goal:** 扩展为四科可离线使用的复习工具，兼容408历史进度。

**Architecture:** 原408数据先加载，三科数据模块追加，由curriculum.js统一课程关系与题库。共用界面增加course范围；study-core.js处理ID备份合并和数学计算。

**Tech Stack:** 原生JS/CSS、Node内置测试、Playwright已有测试环境、MV3。

**Spec:** docs/superpowers/specs/2026-11-29-kaoyan-study-room-design.md

## Global Constraints
- 零运行依赖、零联网请求、零网站权限，维持现有私有仓库。
- 旧292个408条目顺序和ID保持不变。
- 原创解释和练习；不夸大词汇全量及年度内容覆盖。
- 新文件按职责拆分；既有实验算法和非相关功能不重写。

## Review Focus
- 旧292条备份迁移后收藏和笔记仍落到原知识点。
- 非法ID、无效多选答案、NaN/Infinity与超过范围的参数必须拒绝。
- 切换course后不能泄漏另一个course的筛选、复习队列和题目。
- 单词和题目内容必须转义，导入JSON不能注入界面或对象原型。
- 离线构建和MV3必须使用相同完整数据与专项训练资源。

### Task 1: 内容及课程结构
- [x] 测试curriculum模块包含四个course、分支归属、每科主干覆盖、ID唯一和原292条不变。
- [x] 分别添加math-data.js、english-data.js、politics-data.js，导出{subjects,chapters,points,questions, ...drills}。
- [x] curriculum.js追加模块，生成课程元数据，保留原ID。
- [x] 运行内容完整性与题卡关联测试。

### Task 2: 数学及状态核心
- [x] 先测试切线/积分/正态计算、非法输入、集合判分、旧备份迁移与新ID备份合并。
- [x] study-core.js实现tangent(kind,x)、integrate(kind,a,b,steps)、normalProbability(z)、grade(answer,selected)、decodeBackup和mergeProgress。
- [x] 全部新旧Node测试通过。

### Task 3: 课程交互及专项
- [x] app.js增加course筛选、首页四科入口、复习练习隔离和多选判分。
- [x] 新增practice.js负责英语/政治专项训练界面及事件；保持原界面和转义规则。
- [x] 扩展数学实验界面，保留原六实验。
- [x] 浏览器验证四科切换、复习、单多选、专项、记录保存和旧备份导入。

### Task 4: 发布与验证
- [x] 扩展构建数据检查，生成新命名离线版并保留旧文件名兼容。
- [x] 更新扩展名称版本、说明、README，打包ZIP。
- [x] Node测试、真实浏览器四科及320/375/桌面/深色、MV3加载验证。
- [x] 审查差异与发布范围，提交并推送现有私有仓库，核对远端文件。
