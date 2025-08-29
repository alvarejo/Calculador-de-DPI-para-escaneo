
import React, { useState, useMemo } from 'react';
import LabeledInput from './components/LabeledInput';
import UnitSelector from './components/UnitSelector';
import { UNIT_OPTIONS } from './constants';
import { Unit, CalculationResult } from './types';

const App: React.FC = () => {
  const [originalSize, setOriginalSize] = useState<string>('3');
  const [finalSize, setFinalSize] = useState<string>('30');
  const [printDPI, setPrintDPI] = useState<string>('300');
  const [unit, setUnit] = useState<Unit>(Unit.CM);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleCalculate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const numOriginalSize = parseFloat(originalSize);
    const numFinalSize = parseFloat(finalSize);
    const numPrintDPI = parseInt(printDPI, 10);

    if (isNaN(numOriginalSize) || isNaN(numFinalSize) || isNaN(numPrintDPI)) {
      setError('Por favor, introduce valores numéricos válidos en todos los campos.');
      return;
    }

    if (numOriginalSize <= 0) {
      setError('El tamaño original debe ser mayor que cero.');
      return;
    }

    const scaleFactor = numFinalSize / numOriginalSize;
    const scanningDPI = scaleFactor * numPrintDPI;

    setResult({
      scanningDPI: Math.ceil(scanningDPI),
      scaleFactor: scaleFactor
    });
  };
  
  const handleReset = () => {
    setOriginalSize('');
    setFinalSize('');
    setPrintDPI('300');
    setUnit(Unit.CM);
    setResult(null);
    setError('');
  };

  const isFormValid = useMemo(() => {
    return originalSize.trim() !== '' && finalSize.trim() !== '' && printDPI.trim() !== '';
  }, [originalSize, finalSize, printDPI]);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">
                Calculadora de DPI para Escaneo
            </h1>
            <p className="text-slate-400 text-lg">
                Calcula la resolución óptima para escanear tus imágenes.
            </p>
        </header>

        <main className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl shadow-slate-950/50">
          <form onSubmit={handleCalculate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LabeledInput
                id="originalSize"
                label="Tamaño Original"
                value={originalSize}
                onChange={(e) => setOriginalSize(e.target.value)}
                placeholder="Ej: 3"
              />
              <LabeledInput
                id="finalSize"
                label="Tamaño Final Deseado"
                value={finalSize}
                onChange={(e) => setFinalSize(e.target.value)}
                placeholder="Ej: 30"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <UnitSelector
                    id="unit"
                    label="Unidad de Medida"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as Unit)}
                    options={UNIT_OPTIONS}
                />
                <LabeledInput
                    id="printDPI"
                    label="DPI de Impresión"
                    value={printDPI}
                    onChange={(e) => setPrintDPI(e.target.value)}
                    placeholder="Ej: 300"
                />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                    type="submit"
                    disabled={!isFormValid}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500"
                >
                    Calcular DPI
                </button>
                <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out"
                >
                    Limpiar
                </button>
            </div>
          </form>

          {error && (
            <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
              {error}
            </div>
          )}

          {result && !error && (
            <div className="mt-8 pt-6 border-t border-slate-700">
                <h2 className="text-2xl font-semibold text-center text-slate-200 mb-4">Resultado del Cálculo</h2>
                <div className="bg-slate-900/70 p-6 rounded-lg text-center">
                    <p className="text-slate-400 text-sm">Necesitas escanear a una resolución mínima de:</p>
                    <p className="text-5xl font-bold my-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-300">
                        {result.scanningDPI.toLocaleString('es-ES')} DPI
                    </p>
                    <p className="text-slate-500 text-sm mt-4">
                        (Factor de escala: {result.scaleFactor.toFixed(2)}x)
                    </p>
                </div>
            </div>
          )}
        </main>
        
        <footer className="text-center mt-8 text-slate-500 text-sm">
            <p>Fórmula: DPI de Escaneo = DPI de Impresión × (Tamaño Final ÷ Tamaño Original)</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
