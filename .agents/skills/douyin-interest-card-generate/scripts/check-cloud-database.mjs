import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const appRoot = process.argv[2]
if (!appRoot) {
  console.error('用法：node check-cloud-database.mjs <APP_ROOT>')
  process.exit(1)
}

const root = resolve(appRoot)
const configRoot = join(root, 'cloud-database')
if (!existsSync(root)) {
  console.error(`项目目录不存在：${root}`)
  process.exit(1)
}
if (!existsSync(configRoot)) {
  console.log('未发现 cloud-database/，跳过声明预检。')
  process.exit(0)
}

const errors = []
const fail = (location, message) => errors.push(`${location}: ${message}`)
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const hasName = value => typeof value === 'string' && value.trim().length > 0

function readJSON(filename) {
  const location = relative(root, filename)
  try {
    const text = readFileSync(filename, 'utf8')
    if (text.startsWith('\uFEFF')) {
      fail(location, '含 UTF-8 BOM，请保存为不带 BOM 的 UTF-8')
      return undefined
    }
    return JSON.parse(text)
  } catch (error) {
    fail(location, error.message)
    return undefined
  }
}

function readDeclarations(directory) {
  const folder = join(configRoot, directory)
  if (!existsSync(folder)) return []
  const declarations = []
  for (const entry of readdirSync(folder, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isFile() || !entry.name.endsWith('.json')) continue
    const filename = join(folder, entry.name)
    const items = readJSON(filename)
    if (items === undefined) continue
    if (!Array.isArray(items)) {
      fail(relative(root, filename), '文件根节点必须是 JSON 数组，可包含多个集合')
      continue
    }
    items.forEach((item, index) => {
      const location = `${relative(root, filename)}[${index}]`
      if (!isObject(item) || !hasName(item.collection)) {
        fail(location, '每项必须是对象且包含非空 collection')
      } else {
        declarations.push({ item, location })
      }
    })
  }
  return declarations
}

const manifest = readJSON(join(configRoot, 'manifest.json'))
const manifestCollections = new Set()
if (manifest !== undefined) {
  if (!isObject(manifest) || !Array.isArray(manifest.collections)) {
    fail('cloud-database/manifest.json', 'collections 必须是集合名数组')
  } else {
    for (const name of manifest.collections) {
      if (!hasName(name) || manifestCollections.has(name)) {
        fail('cloud-database/manifest.json', `集合名为空或重复：${JSON.stringify(name)}`)
      } else {
        manifestCollections.add(name)
      }
    }
  }
}

const collections = new Map()
for (const { item, location } of readDeclarations('collections')) {
  if (collections.has(item.collection)) {
    fail(location, `集合 ${item.collection} 重复声明，首次位于 ${collections.get(item.collection)}`)
  } else {
    collections.set(item.collection, location)
  }
  if (manifest !== undefined && !manifestCollections.has(item.collection)) {
    fail(location, `集合 ${item.collection} 未列入 manifest.collections`)
  }
}
for (const name of manifestCollections) {
  if (!collections.has(name)) fail('cloud-database/manifest.json', `集合 ${name} 缺少 collections/ 声明`)
}

const indexNames = new Map()
for (const directory of ['indexes', 'seeds']) {
  for (const { item, location } of readDeclarations(directory)) {
    if (!collections.has(item.collection)) fail(location, `集合 ${item.collection} 缺少 collections/ 声明`)
    if (directory === 'indexes') {
      const key = JSON.stringify([item.collection, item.name])
      if (!hasName(item.name)) fail(location, '索引 name 必须是非空字符串')
      else if (indexNames.has(key)) fail(location, `索引 ${item.name} 在集合 ${item.collection} 内重复，首次位于 ${indexNames.get(key)}`)
      else indexNames.set(key, location)
      if (!isObject(item.keys) || Object.keys(item.keys).length === 0 ||
          Object.entries(item.keys).some(([field, order]) => !hasName(field) || (order !== 1 && order !== -1))) {
        fail(location, '索引 keys 必须是非空对象，字段排序只能为 1 或 -1')
      }
    } else if (item.action_type === 'insert' || item.action_type === 'update') {
      try {
        if (typeof item.document !== 'string' || !isObject(JSON.parse(item.document))) throw new Error()
      } catch {
        fail(location, 'document 必须是 JSON 对象的字符串形式')
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else {
  console.log(`云数据库声明预检通过：${collections.size} 个集合。未执行数据库操作。`)
}
