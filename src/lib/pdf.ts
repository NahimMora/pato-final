/** Versión de los PDF: subirla cada vez que se regeneran (`npm run pdf`) para que nadie vea uno viejo guardado. */
export const PDF_V = 3;
export const pdfNombre = (n: number) => `Patologia_ERA${n}.pdf`;
export const pdfUrl = (n: number) => `pdf/${pdfNombre(n)}?v=${PDF_V}`;
