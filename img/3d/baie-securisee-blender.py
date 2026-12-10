"""Baie serveur 19" réaliste aux couleurs du portfolio (bleu marine, crème, corail), exportée en GLB + rendu de secours.
Objets nommés pour l'animation web : « Porte » (pivot sur la charnière), matériaux « led-a/b/c » (voyants qui clignotent).
Usage : python rack3d.py <dossier_sortie>   (Blender 4.2+ ou le module bpy)"""
import bpy, math, sys, os, random
from mathutils import Vector
from PIL import Image, ImageDraw

out = sys.argv[-1]; os.makedirs(out, exist_ok=True)
tex_dir = os.path.join(out, "_tex"); os.makedirs(tex_dir, exist_ok=True)
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------------------------------------------------------------- textures (motifs répétés)
def save(img, name):
    p = os.path.join(tex_dir, name); img.save(p); return p

def perf_door():   # tôle perforée : trous ronds transparents
    im = Image.new("RGBA", (64, 64), (20, 26, 42, 255)); d = ImageDraw.Draw(im)
    d.ellipse((14, 14, 50, 50), fill=(0, 0, 0, 0)); return save(im, "porte-perforee.png")

def hex_bezel():   # façade serveur : alu brossé percé en nid d'abeille
    s = 64; im = Image.new("RGB", (s, s), (150, 156, 166)); d = ImageDraw.Draw(im)
    for y in range(s):  # brossage horizontal léger
        v = random.randint(-10, 10); d.line((0, y, s, y), fill=(150 + v, 156 + v, 166 + v))
    for cx, cy in ((16, 16), (48, 16), (0, 48), (32, 48), (64, 48)):
        pts = [(cx + 11 * math.cos(math.radians(60 * k + 30)), cy + 11 * math.sin(math.radians(60 * k + 30))) for k in range(6)]
        d.polygon(pts, fill=(18, 22, 34))
    return save(im, "facade-nid-abeille.png")

def slots():       # obturateurs : fentes d'aération
    im = Image.new("RGB", (64, 32), (28, 36, 58)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((8, 9, 56, 23), 6, fill=(10, 14, 24)); return save(im, "fentes.png")

def load(path, closest=False):
    img = bpy.data.images.load(path); img.pack(); return img

# ---------------------------------------------------------------- matériaux
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1]

def mat(name, hexc="FFFFFF", metal=0.0, rough=0.5, emit=0.0, img=None, alpha_clip=False):
    m = bpy.data.materials.new(name)
    nt = m.node_tree if m.node_tree else None
    if nt is None:
        m.use_nodes = True; nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(hexc)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    if emit:
        b.inputs["Emission Color"].default_value = lin(hexc)
        b.inputs["Emission Strength"].default_value = emit
    if img:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = img
        nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
        if alpha_clip:  # Arrondi = découpe nette, exporté en alphaMode MASK
            r = nt.nodes.new("ShaderNodeMath"); r.operation = "ROUND"
            nt.links.new(t.outputs["Alpha"], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs["Alpha"])
            m.surface_render_method = "DITHERED"
    return m

M = dict(
    frame=mat("baie-cadre", "141B2E", 0.75, 0.42),          # acier thermolaqué bleu nuit
    panel=mat("baie-flancs", "14213D", 0.55, 0.5),
    rail=mat("rails", "9AA1AD", 1.0, 0.35),
    chrome=mat("poignee", "C8CDD4", 1.0, 0.18),
    face=mat("facade-sombre", "1B2B4D", 0.6, 0.38),
    body=mat("chassis", "2A3245", 0.8, 0.4),
    bezel=mat("facade-serveur", img=load(hex_bezel()), metal=0.85, rough=0.32),
    slots=mat("obturateur", img=load(slots()), metal=0.5, rough=0.5),
    door=mat("porte-perforee", img=load(perf_door()), metal=0.7, rough=0.45, alpha_clip=True),
    coral=mat("pare-feu-corail", "FF6B5B", 0.35, 0.3),
    cream=mat("etiquette-creme", "F4EDE0", 0.0, 0.55),
    port=mat("port-rj45", "07090F", 0.0, 0.6),
    caddy=mat("tiroir-disque", "3A4458", 0.7, 0.35),
    cable_c=mat("cable-corail", "FF6B5B", 0.0, 0.45),
    cable_w=mat("cable-creme", "F4EDE0", 0.0, 0.5),
    cable_n=mat("cable-bleu", "3A5BA0", 0.0, 0.5),
    screen=mat("ecran-onduleur", "9FD8B5", 0, 0.2, emit=2.0),
    led_a=mat("led-a", "2FD27A", 0, 0.2, emit=4),
    led_b=mat("led-b", "FF6B5B", 0, 0.2, emit=4),
    led_c=mat("led-c", "FFB547", 0, 0.2, emit=4),
)

# ---------------------------------------------------------------- géométrie
objs = []
def box(size, loc, m, bevel=0.0, keep=True):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(scale=True)
    if bevel:
        bv = o.modifiers.new("b", "BEVEL"); bv.width = bevel; bv.segments = 2; bv.limit_method = "ANGLE"
        bpy.ops.object.modifier_apply(modifier="b")
    o.data.materials.append(m)
    if keep: objs.append(o)
    return o

def panel(w, h, loc, m, tile, keep=True):
    """plan vertical tourné vers l'avant (-Y), UV répétés pour garder les motifs à la bonne échelle"""
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=(math.radians(90), 0, 0))
    o = bpy.context.object; o.scale = (w, h, 1); bpy.ops.object.transform_apply(scale=True, rotation=True)
    for lp in o.data.uv_layers.active.data:
        lp.uv = (lp.uv.x * w / tile, lp.uv.y * h / tile)
    o.data.materials.append(m)
    if keep: objs.append(o)
    return o

def cable(points, m, r=0.0032):
    cu = bpy.data.curves.new("cable", "CURVE"); cu.dimensions = "3D"
    cu.bevel_depth = r; cu.bevel_resolution = 3; cu.resolution_u = 10
    sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(points) - 1)
    for bp, p in zip(sp.bezier_points, points):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = "AUTO"
    o = bpy.data.objects.new("cable", cu); sc.collection.objects.link(o); o.data.materials.append(m)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.convert(target="MESH"); o.select_set(False); objs.append(o)

U = 0.0445; NU = 24
W, D = 0.60, 0.62
Z0 = 0.09                     # socle
H = Z0 + NU * U + 0.07
YF = -D / 2 + 0.06            # plan des façades (en retrait derrière la porte)
EW = 0.483                    # largeur 19 pouces

# cadre, flancs, toit, socle, pieds
for x in (-W / 2 + .02, W / 2 - .02):
    for y in (-D / 2 + .02, D / 2 - .02):
        box((.04, .04, H), (x, y, H / 2), M["frame"], .004)
for x in (-W / 2 + .004, W / 2 - .004):
    box((.008, D - .04, H - .02), (x, 0, H / 2), M["panel"], .002)
box((W - .02, .008, H - .02), (0, D / 2 - .004, H / 2), M["panel"], .002)
box((W, D, .03), (0, 0, H - .015), M["frame"], .006)
box((W, D, Z0 - .02), (0, 0, (Z0 - .02) / 2 + .02), M["frame"], .006)
for x in (-W / 2 + .06, W / 2 - .06):
    for y in (-D / 2 + .06, D / 2 - .06):
        bpy.ops.mesh.primitive_cylinder_add(radius=.022, depth=.02, location=(x, y, .01)); c = bpy.context.object
        c.data.materials.append(M["chrome"]); objs.append(c)
# montants 19" percés
for x in (-EW / 2 - .012, EW / 2 + .012):
    box((.024, .012, NU * U), (x, YF + .006, Z0 + NU * U / 2), M["rail"], .001)
    for k in range(NU * 3):
        box((.007, .004, .007), (x, YF - .0005, Z0 + (k + .5) * U / 3), M["port"])

def uz(u, n=1):  # centre vertical d'un équipement de n U posé à la position u (0 = en bas)
    return Z0 + (u + n / 2) * U

def ears(z, n):  # oreilles de fixation et poignées
    for s in (-1, 1):
        box((.02, .006, n * U - .004), (s * (EW / 2 + .004), YF - .003, z), M["face"], .001)
        if n >= 2:
            box((.01, .02, n * U * .6), (s * (EW / 2 - .004), YF - .014, z), M["chrome"], .003)

def leds(x, z, mats):
    for i, m in enumerate(mats):
        box((.005, .004, .004), (x + i * .01, YF - .004, z), m, .0008)

def ports(x0, z, count, rows=2, pitch=.0145):
    for r in range(rows):
        for k in range(count // rows):
            box((.012, .006, .01), (x0 + k * pitch + (k // 6) * .006, YF - .002, z + (r - .5) * .0135), M["port"], .0008)

def server(u, n=2, bays=8):
    z = uz(u, n)
    box((EW - .01, .5, n * U - .003), (0, YF + .25, z), M["body"])
    panel(EW - .01, n * U - .004, (0, YF - .001, z), M["bezel"], .02)
    bw = .028
    for k in range(bays):  # tiroirs de disques avec voyant
        x = -EW / 2 + .03 + k * (bw + .004)
        box((bw, .008, n * U - .014), (x + bw / 2, YF - .005, z), M["caddy"], .0015)
        box((bw * .7, .003, .006), (x + bw / 2, YF - .009, z - n * U / 2 + .014), M["chrome"], .001)
        box((.004, .004, .004), (x + bw - .005, YF - .01, z + n * U / 2 - .012), random.choice([M["led_a"], M["led_a"], M["led_c"]]), .0006)
    box((.07, .004, .012), (EW / 2 - .07, YF - .004, z + .01), M["cream"], .001)   # étiquette
    leds(EW / 2 - .1, z - .012, [M["led_a"], M["led_b"], M["led_a"]])
    ears(z, n)

def onu(u, n, m, tile=None):
    z = uz(u, n)
    if tile: panel(EW - .01, n * U - .004, (0, YF - .001, z), m, tile)
    else: box((EW - .01, .012, n * U - .003), (0, YF, z), m, .002)
    ears(z, n); return z

# empilement de bas en haut
z = onu(0, 3, M["face"])                                       # onduleur 3U
box((.09, .004, .04), (-.12, YF - .007, z + .01), M["screen"], .002)
for k in range(4): box((.012, .004, .012), (.02 + k * .022, YF - .007, z + .01), M["chrome"], .002)
leds(.13, z + .01, [M["led_a"], M["led_a"]])
onu(3, 2, M["slots"], .0445 / 1)                                # obturateur
server(5, 2, 12)                                               # stockage
server(7, 2, 8); server(9, 2, 8); server(11, 2, 8)             # serveurs de virtualisation
onu(13, 1, M["slots"], .0445)
onu(14, 2, M["slots"], .0445)
z_fw = onu(16, 1, M["coral"])                                  # pare-feu (façade corail)
ports(-.2, z_fw, 8, 1); leds(.05, z_fw, [M["led_a"], M["led_b"], M["led_c"]])
box((.06, .004, .012), (.17, YF - .009, z_fw), M["cream"], .001)
z_sw = onu(17, 1, M["face"])                                   # commutateur 24 ports
ports(-.215, z_sw, 24); leds(.17, z_sw + .006, [M["led_a"]] * 4); leds(.17, z_sw - .006, [M["led_c"], M["led_a"], M["led_a"], M["led_c"]])
onu(18, 1, M["face"])                                          # passe-câbles
for k in range(5): box((.03, .03, .03), (-.2 + k * .1, YF - .016, uz(18)), M["face"], .004)
z_pp = onu(19, 1, M["face"])                                   # panneau de brassage
ports(-.215, z_pp, 24)
box((EW - .06, .004, .006), (0, YF - .004, z_pp + .0185), M["cream"], .001)
onu(20, 2, M["slots"], .0445); onu(22, 2, M["slots"], .0445)

# cordons de brassage : du panneau au commutateur en passant devant le passe-câbles
cols = [M["cable_c"], M["cable_w"], M["cable_n"], M["cable_c"], M["cable_w"], M["cable_c"]]
for k in range(10):
    xp = -.215 + k * .0145 + (k // 6) * .006 + (k % 2) * 0
    zp = z_pp - .00675 if k % 2 else z_pp + .00675
    xs = -.215 + k * .0145 + (k // 6) * .006
    zs = z_sw + .00675 if k % 2 else z_sw - .00675
    sag = .028 + (k % 3) * .006
    cable([(xp, YF - .006, zp), (xp + .005, YF - sag, zp - .01), (xs + .01, YF - sag - .005, uz(18)),
           (xs, YF - sag + .004, zs + .01), (xs, YF - .006, zs)], cols[k % len(cols)])

# ---------------------------------------------------------------- porte perforée sur charnière (à gauche)
hx, hy = -W / 2 + .01, -D / 2 - .012
door = bpy.data.objects.new("Porte", None); sc.collection.objects.link(door); door.location = (hx, hy, 0)
dw, dh = W - .03, H - .03
dparts = [panel(dw - .06, dh - .08, (hx + dw / 2, hy, H / 2), M["door"], .009, keep=False)]
for (sx, sz, px, pz) in [(.03, dh, .015, H / 2), (.03, dh, dw - .015, H / 2), (dw, .04, dw / 2, H - .035), (dw, .04, dw / 2, .035)]:
    dparts.append(box((sx, .012, sz), (hx + px, hy, pz), M["frame"], .003, keep=False))
dparts.append(box((.018, .03, .16), (hx + dw - .035, hy - .02, H * .55), M["chrome"], .006, keep=False))     # poignée
dparts.append(box((.028, .016, .03), (hx + dw - .035, hy - .04, H * .55 - .05), M["coral"], .006, keep=False))  # serrure
for p in dparts:
    mw = p.matrix_world.copy(); p.parent = door; p.matrix_world = mw

# ---------------------------------------------------------------- assemblage et export
bpy.ops.object.select_all(action="DESELECT")
for o in objs: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); rack = objs[0]; rack.name = "Baie"
piv = bpy.data.objects.new("Scene3D", None); sc.collection.objects.link(piv)
rack.parent = piv; door.parent = piv
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
piv.location = (0, 0, -H / 2)
bpy.ops.export_scene.gltf(filepath=os.path.join(out, "baie-securisee.glb"), export_format="GLB",
                          export_apply=True, export_yup=True, export_image_format="WEBP")

# ---------------------------------------------------------------- rendu de secours (porte entrouverte)
door.rotation_euler.z = math.radians(-62)
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam)
cam.location = (1.75, -2.75, .5); cam.data.lens = 62
cam.rotation_euler = (Vector((-.02, 0, -.06)) - cam.location).to_track_quat("-Z", "Y").to_euler(); sc.camera = cam
for loc, e, col, sz in [((2.2, -2.2, 2.4), 420, "F4EDE0", 2.5), ((-2.6, -1.2, 1.0), 160, "FF6B5B", 2), ((.5, 2.6, 2.2), 260, "9FB7FF", 2)]:
    L = bpy.data.objects.new("L", bpy.data.lights.new("L", "AREA")); sc.collection.objects.link(L)
    L.location = loc; L.data.energy = e; L.data.size = sz; L.data.color = lin(col)[:3]
    L.rotation_euler = (-Vector(loc)).to_track_quat("-Z", "Y").to_euler()
w = bpy.data.worlds.new("w"); sc.world = w
if not w.node_tree: w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = lin("1B2B4D"); w.node_tree.nodes["Background"].inputs[1].default_value = .7
sc.render.engine = "CYCLES"; sc.cycles.samples = 96; sc.cycles.device = "CPU"; sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = 900, 1100
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
sc.render.filepath = os.path.join(out, "baie-securisee.png")
bpy.ops.render.render(write_still=True)
print("OK")
