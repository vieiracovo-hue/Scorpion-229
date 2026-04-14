import { QRCodeSVG } from 'qrcode.react';
import { useQRStore } from '../../store/useQRStore';
import { generateQRString } from '../../lib/qrGenerator';
import { Button } from '../atoms/Button';
import { Download, Share2, History, Loader2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { db, collection, addDoc, serverTimestamp, handleFirestoreError, OperationType } from '../../lib/firebase';

export const QRPreview = () => {
  const { data, style, user } = useQRStore();
  const qrString = generateQRString(data);
  const svgRef = useRef<SVGSVGElement>(null);
  const [isSaving, setIsSaving] = useState(false);

  const downloadQR = () => {
    if (!svgRef.current) return;
    
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = style.size;
      canvas.height = style.size;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `qrcode-${data.type}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const saveToHistory = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      await addDoc(collection(db, 'history'), {
        uid: user.uid,
        type: data.type,
        value: qrString,
        data: data,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'history');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm transition-colors duration-300">
      <div className="p-4 bg-zinc-50 dark:bg-zinc-950 rounded-xl border border-zinc-100 dark:border-zinc-900">
        <QRCodeSVG
          ref={svgRef}
          value={qrString || ' '}
          size={style.size}
          fgColor={style.fgColor}
          bgColor={style.bgColor}
          level={style.level}
          includeMargin={style.includeMargin}
          imageSettings={style.imageSettings}
        />
      </div>
      
      <div className="flex flex-col gap-3 w-full">
        <div className="flex gap-3 w-full">
          <Button onClick={downloadQR} className="flex-1 gap-2">
            <Download size={18} />
            Download PNG
          </Button>
          <Button variant="outline" className="gap-2">
            <Share2 size={18} />
          </Button>
        </div>
        
        {user && (
          <Button 
            variant="secondary" 
            onClick={saveToHistory} 
            disabled={isSaving || !qrString}
            className="w-full gap-2"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <History size={18} />}
            Save to History
          </Button>
        )}
      </div>
      
      <p className="text-xs text-zinc-400 text-center">
        {user ? 'Save your QR code to access it later from any device.' : 'Login to save your QR codes to history.'}
      </p>
    </div>
  );
};
