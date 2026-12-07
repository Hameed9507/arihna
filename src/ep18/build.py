h=open('head.html',encoding='utf8').read()
open('scene.html','w',encoding='utf8').write(h+'\n'+''.join(open(f,encoding='utf8').read()+'\n' for f in ['walk.js','ep18.js'])+'</script></body></html>')
