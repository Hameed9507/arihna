import json,re,sys,difflib
src,out=sys.argv[1],sys.argv[2]
W=json.load(open(src));T=open('in/text.txt',encoding='utf8').read().split()
n=lambda w:re.sub(r'[^ء-ي]','',w).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي').replace('ة','ه')
a=[n(w[0]) for w in W];b=[n(t) for t in T]
R=[None]*len(T)
for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
    if tag=='equal':
        for k in range(j2-j1): R[j1+k]=[T[j1+k],W[i1+k][1],W[i1+k][2]]
    elif tag=='replace' and i2-i1==j2-j1:
        for k in range(j2-j1): R[j1+k]=[T[j1+k],W[i1+k][1],W[i1+k][2]]
        print('map',[w[0] for w in W[i1:i2]],'->',T[j1:j2])
    elif tag in('replace','insert'):
        s=W[i1][1] if i1<len(W) else W[-1][2]; e=W[i2-1][2] if i2>i1 else s
        if i2==i1: e=s
        L=sum(len(x) for x in T[j1:j2]);c=s
        for k in range(j1,j2):
            d=(e-s)*len(T[k])/max(L,1);R[k]=[T[k],round(c,2),round(c+d,2)];c+=d
        print('fix',tag,[w[0] for w in W[i1:i2]],'->',T[j1:j2])
    elif tag=='delete': print('drop',[w[0] for w in W[i1:i2]])
json.dump(R,open(out,'w'),ensure_ascii=False);print(len(R),len(T))
