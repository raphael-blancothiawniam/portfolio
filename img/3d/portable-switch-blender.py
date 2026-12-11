"""Deux objets 3D réalistes pour le portfolio, aux couleurs du site, exportés en GLB + rendus de secours :
 - laptop.glb : ordinateur portable, écran sur charnière (objet « Ecran »), terminal à l'écran (matériau « ecran-terminal »)
 - switch.glb : commutateur 24 ports + 4 SFP, cordons branchés, voyants « led-a/b/c »
Usage : python devices3d.py <dossier_sortie>   (Blender 4.2+ ou le module bpy, avec Pillow)"""
import bpy, math, sys, os, random
from mathutils import Vector
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[-1]; os.makedirs(out, exist_ok=True)
tex = os.path.join(out, "_tex"); os.makedirs(tex, exist_ok=True)
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1]

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); random.seed(3)

def mat(name, hexc="FFFFFF", metal=0.0, rough=0.5, emit=0.0, emit_img=None):
    m = bpy.data.materials.new(name)
    if not m.node_tree: m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(hexc)
    b.inputs["Metallic"].default_value = metal; b.inputs["Roughness"].default_value = rough
    if emit:
        b.inputs["Emission Color"].default_value = lin(hexc); b.inputs["Emission Strength"].default_value = emit
    if emit_img:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = emit_img
        nt.links.new(t.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 1.0
        b.inputs["Base Color"].default_value = (0.005, 0.007, 0.012, 1)
    return m

class Kit:
    def __init__(self): self.objs = []
    def box(self, size, loc, m, bevel=0.0, rot=(0, 0, 0), keep=True):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
        o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(scale=True)
        if bevel:
            bv = o.modifiers.new("b", "BEVEL"); bv.width = bevel; bv.segments = 3; bv.limit_method = "ANGLE"
            bpy.ops.object.modifier_apply(modifier="b")
        o.data.materials.append(m)
        if keep: self.objs.append(o)
        return o
    def cable(self, pts, m, r=.0032):
        cu = bpy.data.curves.new("c", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = r; cu.bevel_resolution = 3; cu.resolution_u = 12
        sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
        for bp, p in zip(sp.bezier_points, pts): bp.co = p; bp.handle_left_type = bp.handle_right_type = "AUTO"
        o = bpy.data.objects.new("c", cu); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m)
        bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target="MESH"); o.select_set(False)
        self.objs.append(o)
    def join(self, name, objs=None):
        objs = objs or self.objs
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join()
        objs[0].name = name; bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35)); return objs[0]

def export(name):
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, name + ".glb"), export_format="GLB",
                              export_apply=True, export_yup=True, export_image_format="WEBP")

def render(name, cam_loc, target, lens, res=(1000, 800)):
    sc = bpy.context.scene
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam)
    cam.location = cam_loc; cam.data.lens = lens
    cam.rotation_euler = (Vector(target) - Vector(cam_loc)).to_track_quat("-Z", "Y").to_euler(); sc.camera = cam
    for loc, e, col in [((1.6, -1.6, 2), 260, "F4EDE0"), ((-2, -.6, .8), 90, "FF6B5B"), ((.4, 2, 1.6), 160, "9FB7FF")]:
        L = bpy.data.objects.new("L", bpy.data.lights.new("L", "AREA")); sc.collection.objects.link(L)
        L.location = loc; L.data.energy = e; L.data.size = 1.6; L.data.color = lin(col)[:3]
        L.rotation_euler = (-Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    w = bpy.data.worlds.new("w"); sc.world = w
    if not w.node_tree: w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = lin("1B2B4D"); w.node_tree.nodes["Background"].inputs[1].default_value = .7
    sc.render.engine = "CYCLES"; sc.cycles.samples = 80; sc.cycles.device = "CPU"; sc.cycles.use_denoising = True
    sc.render.film_transparent = True; sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    sc.render.filepath = os.path.join(out, name + ".png"); bpy.ops.render.render(write_still=True)

# ===================================================================== ordinateur portable
def terminal_texture():
    """deux écrans de terminal empilés : le site fait défiler la texture verticalement en boucle"""
    W, H = 640, 800
    im = Image.new("RGB", (W, H), (14, 24, 48)); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(MONO, 15)
    cream, coral, green, muted = (244, 237, 224), (255, 107, 91), (47, 210, 122), (189, 180, 164)
    lines = [
        (coral, "raphael@kali:~$ ", cream, "nmap -sV 10.0.20.0/24"),
        (muted, "Starting Nmap 7.95", None, ""),
        (cream, "10.0.20.1   22/tcp  open  ssh      OpenSSH 9.6", None, ""),
        (cream, "10.0.20.1  443/tcp  open  https    nginx", None, ""),
        (cream, "10.0.20.12 3389/tcp filtered ms-wbt-server", None, ""),
        (muted, "Nmap done: 256 IP addresses (14 hosts up)", None, ""),
        (coral, "raphael@kali:~$ ", cream, "openssl s_client -connect web01:443"),
        (green, "Verification: OK", None, ""),
        (cream, "Protocol  : TLSv1.3", None, ""),
        (cream, "Cipher    : TLS_AES_256_GCM_SHA384", None, ""),
        (coral, "raphael@kali:~$ ", cream, "sudo ufw status verbose"),
        (green, "Status: active", None, ""),
        (cream, "Default: deny (incoming), allow (outgoing)", None, ""),
        (cream, "22/tcp        ALLOW IN    10.0.10.0/24", None, ""),
        (cream, "443/tcp       ALLOW IN    Anywhere", None, ""),
        (coral, "raphael@kali:~$ ", cream, "tail -f /var/ossec/logs/alerts.log"),
        (coral, "** Alert: sshd brute force attempt", None, ""),
        (muted, "Rule 5712 (level 10) src 203.0.113.42", None, ""),
        (green, "Active response: host blocked (firewall-drop)", None, ""),
        (coral, "raphael@kali:~$ ", cream, "ping -c 2 dc01.corp.local"),
        (cream, "64 bytes from 10.0.10.5: icmp_seq=1 ttl=128", None, ""),
        (cream, "64 bytes from 10.0.10.5: icmp_seq=2 ttl=128", None, ""),
        (coral, "raphael@kali:~$ ", cream, "git commit -m \"durcissement TLS\""),
        (muted, "[main 4f2a9c1] durcissement TLS", None, ""),
    ]
    y = 14; lh = 30
    while y < H - lh:                       # remplit tout le haut, puis la même chose en bas : boucle sans couture
        for c1, t1, c2, t2 in lines:
            if y >= H / 2 - lh: break
            d.text((18, y), t1, font=f, fill=c1)
            if t2: d.text((18 + d.textlength(t1, font=f), y), t2, font=f, fill=c2)
            y += lh
        break
    top = im.crop((0, 0, W, H // 2)); im.paste(top, (0, H // 2))
    p = os.path.join(tex, "terminal.png"); im.save(p); return p

def laptop():
    reset(); k = Kit()
    alu = mat("alu-bleu-nuit", "2A3550", 0.9, 0.3); keys = mat("touches", "0C1220", 0.0, 0.55)
    pad = mat("pave", "323E5C", 0.7, 0.25); dark = mat("bord-ecran", "06080E", 0.1, 0.35)
    coral = mat("pastille-corail", "FF6B5B", 0.2, 0.35); cream = mat("led-a", "F4EDE0", 0, 0.3, emit=3)
    img = bpy.data.images.load(terminal_texture()); img.pack()
    screen = mat("ecran-terminal", emit_img=img)
    W, Dp, T = .32, .22, .014
    k.box((W, Dp, T), (0, 0, T / 2), alu, .005)
    k.box((W - .03, .1, .002), (0, .03, T + .0004), keys)   # cuvette du clavier
    for r in range(5):
        for c in range(13):
            k.box((.0175, .0165, .004), (-.13 + c * .0217, .068 - r * .0205, T + .001), keys, .0018)
    k.box((.1, .062, .0012), (0, -.066, T), pad, .002)
    k.box((.006, .003, .0015), (.14, -.1105, T * .6), cream, .0006)          # voyant d'alimentation
    # écran : pivot sur la charnière (arrière du clavier)
    hinge = bpy.data.objects.new("Ecran", None); bpy.context.scene.collection.objects.link(hinge)
    hinge.location = (0, Dp / 2 - .004, T)
    lid = Kit()
    lid.box((W, .007, .21), (0, Dp / 2 - .004, T + .105), alu, .004)
    lid.box((W - .012, .001, .2), (0, Dp / 2 - .0078, T + .105), dark, .002)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, Dp / 2 - .0085, T + .11), rotation=(math.radians(90), 0, 0))
    s = bpy.context.object; s.scale = (W - .03, .175, 1); bpy.ops.object.transform_apply(scale=True, rotation=True)
    s.data.materials.append(screen); lid.objs.append(s)
    bpy.ops.mesh.primitive_cylinder_add(radius=.016, depth=.0012, location=(0, Dp / 2 + .0002, T + .115), rotation=(math.radians(90), 0, 0))
    c = bpy.context.object; c.data.materials.append(coral); lid.objs.append(c)                     # pastille au dos
    lidm = lid.join("Capot", lid.objs)
    mw = lidm.matrix_world.copy(); lidm.parent = hinge; lidm.matrix_world = mw
    base = k.join("Clavier")
    piv = bpy.data.objects.new("Scene3D", None); bpy.context.scene.collection.objects.link(piv)
    base.parent = piv; hinge.parent = piv; piv.location = (0, 0, -.1)
    hinge.rotation_euler.x = math.radians(-12)   # légèrement plus ouvert que 90°
    export("laptop")
    render("laptop", (.55, -.62, .42), (0, 0, -.02), 62)

# ===================================================================== commutateur
def switch():
    reset(); k = Kit()
    body = mat("chassis-switch", "1B2B4D", 0.75, 0.35); face = mat("facade-switch", "14213D", 0.6, 0.4)
    port = mat("port-rj45", "05070C", 0, 0.6); metal = mat("cage-metal", "B8BEC8", 1.0, 0.3)
    coral = mat("bande-corail", "FF6B5B", 0.3, 0.35); cream = mat("etiquette", "F4EDE0", 0, 0.5)
    plug = mat("fiche-transparente", "D9DEE6", 0.0, 0.15)
    link = mat("led-link", "2FD27A", 0, .2, emit=4)          # lien établi : vert fixe
    off = mat("led-eteinte", "1A2233", 0, .4)               # port libre : voyant éteint
    cab = [mat("cable-corail", "FF6B5B", 0, .45), mat("cable-creme", "F4EDE0", 0, .5), mat("cable-bleu", "3A5BA0", 0, .5)]
    W, D, H = .44, .26, .0445
    k.box((W, D, H), (0, 0, 0), body, .003)
    k.box((W + .004, .004, H), (0, -D / 2 - .002, 0), face, .0015)
    for s in (-1, 1): k.box((.022, .003, H), (s * (W / 2 + .013), -D / 2 - .0015, 0), face, .001)     # oreilles
    k.box((.06, .002, .006), (-.18, -D / 2 - .0045, .012), coral, .0008)
    k.box((.07, .002, .008), (-.17, -D / 2 - .0045, -.008), cream, .0008)
    plugged = []
    for r in range(2):
        for c in range(12):
            x = -.11 + c * .0148 + (c // 6) * .008; z = .0075 if r == 0 else -.0075
            k.box((.013, .006, .0115), (x, -D / 2 - .002, z), metal, .0008)
            k.box((.0105, .006, .009), (x, -D / 2 - .0035, z), port, .0006)
            on = random.random() < .6
            # deux voyants par port : lien (vert fixe) et activité (orange, un matériau par port pour clignoter seul)
            act = mat(f"led-act-{r}-{c}", "FFB547", 0, .2, emit=4) if on else off
            zl = z + .0071 * (1 if r == 0 else -1)
            k.box((.0042, .003, .0024), (x - .0033, -D / 2 - .0058, zl), link if on else off, .0005)
            k.box((.0042, .003, .0024), (x + .0033, -D / 2 - .0058, zl), act, .0005)
            if on: plugged.append((x, z, r))
    for c in range(4):  # cages SFP
        k.box((.014, .006, .009), (.125 + c * .018, -D / 2 - .002, 0), metal, .001)
        k.box((.011, .006, .006), (.125 + c * .018, -D / 2 - .0035, 0), port, .0006)
    for i, (x, z, r) in enumerate(plugged):  # fiches et cordons qui retombent
        k.box((.0105, .014, .0095), (x, -D / 2 - .009, z), plug, .0015)
        m = cab[i % 3]
        drop = .06 + (i % 4) * .015
        k.cable([(x, -D / 2 - .016, z), (x, -D / 2 - .03, z - .004), (x + .004, -D / 2 - .045, z - drop * .6),
                 (x + .01, -D / 2 - .05, z - drop)], m, .0026)
    sw = k.join("Switch")
    piv = bpy.data.objects.new("Scene3D", None); bpy.context.scene.collection.objects.link(piv); sw.parent = piv
    export("switch")
    render("switch", (.42, -.95, .34), (.0, -.05, -.03), 52, (1100, 700))

only = os.environ.get("ONLY")
if only in (None, "laptop"): laptop()
if only in (None, "switch"): switch()
print("OK")
