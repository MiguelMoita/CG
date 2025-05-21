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
    const N = 50; // número de chamas
    this.vertices = [];
    this.indices = [];
    this.texCoords = [];
  
    for (let i = 0; i < N; i++) {
      const angle = Math.random() * 2 * Math.PI;
  
      const h = 0.6 + Math.random() * 0.6; // entre 0.6 e 1.2
  
      const r = this.size * (0.05 + Math.random() * 0.15);
      const cx = r * Math.cos(angle);
      const cz = r * Math.sin(angle);
  
      const w = 0.05 + Math.random() * 0.1;
      const sideAngle = angle + Math.PI / 2;
      const wx = w * Math.cos(sideAngle);
      const wz = w * Math.sin(sideAngle);
  
      this.vertices.push(
        cx, 0, cz,                    // base
        cx, h, cz,                    // topo 
        cx + wx, h * 0.5, cz + wz     // lateral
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
