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
    const N = 15; // Número de chamas
    this.vertices = [];
    this.indices = [];
    this.texCoords = [];

    for (let i = 0; i < N; i++) {
      // Ângulo base da chama
      const angle = Math.random() * 2 * Math.PI;

      // Ângulo de rotação extra para variar a orientação da chama
      const extraAngle = (Math.random() - 0.5) * Math.PI; // entre -90º e +90º
      const finalAngle = angle + extraAngle;

      const h = 0.6 + Math.random() * 0.6; // entre 0.6 e 1.2

      const r = this.size * (0.05 + Math.random() * 0.15);
      const cx = r * Math.cos(finalAngle);
      const cz = r * Math.sin(finalAngle);

      const w = 0.05 + Math.random() * 0.1;
      const sideAngle = finalAngle + Math.PI / 2;
      const wx = w * Math.cos(sideAngle);
      const wz = w * Math.sin(sideAngle);

      this.vertices.push(
        cx, 0, cz,                    // base
        cx, h, cz,                    // topo 
        cx + wx, h * 0.5, cz + wz     // lateral
      );

      const base = i * 3;
      // Face frontal
      this.indices.push(base, base + 1, base + 2);
      // Face traseira (dupla face)
      this.indices.push(base + 2, base + 1, base);

      this.texCoords.push(0, 0, 0, 1, 1, 1);
      this.texCoords.push(0, 0, 0, 1, 1, 1); // opcional, repete para manter o array correto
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
    this.scene.pushMatrix();
      super.display();
    this.scene.popMatrix();
  }
}
