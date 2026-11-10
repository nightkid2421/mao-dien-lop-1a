"""Derive only head/neck and hands from the CC0 MakeHuman hm08 mesh.
Run with a directory containing base.obj and the four target files named below.
No full body mesh is included in the application asset.
"""
import sys,json,math,hashlib,pathlib
root=pathlib.Path(sys.argv[1]);vertices=[];faces=[];group=''
for line in (root/'base.obj').read_text().splitlines():
 a=line.split()
 if not a:continue
 if a[0]=='v':vertices.append(list(map(float,a[1:4])))
 elif a[0]=='g':group=a[1]
 elif a[0]=='f' and group=='body':faces.append([int(t.split('/')[0])-1 for t in a[1:]])

def morph(name):
 out=[p[:] for p in vertices]
 for line in (root/name).read_text().splitlines():
  a=line.split()
  if len(a)==4 and not line.startswith('#'):
   i=int(a[0]);out[i]=[out[i][j]+float(a[j+1]) for j in range(3)]
 return out
male=morph('asian-male-child.target');female=morph('asian-female-child.target')
# Average the two child shapes to make a neutral shared anatomical foundation.
child=[[(p[0]+q[0])*.5,(p[1]+q[1]+1.03)*.5,(p[2]+q[2]+.197)*.5] for p,q in zip(male,female)]

def section(predicate,transform):
 selected=[f for f in faces if all(predicate(vertices[i]) for i in f)]
 ids=sorted({i for f in selected for i in f});mapping={i:n for n,i in enumerate(ids)}
 index=[]
 for f in selected:
  for k in range(1,len(f)-1):index.extend([mapping[f[0]],mapping[f[k]],mapping[f[k+1]]])
 return {'position':[round(c,6) for i in ids for c in transform(child[i])], 'index':index,'source':[child[i] for i in ids],'ids':ids}
head=section(lambda p:p[1]>5.82,lambda p:[p[0]*.15,(p[1]-4)*.15,(p[2]-.45)*.15])
# Hand source space is retained until its wrist-to-finger axis is aligned in JS.
aligned=child;child=male
hand=section(lambda p:p[0]>3.9,lambda p:p)
child=aligned
# Hair is a fitted shell following the anatomical scalp, not a spherical cap.
def scalp(p):
 x,y,z=p
 threshold=4.55 if z>.78 else 4.12 if abs(x)>.40 else 3.74
 if abs(x)>.50:threshold=max(threshold,4.34)
 return y>threshold
hairIndex=[]
for k in range(0,len(head['index']),3):
 tri=head['index'][k:k+3]
 if all(scalp(head['source'][i]) for i in tri):hairIndex.extend(tri)
head['hairIndex']=hairIndex
head['color']=[]
for x,y,z in head['source']:
 lip=abs(x)<.24 and 3.40<y<3.56 and z>1.265
 shade=.97
 head['color'].extend([shade,shade*(.69 if lip else .98),shade*(.66 if lip else .96)])
# Blinking moves actual eyelid vertices over the eye surface.
closures={}
for side in ['left','right']:
 path=root/f'eye-{side}-closure.target'
 if path.exists():
  for line in path.read_text().splitlines():
   a=line.split()
   if len(a)==4 and not line.startswith('#'):
    closures[int(a[0])]=[float(v)*.15 for v in a[1:]]
head['blink']=[round(v,6) for i in head['ids'] for v in closures.get(i,[0,0,0])]
for part in [head,hand]:
 del part['ids'];del part['source']
result={'head':head,'hand':hand,'sourceSha256':hashlib.sha256((root/'base.obj').read_bytes()).hexdigest()}
out=pathlib.Path(__file__).resolve().parents[1]/'src/assets/human-anatomy.json'
out.write_text(json.dumps(result,separators=(',',':'))+'\n')
print(f'{out}: {out.stat().st_size} bytes, head {len(head["index"])//3} triangles, hand {len(hand["index"])//3} triangles')
