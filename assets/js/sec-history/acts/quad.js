/* 一次畫一大群同樣的東西時，每個角（或線上每個點）的位置要明確給，放在第 7 號。
   只靠 gl_VertexID 編號的話，Firefox 的 3D 元件會整個關掉：2027-01-01 實測，紙張和金幣那兩幕一畫就當 */
export function corners(g, mesh, list = [0, 0, 1, 0, 0, 1, 1, 1], size = 2) {
  const { gl } = g, buf = gl.createBuffer(), free = mesh.free;
  gl.bindVertexArray(mesh.vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(7); gl.vertexAttribPointer(7, size, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  mesh.free = () => { free(); gl.deleteBuffer(buf); };
  return mesh;
}
