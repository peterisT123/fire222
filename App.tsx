
import React, { useState, useMemo } from 'react';
import * as Lucide from 'lucide-react';
import { FLOW_STEPS, COMPENSA_COLORS } from './constants';
import { Step, ActionOption } from './types';

const Icon = ({ name, className }: { name: string; className?: string }) => {
  const LucideIcon = (Lucide as any)[name];
  if (!LucideIcon) return <Lucide.HelpCircle className={className} />;
  return <LucideIcon className={className} />;
};

interface BuildingInfo {
  id?: string;
  isMain: boolean;
  propertyId: string;
  objectType: string;
  legalStatus: 'Fiziska persona' | 'Juridiska persona';
  constructionType: string;
  buildYearRange: string;
  renovationYearRange: string;
  propertyArea: string;
  totalFloors: string;
  currentFloor: string;
  ownerName: string;
  restorationValue: string;
  depreciation: string;
  insuranceSum: string;
  selfRisk: string;
  isInhabited: boolean;
  hasLosses: boolean;
  hasMovableProperty: boolean;
  hasValuableProperty: boolean;
  riskFactors: {
    fireAlarm: boolean;
    burglaryAlarm: boolean;
    sauna: boolean;
    strawRoof: boolean;
    rented: boolean;
    renovating: boolean;
    business: boolean;
  };
}

const App: React.FC = () => {
  const [currentStepId, setCurrentStepId] = useState('intro');
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'plan' | 'terms'>('plan');
  
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');

  const createEmptyBuilding = (isMain = false): BuildingInfo => ({
    isMain,
    propertyId: '',
    objectType: 'Dzīvoklis',
    legalStatus: 'Fiziska persona',
    constructionType: 'Mūra un jaukta tipa',
    buildYearRange: 'No 1972 - 1999',
    renovationYearRange: 'Nav bijis',
    propertyArea: '',
    totalFloors: '',
    currentFloor: '',
    ownerName: '',
    restorationValue: '',
    depreciation: '0',
    insuranceSum: '',
    selfRisk: '70',
    isInhabited: true,
    hasLosses: false,
    hasMovableProperty: false,
    hasValuableProperty: false,
    riskFactors: {
      fireAlarm: false,
      burglaryAlarm: false,
      sauna: false,
      strawRoof: false,
      rented: false,
      renovating: false,
      business: false
    }
  });

  const [buildings, setBuildings] = useState<BuildingInfo[]>([createEmptyBuilding(true)]);

  const addBuilding = () => setBuildings([...buildings, createEmptyBuilding(false)]);
  const removeBuilding = (idx: number) => setBuildings(buildings.filter((_, i) => i !== idx));
  const updateBuilding = (idx: number, updates: Partial<BuildingInfo>) => {
    setBuildings(buildings.map((b, i) => i === idx ? { ...b, ...updates } : b));
  };

  const updateRiskFactor = (idx: number, factorKey: keyof BuildingInfo['riskFactors']) => {
    setBuildings(buildings.map((b, i) => i === idx ? {
      ...b,
      riskFactors: { ...b.riskFactors, [factorKey]: !b.riskFactors[factorKey] }
    } : b));
  };

  const toggleRisk = (id: string) => {
    setSelectedRisks(prev => prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]);
  };

  const handleSendToDjango = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      user_name: userName,
      user_email: userEmail,
      user_phone: userPhone,
      selected_risks: selectedRisks,
      properties: buildings.map(b => ({
        object_type: b.objectType,
        legal_status: b.legalStatus,
        owner_name: b.ownerName,
        property_area: parseFloat(b.propertyArea) || 0,
        build_year_range: b.buildYearRange,
        renovation_year_range: b.renovationYearRange,
        total_floors: parseInt(b.totalFloors) || null,
        current_floor: parseInt(b.currentFloor) || null,
        is_inhabited: b.isInhabited,
        has_losses: b.hasLosses,
        has_movable_property: b.hasMovableProperty,
        has_valuable_property: b.hasValuableProperty,
        risk_factors: b.riskFactors
      }))
    };

    try {
      const response = await fetch('/api/insurance-applications/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': (document.cookie.match(/csrftoken=([^;]+)/) || [])[1] || ''
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert('Pieteikums veiksmīgi nosūtīts!');
        setCurrentStepId('intro');
      } else {
        alert('Kļūda nosūtot datus.');
      }
    } catch (err) {
      console.error(err);
      alert('Tīkla kļūda.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const consolidatedData = useMemo(() => {
    const relevantSteps = FLOW_STEPS.filter(step => {
      const introStep = FLOW_STEPS.find(s => s.id === 'intro');
      return introStep?.options?.some(o => selectedRisks.includes(o.id) && o.nextStepId === step.id) || step.id === 'damage_assessment';
    });
    const docs = new Set<string>();
    const actions = new Set<string>();
    relevantSteps.forEach(step => {
      step.details?.requiredDocs.forEach(d => docs.add(d));
      step.details?.actions.forEach(a => actions.add(a));
    });
    return { docs: Array.from(docs), actions: Array.from(actions) };
  }, [selectedRisks]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-16 flex flex-col min-h-screen">
      <header className="mb-12 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center">
             <div className="w-10 h-10 bg-[#008D41] rounded-lg flex items-center justify-center mr-3">
                <Lucide.Home className="text-white" size={24} />
             </div>
             <span className="text-2xl font-bold tracking-tight text-gray-800">Apdrošināšana</span>
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">Īpašuma apdrošināšanas ceļa karte</h1>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden max-w-md mx-auto">
          <div className="h-full transition-all duration-500 ease-out" style={{ width: currentStepId === 'intro' ? '25%' : currentStepId === 'summary' ? '50%' : currentStepId === 'property_info' ? '75%' : '100%', backgroundColor: COMPENSA_COLORS.primary }} />
        </div>
      </header>

      <main className="flex-grow">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10">
          
          {currentStepId === 'intro' && (
            <>
              <div className="mb-8 text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Solis 1 - Risku izvēle</h2>
                <p className="text-gray-600 italic">Lūdzu, atzīmējiet aktuālos riskus.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {FLOW_STEPS[0].options?.map((option) => (
                  <button key={option.id} onClick={() => toggleRisk(option.id)} className={`flex items-center text-left p-6 rounded-2xl border-2 transition-all duration-200 ${selectedRisks.includes(option.id) ? 'border-[#008D41] bg-[#008D41]/5' : 'border-gray-100 bg-white'}`}>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 shrink-0 ${selectedRisks.includes(option.id) ? 'bg-[#008D41] text-white' : 'bg-gray-50 text-gray-400'}`}>
                      <Icon name={option.icon || 'Shield'} />
                    </div>
                    <span className="font-bold flex-grow">{option.label}</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-center">
                <button disabled={selectedRisks.length === 0} onClick={() => setCurrentStepId('summary')} className="px-10 py-4 rounded-xl font-bold text-white bg-[#008D41] hover:scale-105 transition-transform">Turpināt <Lucide.ArrowRight size={20} className="ml-2 inline" /></button>
              </div>
            </>
          )}

          {currentStepId === 'summary' && (
            <>
              <div className="mb-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Kopsavilkums</h2>
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <button onClick={() => setActiveTab('plan')} className={`px-4 py-2 rounded-lg text-sm font-bold ${activeTab === 'plan' ? 'bg-white text-[#008D41] shadow-sm' : 'text-gray-500'}`}>Plāns</button>
                  <button onClick={() => setActiveTab('terms')} className={`px-4 py-2 rounded-lg text-sm font-bold ${activeTab === 'terms' ? 'bg-white text-[#008D41] shadow-sm' : 'text-gray-500'}`}>Noteikumi</button>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                <h3 className="font-bold mb-4">Veicamie soļi</h3>
                {consolidatedData.actions.map((a, i) => <p key={i} className="text-sm mb-2">• {a}</p>)}
                <button onClick={() => setCurrentStepId('property_info')} className="mt-6 w-full bg-[#008D41] text-white py-4 rounded-xl font-bold">Pievienot datus</button>
              </div>
            </>
          )}

          {currentStepId === 'property_info' && (
            <div className="max-w-6xl mx-auto">
              <div className="mb-6 flex justify-between items-center border-b pb-4">
                <h2 className="text-2xl font-bold text-gray-800">Īpašuma detaļas</h2>
                <button onClick={addBuilding} className="text-[#008D41] font-bold">+ Pievienot objektu</button>
              </div>
              <div className="space-y-8">
                {buildings.map((b, idx) => (
                  <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Tips</label>
                        <select value={b.objectType} onChange={e => updateBuilding(idx, { objectType: e.target.value })} className="w-full p-2 bg-white border rounded mt-1">
                          <option>Dzīvoklis</option>
                          <option>Māja</option>
                        </select>
                        <label className="text-[10px] font-bold text-gray-400 uppercase mt-4 block">Īpašnieks</label>
                        <input value={b.ownerName} onChange={e => updateBuilding(idx, { ownerName: e.target.value })} className="w-full p-2 bg-white border rounded mt-1" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Platība m2</label>
                        <input type="number" value={b.propertyArea} onChange={e => updateBuilding(idx, { propertyArea: e.target.value })} className="w-full p-2 bg-white border rounded mt-1" />
                        <label className="text-[10px] font-bold text-gray-400 uppercase mt-4 block">Celtniecības periods</label>
                        <select value={b.buildYearRange} onChange={e => updateBuilding(idx, { buildYearRange: e.target.value })} className="w-full p-2 bg-white border rounded mt-1">
                          <option>Pirms 1971</option>
                          <option>No 1972 - 1999</option>
                          <option>Pēc 2000</option>
                        </select>
                      </div>
                      <div>
                         <label className="text-[10px] font-bold text-gray-400 uppercase">Faktori</label>
                         <div className="space-y-2 mt-2">
                           {Object.entries({ fireAlarm: 'Ugunsdrošība', burglaryAlarm: 'Apsardze' }).map(([key, label]) => (
                             <label key={key} className="flex items-center gap-2">
                               <input type="checkbox" checked={b.riskFactors[key as keyof BuildingInfo['riskFactors']]} onChange={() => updateRiskFactor(idx, key as keyof BuildingInfo['riskFactors'])} className="accent-[#008D41]" />
                               <span className="text-xs">{label}</span>
                             </label>
                           ))}
                         </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-between">
                <button onClick={() => setCurrentStepId('summary')} className="text-gray-400">Atpakaļ</button>
                <button onClick={() => setCurrentStepId('contact_form')} className="px-10 py-4 bg-[#008D41] text-white rounded-xl font-bold">Turpināt</button>
              </div>
            </div>
          )}

          {currentStepId === 'contact_form' && (
            <div className="max-w-md mx-auto py-8">
              <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Kontaktinformācija</h2>
              <form onSubmit={handleSendToDjango} className="space-y-4">
                <input required placeholder="Vārds, Uzvārds" value={userName} onChange={e => setUserName(e.target.value)} className="w-full p-4 border rounded-xl" />
                <input required type="email" placeholder="E-pasts" value={userEmail} onChange={e => setUserEmail(e.target.value)} className="w-full p-4 border rounded-xl" />
                <input required type="tel" placeholder="Telefons" value={userPhone} onChange={e => setUserPhone(e.target.value)} className="w-full p-4 border rounded-xl" />
                <button type="submit" disabled={isSubmitting} className="w-full bg-[#008D41] text-white py-4 rounded-xl font-bold shadow-lg disabled:opacity-50">
                  {isSubmitting ? 'Sūta...' : 'Nosūtīt pieteikumu'}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-12 text-center text-gray-400 text-xs pb-8">
        <p>© 2025 Apdrošināšanas ceļa karte. Datu apstrāde notiek saskaņā ar Django backend standartiem.</p>
      </footer>
    </div>
  );
};

export default App;
