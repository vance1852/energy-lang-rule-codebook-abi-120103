# 调节标签真值语言的编码约定与兼容发布

fixtures/program.txt 保存示例源稿。fixtures/records.json 保存与之对应的合成目标能力和交换记录。

## 交换约定

固定端只沿响应表设定顺序查询，索引从零。maxNodes 计非叶探测节点，同一子表可共享。known 缺字段就是未知，保留所有合法填充。旧 code=1 解释为 firm，涵盖 stable 与 islanded；带表版的 sideband 允许兼容端收细分码，旧端不读。旧订阅截止和真实退出需同时成立才能回收保留码。

## 读取资料

fixtures/wire.json 含两次 TCP 连接的分片，十六进制内容拼接后为 UTF-8 的换行分隔 JSON。测试只用回环地址重新传送字节。channel 标明记录种类，session 是来源局部键，record 为原记录。分片边界没有消息含义。

使用 Node.js 24.22.2 和标准库。运行 node --test 核对输入及回环通信，运行 node input.mjs 查看输入摘要。读取入口也接受同结构资料目录。manifest.json 保存源稿和记录原件的 SHA-256。
