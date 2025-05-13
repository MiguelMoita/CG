import { CGFobject } from "../lib/CGF.js";
import { MyTree } from "./MyTree.js";

export class MyForest extends CGFobject {
  constructor(scene, cols, rows, size) {
    super(scene);
    this.cols = cols;
    this.rows = rows;
    this.size = size;
    this.generateForest();
  }


  generateForest() {
    console.log("Generating forest with size: ", this.size);
    this.trees = [];
    const { scene, cols, rows, size } = this;
    
    // Define grid parameters
    const cellWidth = size / cols;
    const cellHeight = size / rows;
    const offsetX = size / 2;
    const offsetZ = size / 2;

    // Generate trees in a grid with randomness
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const tree = new MyTree(scene);

        const baseX = (col * cellWidth) - offsetX + (cellWidth / 2);
        const baseZ = (row * cellHeight) - offsetZ + (cellHeight / 2);
        const offsetRange = Math.min(cellHeight, cellWidth) * 0.3;
        const x = baseX + (Math.random() * offsetRange * 2 - offsetRange);
        const z = baseZ + (Math.random() * offsetRange * 2 - offsetRange);

        const scale = 2 + Math.random() * 1.5;

        const tiltX = Math.random() - 0.5;
        const tiltZ = Math.random() - 0.5;
        const angle = (Math.random() - 0.5) * 0.3;  // Small random tilt

        const sides = Math.floor(Math.random() * 5) + 4; // Random number of sides between 4 and 7

        this.trees.push({
          obj: tree,
          x: x,
          z: z,
          scale: scale,
          tiltX: tiltX,
          tiltZ: tiltZ,
          angle: angle,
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

  display() {
    for (let tree of this.trees) {
      this.scene.pushMatrix();
      this.scene.translate(tree.x, 0, tree.z);
      this.scene.scale(tree.scale / 1.2, tree.scale, tree.scale / 1.2);
      this.scene.rotate(tree.angle, 1, 0, 0);
      tree.obj.display();
      this.scene.popMatrix();
    }
  }
}
