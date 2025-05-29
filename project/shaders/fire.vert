#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
attribute vec3 aVertexNormal;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float timeFactor;

varying float vHeight;

void main() {
    float freq = 2.0;
    float ampH = 0.5;
    float ampV = 0.3;
    float phase = aVertexPosition.x * 5.0 + aVertexPosition.z * 5.0;

    float offsetX = sin(timeFactor * 10.0) * 0.5 * aVertexPosition.y;
    float offsetY = cos(timeFactor * 10.0) * 0.3 * aVertexPosition.y;

    vec3 displacedPosition = aVertexPosition + vec3(offsetX, offsetY, 0.0);

    vHeight = displacedPosition.y;

    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);
}