#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float timeFactor;
uniform sampler2D uMask;

varying vec2 vTextureCoord;
varying float vMask;

void main() {
    vTextureCoord = aTextureCoord;
    vMask = texture2D(uMask, aTextureCoord).r;

    vec3 pos = aVertexPosition;
    // Exemplo de ondulação só na água (zona preta da máscara)
    if (vMask < 0.5) {
        pos.y += 0.5 * sin(timeFactor * 2.0 + aTextureCoord.x * 20.0 + aTextureCoord.y * 20.0);
    }

    gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}