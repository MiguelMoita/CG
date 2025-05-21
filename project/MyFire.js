// MyFire.js
import { CGFobject, CGFshader } from "../lib/CGF.js";

export class MyFire extends CGFobject {
  constructor(scene, x,z, size=1) {
    super(scene);
    this.scene = scene;
    this.x = x; this.z = z;
    this.size = size;
    this.initGeometry();
    this.initShader();
  }

  initGeometry() {
    const N = 60; // mais triângulos para densidade
    this.vertices = [];
    this.indices = [];
    this.texCoords = [];
  
    for (let i = 0; i < N; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const h = 1.2 + Math.random() * 2.5; // altura mais variada
      const r = this.size * (0.3 + Math.random() * 0.7); // espalha mais
      const w = 0.15 + Math.random() * 0.3;
  
      const cx = r * Math.cos(angle);
      const cz = r * Math.sin(angle);
  
      const sideAngle = angle + Math.PI / 2;
      const wx = w * Math.cos(sideAngle);
      const wz = w * Math.sin(sideAngle);
  
      this.vertices.push(
        cx, 0, cz,
        cx, h, cz,
        cx + wx, h / 2, cz + wz
      );
  
      const base = i * 3;
      this.indices.push(base, base + 1, base + 2);
      this.texCoords.push(0, 0, 0, 1, 1, 1);
    }
  
    this.primitiveType = this.scene.gl.TRIANGLES;
    this.initGLBuffers();
  }
  

  initShader() {
    this.shader = new CGFshader(
      this.scene.gl,
      "shaders/fire.vert",
      "shaders/fire.frag"
    );
    this.shader.setUniformsValues({ timeFactor:0 });
  }

  update(t) {
    this.shader.setUniformsValues({ timeFactor: t/200 });
  }

  display() {
    this.scene.setActiveShader(this.shader);
    this.scene.pushMatrix();
      super.display();
    this.scene.popMatrix();
    this.scene.setActiveShader(this.scene.defaultShader);
  }
}
