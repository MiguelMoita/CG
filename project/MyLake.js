import { CGFobject, CGFappearance, CGFshader, CGFtexture } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";

export class MyLake extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;

        // Plano com UV 0→20 para repetir a textura 20×20 vezes
        this.plane = new MyPlane(scene, 50, 0, 20, 0, 20);

        // Texturas
        this.waterTex = new CGFtexture(scene, "textures/waterTex.jpg");
        this.waterMap = new CGFtexture(scene, "textures/waterMap.jpg");

        // Forçar wrap na textura
        this.waterTex.bind();
        scene.gl.texParameteri(scene.gl.TEXTURE_2D, scene.gl.TEXTURE_WRAP_S, scene.gl.REPEAT);
        scene.gl.texParameteri(scene.gl.TEXTURE_2D, scene.gl.TEXTURE_WRAP_T, scene.gl.REPEAT);
        this.waterMap.bind();
        scene.gl.texParameteri(scene.gl.TEXTURE_2D, scene.gl.TEXTURE_WRAP_S, scene.gl.REPEAT);
        scene.gl.texParameteri(scene.gl.TEXTURE_2D, scene.gl.TEXTURE_WRAP_T, scene.gl.REPEAT);

        // Aparência
        this.appearance = new CGFappearance(scene);
        this.appearance.setAmbient   (0.1, 0.1, 0.3, 1);
        this.appearance.setDiffuse   (0.2, 0.4, 0.7, 1);
        this.appearance.setSpecular  (0.6, 0.6, 0.8, 1);
        this.appearance.setShininess (50);
        this.appearance.setTexture   (this.waterTex);
        this.appearance.setTextureWrap('REPEAT','REPEAT');

        // Shader
        this.shader = new CGFshader(
            scene.gl,
            "shaders/lake.vert",
            "shaders/lake.frag"
        );
        this.shader.setUniformsValues({
          uSampler:   0,
          uSampler2:  1,
          timeFactor: 0,
          normScale:  1.0
        });
    }

    update(t) {
        this.shader.setUniformsValues({ timeFactor: t / 100 });
    }

    display() {
        // Usa o shader animado
        this.scene.setActiveShader(this.shader);
        this.waterTex.bind(0);
        this.waterMap.bind(1);

        this.scene.pushMatrix();
          // posiciona o lago no chão
          this.scene.translate(10, 0.01, 10);
          // roda para XZ
          this.scene.rotate(-Math.PI / 2, 1, 0, 0);
          // aumenta a área do lago (20×20 unidades)
          this.scene.scale(20, 20, 1);
          this.appearance.apply();
          this.plane.display();
        this.scene.popMatrix();

        // volta ao shader padrão
        this.scene.setActiveShader(this.scene.defaultShader);
    }
}
