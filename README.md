# teach me

让 Agent 把零散、抽象的知识，整理成能够顺着理解的知识图。

核心顺序是：**我们要解决什么问题 → 难在哪里 → 为什么需要这些概念 → 不同情况怎么处理 → 最终得到什么。**

它先检查知识关系，再选择流程图、树形图或括号图。特殊情况放进一般情况，通用方法独立标示，不把术语和公式堆成一张目录。非求解型主题也可以围绕现象解释、概念区分或整体组成展开。

## 示例

[下载并打开完整 HTML 示例](examples/acceleration-map.html)。示例是“一维运动：从加速度求位置”，含完整公式和嵌入字体，可离线阅读。GitHub 文件预览显示的是源码，需要下载到本地用浏览器打开。

![一维运动知识图预览](examples/preview.png)

## 在 Agent 中使用

技能位于 [`problem-first-knowledge-map/`](problem-first-knowledge-map/)，入口是 [`SKILL.md`](problem-first-knowledge-map/SKILL.md)。

在 Codex 中，将这个文件夹放入用户技能目录 `~/.codex/skills/`。其他支持 `SKILL.md` 的 Agent 可按其技能目录约定安装。

调用示例：

> 使用 $problem-first-knowledge-map，把“拉普拉斯变换”按问题、困难、分类、方法和结果整理成清晰的 HTML 知识图。使用白底黑字，公式用 LaTeX 排版。

也可以提供讲义、课堂笔记或已有解释，让 Agent 先核对材料，再组织知识。

## 整章覆盖要求

梳理整章时，先清点约定范围内的全部知识点，再逐一接入主线或相连的分区图。每一点都须解释其作用、适用情况、关键关系或操作，以及与其他知识点的联系。

对章首与章末、主线与支线采用相同的解释标准，不因顺序、图幅或篇幅限制简化或遗漏。内容多时扩展图幅或分区呈现；交付前逐项核对，不能以“提到了名称”代替真正覆盖。平等不等于字数相同，但整章知识必须讲到位并串起来。

## 输出特点

- 白底黑字、细黑框、明确的箭头和分支条件。
- 解释概念与方法各自解决什么问题，保留必要的中间步骤。
- LaTeX 公式在生成时排版，字体嵌入单个 HTML。
- 区分包含关系、先后步骤、替代路线和独立判断维度。
- 交付前检查公式、连线、溢出和实际浏览器显示。

## 生成工具

阅读 skill 不依赖 Node.js；使用随附的公式生成器时需要本机有 Node.js。KaTeX 和字体已随技能提供，无需 npm 安装或联网加载。

在仓库根目录执行：

```sh
node problem-first-knowledge-map/scripts/build_html.cjs --self-test
node problem-first-knowledge-map/scripts/build_html.cjs problem-first-knowledge-map/assets/map-shell.html output/example.html
```

`map-shell.html` 是一个完整的教学示例。面向新主题时，Agent 应重写节点、条件、公式和布局，再用生成器构建最终文件，不能只替换标题。

公式占位格式与连线数据说明见 `SKILL.md` 和模板内注释。生成器只处理排版与资源嵌入，不替代事实核查、推导检查或浏览器视觉检查。

## 已完成验证

- skill 格式校验通过。
- 生成器自检覆盖公式渲染、矩阵转义、错误时保留原输出及无公式输出。
- 非矩阵示例已在浏览器中检查：13 处公式、6 条连线，无未渲染公式或节点溢出。
- 示例未请求外部网络资源；窄屏下页面不整体溢出，宽图在自身容器内滚动。

## 第三方资源

随附 KaTeX 0.16.22，许可证保留在 [`assets/katex/LICENSE`](problem-first-knowledge-map/assets/katex/LICENSE)。生成的数学排版 HTML 也包含该许可说明。
