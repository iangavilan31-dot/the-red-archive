import ssl, certifi, urllib.request, os
URL = 'https://upload.wikimedia.org/wikipedia/commons/6/66/CIA_photo_of_Thomas_Sankara.png'
ctx = ssl.create_default_context(cafile=certifi.where())
req = urllib.request.Request(URL, headers={'User-Agent': 'the-red-archive/1.0 (educational; contact iangavilan31@gmail.com)'})
os.makedirs('tools/raw', exist_ok=True)
with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
    data = r.read()
open('tools/raw/sankara.png', 'wb').write(data)
print('downloaded', len(data), 'bytes')
