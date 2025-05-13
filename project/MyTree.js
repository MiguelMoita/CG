import { CGFobject , CGFtexture, CGFappearance } from '../lib/CGF.js';
import { MyCilinder } from './MyCilinder.js';
import { MyPyramid } from './MyPyramid.js';

export class MyTree extends CGFobject {
    constructor(scene) {
        super(scene);

        this.trunk = new MyCilinder(scene, 8, 4); // Tronco
        this.canopies = [];


        this.leavesTex = new CGFtexture(scene, "textures/leaves.jpeg");
        this.leavesMaterial = new CGFappearance(scene);
        this.leavesMaterial.setAmbient(0.3, 0.5, 0.3, 1);
        this.leavesMaterial.setDiffuse(0.5, 0.7, 0.5, 1);
        this.leavesMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.leavesMaterial.setShininess(10.0);
        this.leavesMaterial.setTexture(this.leavesTex);

        // Criar 3-5 camadas de copa (pirâmides)
        let layers = 3 + Math.floor(Math.random() * 3); // 3, 4 ou 5 pirâmides
        for (let i = 0; i < layers; i++) {
            let slices = 4 + Math.floor(Math.random() * 4); // entre 4 e 7 lados
            this.canopies.push(new MyPyramid(scene, slices, 1));
        }
    }

    display() {
        // Material tronco
        this.scene.pushMatrix();
        this.scene.setAmbient(0.4, 0.2, 0.1, 1.0);
        this.scene.setDiffuse(0.5, 0.3, 0.1, 1.0);
        this.scene.scale(0.2, 1, 0.2); // tronco mais fino e alto
        this.trunk.display();
        this.scene.popMatrix();

        this.leavesMaterial.apply();

        // Desenhar camadas da copa
        for (let i = 0; i < this.canopies.length; i++) {
            this.scene.pushMatrix();
            this.scene.translate(0, 1 + i * 0.6, 0); // subir cada camada
            let scaleFactor = 1.2 - i * 0.2; // pirâmides a diminuir no topo
            this.scene.scale(scaleFactor, 0.7, scaleFactor);
            this.canopies[i].display();
            this.scene.popMatrix();
        }
    }
}
