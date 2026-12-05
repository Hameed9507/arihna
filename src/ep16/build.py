h=open('head.html',encoding='utf8').read()
open('scene.html','w').write(h+'\n'+''.join(open(f,encoding='utf8').read()+'\n' for f in ['bedroom.js','walk.js','ep16.js'])+'</script></body></html>')
