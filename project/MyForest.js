import { CGFobject,CGFappearance, CGFtexture } from "../lib/CGF.js";
import { MyTree } from "./MyTree.js";
import { MyFire } from "./MyFire.js";

export class MyForest extends CGFobject {
  constructor(scene, cols, rows, size, fireProbability = 0.4) {
    super(scene);
    this.cols = cols;
    this.rows = rows;
    this.size = size;
    this.fireProbability = fireProbability;
    this.fireModel = new MyFire(scene, 0, 0, 1);
    this.materials();
    this.generateForest();
  }


  generateForest() {
    this.trees = [];
    const { scene, cols, rows, size,fireProbability } = this;

    // Define grid parameters
    const cellWidth = size / cols;
    const cellHeight = size / rows;
    const offsetX = size / 2;
    const offsetZ = size / 2;

    // Generate trees in a grid with randomness
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const tree = new MyTree(scene,this.trunkMaterial,this.leavesMaterial,this.shadowMaterial);

        const baseX = (col * cellWidth) - offsetX + (cellWidth / 2);
        const baseZ = (row * cellHeight) - offsetZ + (cellHeight / 2);
        const offsetRange = Math.min(cellHeight, cellWidth) * 0.4;
        const x = baseX + (Math.random() * offsetRange * 2 - offsetRange);
        const z = baseZ + (Math.random() * offsetRange * 2 - offsetRange);

        const scale = 2 + Math.random() * 1.5;

        const tiltX = Math.random() - 0.5;
        const tiltZ = Math.random() - 0.5;
        const angle = (Math.random() - 0.5) * 0.1; 

        const sides = Math.floor(Math.random() * 5) + 4; // Random number of sides between 4 and 7
        const layers = tree.canopies.length;
        const canopyHeight = 1 + (layers - 1) * 0.6 + 0.7; 
        const fire = Math.random() < this.fireProbability;

        const texIdx = Math.floor(Math.random() * this.treeTextures.length);
        const colIdx = Math.floor(Math.random() * this.treeColors.length);

        this.trees.push({
          obj: tree,
          x: x,
          z: z,
          scale: scale,
          tiltX: tiltX,
          tiltZ: tiltZ,
          angle: angle,
          fire: fire,
          texture : this.treeTextures[texIdx],
          color: this.treeColors[colIdx],
          canopyHeight,
          sides: sides
        });
      }
    }
  }
    
  

  updateColumns(newCols) {
    this.cols = newCols;
    this.generateForest();
  }

  updateRows(newRows) {
    this.rows = newRows;
    this.generateForest();

  }

  updateSize(newSize) {
    this.size = newSize;
    this.generateForest();
  }


  materials() {

            this.treeTextures = [
                new CGFtexture(this.scene, "textures/leaves.jpg"),
                new CGFtexture(this.scene, "textures/leaves.jpeg"),
            ];
            this.treeColors = [
                [0.2, 0.6, 0.2], // dark green
                [0.4, 0.8, 0.3], // light green
                [0.8, 0.2, 0.2], // red-ish
                [0.9, 0.8, 0.2],  // yellow-ish
                [0.7, 0.5, 0.2]  // brownish
            ];

            this.leavesMaterial = new CGFappearance(this.scene);
            this.leavesMaterial.setAmbient(0.1, 0.2, 0.1, 1);
            this.leavesMaterial.setDiffuse(0.5, 0.7, 0.5, 1);
            this.leavesMaterial.setSpecular(0.1, 0.1, 0.1, 1);
            this.leavesMaterial.setShininess(10.0);
            this.leavesMaterial.loadTexture('textures/leaves.jpg');
            this.leavesMaterial.setTextureWrap('REPEAT', 'REPEAT');
    
            // Textura e material do tronco
            this.trunkMaterial = new CGFappearance(this.scene);
            this.trunkMaterial.setAmbient(0.4, 0.2, 0.1, 1.0);
            this.trunkMaterial.setDiffuse(0.5, 0.3, 0.1, 1.0);
            this.trunkMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
            this.trunkMaterial.setShininess(5.0);
            this.trunkMaterial.loadTexture('textures/tronco.jpg');
            this.trunkMaterial.setTextureWrap('REPEAT', 'REPEAT');
    
            this.shadowMaterial = new CGFappearance(this.scene);
            this.shadowMaterial.setAmbient(0, 0, 0, 0);
            this.shadowMaterial.setDiffuse(0, 0, 0, 0);
            this.shadowMaterial.setSpecular(0, 0, 0, 0);
            this.shadowMaterial.setShininess(0.5);
            this.shadowMaterial.loadTexture('textures/shadow.png');
            this.shadowMaterial.setTextureWrap('REPEAT', 'REPEAT');
  }
  display() {
    for (let tree of this.trees) {
      this.scene.pushMatrix();
      this.scene.translate(tree.x, 0, tree.z);

      tree.obj.leavesMaterial.setAmbient(0.1 * tree.color[0], 0.1 * tree.color[1], 0.1 * tree.color[2], 1);
      tree.obj.leavesMaterial.setDiffuse(0.7 * tree.color[0], 0.7 * tree.color[1], 0.7 * tree.color[2], 1);
      tree.obj.leavesMaterial.setSpecular(0.1, 0.1, 0.1, 1);
      tree.obj.leavesMaterial.setShininess(10);
      tree.obj.leavesMaterial.setTexture(tree.texture);

      this.scene.scale(tree.scale / 1.2, tree.scale, tree.scale / 1.2);
      this.scene.rotate(tree.angle, 1, 0, 0);
      tree.obj.display();
      this.scene.popMatrix();
    }

    this.scene.setActiveShader(this.fireModel.shader);
    for (let tree of this.trees) {
      if (!tree.fire) continue;
        this.scene.pushMatrix();
          this.scene.translate(tree.x, (tree.canopyHeight - 1) * tree.scale, tree.z);
          this.scene.scale(tree.scale, tree.scale, tree.scale);
          this.fireModel.display();
        this.scene.popMatrix();
    }
    this.scene.setActiveShader(this.scene.defaultShader);
  }
}

