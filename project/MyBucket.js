import { CGFobject } from '../lib/CGF.js';
import { MyCilinder } from './MyCilinder.js';

export class MyBucket extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.body = new MyCilinder(scene, 16, 1);
    }

    display() {
        this.scene.pushMatrix();
        this.scene.scale(0.3, 0.5, 0.3);
        this.body.display();
        this.scene.popMatrix();
    }
}
