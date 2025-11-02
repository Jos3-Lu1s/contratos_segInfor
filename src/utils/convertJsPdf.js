import jsPDF from "jspdf";

export function convertPDF(signatureDataURL = null, previewOnly = false, canvasRef = null, iframeRef = null) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "letter",
  });

  const colorPrimario = [40, 40, 40];
  const colorSecundario = [100, 100, 100];
  const colorLinea = [180, 180, 180];

  const margenIzq = 25;
  let y = 45;

  doc.setDrawColor(...colorLinea);
  doc.rect(15, 15, 180, 250);

  doc.setFont("times", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...colorPrimario);
  doc.text("CONTRATO DE PRESTACIÓN DE SERVICIOS", 105, 25, { align: "center" });

  doc.setFont("times", "italic");
  doc.setFontSize(12);
  doc.setTextColor(...colorSecundario);
  doc.text("Documento legal - Generado electrónicamente", 105, 31, { align: "center" });

  doc.setDrawColor(...colorLinea);
  doc.line(25, 37, 190, 37);

  const fecha = new Date();
  const meses = [
    "enero","febrero","marzo","abril","mayo","junio",
    "julio","agosto","septiembre","octubre","noviembre","diciembre",
  ];

  const introduccion = `En la ciudad de Puebla, a los ${fecha.getDate()} días del mes de ${
    meses[fecha.getMonth()]
  } de ${fecha.getFullYear()}, se celebra el presente Contrato de Prestación de Servicios entre [Nombre del Contratante] (“EL CONTRATANTE”) y [Nombre del Contratado] (“EL CONTRATADO”), quienes acuerdan sujetarse a las disposiciones y términos establecidos en las siguientes cláusulas:`;

  doc.text(introduccion, margenIzq, y, { maxWidth: 160, align: "justify" });
  y += 27;

  const clausulas = [
    "PRIMERA.- OBJETO: EL CONTRATADO se compromete a prestar los servicios de [descripción del servicio] con la calidad y puntualidad acordadas.",
    "SEGUNDA.- DURACIÓN: Este contrato tendrá una vigencia de [duración] meses, iniciando el [fecha inicio] y finalizando el [fecha término].",
    "TERCERA.- HONORARIOS: EL CONTRATANTE pagará a EL CONTRATADO la cantidad de [monto en pesos] como contraprestación por los servicios brindados.",
    "CUARTA.- CONFIDENCIALIDAD: Ambas partes se comprometen a mantener la confidencialidad de toda la información que se derive del presente contrato.",
    "QUINTA.- TERMINACIÓN ANTICIPADA: Cualquiera de las partes podrá dar por terminado el contrato con aviso previo de [número] días hábiles.",
    "SEXTA.- LEY APLICABLE Y JURISDICCIÓN: Las partes se someten a las leyes y tribunales de [Ciudad o Estado] para la resolución de cualquier controversia.",
  ];

  clausulas.forEach((texto) => {
    doc.setFont("times", "bold");
    doc.setFontSize(13);
    doc.text(texto.split(":")[0] + ":", margenIzq, y);

    doc.setFont("times", "normal");
    doc.setFontSize(12);
    doc.text(texto.substring(texto.indexOf(":") + 1).trim(), margenIzq, y + 6, {
      maxWidth: 160,
      align: "justify",
    });
    y += 23;
  });

  const cierre =
    "Leído el presente contrato y entendidas las partes en su totalidad, lo firman de conformidad en dos ejemplares del mismo tenor y efecto, en la fecha y lugar indicados.";
  doc.text(cierre, margenIzq, y, { maxWidth: 160, align: "justify" });

  y += 30;
  doc.setDrawColor(...colorLinea);
  doc.line(45, y, 95, y);

  doc.setFont("times", "bold");
  doc.setFontSize(12);
  doc.text("EL CONTRATADO", 70, y + 7, { align: "center" });

  if (signatureDataURL && signatureDataURL.length > 2000 && canvasRef?.current) {
    const canvasWidth = canvasRef.current.width;
    const canvasHeight = canvasRef.current.height;

    const pdfWidth = 50;
    const pdfHeight = (canvasHeight / canvasWidth) * pdfWidth;

    const xPos = 45;
    const yPos = y - pdfHeight - 2;

    doc.addImage(signatureDataURL, "PNG", xPos, yPos, pdfWidth, pdfHeight);
  }

  doc.setFont("times", "italic");
  doc.setFontSize(10);
  doc.setTextColor(...colorSecundario);
  doc.text("Documento confidencial - Uso exclusivo de las partes firmantes", 108, 275, { align: "center" });

  if (previewOnly && iframeRef?.current) {
    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);
    iframeRef.current.src = url;
  }

  if (!previewOnly) doc.save("Contrato_Prestacion_Servicios.pdf");
}
