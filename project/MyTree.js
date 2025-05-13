import { CGFobject , CGFtexture, CGFappearance } from '../lib/CGF.js';
import { MyCilinder } from './MyCilinder.js';
import { MyPyramid } from './MyPyramid.js';

export class MyTree extends CGFobject {
    constructor(scene) {
        super(scene);

        this.trunk = new MyCilinder(scene, 8, 4); // Tronco
        this.canopies = [];

        // Textura e material das folhas
        this.leavesTex = new CGFtexture(scene, "textures/leaves.jpeg");
        this.leavesMaterial = new CGFappearance(scene);
        this.leavesMaterial.setAmbient(0.3, 0.5, 0.3, 1);
        this.leavesMaterial.setDiffuse(0.5, 0.7, 0.5, 1);
        this.leavesMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.leavesMaterial.setShininess(10.0);
        this.leavesMaterial.setTexture(this.leavesTex);

        // Textura e material do tronco
        this.trunkTex = new CGFtexture(scene, "textures/tronco.jpg");
        this.trunkMaterial = new CGFappearance(scene);
        this.trunkMaterial.setAmbient(0.4, 0.2, 0.1, 1.0);
        this.trunkMaterial.setDiffuse(0.5, 0.3, 0.1, 1.0);
        this.trunkMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.trunkMaterial.setShininess(5.0);
        this.trunkMaterial.setTexture(this.trunkTex);

        // Criar de 3 a 5 camadas de copa (pirâmides)
        let layers = 3 + Math.floor(Math.random() * 3); // 3, 4 ou 5 pirâmides
        for (let i = 0; i < layers; i++) {
            let slices = 4 + Math.floor(Math.random() * 4); // entre 4 e 7 lados
            this.canopies.push(new MyPyramid(scene, slices, 1));
        }
    }

    display() {
        
        this.scene.pushMatrix();
        this.scene.scale(0.2, 1, 0.2); // tronco fino e alto
        this.trunkMaterial.apply(); 
        this.trunk.display();
        this.scene.popMatrix();

        // Desenhar camadas da copa
        this.leavesMaterial.apply();
        for (let i = 0; i < this.canopies.length; i++) {
            this.scene.pushMatrix();
            this.scene.translate(0, 1 + i * 0.6, 0); // empilhar pirâmides
            let scaleFactor = 1.2 - i * 0.2; // menor no topo
            this.scene.scale(scaleFactor, 0.7, scaleFactor);
            this.canopies[i].display();
            this.scene.popMatrix();
        }
    }
}
