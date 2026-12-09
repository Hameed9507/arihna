import json,re
P=[]
def p(s,k,*L,**o): P.append(dict(step=s,k=k,L=list(L),**o))
# ---- opening ----
p(0,'t','قد تتوضأ وضوءًا','يبدو *كاملًا','ولا *يصح وضوؤك','فما *شروط الوضوء؟',big=1,id='q')
p(0,'t','قال رسول الله ﷺ',big=1,id='rs')
p(0,'d','«مفتاح الصلاة *الطهور','وتحريمها التكبير','وتحليلها التسليم»',src='رواه أبو داود',id='d1')
p(0,'t','وقد ذكر الشيخ ابن باز','في الدروس المهمة','*عشرة *شروط للوضوء',big=1,id='a1')
# ---- 1..3 ----
p(1,'t','الأول','*الإسلام',big=1,id='1a')
p(2,'t','والثاني','*العقل',big=1,id='2a')
p(3,'t','والثالث','*التمييز',big=1,id='3a')
# ---- 4 ----
p(4,'t','الرابع','*النية',big=1,id='4a')
p(4,'t','قال رسول الله ﷺ',big=1,id='4r')
p(4,'d','«إنما الأعمال *بالنيات»',src='رواه البخاري',id='4d')
p(4,'t','ومحلها *القلب','والتلفظ بها *بدعة',id='4b')
# ---- 5 ----
p(5,'t','الخامس','*استصحاب *حكمها',big=1,id='5a')
p(5,'t','أي ألا تنوي','*قطع الوضوء','حتى *تتمه',id='5b')
# ---- 6 ----
p(6,'t','السادس','*انقطاع موجب الوضوء',big=1,id='6a')
p(6,'t','فلا تتوضأ','حتى *ينقطع البول ونحوه','إلا من كان *حدثه *دائمًا',id='6b')
# ---- 7 ----
p(7,'t','السابع','*الاستنجاء أو *الاستجمار','قبله',big=1,id='7a')
p(7,'t','إذا قضيت حاجتك','من *بول أو *غائط',id='7b')
p(7,'t','أما *الريح','فليس لها *استنجاء',id='7c')
# ---- 8 ----
p(8,'t','الثامن','أن يكون الماء *طهورًا',big=1,id='8a')
p(8,'t','ويحرم استعمال','الماء *المغصوب',id='8b')
# ---- 9 ----
p(9,'t','التاسع','*إزالة ما يمنع','وصول الماء إلى *البشرة',big=1,id='9a')
p(9,'t','كالعجين والطين','وطلاء الأظافر','الذي له *جسم',id='9b')
# ---- 10 ----
p(10,'t','العاشر','*دخول الوقت','لمن به *حدث *دائم',big=1,id='10a')
p(10,'t','كمن يشتكي','من *سلس البول','أو *الريح الدائمة',id='10b')
p(10,'t','فيتوضأ *بعد دخول','وقت الصلاة',id='10c')
p(10,'t','ويصلي بهذا الوضوء','*الفرض *والنوافل','في *الوقت',id='10d')
# ---- closing ----
p(11,'t','وبعد معرفة','شروط الوضوء','ننتقل إلى *فروضه',big=1,id='cl')

norm=lambda w:re.sub(r'[ً-ْٰ*«»،؟.]','',w)
lines={}
for pg in P:
    for l in pg['L']:
        for w in l.split():
            ws=['صلى','الله','عليه','وسلم'] if w=='ﷺ' else [norm(w)]
            lines.setdefault(pg['step'],[]).extend(ws)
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
            if w=='ﷺ':
                D+=['ﷺ','','',''];ids.append(i);i+=4;continue
            if w.startswith('*'):key.append(i)
            D.append(w.replace('*',''));ids.append(i);i+=1
        out.append(ids)
    pg['L']=out;pg['key']=key
assert i==len(spoken)
json.dump({'D':spoken,'LINE':LINE},open('tokens.json','w'),ensure_ascii=False)
open('pages.js','w').write('const DISP='+json.dumps(D,ensure_ascii=False)+';\nconst PAGES='+json.dumps(P,ensure_ascii=False)+';')
def at(pid):
    k=[x for x in P if x['id']==pid][0]['L'][-1][-1]
    return k+3 if D[k]=='ﷺ' else k
PAUSE={at('q'):0.6,at('rs'):0.3,at('d1'):1.5,at('a1'):1.0,at('1a'):1.0,at('2a'):1.0,at('3a'):1.0,
       at('4a'):0.6,at('4r'):0.3,at('4d'):1.5,at('4b'):1.0,at('5a'):0.6,at('5b'):1.0,at('6a'):0.6,at('6b'):1.0,
       at('7a'):0.6,at('7b'):0.4,at('7c'):3.4,at('8a'):0.6,at('8b'):1.0,at('9a'):0.6,at('9b'):1.0,
       at('10a'):0.6,at('10b'):0.5,at('10c'):0.4,at('10d'):1.0}
json.dump(PAUSE,open('pause.json','w'))
print(len(spoken),'words ok')
