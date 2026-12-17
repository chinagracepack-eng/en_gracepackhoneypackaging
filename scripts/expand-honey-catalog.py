from pathlib import Path
import json,re,csv
root=Path(__file__).resolve().parents[1];ev=root/'content-evidence';src=json.loads((ev/'asset-review/master/products.json').read_text());dest=root/'content/honey-products.json'
if not (ev/'products-before-expansion.json').exists():(ev/'products-before-expansion.json').write_text(dest.read_text())
products=json.loads((ev/'products-before-expansion.json').read_text());assigned={};jobs=[]
def variant(i):
 x=src[i];t=x['parameters'];water=re.search(r'Water Capacity\s*:?\s*(\d+(?:\.\d+)?)\s*ML',t,re.I);honey=re.search(r'Honey Capacity\s*:?\s*(\d+(?:\.\d+)?)\s*G',t,re.I);cap=re.search(r',\s*([^\n]+?)\(cap\)',t,re.I)
 key='catalog-'+re.sub('[^a-z0-9]+','-',x['model'].lower()).strip('-')+'-'+str(i)
 if x['image']:jobs.append({'name':key,'source':x['image']})
 else:key='a54-concept'
 neck=x['neck'].strip();neck=neck if re.fullmatch(r'\d{2,3}-\d{3}',neck) else 'Confirm with selected sample'
 return {'model':re.sub(r'[\u4e00-\u9fff]+','',x['model']).strip()+(' (cap variant)' if i in [6,128] else ''),'volume':(water.group(1)+' ml') if water else 'Confirm with sample','honeyWeight':(honey.group(1)+' g') if honey else 'Confirm by filling trial','neck':neck,'closure':(cap.group(1).strip()+' cap') if cap else 'Confirm with sample','image':key,'imageKind':'AI concept; shape and closure are illustrative, not an approved A54 drawing' if i==72 else 'Original catalog reference image; approve the physical sample'}
def setvariants(p,ids):
 vs=[variant(i) for i in ids];p['variants']=vs;p['closure']=' / '.join(dict.fromkeys(v['closure'] for v in vs));p['imageKind']='Product photograph or catalog image; supplied empty';p['specNotes']='Catalog capacities are reference values. Each model is quoted and sampled separately; request its drawing and assembled closure before approval.'
 for i in ids:assigned[i]=p['slug']
oldids=[[64],[9],[59],[3],[77],[16],[46],[94,95,96],[91,92,93]]
for p,ids in zip(products,oldids):setvariants(p,ids)
groups=[
('large-inverted-honey-bottle-720ml','720 ml Inverted Honey Bottle',[2],['plastic','squeeze'],'A larger PET bottle designed to stand cap-down, with a catalog reference honey fill of 1,000 g. The 38-400 neck is distinct from the smaller inverted models.','Check stability when nearly full and nearly empty. Confirm the assembled closure and evaluate flow with your own honey before specifying a valve.'),
('inverted-honey-bottle-360ml-g35','360 ml Inverted Honey Bottle — G-35',[5,128],['plastic','squeeze'],'Two catalog closure variants of the G-35 360 ml PET bottle. Choose the required cap arrangement and request the exact assembled sample.','The later catalog row identifies a cap without a tamper strip. List any seal or tamper-evident requirement in the inquiry rather than assuming it from the bottle profile.'),
('oval-inverted-honey-bottle-g12','360 ml Oval Inverted Honey Bottle — G-12',[30],['plastic','squeeze'],'An oval cap-down PET honey bottle with a 28-400 finish and 500 g reference fill. Its body profile offers a different grip from the ribbed upright series.','Evaluate label placement on both sides and confirm dispensing, resealing and standing stability with the selected cap.'),
('small-wide-mouth-honey-jars','Small Wide-Mouth PET Honey Jars',[18,49,82,86,108,115,121],['plastic'],'Compact screw-cap jars for smaller retail honey packs. This selection includes PP and PE closure materials, listed separately for each model.','Compare the mouth opening for filling and spoon access. Specify the liner or seal needed for the exact container and closure.'),
for slug,title,ids,cats,description,notes in groups:
 p={'slug':slug,'title':title,'model':' / '.join(src[i]['model'].split('盖子')[0].strip() for i in ids),'material':'Glass' if 'glass' in cats else 'PET','image':'','categories':cats,'description':description,'volume':'','honeyWeight':'','neck':'See model specifications','gallery':[]}
 setvariants(p,ids);p['image']=p['variants'][0]['image'];p['imageKind']=p['variants'][0]['imageKind'];p['specNotes']=notes
 p['volume']=' / '.join(dict.fromkeys(v['volume'] for v in p['variants']));p['honeyWeight']=' / '.join(dict.fromkeys(v['honeyWeight'] for v in p['variants']));products.append(p)
reasons={7:'表格250 ml与图片720 ml冲突',24:'表格420 ml与图片360 ml冲突',25:'口径38 mm与neck字段28-400冲突',27:'表格265 ml与图片210 ml冲突',45:'PET声明但瓶重441.5 g异常，需核实材质',47:'装饰双层罐，蜂蜜适用及结构需确认',48:'表格340 ml与图片420 ml冲突；PS复合结构需核实',50:'表格230 ml与图片200 ml冲突',53:'卡通装饰通用罐，包装用途待核实',54:'同型装饰变体，非独立蜂蜜产品',55:'容量768 ml与图片750 ml冲突',69:'表格720 ml与图片720 ml一致但母系列A28存在材质/容量冲突，待系列核实',70:'A28重复型号，另一行PP420 ml，本行PET360 ml，暂不自动选择',76:'口径36 mm与neck字段38-400冲突',81:'未列明材质',90:'另一本地产品图70 ml与总表100 ml冲突',110:'540 ml对应参考蜜重75 g异常',124:'RPET/RPP需再生比例及食品接触适用证据',130:'蜂巢盒非本次瓶罐产品范围，ABS盖应用待核实',131:'蜂巢盒非本次瓶罐产品范围，尺寸标注冲突',132:'ABS/PS蜂巢盒不属于本次瓶罐范围',133:'PP桶非本次瓶罐产品范围',134:'A28重复型号材质/容量冲突'}
rows=[]
for i,x in enumerate(src):rows.append({'sourceRow':i,'model':x['model'],'decision':'已映射' if i in assigned else '待核实/范围外','page':'/products/'+assigned[i]+'/' if i in assigned else '', 'reason':'型号和原始目录图/规格对应；缺失字段按待确认展示' if i in assigned else reasons.get(i,'未归入已核实系列，保留复核'),'sourceImage':x['image']})
for p in products:
 if p['material']=='PET' and 'jar' in p['title'].lower() and 'plastic-jars' not in p['categories']:p['categories'].append('plastic-jars')
dest.write_text(json.dumps(products,ensure_ascii=False,indent=2)+'\n');(ev/'catalog-expansion-assets.json').write_text(json.dumps(jobs,ensure_ascii=False,indent=2));(ev/'catalog-expansion-audit.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2))
with (ev/'catalog-expansion-audit.csv').open('w',encoding='utf-8-sig',newline='') as f:w=csv.DictWriter(f,fieldnames=rows[0]);w.writeheader();w.writerows(rows)
print('Pages',len(products),'source rows mapped',len(assigned),'held',len(src)-len(assigned),'assets',len(jobs))
