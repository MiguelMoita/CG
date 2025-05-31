#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float timeFactor;
uniform sampler2D uMask;
uniform float normScale;

varying vec2 vTextureCoord;
varying float vMask;

// Função de onda de Gerstner
vec3 gerstnerWave(vec3 pos, float steepness, float amplitude, float wavelength, float speed, vec2 direction, float time) {
    float k = 2.0 * 3.141592 / wavelength;
    float a = amplitude;
    float s = steepness;
    float f = k * (dot(direction, pos.xz) - speed * time);
    float cosF = cos(f);
    float sinF = sin(f);

    // deslocamento x, y, z
    return vec3(
        direction.x * (s * a) * cosF,
        a * sinF,
        direction.y * (s * a) * cosF
    );
}

void main() {
    vTextureCoord = aTextureCoord;
    vMask = texture2D(uMask, aTextureCoord).r;

    vec3 pos = aVertexPosition;

    if (vMask < 0.5) {
        // Parâmetros das ondas
        vec2 dir1 = normalize(vec2(1.0, 0.2));
        vec2 dir2 = normalize(vec2(-0.3, 1.0));
        float t = timeFactor;

        vec3 wave = gerstnerWave(pos, 0.3, 0.3 * normScale, 12.0, 1.0, dir1, t)
                  + gerstnerWave(pos, 0.2, 0.18 * normScale, 7.0, 1.5, dir2, t);

        pos += wave;
    }

    gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}