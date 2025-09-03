import * as fs from 'fs'
import * as path from 'path'
import * as express from 'express'
import * as esbuild from 'esbuild'

import * as http from 'node:http'
import {http2SecurityServer} from 'node:http2'


const app = express()
const port = 3000
const dir_path = path.resolve(__dirname, '../../web')

app.get('/', (req, res) => {
  res.sendFile(path.join(dir_path, 'index.html'))
})
app.get('/*.js', (req, res) => {
  console.log(path.join(dir_path, req.path))
  const file = fs.readFileSync(path.join(dir_path, req.path), 'utf-8')
  res.type('.js')
  res.end(file)
  // res.sendFile(path.join(dir_path, req.path))
})
app.get('/*.ts', (req, res) => {
  console.log(path.join(dir_path, req.path))
  const file = fs.readFileSync(path.join(dir_path, req.path), 'utf-8')
  esbuild.transform(file, {
      loader: 'ts',
      format: 'esm',
      target: 'es6',
    }).then(({ code }) => {
    res.type('.js')
    res.end(code)
  }).catch((err) => {
    console.log(err)
  })
app.get('/*.css', (req, res) => {
  console.log(path.join(dir_path, req.path))
  const file = fs.readFileSync(path.join(dir_path, req.path), 'utf-8')
  res.type('.css')
  res.end(file)
})

  // res.type('.ts')
  // res.end(file)
})


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})


export interface ViteDevServer{

}

