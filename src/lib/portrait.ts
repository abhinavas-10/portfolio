import * as T from "three";

export function mountPortrait(canvas: HTMLCanvasElement, photo: HTMLImageElement) {
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-330, 330, 330, -330, 1, 2500);
  camera.position.z = 1000;
  const model = new T.Group();
  scene.add(model);
  const tex = new T.Texture(photo);
  tex.needsUpdate = true;
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 1;
  tex.generateMipmaps = false;
  tex.minFilter = T.LinearFilter;
  const material = new T.ShaderMaterial({
    uniforms: { photo: { value: tex } },
    vertexShader: `varying vec2 ST;varying vec3 N;
 void main(){ST=uv; N=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 ST;varying vec3 N;uniform sampler2D photo;
 void main(){
 vec3 n=normalize(N);
 vec3 base=texture2D(photo,ST).rgb; if(ST.y>.8432) base*=1.-.82*smoothstep(.08,.32,base.g);
 float rim=pow(max(0.,dot(n,normalize(vec3(-1.,.4,-.22)))),3.);
 float line=pow(max(0.,dot(n,normalize(vec3(1.,.4,-.27)))),4.);
 vec3 col=base*(1.0+.13*n.y-.075*n.x)+rim*vec3(.048,.09,.012)+line*vec3(.04,.05,.034);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
  });
  const { exp, cos, sin, PI } = Math;
  // Cross-sections are [height from top, left, right, center depth, radius] in source pixels.
  function loft(
    rows: [number, number, number, number, number][],
    shape: (x: number, y: number, c: number) => number,
    uvClamp: (x: number, y: number, l: number, r: number) => [number, number],
    name: string,
  ) {
    const geo = new T.BufferGeometry(),
      pos = [],
      uv = [],
      tri = [];
    const N = 160,
      top = rows[0]![0],
      bot = rows.at(-1)![0];
    let i = 0;
    for (let y = top; y <= bot; y += 2) {
      let k = 1;
      while (rows[k]![0] < y) k++;
      const a = rows[k - 1]!,
        b = rows[k]!,
        f = (y - a[0]) / (b[0] - a[0]);
      const lerp = (j: number) => a[j]! + f * (b[j]! - a[j]!);
      const L = lerp(1),
        R = lerp(2),
        zc = lerp(3),
        depth = lerp(4);
      for (let j = 0; j < N; j++) {
        const ang = (2 * PI * j) / N,
          c = cos(ang),
          s = sin(ang),
          x = (L + R) / 2 + (s * (R - L)) / 2;
        const z = zc + depth * (c > 0 ? 0.76 * c + 0.24 * c * c : c) + (c > 0 ? shape(x, y, c) : 0);
        pos.push(x - 535, 530 - y, z - 45);
        const [rawU, v] = uvClamp(x, y, L, R);
        let u = rawU;
        if (c < 0) {
          u += (x < (L + R) / 2 ? 1 : -1) * Math.min(12, (R - L) * 0.16) * Math.min(1, -c * 4);
        }
        // Only the 512 × 640 texture region beginning at (256, 256) ships to the browser.
        uv.push((u - 256) / 512, 1 - (v - 256) / 640);
        if (i > 0) {
          const h = (i - 1) * N + j,
            r = (i - 1) * N + ((j + 1) % N);
          tri.push(h, h + N, r, r, h + N, r + N);
        }
      }
      i++;
    }
    for (let j = 1; j < N - 1; j++) {
      const q = (i - 1) * N;
      tri.push(0, j, j + 1, q, q + j + 1, q + j);
    }
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(tri);
    geo.computeVertexNormals();
    const mesh = new T.Mesh(geo, material);
    mesh.name = name;
    model.add(mesh);
  }
  function face(x: number, y: number, c: number) {
    const g = (u: number, v: number, w: number, h: number) =>
      exp(-(((x - u) / w) ** 2 + ((y - v) / h) ** 2));
    const brow = 8 * g(602, 418, 34, 9) + 6 * g(660, 418, 17, 10);
    const eyes = -9 * g(602, 445, 24, 14) - 6 * g(658, 443, 11, 10);
    const nose = 19 * g(642, 455, 12, 25) + 25 * g(652, 478, 18, 12) + 11 * g(632, 488, 10, 8);
    const cheeks = 11 * g(579, 473, 36, 24) + 6 * g(653, 469, 23, 24);
    const mouth = 7 * g(636, 521, 29, 6) + 6 * g(638, 534, 23, 6) - 4 * g(637, 548, 26, 6);
    const chin = 13 * g(624, 565, 25, 20);
    const ear = 15 * g(471, 481, 20, 32) - 8 * g(474, 473, 9, 11);
    const hair = 5 * g(497, 342, 42, 45) + 8 * g(577, 314, 35, 25) + 9 * g(450, 371, 20, 30);
    return (
      (nose + eyes + brow + cheeks + mouth + chin + ear + hair) * Math.tanh(c * 4) +
      c * (x - 550) * 0.17
    );
  }
  loft(
    [
      [275, 566, 583, 4, 5],
      [278, 553, 592, 4, 23],
      [281, 527, 604, 4, 37],
      [286, 505, 619, 4, 54],
      [293, 487, 633, 4, 65],
      [302, 467, 641, 3, 78],
      [310, 457, 647, 3, 86],
      [324, 446, 652, 3, 99],
      [339, 435, 649, 4, 112],
      [353, 432, 650, 4, 118],
      [374, 428, 658, 4, 126],
      [382, 427, 660, 4, 128],
      [392, 425, 663, 5, 129],
      [402, 424, 666, 5, 130],
      [409, 423, 670, 5, 130],
      [416, 424, 673, 5, 129],
      [428, 427, 669, 6, 128],
      [435, 426, 666, 6, 127],
      [441, 430, 667, 6, 127],
      [454, 437, 662, 6, 125],
      [468, 445, 670, 7, 124],
      [478, 449, 672, 8, 122],
      [490, 454, 673, 10, 119],
      [505, 466, 671, 13, 115],
      [518, 485, 671, 18, 111],
      [530, 504, 667, 22, 105],
      [549, 529, 658, 29, 95],
      [560, 549, 656, 36, 86],
      [570, 567, 655, 42, 78],
      [577, 579, 654, 48, 68],
      [586, 600, 649, 56, 52],
      [590, 615, 641, 61, 34],
      [592, 622, 634, 63, 15],
    ],
    face,
    (x, y, l, r) => [Math.max(l + 1.2, Math.min(r - 1.2, x)), y],
    "Head",
  );
  loft(
    [
      [472, 494, 578, -32, 36],
      [518, 485, 593, -34, 67],
      [542, 486, 600, -30, 80],
      [563, 485, 601, -30, 83],
      [583, 476, 600, -26, 86],
      [602, 470, 609, -26, 88],
      [642, 461, 631, -23, 92],
      [686, 449, 652, -12, 108],
      [738, 462, 656, -8, 97],
    ],
    () => 0,
    (x, y, l, r) => [x, Math.max(y, Math.min(598, 536 + 0.55 * (x - 485)))],
    "Neck",
  );
  loft(
    [
      [566, 478, 480, -49, 3],
      [580, 472, 495, -49, 18],
      [590, 462, 532, -49, 30],
      [592, 443, 549, -48, 33],
      [600, 440, 606, -46, 59],
      [625, 433, 627, -40, 92],
      [637, 409, 637, -33, 105],
      [647, 392, 649, -28, 112],
      [663, 370, 683, -20, 122],
      [679, 347, 704, -12, 132],
      [693, 311, 713, -9, 139],
      [703, 294, 716, -8, 144],
      [711, 284, 718, -7, 146],
      [720, 279, 719, -6, 148],
      [728, 277, 720, -5, 151],
      [758, 275, 724, -4, 158],
      [784, 277, 733, -2, 163],
      [817, 285, 745, 0, 169],
      [845, 280, 749, 2, 171],
      [880, 275, 764, 3, 171],
    ],
    (x, y, c) => {
      const g = (u: number, v: number, w: number, h: number) =>
        exp(-(((x - u) / w) ** 2 + ((y - v) / h) ** 2));
      return (
        c *
        (16 * g(330, 768, 50, 90) -
          14 * g(392, 811, 20, 100) +
          12 * g(481 + (y - 650) * 0.58, y, 32, 1) +
          8 * g(640, 700, 16, 50) -
          0.12 * (x - 510))
      );
    },
    (x, y, l, r) => [Math.min(r - 1, Math.max(l + 2, x)), y],
    "Jacket",
  );

  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  function paint() {
    renderer.render(scene, camera);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const s = Math.max(640 / h, 540 / w);
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(w, h, false);
    camera.left = (-w * s) / 2;
    camera.right = (w * s) / 2;
    camera.top = (h * s) / 2;
    camera.bottom = (-h * s) / 2;
    camera.updateProjectionMatrix();
    paint();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  // Stay within the portion of the face visible in the reference photo.
  function rotate(dx: number, dy: number) {
    const yaw = T.MathUtils.clamp(model.rotation.y + dx, -0.145, 0.195);
    const pitch = T.MathUtils.clamp(model.rotation.x + dy, -0.112, 0.112);
    model.rotation.set(pitch, yaw, 0, "YXZ");
    paint();
  }
  function reset() {
    model.rotation.set(0, 0, 0, "YXZ");
    paint();
  }
  function dispose() {
    observer.disconnect();
    model.children.forEach((child) => {
      if (child instanceof T.Mesh) child.geometry.dispose();
    });
    material.dispose();
    tex.dispose();
    renderer.dispose();
  }
  return { rotate, reset, dispose };
}
