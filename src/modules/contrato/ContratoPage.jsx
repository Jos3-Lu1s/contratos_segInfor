import { useEffect, useRef, useState } from "react";
import SignaturePad from "signature_pad";
import { convertPDF } from "../../utils/convertJsPdf";

export const ContratoPage = () => {
  const canvasRef = useRef(null);
  const iframeRef = useRef(null);
  const [signaturePad, setSignaturePad] = useState(null);

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);

    signaturePad?.clear();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const pad = new SignaturePad(canvas, { backgroundColor: "rgb(255,255,255)" });
    setSignaturePad(pad);

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const updatePreview = () => generarPdf(true);
    canvas.addEventListener("mouseup", updatePreview);
    canvas.addEventListener("touchend", updatePreview);

    generarPdf(true);

    return () => {
      canvas.removeEventListener("mouseup", updatePreview);
      canvas.removeEventListener("touchend", updatePreview);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  function generarPdf(previewOnly = false) {
    if (!signaturePad) return;

    const dataURL = !signaturePad.isEmpty() ? signaturePad.toDataURL("image/png") : null;
    convertPDF(dataURL, previewOnly, canvasRef, iframeRef);
  }

  function clearSignature() {
    signaturePad?.clear();
    generarPdf(true);
  }

  function descargarPdf() {
    generarPdf(false);
  }

  return (
    <div className="p-6 flex flex-col md:flex-row gap-6 bg-gray-50 min-h-screen">

      <div className="md:w-1/3 bg-white rounded-xl shadow-lg p-6 flex flex-col items-start">
        <h2 className="text-lg font-bold mb-3 border-l-4 border-blue-500 pl-2">Firma aquí</h2>

        <div className="border border-gray-300 rounded-lg w-full h-36 mb-3">
          <canvas ref={canvasRef} className="w-full h-full rounded-lg"></canvas>
        </div>

        <div className="flex gap-3 mb-2">
          <button onClick={clearSignature} className="flex items-center gap-1 px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">
            🧹 Borrar
          </button>
          <button onClick={descargarPdf} className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            💾 Descargar PDF
          </button>
        </div>

        <p className="text-sm text-gray-500">
          Firma dentro del recuadro. Puedes limpiar y volver a firmar si es necesario.
        </p>
      </div>

      <div className="md:flex-1 bg-white rounded-xl shadow-lg p-6 flex flex-col">
        <h2 className="text-lg font-bold mb-3 border-l-4 border-green-500 pl-2">Vista previa del contrato</h2>
        <iframe
          ref={iframeRef}
          id="vistaPreviaPDF"
          className="flex-1 w-full border border-gray-300 rounded shadow-inner"
          title="Vista previa del contrato"
        ></iframe>
      </div>
    </div>
  );
};

export default ContratoPage;
