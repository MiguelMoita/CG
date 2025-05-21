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
    // anima “dançando” no eixo Y
    vec4 pos = vec4(aVertexPosition,1.0);
    float flick = sin(timeFactor + pos.y*5.0)*0.1;
    pos.x += flick;
    pos.z += flick;
    vHeight = pos.y;
    gl_Position = uPMatrix * uMVMatrix * pos;
}
