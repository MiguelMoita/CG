// MyLake.js
import { CGFobject, CGFappearance, CGFshader, CGFtexture } from "../lib/CGF.js";

export class MyLake extends CGFobject {
  constructor(scene, radius = 10, slices = 100) {
    super(scene);
    this.scene   = scene;
    this.radius  = radius;
    this.slices  = slices;
    this.initGeometry();
    this.initAppearance();
  }

  initGeometry() {
    const { slices, radius } = this;
    this.vertices = [];
    this.normals  = [];
    this.texCoords= [];
    this.indices  = [];

    // Vértice central
    this.vertices.push(0, 0, 0);
    this.normals .push(0, 1, 0);
    this.texCoords.push(0.5, 0.5);

    // Anel externo com contorno “ondulado”
    for (let i = 0; i <= slices; i++) {
      const t = i / slices;
      const theta = t * 2 * Math.PI;

      // perturbação suave: soma de duas senóides de frequências diferentes
      const wobble = 1
        + 0.15 * Math.sin(4 * theta)
        + 0.08 * Math.sin(7 * theta + 1.3);

      const r = radius * wobble;
      const x = r * Math.cos(theta);
      const z = r * Math.sin(theta);

      this.vertices.push(x, 0, z);
      this.normals .push(0, 1, 0);

      this.texCoords.push(
        0.5 + 0.5 * (x / (radius * 1.3)),
        0.5 + 0.5 * (z / (radius * 1.3))
      );
    }

    for (let i = 1; i <= slices; i++) {
      this.indices.push(0, i, i + 1);
    }

    this.primitiveType = this.scene.gl.TRIANGLES;
    this.initGLBuffers();
  }

  initAppearance() {
    // texturas
    this.waterTex = new CGFtexture(this.scene, "textures/waterTex.jpg");
    this.waterMap = new CGFtexture(this.scene, "textures/waterMap.jpg");
    [this.waterTex, this.waterMap].forEach(tex => {
      if (!tex || !tex.texture) return; // só tenta se existir e estiver carregada
      const gl = this.scene.gl;
      tex.bind();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    });

    // material base
    this.appearance = new CGFappearance(this.scene);
    this.appearance.setAmbient (0.1,0.1,0.3,1);
    this.appearance.setDiffuse (0.2,0.4,0.7,1);
    this.appearance.setSpecular(0.6,0.6,0.8,1);
    this.appearance.setShininess(50);
    this.appearance.setTexture(this.waterTex);
    this.appearance.setTextureWrap("REPEAT","REPEAT");

    this.shader = new CGFshader(
      this.scene.gl,
      "shaders/lake.vert",
      "shaders/lake.frag"
    );
    this.shader.setUniformsValues({
      uSampler:   0,
      uSampler2:  1,
      timeFactor: 0,
      normScale:  0.05,
      Direction1: [ -0.2, 0.0, -0.7 ],
      Direction2: [  1.0, 0.0,  0.0 ],
      Direction3: [ -0.5, 0.0,  0.5 ],
      WaveLength1: 4.5,
      WaveLength2: 3.0,
      WaveLength3: 1.8,
      WaveHeight1: 0.07,
      WaveHeight2: 0.05,
      WaveHeight3: 0.04,
      Steepness1: 0.3,
      Steepness2: 0.3,
      Steepness3: 0.4,
      TimeShift1: 1.0,
      TimeShift2: 1.0,
      TimeShift3: 1.0
    });
  }

  update(t) {
    this.shader.setUniformsValues({ timeFactor: t / 100 % 100 });
  }

  display() {
    this.scene.setActiveShader(this.shader);
    this.waterTex.bind(0);
    this.waterMap.bind(1);

    this.scene.pushMatrix();
      this.scene.rotate(-Math.PI, 1, 0, 0);
      this.appearance.apply();
      super.display();
    this.scene.popMatrix();
    this.scene.setActiveShader(this.scene.defaultShader);
  }
}
