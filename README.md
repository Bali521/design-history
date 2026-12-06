# 设计史 · Design History

**首个专题：把未来做成可参观的空间。** 以 1939–1940 年纽约世界博览会的 Democracity、Futurama 与芬兰馆，比较主办方、企业和参展国如何借展陈呈现不同的未来或现代性。

27 个知识元 · 31 条关系 · 8 项来源。每个知识元和关系都有出处定位，并把档案线索、事实与研究解释分开。

![三种展项比较图](figures/01-comparison.svg)

- [建设报告](docs/建设报告.md) · [知识元与关系标准](docs/schema.md)
- [知识元 CSV](data/units.csv) · [关系 CSV](data/relations.csv) · [来源 CSV](data/sources.csv) · [完整 JSON](data/knowledge.json)
- [证据链图](figures/02-evidence.svg)

## 使用与更新

下载仓库并解压，双击 `index.html` 即可检索，无需联网、安装依赖或启动服务器（打开外部出处需联网）。搜索“97.1943”可找芬兰馆灯具；搜索“微缩人像”，可沿一跳图查到奥里克与 Futurama 的不同层级关系。

扩展主题时编辑 `data/*.psv`，使用 Python 3.9 或更新版本：

```sh
python3 build.py --check
python3 build.py
python3 -m unittest discover -s tests
```

阅读覆盖：36 章全文及第 23 章可读页；第二卷印刷页 132–133 未补读。库未发布书籍扫描、馆藏原图或课程原始文件。第三方材料及链接的权利由原权利方保留；课程提交前需由学生复核证据。此仓库是知识库和建库报告，不是课程论文。
