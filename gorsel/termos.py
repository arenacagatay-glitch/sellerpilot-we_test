# X-Ray kutusundaki temsili termos (Blender 5). python3 termos.py 1000 1000 96 cikti.png
import bpy,math,sys
from mathutils import Vector
W,H,S,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def mat(n,c,r,m=0,coat=0):
    x=bpy.data.materials.new(n);x.use_nodes=True;b=x.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m;b.inputs['Coat Weight'].default_value=coat;return x
def lathe(pts,m):
    N=128;v=[];f=[]
    for r,z in pts:
        for k in range(N):a=2*math.pi*k/N;v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(len(pts)-1):
        for k in range(N):f.append((i*N+k,i*N+(k+1)%N,(i+1)*N+(k+1)%N,(i+1)*N+k))
    me=bpy.data.meshes.new('m');me.from_pydata(v,[],f);o=bpy.data.objects.new('o',me);sc.collection.objects.link(o);me.materials.append(m)
    for p in me.polygons:p.use_smooth=True
    e=o.modifiers.new('e','EDGE_SPLIT');e.split_angle=math.radians(35);return o
siyah=mat('s',(.012,.011,.011),.42,0,.25);celik=mat('c',(.62,.6,.58),.22,1);kap=mat('k',(.02,.019,.018),.3,0,.4)
lathe([(0,0),(.90,0),(.95,.03),(.97,.08),(.97,.2)],celik)
lathe([(.97,.2),(1,.23),(1,4.1),(.99,4.3),(.94,4.52),(.86,4.68),(.80,4.76)],siyah)
lathe([(.80,4.76),(.80,4.94),(.82,4.96)],celik)
lathe([(.82,4.96),(.86,4.99),(.86,6.1),(.84,6.18),(.78,6.22),(0,6.22)],kap)
g=mat('g',(.90,.17,.035),.62)
# tek parça fon: zemin yumuşak bir kavisle duvara döner
prof=[(-30,0),(5,0)]+[(5+7*math.sin(t*math.pi/24),7-7*math.cos(t*math.pi/24)) for t in range(13)]+[(12,50)]
v=[];f=[]
for yy,zz in prof:v+=[(-50,yy,zz),(50,yy,zz)]
for i in range(len(prof)-1):f.append((2*i,2*i+1,2*i+3,2*i+2))
me=bpy.data.meshes.new('fon');me.from_pydata(v,[],f);me.materials.append(g)
for p in me.polygons:p.use_smooth=True
sc.collection.objects.link(bpy.data.objects.new('fon',me))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.97,.94,1);w.node_tree.nodes['Background'].inputs[1].default_value=.28
def al(loc,e,sx,sy):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector((0,0,3))-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
al((-7,-3,7),1000,2.2,8);al((6,1.5,6),700,.9,8)
c=bpy.data.cameras.new('c');c.lens=70;c.shift_x=.17;co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co
L=Vector((0,-19,5.2));co.location=L;co.rotation_euler=(Vector((0,0,3.0))-L).to_track_quat('-Z','Y').to_euler()
r=sc.render;r.engine='CYCLES';r.resolution_x=W;r.resolution_y=H;sc.cycles.samples=S;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';r.filepath=out;bpy.ops.render.render(write_still=True)
