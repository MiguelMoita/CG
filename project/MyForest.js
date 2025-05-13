import { CGFobject } from "../lib/CGF.js";
import { MyTree } from "./MyTree.js";

export class MyForest extends CGFobject {
  constructor(scene) {
    super(scene);
    this.trees = [];

    // Define grid parameters
    const gridSize = 7;
    const gridSideLength = 60;
    const cellSize = gridSideLength / gridSize;
    const gridOffset = gridSideLength / 2;

    // Generate trees in a grid with randomness
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const tree = new MyTree(scene);

        const baseX = (col * cellSize) - gridOffset + (cellSize / 2);
        const baseZ = (row * cellSize) - gridOffset + (cellSize / 2);
        const offsetRange = cellSize * 0.3;
        const x = baseX + (Math.random() * offsetRange * 2 - offsetRange);
        const z = baseZ + (Math.random() * offsetRange * 2 - offsetRange);

        const scale = 2 + Math.random() * 1.5;
        const angle = (Math.random() - 0.5) * 0.3;
        const sides = 6 + Math.floor(Math.random() * 6);

        this.trees.push({
          obj: tree,
          x: x,
          z: z,
          scale: scale,
          angle: angle,
          sides: sides
        });
      }
    }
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
