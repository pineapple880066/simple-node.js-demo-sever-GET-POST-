const http = require('http'); // 引入http模块
const url = require('url'); // 请求路径模块
const qs = require('querystring'); // 请求参数模块
const sever = http.createServer((req, res) => {
    // get请求，// http://localhost:3000/getinfo
    const { pathname, query } = url.parse(req.url, true); // query为未解析的查询字符串 比如   ?name=pineapple&age=18
    if (req.method === 'GET' && pathname === '/getinfo') { // 处理get请求，并且path 为 /getinfo
        
        console.log(query); // 输出未解析的查询字符串
        console.log(qs.parse(query)); // 输出解析后的查询字符串对象
        
        res.setHeader('Content-Type', 'text/plain; charset=utf-8'); // 中文乱码处理
        res.end('响应了GET请求');   
    }
    // post请求,// http://localhost:3000/postinfo
    else if (req.method === 'POST' && pathname === '/postinfo') { // 处理post请求，并且path 为 /postinfo
        let data = '';
        req.on('data', temp => {
            data += temp; // 拼接数据
        })

        req.on('end', () => {
            console.log(qs.parse(data)); // 解析数据
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.end('响应了POST请求'); // 响应POST请求
        })
        
    }
    else {
        res.statusCode = 404;
        res.end('Not Found');
    }
});

sever.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});