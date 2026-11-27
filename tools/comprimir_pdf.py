"""Recomprime las imágenes de public/pdf/*.pdf (Chrome las incrusta sin comprimir)."""
import pymupdf, os, glob
for f in sorted(glob.glob('public/pdf/*.pdf')):
    d = pymupdf.open(f)
    d.rewrite_images(dpi_threshold=170, dpi_target=150, quality=78, lossy=True, lossless=True)
    d.save(f + '.tmp', garbage=4, deflate=True); n = d.page_count; d.close(); os.replace(f + '.tmp', f)
    print(os.path.basename(f), n, 'págs', round(os.path.getsize(f) / 1e6, 1), 'MB')
