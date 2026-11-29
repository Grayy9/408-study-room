const test=require('node:test'),assert=require('node:assert/strict'),zlib=require('node:zlib');
const {archive,crc32}=require('../scripts/zip.cjs');
test('ZIP打包保留UTF8文件名、内容与CRC，目录条目数一致',()=>{
 const files=[{name:'extension/manifest.json',data:Buffer.from('{"version":"2.0.0"}')},{name:'extension/使用说明.txt',data:Buffer.from('离线学习，无运行依赖。')}],zip=archive(files);let at=0;
 for(const f of files){assert.equal(zip.readUInt32LE(at),0x04034b50);assert.equal(zip.readUInt16LE(at+6),0x800);const size=zip.readUInt32LE(at+18),nameLength=zip.readUInt16LE(at+26),name=zip.subarray(at+30,at+30+nameLength).toString('utf8'),data=zlib.inflateRawSync(zip.subarray(at+30+nameLength,at+30+nameLength+size));assert.equal(name,f.name);assert.deepEqual(data,f.data);assert.equal(zip.readUInt32LE(at+14),crc32(data));at+=30+nameLength+size;}
 assert.equal(zip.readUInt32LE(at),0x02014b50);assert.equal(zip.readUInt32LE(zip.length-22),0x06054b50);assert.equal(zip.readUInt16LE(zip.length-14),files.length);
});
