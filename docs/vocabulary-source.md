# 词库来源与收录范围

- 来源：https://github.com/skywind3000/ECDICT，提交 `39cfb9672c0906b63569e0453c2e6abfb9ab182a`，文件 `ecdict.csv`。
- CSV SHA-256：`d1ecbdf9ee2b920afb6f430ca6b6bb9f559588cf0dff86e04bd255f9390843cc`。
- 收录该固定版本 `ky`（考研）及 `gk`（基础）标签的全部并集 **6222词**；其中考研标签4801词、仅基础标签1421词。没有用重复词凑5500个条目。
- 保留原180精选词、稳定ID及原创例句；其中20词不在上述并集中，作为精选补充。应用合计6242个不重复词。
- 中文释义、音标与词形变化来自ECDICT（MIT），原文许可见 `extension/ECDICT-LICENSE.txt`。词性从源释义中的标记显示，空音标不伪造。
- 这是完整收录所选开源范围的考研备考词库，**不是经逐项核对的某年度官方5500词表**。词形、收录口径与年度增删应结合目标年份正式大纲核对。
- 新增词汇不冒用原创例句；只有原180精选保留自编例句。词义按源词库保留，学习时结合语境核对。
- 词库随包离线分发；压缩内容只解码JSON，不执行动态代码，不调用在线词典。

## 可复现生成

单独获取上述固定CSV和LICENSE，准备包含repository/commit/sha256的来源JSON，然后运行：

```sh
python scripts/build-vocabulary.py --csv PATH_TO_ECDICT_CSV --license PATH_TO_LICENSE --source-meta PATH_TO_SOURCE_JSON
npm run build
```

普通构建直接使用已提交的压缩词库，不下载远端资料。升级词库时须审查来源、去重、稳定ID及紧凑记录版本。
