# pages: (step, kind, [lines], opts). Display text; «ﷺ» stands for the four spoken words. * marks a highlighted word
import json,re
P=[]
def p(s,k,*L,**o): P.append(dict(step=s,k=k,L=list(L),**o))
p(0,'t','انتهى *أبو *بكرة رضي الله عنه','إلى النبي ﷺ','وهو *راكع',id='o1')
p(0,'t','فركع قبل أن يصل','إلى *الصف',id='o2')
p(0,'t','فذكر ذلك للنبي ﷺ','فقال',id='o3')
p(0,'d','«زادك الله *حرصا','ولا *تعد»',src='رواه البخاري',id='o4')
p(0,'t','وأنت إذا *سبقك *الإمام','فماذا تفعل؟',big=1,id='q')
p(1,'t','*امش *بسكينة',head=1,id='1h')
p(1,'t','قال رسول الله ﷺ',id='1q')
p(1,'d','«إذا سمعتم الإقامة','فامشوا إلى الصلاة',id='1a')
p(1,'d','وعليكم *بالسكينة *والوقار','ولا تسرعوا',id='1b')
p(1,'d','فما أدركتم فصلوا','وما فاتكم *فأتموا»',src='رواه البخاري',id='1c')
p(2,'t','*كبّر *للإحرام',head=1,id='2h')
p(2,'t','إذا وصلت إلى الصف','فكبّر *للإحرام',id='2a')
p(2,'t','*قائما *منتصبا','قبل أن تنحني',id='2b')
p(2,'t','فإن كان الإمام راكعا','فكبّر *ثانية','وأنت *تهوي للركوع',id='2c')
p(2,'t','وإن خشيت فوات الركعة','كفتك *تكبيرة *الإحرام','وأنت *قائم',id='2d')
p(3,'t','*ادخل *معه *على *حاله',head=1,id='3h')
p(3,'t','*قائما أو *راكعا','أو *ساجدا أو *جالسا',id='3a')
p(3,'t','ولا *تنتظر','حتى يقوم',id='3b')
p(4,'t','*متى *تُحسب *الركعة؟',head=1,id='4h')
p(4,'t','إذا وصلت إلى *حد *الركوع','والإمام راكع','فقد *أدركتها',id='4a')
p(4,'t','فإن رفع قبل ذلك','أو *شككت','*فاقضها بعد سلامه',id='4b')
p(4,'t','ولا *تركع','قبل أن تصل إلى الصف',id='4c')
p(5,'t','*متى *تقوم؟',head=1,id='5h')
p(5,'t','انتظر حتى يفرغ الإمام','من *التسليمة *الثانية','ثم *قم',id='5a')
p(6,'t','*كيف *تكمل؟',head=1,id='6h')
p(6,'t','ما أدركته *أول صلاتك','وما تقضيه *آخرها',id='6a')
p(6,'t','فلو أدركت الركعة الأخيرة','من المغرب','فهي *الأولى لك',id='6b')
p(6,'t','فصلّ بعد سلامه *الثانية','واجلس *للتشهد *الأول',id='6c')
p(6,'t','ثم *الثالثة','وتشهد وسلّم',id='6d')
p(7,'t','*متى *تدرك *الجمعة؟',head=1,id='7h')
p(7,'t','إذا أدركت *ركوع الركعة الثانية','فقد أدركت *الجمعة',id='7a')
p(7,'t','فصلّ بعد سلامه *ركعة',id='7b')
p(7,'t','وإن فاتك فصلّها *ظهرا','*أربعا *للمقيم',id='7c')
p(7,'t','قال رسول الله ﷺ',id='7q')
p(7,'d','«من أدرك ركعة من الصلاة','فقد *أدرك الصلاة»',src='رواه البخاري',id='7d')
spoken=open('in/text.txt',encoding='utf8').read().split()
LINE=[li for li,l in enumerate(open('in/text.txt',encoding='utf8').read().strip().split('\n')) for _ in l.split()]
norm=lambda w:re.sub(r'[ً-ْ*«»،؟]','',w)
D=[];i=0
for pg in P:
    lines=[];key=[]
    for l in pg['L']:
        ids=[]
        for w in l.split():
            if w=='ﷺ':
                assert spoken[i:i+4]==['صلى','الله','عليه','وسلم'],(i,spoken[i:i+4]);D+=['ﷺ','','',''];ids.append(i);i+=4;continue
            assert norm(w)==norm(spoken[i]),(i,w,spoken[i])
            if w.startswith('*'):key.append(i)
            D.append(w.replace('*',''));ids.append(i);i+=1
        lines.append(ids)
    pg['L']=lines;pg['key']=key
assert i==len(spoken),(i,len(spoken))
json.dump({'D':spoken,'LINE':LINE},open('tokens.json','w'),ensure_ascii=False)
open('pages.js','w').write('const DISP='+json.dumps(D,ensure_ascii=False)+';\nconst PAGES='+json.dumps(P,ensure_ascii=False)+';')
at=lambda pid:[x for x in P if x['id']==pid][0]['L'][-1][-1]
PAUSE={at('o4'):0.6,at('q'):1.0,at('1c'):1.5,at('2d'):1.0,at('3b'):1.0,at('4c'):1.0,at('5a'):1.0,at('6d'):1.0,at('7c'):0.5}
json.dump(PAUSE,open('pause.json','w'))
print(len(spoken),'ok')
