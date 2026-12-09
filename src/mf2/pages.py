import json,re
P=[]
def p(s,k,*L,**o): P.append(dict(step=s,k=k,L=list(L),**o))
AY=open('in/maida6.txt',encoding='utf8').read().split()[:17]
# spoken tokens for each displayed Uthmani word
SP=['يا+أيها','الذين','آمنوا','إذا','قمتم','إلى','الصلاة','فاغسلوا','وجوهكم','وأيديكم','إلى','المرافق','وامسحوا','برءوسكم','وأرجلكم','إلى','الكعبين']
assert len(AY)==len(SP)
A=[f'{a}|{s}' for a,s in zip(AY,SP)]
KEY={7:'*',8:'*',9:'*',11:'*',12:'*',13:'*',14:'*',16:'*'}
A=[KEY.get(i,'')+w for i,w in enumerate(A)]
# ---- opening ----
p(0,'t','في وضوئك *أفعال','إن تركت واحدًا منها','لم *يصح',big=1,id='q')
p(0,'t','فما *فروض الوضوء؟',big=1,id='qq')
p(0,'t','قال الله تعالى',big=1,id='rs')
p(0,'d',' '.join(A[0:5]),' '.join(A[5:9]),' '.join(A[9:14]),' '.join(A[14:17]),src='المائدة ٦',quran=1,id='ay')
p(0,'t','وذكر الشيخ ابن باز','للوضوء *ستة *فروض',big=1,id='a1')
# ---- 1 ----
p(1,'t','الأول','*غسل الوجه','ومنه *المضمضة *والاستنشاق',big=1,id='1a')
p(1,'t','قال الشيخ ابن باز','«فلا يصح *غسل الوجه','إلا *بالمضمضة *والاستنشاق','ولو *مرة *واحدة»',id='1b')
# ---- 2..4 ----
p(2,'t','الثاني','*غسل اليدين','مع *المرفقين',big=1,id='2a')
p(3,'t','الثالث','*مسح الرأس كله','ومنه *الأذنان مرة واحدة',big=1,id='3a')
p(4,'t','الرابع','*غسل الرجلين','مع *الكعبين',big=1,id='4a')
p(4,'t','قال رسول الله ﷺ',big=1,id='4r')
p(4,'d','«ويل *للأعقاب من النار','*أسبغوا الوضوء»',src='رواه مسلم',id='4d')
# ---- 5..6 ----
p(5,'t','الخامس','*الترتيب',big=1,id='5a')
p(5,'t','الوجه ثم اليدان','ثم الرأس ثم الرجلان','كما في *الآية',id='5b')
p(6,'t','السادس','*الموالاة',big=1,id='6a')
p(6,'t','أن *تتابع','بين أعضاء الوضوء','دون *فاصل طويل',id='6b')
# ---- 7: how many washes ----
p(7,'t','وتكفي غسلة *واحدة','تعم العضو المغسول','والأكمل *ثلاث غسلات',id='7a')
p(7,'t','أما *الرأس','فيُمسح *مرة واحدة',id='7b')
# ---- 8: whoever forgets an obligation ----
p(8,'t','ومن *نسي فرضًا','ثم تذكره *قريبًا','رجع إليه','وأتى *بما بعده',id='8a')
p(8,'t','كمن نسي *مسح رأسه','فيمسحه ثم *يغسل رجليه',id='8b')
p(8,'t','وإن *طال الفصل','أعاد الوضوء *من أوله',id='8c')

norm=lambda w:re.sub(r'[ً-ْٰ*«»،؟.]','',w)
def toks(w):
    if w=='ﷺ': return ['صلى','الله','عليه','وسلم']
    if '|' in w: return w.split('|')[1].split('+')
    return [norm(w)]
lines={}
for pg in P:
    for l in pg['L']:
        for w in l.split(): lines.setdefault(pg['step'],[]).extend(toks(w.replace('*','')))
txt='\n'.join(' '.join(lines[s]) for s in sorted(lines))
open('in/text.txt','w',encoding='utf8').write(txt)
spoken=txt.split()
LINE=[li for li,l in enumerate(txt.split('\n')) for _ in l.split()]
D=[];i=0
for pg in P:
    out=[];key=[]
    for l in pg['L']:
        ids=[]
        for w in l.split():
            if w.startswith('*'):key.append(i);w=w[1:]
            n=len(toks(w));d=w.split('|')[0]
            D+=[d]+['']*(n-1);ids.append(i);i+=n
        out.append(ids)
    pg['L']=out;pg['key']=key
assert i==len(spoken),(i,len(spoken))
json.dump({'D':spoken,'LINE':LINE},open('tokens.json','w'),ensure_ascii=False)
open('pages.js','w').write('const DISP='+json.dumps(D,ensure_ascii=False)+';\nconst PAGES='+json.dumps(P,ensure_ascii=False)+';')
def at(pid):
    pg=[x for x in P if x['id']==pid][0];k=pg['L'][-1][-1]
    while k+1<len(D) and D[k+1]=='': k+=1
    return k
PAUSE={at('q'):0.3,at('qq'):0.6,at('rs'):0.3,at('ay'):1.5,at('a1'):1.0,at('1a'):0.6,at('1b'):1.0,at('2a'):1.0,at('3a'):1.0,
       at('4a'):0.6,at('4r'):0.3,at('4d'):3.0,at('5a'):0.4,at('5b'):1.0,at('6a'):0.4,at('6b'):1.0,at('7a'):0.5,at('7b'):1.0,at('8a'):0.5,at('8b'):0.5}
json.dump(PAUSE,open('pause.json','w'))
print(len(spoken),'words ok')
