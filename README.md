# NodeJS Demo Server

一个用于学习原生 Node.js HTTP 模块的简单示例服务器，展示 GET/POST 请求处理、查询字符串解析和表单数据解析的基础用法。

# 来源依然是bilibili up主 吴悠讲编程
视频BV号  BV1Bp4y1P73Y

## 文件
- `index.js`：示例服务器主文件，包含简单路由 `/getinfo`（GET）和 `/postinfo`（POST）。

## 知识点总结
- 原生 `http` 模块：使用 `http.createServer()` 创建服务器并监听端口。
- 路由与方法判断：通过 `req.method` 与解析后的路径 `pathname` 做简单路由分发。
- 查询字符串解析（GET）：
  - 使用 `url.parse(req.url, true)` 可以直接将查询解析为对象（`query`）。
  - 亦可使用 `querystring.parse('a=1&b=2')` 解析字符串为对象。
- 请求体解析（POST）：
  - 对于 `application/x-www-form-urlencoded`，可以在 `data`/`end` 事件中拼接 body 字符串，然后用 `querystring.parse(body)` 解析。
  - 对于 JSON，需用 `JSON.parse(body)`（并做好错误处理）；通常应检测 `Content-Type`。
- 控制台调试：使用 `console.log()` 检查接收到的 `query` 或解析后的对象。

## 如何运行
先确保已安装 Node.js（建议用 `nvm` 管理版本以避免权限问题）。

在项目目录下运行：

```bash
node index.js
# 或（开发时热重载）
npx nodemon index.js
```

服务器会在 `http://localhost:3000` 监听。

## 示例请求
- GET（查询参数在 URL 中）：

```bash
curl "http://localhost:3000/getinfo?name=pineapple&age=18"
```

服务器端示例收到的 `query`：
```
{ name: 'pineapple', age: '18' }
```

- POST（表单，application/x-www-form-urlencoded）：

```bash
curl -X POST -d "name=pineapple&age=18" http://localhost:3000/postinfo
```

在服务器端，会把接收到的 body 用 `querystring.parse` 解析为对象。

如果使用 JSON：

```bash
curl -X POST -H "Content-Type: application/json" -d '{"name":"pineapple"}' http://localhost:3000/postinfo
```

注意：若发送 JSON，需要在服务器端用 `JSON.parse` 解析并捕获异常。

## 安全与最佳实践提示
- 不要在 URL 查询中传输敏感信息（密码、token、支付信息等），因为查询会出现在地址栏、历史记录和日志中。敏感数据应通过请求体（POST）并在 HTTPS 下传输，或使用安全的 `Authorization` 头、HTTP-only cookie 等认证机制。
- 对输入做校验与消毒，避免注入类风险；不要在日志中打印敏感字段。
- 对于真实项目，推荐使用成熟框架（如 Express）和中间件（body-parser、helmet、cors、express-rate-limit 等）。

## 可改进项（建议）
- 支持 JSON body 解析并根据 `Content-Type` 自动处理。
- 增加更完善的路由与错误处理（或引入 Express）。
- 加入日志（winston 或 pino）、配置文件、单元测试与 ESLint/Prettier。

## 许可证
MIT
