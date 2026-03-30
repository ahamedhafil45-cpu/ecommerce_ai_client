import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

// ==========================================
// 🧪 CHEMICAL DATABASE (30 Items)
// ==========================================
const CHEMICAL_DB = [
  // Acids
  { id: 'c1', name: 'Hydrochloric Acid', formula: 'HCl', type: 'acid', color: '#e2e8f0', state: 'liquid', danger: 'high' },
  { id: 'c2', name: 'Sulfuric Acid', formula: 'H2SO4', type: 'acid', color: '#fef08a', state: 'liquid', danger: 'extreme' },
  { id: 'c3', name: 'Nitric Acid', formula: 'HNO3', type: 'acid', color: '#ffffff', state: 'liquid', danger: 'extreme' },
  { id: 'c4', name: 'Acetic Acid', formula: 'CH3COOH', type: 'acid', color: '#f8fafc', state: 'liquid', danger: 'low' },
  { id: 'c5', name: 'Citric Acid', formula: 'C6H8O7', type: 'acid', color: '#fef9c3', state: 'solid', danger: 'low' },
  // Bases
  { id: 'c6', name: 'Sodium Hydroxide', formula: 'NaOH', type: 'base', color: '#ffffff', state: 'solid', danger: 'high' },
  { id: 'c7', name: 'Potassium Hydroxide', formula: 'KOH', type: 'base', color: '#f1f5f9', state: 'solid', danger: 'high' },
  { id: 'c8', name: 'Ammonia', formula: 'NH3', type: 'base', color: '#e0f2fe', state: 'liquid', danger: 'medium' },
  { id: 'c9', name: 'Calcium Hydroxide', formula: 'Ca(OH)2', type: 'base', color: '#f8fafc', state: 'solid', danger: 'low' },
  { id: 'c10', name: 'Sodium Bicarbonate', formula: 'NaHCO3', type: 'base', color: '#ffffff', state: 'solid', danger: 'low' },
  // Metals (Alkali, Earth, Transition)
  { id: 'c11', name: 'Sodium', formula: 'Na', type: 'metal', color: '#94a3b8', state: 'solid', danger: 'extreme' },
  { id: 'c12', name: 'Potassium', formula: 'K', type: 'metal', color: '#cbd5e1', state: 'solid', danger: 'extreme' },
  { id: 'c13', name: 'Magnesium', formula: 'Mg', type: 'metal', color: '#e2e8f0', state: 'solid', danger: 'medium' },
  { id: 'c14', name: 'Iron', formula: 'Fe', type: 'metal', color: '#475569', state: 'solid', danger: 'low' },
  { id: 'c15', name: 'Copper', formula: 'Cu', type: 'metal', color: '#b45309', state: 'solid', danger: 'low' },
  { id: 'c16', name: 'Zinc', formula: 'Zn', type: 'metal', color: '#cbd5e1', state: 'solid', danger: 'low' },
  // Non-Metals & Halogens
  { id: 'c17', name: 'Sulfur', formula: 'S', type: 'non-metal', color: '#fde047', state: 'solid', danger: 'medium' },
  { id: 'c18', name: 'Carbon', formula: 'C', type: 'non-metal', color: '#1e293b', state: 'solid', danger: 'low' },
  { id: 'c19', name: 'Iodine', formula: 'I2', type: 'halogen', color: '#4c1d95', state: 'solid', danger: 'high' },
  { id: 'c20', name: 'Bromine', formula: 'Br2', type: 'halogen', color: '#991b1b', state: 'liquid', danger: 'extreme' },
  // Salts & Compounds
  { id: 'c21', name: 'Sodium Chloride', formula: 'NaCl', type: 'salt', color: '#ffffff', state: 'solid', danger: 'none' },
  { id: 'c22', name: 'Copper(II) Sulfate', formula: 'CuSO4', type: 'salt', color: '#3b82f6', state: 'solid', danger: 'medium' },
  { id: 'c23', name: 'Potassium Permanganate', formula: 'KMnO4', type: 'salt', color: '#701a75', state: 'solid', danger: 'high' },
  { id: 'c24', name: 'Silver Nitrate', formula: 'AgNO3', type: 'salt', color: '#f1f5f9', state: 'solid', danger: 'high' },
  { id: 'c25', name: 'Barium Chloride', formula: 'BaCl2', type: 'salt', color: '#ffffff', state: 'solid', danger: 'high' },
  // Liquids / Solvents
  { id: 'c26', name: 'Water', formula: 'H2O', type: 'solvent', color: '#38bdf8', state: 'liquid', danger: 'none' },
  { id: 'c27', name: 'Ethanol', formula: 'C2H5OH', type: 'solvent', color: '#f8fafc', state: 'liquid', danger: 'medium' },
  { id: 'c28', name: 'Hydrogen Peroxide', formula: 'H2O2', type: 'solvent', color: '#e0f2fe', state: 'liquid', danger: 'high' },
  // Indicators
  { id: 'c29', name: 'Phenolphthalein', formula: 'C20H14O4', type: 'indicator', color: '#fdf4ff', state: 'liquid', danger: 'low' },
  { id: 'c30', name: 'Universal Indicator', formula: 'Mix', type: 'indicator', color: '#22c55e', state: 'liquid', danger: 'low' },

  // Additional chemicals (extended set)
  { id: 'c31', name: 'Glycerol', formula: 'C3H8O3', type: 'solvent', color: '#fde68a', state: 'liquid', danger: 'high' },
  { id: 'c32', name: 'Acetone', formula: 'C3H6O', type: 'solvent', color: '#fff7ed', state: 'liquid', danger: 'high' },
  { id: 'c33', name: 'Chloroform', formula: 'CHCl3', type: 'solvent', color: '#f3f4f6', state: 'liquid', danger: 'high' },
  { id: 'c34', name: 'Sodium Chlorate', formula: 'NaClO3', type: 'salt', color: '#ffffff', state: 'solid', danger: 'high' },
  { id: 'c35', name: 'Hydrazine', formula: 'N2H4', type: 'base', color: '#ffe4e6', state: 'liquid', danger: 'extreme' },
  { id: 'c36', name: 'Ammonium Nitrate', formula: 'NH4NO3', type: 'salt', color: '#ffffff', state: 'solid', danger: 'extreme' },
  { id: 'c37', name: 'Oxygen', formula: 'O2', type: 'gas', color: '#93c5fd', state: 'gas', danger: 'medium' },
  { id: 'c38', name: 'Hydrogen', formula: 'H2', type: 'gas', color: '#ffffff', state: 'gas', danger: 'extreme' },
  { id: 'c39', name: 'Benzene', formula: 'C6H6', type: 'solvent', color: '#fef2f2', state: 'liquid', danger: 'high' },
  { id: 'c40', name: 'Sodium Nitrite', formula: 'NaNO2', type: 'salt', color: '#f8fafc', state: 'solid', danger: 'high' },
];

// ==========================================
// 💥 REACTION ENGINE (15 Rules)
// ==========================================
const REACTION_RULES = [
  {
    ingredients: ['Na', 'H2O'],
    name: 'Alkali-Water Explosion',
    desc: 'Sodium reacts violently with water, producing hydrogen gas and heat.',
    outcomeColor: '#f1f5f9',
    effect: 'explosion',
    message: 'CRITICAL WARNING: Violent exothermic reaction detected!',
    tempSpike: 400,
  },
  {
    ingredients: ['K', 'H2O'],
    name: 'Potassium-Water Explosion',
    desc: 'Potassium ignites instantly in water with a lilac flame.',
    outcomeColor: '#d8b4fe',
    effect: 'explosion',
    message: 'CRITICAL WARNING: Lilac flame explosion!',
    tempSpike: 600,
  },
  {
    ingredients: ['HCl', 'NaOH'],
    name: 'Acid-Base Neutralization',
    desc: 'Hydrochloric acid and sodium hydroxide neutralize to form salt water.',
    outcomeColor: '#38bdf8',
    effect: 'bubbles',
    message: 'Neutralization complete. Formed NaCl + H2O.',
    tempSpike: 25,
  },
  {
    ingredients: ['NaHCO3', 'CH3COOH'],
    name: 'Baking Soda & Vinegar',
    desc: 'Generates copious amounts of carbon dioxide gas.',
    outcomeColor: '#f8fafc',
    effect: 'heavy_bubbles',
    message: 'Rapid CO2 gas generation.',
    tempSpike: -5, // Endothermic
  },
  {
    ingredients: ['H2O2', 'KMnO4'],
    name: 'Elephant Toothpaste Base',
    desc: 'Rapid decomposition of hydrogen peroxide catalyzed by permanganate.',
    outcomeColor: '#a21caf',
    effect: 'foam_eruption',
    message: 'Massive oxygen gas release and foaming!',
    tempSpike: 80,
  },
  {
    ingredients: ['Cu', 'HNO3'],
    name: 'Copper and Nitric Acid',
    desc: 'Produces toxic, thick brown nitrogen dioxide gas.',
    outcomeColor: '#166534',
    effect: 'toxic_gas',
    message: 'DANGER: Toxic NO2 gas released. Fume hood required.',
    tempSpike: 100,
  },
  {
    ingredients: ['AgNO3', 'Cu'],
    name: 'Single Displacement',
    desc: 'Copper displaces silver, growing silver crystals and turning the solution blue.',
    outcomeColor: '#2563eb',
    effect: 'crystal_growth',
    message: 'Silver crystals precipitating out of solution.',
    tempSpike: 10,
  },
  {
    ingredients: ['BaCl2', 'H2SO4'],
    name: 'Barium Sulfate Precipitation',
    desc: 'Forms an insoluble, thick white precipitate.',
    outcomeColor: '#ffffff',
    effect: 'cloudy',
    message: 'Heavy white BaSO4 precipitate formed.',
    tempSpike: 5,
  },
  {
    ingredients: ['C20H14O4', 'NaOH'],
    name: 'Phenolphthalein Base Test',
    desc: 'Indicator turns brilliant pink in the presence of a base.',
    outcomeColor: '#ec4899',
    effect: 'color_change',
    message: 'Solution confirmed basic (pH > 8.2).',
    tempSpike: 0,
  },
  {
    ingredients: ['C20H14O4', 'HCl'],
    name: 'Phenolphthalein Acid Test',
    desc: 'Indicator remains colorless in acidic solutions.',
    outcomeColor: '#e2e8f0',
    effect: 'color_change',
    message: 'Solution confirmed acidic/neutral.',
    tempSpike: 0,
  },
  {
    ingredients: ['Fe', 'H2SO4'],
    name: 'Iron and Sulfuric Acid',
    desc: 'Slowly produces hydrogen gas and iron(II) sulfate.',
    outcomeColor: '#bbf7d0',
    effect: 'slow_bubbles',
    message: 'H2 gas evolving. Flammable.',
    tempSpike: 30,
  },
  {
    ingredients: ['I2', 'Zn'],
    name: 'Zinc & Iodine (with water cat)',
    desc: 'Violent exothermic reaction producing purple iodine vapor.',
    outcomeColor: '#581c87',
    effect: 'purple_smoke',
    message: 'Exothermic reaction! Purple iodine fumes detected.',
    tempSpike: 200,
  },
  {
    ingredients: ['H2O2', 'I2'],
    name: 'Iodine Clock Base',
    desc: 'Complex redox reaction leading to sudden color shifts.',
    outcomeColor: '#1e3a8a',
    effect: 'delayed_flash',
    message: 'Redox sequence initiated.',
    tempSpike: 15,
  },
  {
    ingredients: ['NH3', 'HCl'],
    name: 'Ammonium Chloride Smoke',
    desc: 'Gases mix to form a thick white solid smoke.',
    outcomeColor: '#f8fafc',
    effect: 'white_smoke',
    message: 'Solid NH4Cl particulates suspended in air.',
    tempSpike: 40,
  },
  {
    ingredients: ['C2H5OH', 'KMnO4'],
    name: 'Oxidation of Ethanol',
    desc: 'Permanganate oxidizes ethanol, changing from purple to brown/clear.',
    outcomeColor: '#78350f',
    effect: 'color_shift_slow',
    message: 'Oxidation occurring. MnO2 precipitating.',
    tempSpike: 50,
  }
  ,
  // Additional reaction rules
  {
    ingredients: ['C3H8O3', 'HNO3'],
    name: 'Nitroglycerin Nitration',
    desc: 'Nitration of glycerol forming highly explosive nitroglycerin.',
    outcomeColor: '#f87171',
    effect: 'explosion',
    message: 'EXTREME DANGER: Nitroglycerin synthesized! Massive explosion risk.',
    tempSpike: 1000,
  },
  {
    ingredients: ['NaClO3', 'C3H8O3'],
    name: 'Chlorate-Fuel Combustion',
    desc: 'Sodium chlorate with an organic fuel ignites violently.',
    outcomeColor: '#f97316',
    effect: 'explosion',
    message: 'Violent combustion: chlorate + fuel.',
    tempSpike: 700,
  },
  {
    ingredients: ['N2H4', 'H2O2'],
    name: 'Hydrazine Oxidation',
    desc: 'Hydrazine with peroxide is violently exothermic.',
    outcomeColor: '#f43f5e',
    effect: 'explosion',
    message: 'Critical: hydrazine oxidizes violently, producing gas and heat.',
    tempSpike: 600,
  },
  {
    ingredients: ['NH4NO3', 'C6H6'],
    name: 'AN-Fuel Energetic Mix',
    desc: 'Ammonium nitrate mixed with hydrocarbon fuel can detonate under confinement.',
    outcomeColor: '#fde68a',
    effect: 'explosion',
    message: 'DANGER: Detonation likely when mixed with fuel under confinement.',
    tempSpike: 1200,
  },
  {
    ingredients: ['O2', 'H2'],
    name: 'Hydrogen Combustion',
    desc: 'Hydrogen and oxygen react explosively when ignited.',
    outcomeColor: '#fff1f2',
    effect: 'explosion',
    message: 'Hydrogen-oxygen combustion: high energy release.',
    tempSpike: 900,
  },
  {
    ingredients: ['C3H6O', 'KMnO4'],
    name: 'Acetone Oxidation',
    desc: 'Permanganate oxidizes acetone producing color changes and precipitate.',
    outcomeColor: '#78350f',
    effect: 'color_shift_slow',
    message: 'Acetone oxidation initiated; color shift observed.',
    tempSpike: 80,
  },
  {
    ingredients: ['CHCl3', 'NaOH'],
    name: 'Haloform Reaction',
    desc: 'Chloroform with strong base generates haloform and toxic byproducts.',
    outcomeColor: '#94a3b8',
    effect: 'toxic_gas',
    message: 'Toxic haloform & vapors generated. Use extreme caution.',
    tempSpike: 100,
  },
  {
    ingredients: ['NaNO2', 'HCl'],
    name: 'Nitrite Acid Reaction',
    desc: 'Acidification of nitrite liberates nitrogen oxides (NOx).',
    outcomeColor: '#f97316',
    effect: 'toxic_gas',
    message: 'NOx gases released; dangerous to inhale.',
    tempSpike: 50,
  }
];

// ==========================================
// UTILS & HELPERS
// ==========================================
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : null;
};

const mixColors = (colors) => {
  if (colors.length === 0) return 'rgba(255, 255, 255, 0.1)';
  let r = 0, g = 0, b = 0;
  colors.forEach(hex => {
    const rgb = hexToRgb(hex);
    if(rgb) { r += rgb.r; g += rgb.g; b += rgb.b; }
  });
  return `rgba(${Math.round(r/colors.length)}, ${Math.round(g/colors.length)}, ${Math.round(b/colors.length)}, 0.8)`;
};

const Icons = {
  Trash: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6"/></svg>,
  Droplet: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/></svg>,
  Flame: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/></svg>,
  Cube: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  LogOut: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
};

// ==========================================
// ⚛️ INLINE PARTICLE SYSTEM
// ==========================================
const ParticleSystem = ({ effect, active }) => {
  const [particles, setParticles] = useState([]);
  const requestRef = useRef();

  useEffect(() => {
    if (!active || effect === 'neutral') {
      setParticles([]);
      return;
    }

    let particleCount = 0;
    let colors = [];
    let speeds = [];

    switch(effect) {
      case 'explosion': particleCount = 100; colors = ['#f59e0b', '#ef4444', '#fbbf24']; speeds=[10, 20]; break;
      case 'bubbles': particleCount = 20; colors = ['rgba(255,255,255,0.5)', 'rgba(255,255,255,0.8)']; speeds=[2, 5]; break;
      case 'heavy_bubbles': particleCount = 60; colors = ['rgba(255,255,255,0.6)']; speeds=[4, 8]; break;
      case 'toxic_gas': particleCount = 40; colors = ['rgba(163, 230, 53, 0.4)', 'rgba(101, 163, 13, 0.6)']; speeds=[1, 3]; break;
      case 'white_smoke': particleCount = 50; colors = ['rgba(255,255,255,0.3)', 'rgba(241, 245, 249, 0.5)']; speeds=[1, 2]; break;
      case 'purple_smoke': particleCount = 50; colors = ['rgba(168, 85, 247, 0.4)', 'rgba(126, 34, 206, 0.5)']; speeds=[2, 4]; break;
      default: particleCount = 10; colors = ['#fff']; speeds=[1, 2];
    }

    const newParticles = Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      x: 50 + (Math.random() * 40 - 20), // Center roughly
      y: 80 + (Math.random() * 20),
      vx: (Math.random() - 0.5) * (effect === 'explosion' ? 10 : 2),
      vy: -(Math.random() * speeds[1] + speeds[0]),
      life: 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 10 + 2,
    }));
    
    setParticles(newParticles);

    const updateParticles = () => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        life: p.life - (effect === 'explosion' ? 4 : 1),
        size: Math.max(0, p.size * 0.98),
      })).filter(p => p.life > 0));

      if(effect !== 'explosion') {
         // continuous spawner for gas/bubbles
         if(Math.random() > 0.5) {
             setParticles(curr => [...curr, {
                id: Math.random(),
                x: 50 + (Math.random() * 60 - 30),
                y: 90,
                vx: (Math.random() - 0.5) * 2,
                vy: -(Math.random() * speeds[1] + speeds[0]),
                life: 100,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 8 + 2,
             }])
         }
      }
      requestRef.current = requestAnimationFrame(updateParticles);
    };

    requestRef.current = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(requestRef.current);
  }, [effect, active]);

  return (
    <div style={styles.particleContainer}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          backgroundColor: p.color,
          borderRadius: '50%',
          opacity: p.life / 100,
          pointerEvents: 'none',
          boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
        }} />
      ))}
    </div>
  );
};


// ==========================================
// 🧬 MAIN DASHBOARD COMPONENT
// ==========================================
export default function LabDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('chemLabSession')) || { username: 'Guest Scientist' };

  // Core State
  const [beakerContents, setBeakerContents] = useState([]);
  const [history, setHistory] = useState([]);
  const [temperature, setTemperature] = useState(22); // Celsius
  const [reactionState, setReactionState] = useState({ active: false, effect: 'neutral', message: 'Beaker is clean. Awaiting chemicals.' });
  const [filter, setFilter] = useState('all');

  // Computed Values
  const beakerColor = useMemo(() => {
    if (reactionState.overrideColor) return reactionState.overrideColor;
    return mixColors(beakerContents.map(c => c.color));
  }, [beakerContents, reactionState.overrideColor]);

  const fillLevel = Math.min(beakerContents.length * 20, 90); // Max 90% full

  // 🖱️ DRAG AND DROP HANDLERS
  const handleDragStart = (e, chemical) => {
    e.dataTransfer.setData('chemical_id', chemical.id);
    e.currentTarget.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.opacity = '1';
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Necessary to allow dropping
    e.currentTarget.style.transform = 'scale(1.02)';
    e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 229, 255, 0.4)';
  };

  const handleDragLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
    e.currentTarget.style.boxShadow = 'none';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.style.transform = 'scale(1)';
    e.currentTarget.style.boxShadow = 'none';
    
    const chemId = e.dataTransfer.getData('chemical_id');
    const chemical = CHEMICAL_DB.find(c => c.id === chemId);
    
    if (chemical && beakerContents.length < 5) { // Max 5 items per experiment
      addChemicalToBeaker(chemical);
    }
  };

  // 🧪 EXPERIMENT LOGIC
  const addChemicalToBeaker = (chemical) => {
    const newContents = [...beakerContents, chemical];
    setBeakerContents(newContents);
    evaluateReaction(newContents);
  };

  const evaluateReaction = (contents) => {
    if (contents.length < 2) {
      setReactionState({ active: false, effect: 'neutral', message: `Added ${contents[0].name}. Awaiting reactant.` });
      return;
    }

    const formulas = contents.map(c => c.formula);
    
    // Check against rules
    let triggeredRule = null;
    for (const rule of REACTION_RULES) {
      // Check if all ingredients of the rule are present in the beaker
      const hasAllIngredients = rule.ingredients.every(ing => formulas.includes(ing));
      if (hasAllIngredients) {
        triggeredRule = rule;
        break;
      }
    }

    if (triggeredRule) {
      setReactionState({
        active: true,
        effect: triggeredRule.effect,
        message: triggeredRule.message,
        overrideColor: triggeredRule.outcomeColor
      });
      setTemperature(prev => prev + triggeredRule.tempSpike);
      logExperiment(contents, triggeredRule);
    } else {
      setReactionState({
        active: false,
        effect: 'neutral',
        message: 'No chemical reaction occurred. Mixture is stable.',
        overrideColor: null
      });
      setTemperature(22); // Reset to room temp roughly
    }
  };

  const emptyBeaker = () => {
    setBeakerContents([]);
    setReactionState({ active: false, effect: 'neutral', message: 'Beaker cleaned and sanitized.' });
    setTemperature(22);
  };

  const logExperiment = (contents, rule) => {
    const logEntry = {
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      chemicals: contents.map(c => c.formula).join(' + '),
      result: rule.name,
      status: rule.effect === 'explosion' || rule.effect.includes('toxic') ? 'danger' : 'success'
    };
    setHistory(prev => [logEntry, ...prev].slice(0, 10)); // Keep last 10
  };

  const handleLogout = () => {
    localStorage.removeItem('chemLabSession');
    try { window.dispatchEvent(new Event('chemlab:logout')); } catch (e) { /* ignore */ }
    navigate('/login');
  };

  // Render Filtering
  const filteredInventory = CHEMICAL_DB.filter(c => filter === 'all' || c.type === filter || (filter === 'liquid' && c.state === 'liquid'));

  return (
    <div style={styles.dashboard}>
      
      {/* 🔝 TOP NAVIGATION BAR */}
      <header style={styles.header}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}><Icons.Droplet /></div>
          <span style={styles.logoText}>ChemLab<span style={{color: '#00e5ff'}}>.io</span> Workbench</span>
        </div>
        <div style={styles.userArea}>
          <span style={styles.userName}>Scientist: {user.username}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            <Icons.LogOut /> Terminate Session
          </button>
        </div>
      </header>

      <div style={styles.mainGrid}>
        
        {/* ◀️ LEFT PANEL: INVENTORY */}
        <div style={styles.panel}>
          <h2 style={styles.panelTitle}>Chemical Inventory</h2>
          
          <div style={styles.filterTabs}>
            {['all', 'acid', 'base', 'metal', 'salt', 'liquid'].map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f)}
                style={{...styles.filterTab, backgroundColor: filter === f ? 'rgba(0, 229, 255, 0.2)' : 'transparent', color: filter === f ? '#00e5ff' : '#94a3b8'}}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div style={styles.inventoryList}>
            {filteredInventory.map(chem => (
              <div 
                key={chem.id} 
                draggable 
                onDragStart={(e) => handleDragStart(e, chem)}
                onDragEnd={handleDragEnd}
                style={{...styles.chemCard, borderLeftColor: chem.danger === 'extreme' ? '#ef4444' : chem.danger === 'high' ? '#f59e0b' : '#10b981'}}
              >
                <div style={styles.chemIconBg}>
                  {chem.state === 'liquid' ? <Icons.Droplet /> : <Icons.Cube />}
                </div>
                <div style={styles.chemInfo}>
                  <div style={styles.chemName}>{chem.name}</div>
                  <div style={styles.chemFormula}>{chem.formula}</div>
                </div>
                <div style={styles.dragHandle}>⋮⋮</div>
              </div>
            ))}
          </div>
        </div>

        {/* ⏹️ CENTER PANEL: THE WORKBENCH */}
        <div style={styles.workbench}>
          
          <div style={styles.environmentControls}>
            <div style={styles.tempGauge}>
              <span style={{color: temperature > 100 ? '#ef4444' : '#00e5ff'}}>
                {temperature}°C
              </span>
              <div style={styles.tempLabel}>Local Temp</div>
            </div>
            <div style={styles.statusDisplay}>
               {reactionState.message}
            </div>
          </div>

          {/* THE BEAKER (Drop Zone) */}
          <div 
            style={styles.beakerDropZone}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <ParticleSystem effect={reactionState.effect} active={reactionState.active} />
            
            {/* Custom SVG Beaker */}
            <svg width="240" height="320" viewBox="0 0 100 120" style={styles.beakerSvg}>
               {/* Beaker Back Lip */}
               <ellipse cx="50" cy="15" rx="30" ry="5" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
               
               {/* Liquid Fill */}
               {fillLevel > 0 && (
                 <g style={{ transition: 'all 0.5s ease' }}>
                    <path 
                      d={`M 22 ${105 - fillLevel} L 22 105 A 28 10 0 0 0 78 105 L 78 ${105 - fillLevel} Z`} 
                      fill={beakerColor} 
                      opacity="0.9"
                    />
                    <ellipse cx="50" cy={105 - fillLevel} rx="28" ry="4" fill={beakerColor} opacity="0.6" />
                 </g>
               )}

               {/* Beaker Glass Body */}
               <path d="M 20 15 L 20 105 A 30 10 0 0 0 80 105 L 80 15" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
               
               {/* Beaker Front Lip */}
               <path d="M 20 15 A 30 5 0 0 0 80 15" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2"/>
               
               {/* Measurement Lines */}
               <line x1="22" y1="35" x2="30" y2="35" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
               <line x1="22" y1="55" x2="35" y2="55" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
               <line x1="22" y1="75" x2="30" y2="75" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
               <line x1="22" y1="95" x2="35" y2="95" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
            </svg>
            
            {beakerContents.length === 0 && <div style={styles.dragPrompt}>Drag chemicals here</div>}
          </div>

          <button onClick={emptyBeaker} style={styles.cleanBtn} disabled={beakerContents.length === 0}>
            <Icons.Trash /> Empty & Clean Beaker
          </button>
        </div>

        {/* ▶️ RIGHT PANEL: ANALYSIS & LOG */}
        <div style={styles.panel}>
          <h2 style={styles.panelTitle}>Current Mixture</h2>
          
          <div style={styles.mixtureList}>
            {beakerContents.length === 0 ? (
              <div style={styles.emptyText}>Beaker is empty.</div>
            ) : (
              beakerContents.map((c, i) => (
                <div key={i} style={styles.mixtureItem}>
                  <span style={{color: c.color}}>{c.formula}</span> - {c.name}
                </div>
              ))
            )}
          </div>

          <h2 style={{...styles.panelTitle, marginTop: '2rem'}}>Experiment Log</h2>
          <div style={styles.historyList}>
            {history.length === 0 ? (
              <div style={styles.emptyText}>No experiments recorded yet.</div>
            ) : (
              history.map(entry => (
                <div key={entry.id} style={{...styles.historyItem, borderLeftColor: entry.status === 'danger' ? '#ef4444' : '#10b981'}}>
                  <div style={styles.historyTime}>{entry.time}</div>
                  <div style={styles.historyChem}>{entry.chemicals}</div>
                  <div style={styles.historyResult}>{entry.result}</div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// ==========================================
// 🎨 MASSIVE INLINE STYLES DICTIONARY
// ==========================================
const styles = {
  dashboard: {
    minHeight: '100vh',
    backgroundColor: '#050914',
    color: '#fff',
    fontFamily: '"Inter", sans-serif',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: 'rgba(10, 17, 32, 0.8)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    zIndex: 10,
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoIcon: {
    color: '#00e5ff',
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    padding: '0.5rem',
    borderRadius: '8px',
    display: 'flex',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '-0.5px',
  },
  userArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  userName: {
    color: '#94a3b8',
    fontSize: '0.9rem',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'transparent',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontWeight: '600',
    fontSize: '0.85rem',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '320px 1fr 320px',
    flex: 1,
    height: 'calc(100vh - 70px)',
  },
  panel: {
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    borderRight: '1px solid rgba(255, 255, 255, 0.05)',
    borderLeft: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  },
  panelTitle: {
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: '#64748b',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  filterTabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  },
  filterTab: {
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    padding: '0.25rem 0.75rem',
    fontSize: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  inventoryList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  chemCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderLeftWidth: '4px',
    borderLeftStyle: 'solid',
    borderRadius: '8px',
    padding: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    cursor: 'grab',
    transition: 'all 0.2s',
  },
  chemIconBg: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: '0.5rem',
    borderRadius: '6px',
    color: '#94a3b8',
    display: 'flex',
  },
  chemInfo: {
    flex: 1,
  },
  chemName: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#e2e8f0',
  },
  chemFormula: {
    fontSize: '0.75rem',
    color: '#00e5ff',
    fontFamily: 'monospace',
    marginTop: '0.2rem',
  },
  dragHandle: {
    color: '#475569',
    cursor: 'grab',
  },
  workbench: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    position: 'relative',
    background: 'radial-gradient(circle at center, rgba(0, 229, 255, 0.05) 0%, transparent 60%)',
  },
  environmentControls: {
    position: 'absolute',
    top: '2rem',
    left: '2rem',
    right: '2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  tempGauge: {
    backgroundColor: 'rgba(10, 17, 32, 0.8)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '1rem',
    borderRadius: '12px',
    textAlign: 'center',
    fontSize: '1.5rem',
    fontWeight: '800',
    fontFamily: 'monospace',
  },
  tempLabel: {
    fontSize: '0.7rem',
    color: '#64748b',
    textTransform: 'uppercase',
    marginTop: '0.25rem',
    fontFamily: '"Inter", sans-serif',
  },
  statusDisplay: {
    backgroundColor: 'rgba(10, 17, 32, 0.8)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    color: '#e2e8f0',
    fontSize: '0.9rem',
    maxWidth: '400px',
    textAlign: 'right',
  },
  beakerDropZone: {
    width: '300px',
    height: '400px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderRadius: '20px',
    transition: 'all 0.3s ease',
    marginTop: '4rem',
  },
  beakerSvg: {
    position: 'relative',
    zIndex: 2,
    filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))',
  },
  dragPrompt: {
    position: 'absolute',
    top: '50%',
    color: 'rgba(255, 255, 255, 0.3)',
    fontWeight: '600',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    zIndex: 3,
    pointerEvents: 'none',
  },
  cleanBtn: {
    marginTop: '3rem',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  particleContainer: {
    position: 'absolute',
    bottom: '40px', // Base of the beaker inside SVG
    left: '0',
    width: '100%',
    height: '100%',
    zIndex: 1,
    overflow: 'visible',
    pointerEvents: 'none',
  },
  mixtureList: {
    backgroundColor: 'rgba(10, 17, 32, 0.5)',
    borderRadius: '12px',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  mixtureItem: {
    fontSize: '0.85rem',
    color: '#cbd5e1',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontFamily: 'monospace',
  },
  emptyText: {
    color: '#64748b',
    fontSize: '0.85rem',
    fontStyle: 'italic',
  },
  historyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  historyItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderLeft: '3px solid',
    padding: '0.75rem',
    borderRadius: '0 8px 8px 0',
  },
  historyTime: {
    fontSize: '0.7rem',
    color: '#64748b',
    marginBottom: '0.25rem',
  },
  historyChem: {
    fontSize: '0.85rem',
    color: '#00e5ff',
    fontFamily: 'monospace',
    marginBottom: '0.25rem',
  },
  historyResult: {
    fontSize: '0.8rem',
    color: '#e2e8f0',
  }
};