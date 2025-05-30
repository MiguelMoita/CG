import { CGFobject, CGFshader, CGFtexture } from '../lib/CGF.js';

export class MyTerrain extends CGFobject {
  constructor(scene, size = 400, divisions = 200) {
    super(scene);
    this.size = size;
    this.divs = divisions;

    // carregar texturas
    this.grassTex = new CGFtexture(scene, 'textures/grassTex.jpg');
    this.waterTex = new CGFtexture(scene, 'textures/waterTex.jpg');
    this.maskTex  = new CGFtexture(scene, 'textures/mask.png');
    this.waterMap = new CGFtexture(scene, 'textures/waterMap.jpg');

    this.initGeometry();
    this.initShader();
  }

  initGeometry() {
    const { divs, size } = this;
    this.vertices = [];
    this.normals  = [];
    this.texCoords= [];
    this.indices  = [];

    for (let i = 0; i <= divs; i++) {
      for (let j = 0; j <= divs; j++) {
        const x = -size/2 + size * j/divs;
        const z = -size/2 + size * i/divs;
        this.vertices.push(x, 0, z);
        this.normals .push(0,1,0);
        this.texCoords.push(j/divs, i/divs);
      }
    }
    for (let i = 0; i < divs; i++) {
      for (let j = 0; j < divs; j++) {
        const a = i*(divs+1)+j;
        const b = a+1;
        const c = a+divs+1;
        const d = c+1;
        this.indices.push(a,c,b, b,c,d);
      }
    }

    this.primitiveType = this.scene.gl.TRIANGLES;
    this.initGLBuffers();
  }

  initShader() {
    this.shader = new CGFshader(
      this.scene.gl,
      'shaders/terrain.vert',
      'shaders/terrain.frag'
    );
    // liga os três samplers
    this.shader.setUniformsValues({
        uGrass: 0,
        uWater: 1,
        uMask: 2,
        uWaterMap: 3,
        normScale: 2,
        timeFactor: 0,
      // parâmetros de onda (exemplo)
      dir1:       [1,0,0],
      wl1:        12.0,
      wh1:        0.1,
      sd1:        0.5,
      ts1:        1.3,
      dir2:       [0,1,0],
      wl2:        9.0,
      wh2:        0.06,
      sd2:        0.6,
      ts2:        0.7
    });
  }

  update(t) {
    this.shader.setUniformsValues({ timeFactor: t/1000 });
  }

  display() {
    // bind das texturas
    this.scene.setActiveShader(this.shader);
    this.grassTex.bind(0);
    this.waterTex.bind(1);
    this.maskTex .bind(2);
    this.waterMap.bind(3); 

    super.display();

    this.scene.setActiveShader(this.scene.defaultShader);
  }
}
