#ifdef GL_ES
precision mediump float;
#endif

varying float vHeight;
uniform float timeFactor;

void main() {
    // gradiente de cor de base para fogo
    vec3 c = mix(vec3(1.0,0.2,0.0), vec3(1.0,1.0,0.0), vHeight/3.0);
    // perda de alpha no topo
    float a = smoothstep(0.0,2.0,vHeight);
    gl_FragColor = vec4(c,1.0 - a);
}
