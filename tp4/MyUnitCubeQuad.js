import { CGFobject } from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

export class MyUnitCubeQuad extends CGFobject {
    constructor(scene, top = null, front = null, right = null, back = null, left = null, bottom = null) {
        super(scene);

        // Quads
        this.quad1 = new MyQuad(scene); // front
        this.quad2 = new MyQuad(scene); // back
        this.quad3 = new MyQuad(scene); // left
        this.quad4 = new MyQuad(scene); // right
        this.quad5 = new MyQuad(scene); // top
        this.quad6 = new MyQuad(scene); // bottom

        // Texturas
        this.textures = {
            top: top,
            front: front,
            right: right,
            back: back,
            left: left,
            bottom: bottom
        };
    }

    display() {
        // Front face (+Z)
        this.scene.pushMatrix();
        if (this.textures.front) this.textures.front.apply();
        this.scene.translate(0, 0, 0.5);
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad1.display();
        this.scene.popMatrix();

        // Back face (-Z)
        this.scene.pushMatrix();
        if (this.textures.back) this.textures.back.apply();
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad2.display();
        this.scene.popMatrix();

        // Left face (-X)
        this.scene.pushMatrix();
        if (this.textures.left) this.textures.left.apply();
        this.scene.translate(-0.5, 0, 0);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad3.display();
        this.scene.popMatrix();

        // Right face (+X)
        this.scene.pushMatrix();
        if (this.textures.right) this.textures.right.apply();
        this.scene.translate(0.5, 0, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad4.display();
        this.scene.popMatrix();

        // Top face (+Y)
        this.scene.pushMatrix();
        if (this.textures.top) this.textures.top.apply();
        this.scene.translate(0, 0.5, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad5.display();
        this.scene.popMatrix();

        // Bottom face (-Y)
        this.scene.pushMatrix();
        if (this.textures.bottom) this.textures.bottom.apply();
        this.scene.translate(0, -0.5, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad6.display();
        this.scene.popMatrix();
    }
}
