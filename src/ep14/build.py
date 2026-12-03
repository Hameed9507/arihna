h=open('head.html',encoding='utf8').read()
open('scene.html','w').write(h+'\n'+open('ep14.js',encoding='utf8').read()+'\n</script></body></html>')
