import sys,os
from PIL import Image,ImageDraw
fs=sorted(f for f in os.listdir('st') if f.endswith('.jpg'));a,b=int(sys.argv[1]),int(sys.argv[2]);fs=fs[a:b]
w,h=360,640;cols=4;rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(cols*w+(cols+1)*10,rows*(h+10)+10),'white')
for i,f in enumerate(fs):
    im=Image.open('st/'+f).resize((w,h));x=10+(i%cols)*(w+10);y=10+(i//cols)*(h+10);S.paste(im,(x,y));ImageDraw.Draw(S).text((x+6,y+6),f[:2],fill='red')
S.save(sys.argv[3],quality=85)
