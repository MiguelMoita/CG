// MyLake.js
import { CGFobject, CGFappearance, CGFshader, CGFtexture } from "../lib/CGF.js";

export class MyLake extends CGFobject {
  constructor(scene, radius = 10, slices = 100) {
    super(scene);
    this.scene = scene;
    this.radius = radius;
    this.slices = slices;

    this.initGeometry();
    this.initAppearance();
  }

  initGeometry() {
    const { slices, radius } = this;
    this.vertices = [];
    this.indices  = [];
    this.normals  = [];
    this.texCoords= [];

    // centro
    this.vertices.push(0,0,0);
    this.normals.push(0,1,0);
    this.texCoords.push(0.5,0.5);

    // anel exterior
    for (let i = 0; i <= slices; i++) {
      const theta = (i / slices) * Math.PI * 2;
      // ligeiro jitter para borda 
      const r = radius * (0.9 + 0.1 * Math.random());
      const x = r * Math.cos(theta);
      const z = r * Math.sin(theta);

      this.vertices.push(x, 0, z);
      this.normals.push(0,1,0);
      this.texCoords.push(0.5 + 0.5 * (x/radius), 0.5 + 0.5 * (z/radius));
    }

    // índices em triângulos 
    for (let i = 1; i <= slices; i++) {
      this.indices.push(0, i, i+1);
    }

    this.primitiveType = this.scene.gl.TRIANGLES;
    this.initGLBuffers();
  }

  initAppearance() {
    this.waterTex = new CGFtexture(this.scene, "textures/waterTex.jpg");
    this.waterMap = new CGFtexture(this.scene, "textures/waterMap.jpg");

    // forçar wrap
    [this.waterTex,this.waterMap].forEach(t => {
      t.bind();
      const gl = this.scene.gl;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    });

    this.appearance = new CGFappearance(this.scene);
    this.appearance.setAmbient(0.1,0.1,0.3,1);
    this.appearance.setDiffuse(0.2,0.4,0.7,1);
    this.appearance.setSpecular(0.6,0.6,0.8,1);
    this.appearance.setShininess(50);
    this.appearance.setTexture(this.waterTex);
    this.appearance.setTextureWrap('REPEAT','REPEAT');

    this.shader = new CGFshader(
      this.scene.gl,
      "shaders/lake.vert",
      "shaders/lake.frag"
    );
    this.shader.setUniformsValues({ uSampler:0, uSampler2:1, timeFactor:0, normScale:1.0 });
  }

  update(t) {
    this.shader.setUniformsValues({ timeFactor: t/100 });
  }

  display() {
    this.scene.setActiveShader(this.shader);
    this.waterTex.bind(0);
    this.waterMap.bind(1);

    this.scene.pushMatrix();
      
      this.scene.translate(10, 0.01, 10);
      this.scene.rotate(-Math.PI,1,0,0);
      this.appearance.apply();
      super.display();
    this.scene.popMatrix();

    this.scene.setActiveShader(this.scene.defaultShader);
  }
}
