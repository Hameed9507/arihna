import sys
n=sys.argv[1] if len(sys.argv)>1 else 'mf1'
h=open('head.html',encoding='utf8').read()
open('scene.html','w',encoding='utf8').write(h+'\n'+''.join(open(f,encoding='utf8').read()+'\n' for f in ['walk.js',n+'.js'])+'</script></body></html>')
