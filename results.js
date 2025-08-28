function downloadPDF(){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("Nova Report", 10, 10);
  doc.save("nova-report.pdf");
}