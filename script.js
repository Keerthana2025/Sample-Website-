function loadPDF(pdfUrl) {
  const contentArea = document.getElementById("content-area");
  contentArea.innerHTML = `
    <h1>Content</h1>
    <iframe src="${pdfUrl}" type="application/pdf"></iframe>
  `;
}
