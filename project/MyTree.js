import { CGFobject , CGFappearance } from '../lib/CGF.js';
import { MyCilinder } from './MyCilinder.js';
import { MyPyramid } from './MyPyramid.js';
import { MyPlane } from './MyPlane.js';

export class MyTree extends CGFobject {
    constructor(scene) {
        super(scene);

        this.trunk = new MyCilinder(scene, 6, 6); // Tronco
        this.canopies = [];
        this.shadow = new MyPlane(scene, 4); // Sombra

        // Textura e material das folhas
        this.leavesMaterial = new CGFappearance(scene);
        this.leavesMaterial.setAmbient(0.1, 0.2, 0.1, 1);
        this.leavesMaterial.setDiffuse(0.5, 0.7, 0.5, 1);
        this.leavesMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.leavesMaterial.setShininess(10.0);
        this.leavesMaterial.loadTexture('textures/leaves.jpeg');
        this.leavesMaterial.setTextureWrap('REPEAT', 'REPEAT');

        // Textura e material do tronco
        this.trunkMaterial = new CGFappearance(scene);
        this.trunkMaterial.setAmbient(0.4, 0.2, 0.1, 1.0);
        this.trunkMaterial.setDiffuse(0.5, 0.3, 0.1, 1.0);
        this.trunkMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.trunkMaterial.setShininess(5.0);
        this.trunkMaterial.loadTexture('textures/tronco.jpg');
        this.trunkMaterial.setTextureWrap('REPEAT', 'REPEAT');

        this.shadowMaterial = new CGFappearance(scene);
        this.shadowMaterial.setAmbient(0, 0, 0, 0);
        this.shadowMaterial.setDiffuse(0, 0, 0, 0);
        this.shadowMaterial.setSpecular(0, 0, 0, 0);
        this.shadowMaterial.setShininess(0.5);
        this.shadowMaterial.loadTexture('textures/shadow.png');
        this.shadowMaterial.setTextureWrap('REPEAT', 'REPEAT');


        // Criar de 3 a 5 camadas de copa (pirâmides)
        let layers = 3 + Math.floor(Math.random() * 3); // 3, 4 ou 5 pirâmides
        for (let i = 0; i < layers; i++) {
            let slices = 4 + Math.floor(Math.random() * 4); // entre 4 e 7 lados
            this.canopies.push(new MyPyramid(scene, slices, 1));
        }
    }

    display() {
        
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 2, 1, 0, 0); // Rotacionar tronco
        this.scene.scale(0.3, 0.3, 2); // tronco fino e alto
        this.scene.translate(0, 0, -0.8); // mover tronco para baixo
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

        this.scene.gl.depthMask(false);

        this.scene.pushMatrix();
        this.scene.translate(0, 0.01, 0); // mover sombra para baixo
        this.scene.scale(1.5, 1.5, 1.5); // sombra achatada
        this.scene.rotate(-Math.PI / 2, 1, 0, 0); // Rotacionar sombra
        this.scene.gl.enable(this.scene.gl.BLEND);
        this.scene.gl.blendFuncSeparate(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA, this.scene.gl.ONE, this.scene.gl.ONE);
        this.shadowMaterial.apply();
        this.shadow.display();
        this.scene.popMatrix();

        this.scene.gl.depthMask(true);
    }
}
