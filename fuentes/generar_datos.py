# Genera datos.js a partir de fuentes/ventajas.json y fuentes/combos.json
import json,re,sys
base=sys.argv[1]
v=json.load(open(base+'/fuentes/ventajas.json',encoding='utf8'))
c=json.load(open(base+'/fuentes/combos.json',encoding='utf8'))
def mx(t):  # términos es-MX
    for a,b in [('un palé derribado','una tarima derribada'),('los palés derribados','las tarimas derribadas'),('ese palé','esa tarima'),('el palé','la tarima'),('El palé','La tarima'),('un palé','una tarima'),('los palés','las tarimas'),('5 palés','5 tarimas'),('palés más cercanos','tarimas más cercanas'),('palés','tarimas'),('palé','tarima'),('Palé','Tarima'),('supervivientes','sobrevivientes'),('superviviente','sobreviviente'),('Superviviente','Sobreviviente')]:
        t=t.replace(a,b)
    return t
P={}
for k,x in v.items():
    P[k]={'es':x['es_juego'],'en':x['en'],'o':x['owner'],'img':'img/perks/'+x['file'],'de':mx(x['desc_es']),'dn':x['desc_en']}
for i,a in enumerate(c): a['n']=i+1
out='// Generado por fuentes/generar_datos.py — no editar a mano\nconst VENTAJAS='+json.dumps(P,ensure_ascii=False)+';\nconst COMBOS='+json.dumps(c,ensure_ascii=False)+';\n'
open(base+'/datos.js','w',encoding='utf8').write(out)
print(len(P),len(c),len(out)//1024,'KB')
