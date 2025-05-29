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
    float ampH = 0.18;
    float ampV = 0.09;
    float ampGrow = 3.0;
    float phase = aVertexPosition.x * 7.0 + aVertexPosition.z * 11.0;

    // Oscilação horizontal
    float offsetX = sin(timeFactor * freq + phase) * ampH * aVertexPosition.y;
    // Oscilação vertical
    float offsetY = cos(timeFactor * freq + phase + 1.0) * ampV * aVertexPosition.y;

    float grow = 1.0 + ampGrow * (0.5 + 0.5 * sin(timeFactor * 1.5 + phase));
    vec3 displacedPosition = aVertexPosition;

    displacedPosition.y *= grow;

    displacedPosition += vec3(offsetX, offsetY, 0.0);

    vHeight = displacedPosition.y;

    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);
}
