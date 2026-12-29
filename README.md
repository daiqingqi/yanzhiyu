# 颜之语 · 艺术品定制

[打开品牌网站](https://daiqingqi.github.io/yanzhiyu/)

纯静态单页网站，GitHub Pages 从 `main` 分支根目录发布。运行时不依赖第三方脚本、远程字体或数据库。

## 本地查看

在仓库目录运行 `python -m http.server 8080 --bind 127.0.0.1`，访问 [本地预览](http://127.0.0.1:8080/)。

## 日常维护

- 在 `site.js` 顶部修改微信号 `wechat`，并同步更新 `index.html` 末尾的无脚本提示。
- 在 `site.js` 的 `works` 中维护作品名、题材、替代文字和配画故事。作品按花卉、人物、动物、风物筛选。定制类别在咨询时另选。
- 14 件作品的原图保存在 `assets/works/作品ID.jpeg`。作品详情和放大视图保留完整画幅。《叼住黄昏》在列表和收藏中也完整显示。使用 [作品直达链接](https://daiqingqi.github.io/yanzhiyu/?work=sunset-ring#works) 时，将 `work` 参数改为对应作品 ID 即可。
- 在 `featured` 中维护四件轮播作品。调整首幅作品时，同步更新 `index.html` 中的首图、题名、作品 ID 和分享预览。作品集末尾的“未完待续”由模板生成，无需为它添加图片或作品记录。
- 标题字体为 Noto Serif SC 的本站用字子集，附 [SIL 开放字体许可证](assets/OFL.txt)。新增文字可使用系统宋体回退。
- 收藏存于浏览器本地。咨询表单只生成可复制的文字，访客需通过微信发出需求。请勿把客户资料、私密照片或访问凭据提交到公开仓库。
