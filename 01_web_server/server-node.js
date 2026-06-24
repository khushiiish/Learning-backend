const http=require('http')
const hostname='127.0.0.1'
const port=3000
const server=http.createServer((req,res)=>{
 if(req.url==='/'){
    res.statusCoded=200
    res.setHeader('Content-Type','text/plain')
    res.end("Hello ice tea")
 }else if(req.url==='/ice-tea'){
    res.statusCoded=200
    res.setHeader('Content-Type','text/plain')
    res.end("Thanks for ordering,its really hot")
 }
else{
     res.statusCoded=404
    res.setHeader('Content-Type','text/plain')
    res.end("404 not found")
}
})

server.listen(port,hostname,()=>{
    console.log(`Server running at http://${hostname}:${port}`)
})