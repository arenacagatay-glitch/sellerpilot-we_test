# Ana sayfanın 3B görselleri (Blender 5, pip install bpy). Yapay zekâ görseli değildir, veriden çizilir:
# 28 x 26 = 728 taş, her taş 10 ilan; yanan 88 taş = son 3 günde satan 880 ilan (site/veri.mjs, «çelik termos»).
# Kullanım: python3 alan.py GENISLIK YUKSEKLIK ORNEK cikti.png [acik|kapali|yakin]
# acik -> alan.webp, kapali -> alan-kapali.webp (ışıkların yanma hareketi), yakin -> yakin.webp
import bpy, random, math, json, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
W,H,S,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
mod=sys.argv[5] if len(sys.argv)>5 else 'acik'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def mat(n,base,rough,em=None,st=0,metal=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*base,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if em:b.inputs['Emission Color'].default_value=(*em,1);b.inputs['Emission Strength'].default_value=st
    return m
koyu=mat('k',(.022,.019,.018),.34);zemin=mat('z',(.004,.0035,.003),1);zemin.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.0
yan=mat('y',*(((.03,.022,.019),.34) if mod=='kapali' else ((.9,.12,.02),.35)),(1,.13,.02),1)
nt=yan.node_tree;b=nt.nodes['Principled BSDF'];g=nt.nodes.new('ShaderNodeNewGeometry');sx=nt.nodes.new('ShaderNodeSeparateXYZ');cr=nt.nodes.new('ShaderNodeValToRGB');lp=nt.nodes.new('ShaderNodeLightPath');mx=nt.nodes.new('ShaderNodeMix');mx.data_type='FLOAT'
nt.links.new(g.outputs['Normal'],sx.inputs[0]);nt.links.new(sx.outputs['Z'],cr.inputs[0]);cr.color_ramp.elements[0].color=(.80,.085,.008,1);cr.color_ramp.elements[1].color=(1,.20,.05,1)
nt.links.new(cr.outputs[0],b.inputs['Emission Color']);nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]);mx.inputs[2].default_value,mx.inputs[3].default_value=(0,0) if mod=='kapali' else (7,.95);nt.links.new(mx.outputs[0],b.inputs['Emission Strength'])
def mesh(m):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(.88,.88,.62);bpy.ops.object.transform_apply(scale=True)
    b=o.modifiers.new('b','BEVEL');b.width=.07;b.segments=4;bpy.ops.object.modifier_apply(modifier='b');bpy.ops.object.shade_smooth();o.data.materials.append(m);return o
A,B=mesh(koyu),mesh(yan)
NX,NY=28,26;random.seed(11)
hep=[(i,j) for i in range(NX) for j in range(NY)]
isaret=[(10,6),(17,9),(14,15)]
# komsu yanmasin: gercek oran 88/728, yerlesim temsili
yanan=set(isaret);aday=[h for h in hep if h not in yanan];random.shuffle(aday)
for h in aday:
    if len(yanan)==88:break
    if sum(abs(h[0]-y[0])+abs(h[1]-y[1])<2 for y in yanan)==0 and all(abs(h[0]-y[0])+abs(h[1]-y[1])>2 for y in isaret):yanan.add(h)
assert len(yanan)==88 and len(hep)==728
P={}
for i,j in hep:
    l=(i,j) in yanan;o=bpy.data.objects.new('t',(B if l else A).data);z=.34 if l else random.uniform(-.05,.05)
    o.location=(i-NX/2+.5,j-NY/2+.5,z);sc.collection.objects.link(o)
    if (i,j) in isaret:P[(i,j)]=Vector(o.location)+Vector((0,0,.31))
bpy.data.objects.remove(A);bpy.data.objects.remove(B)
bpy.ops.mesh.primitive_plane_add(size=300,location=(0,0,-.33));bpy.context.object.data.materials.append(zemin)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.018,.02,1);w.node_tree.nodes['Background'].inputs[1].default_value=.25
def alan(loc,hedef,e,boy,c):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=boy;l.color=c;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(hedef)-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
alan((-16,26,13),(0,4,0),3800,16,(.80,.86,1))
c=bpy.data.cameras.new('c')
Y=mod=='yakin'
if Y:c.lens=38;c.shift_y=-.06
else:c.lens=27;c.shift_x=-.13;c.shift_y=.015
co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co
loc,hed=(Vector((-9,-17.5,3.1)),Vector((1,-2,-.4))) if Y else (Vector((-15,-25,16.5)),Vector((-5.6,-3.4,0)));co.location=loc;co.rotation_euler=(hed-loc).to_track_quat('-Z','Y').to_euler()
c.dof.use_dof=True;c.dof.focus_distance=(Vector((-3.5,-7,0) if Y else (5,-5,0))-loc).length;c.dof.aperture_fstop=.22 if Y else .9
r=sc.render;r.engine='CYCLES';r.resolution_x=W;r.resolution_y=H;r.resolution_percentage=100;sc.cycles.samples=S;sc.cycles.use_denoising=True;sc.cycles.max_bounces=5;sc.cycles.device='CPU'
sc.view_settings.view_transform='Standard'
r.image_settings.file_format='PNG';r.filepath=out
bpy.context.view_layer.update()
json.dump([[round(w2c(sc,co,P[i])[0]*100,2),round((1-w2c(sc,co,P[i])[1])*100,2)] for i in isaret],open(out+'.json','w'));print(open(out+'.json').read())
bpy.ops.render.render(write_still=True)
