"use client";

import React, { useState } from 'react';

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Top Navbar & Progress */}
      <header style={{ 
        borderBottom: '1px solid var(--border-color)', 
        backgroundColor: 'var(--bg-panel)',
        padding: '1rem 1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--accent-blue)', borderRadius: '2px' }}></div>
            <span style={{ fontWeight: 600, fontSize: '0.95rem', letterSpacing: '0.5px' }}>DIMENSIONIFY / WORKSPACE</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }} className="terminal-font">
            SYS.STATUS: ONLINE
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
           {[1, 2, 3].map((step) => (
             <React.Fragment key={step}>
               <div style={{ 
                 display: 'flex', alignItems: 'center', gap: '0.5rem',
                 color: currentStep >= step ? 'var(--text-primary)' : 'var(--text-secondary)'
               }}>
                 <div style={{ 
                   width: '24px', height: '24px', borderRadius: '50%', 
                   backgroundColor: currentStep >= step ? 'var(--accent-blue)' : 'var(--bg-hover)',
                   display: 'flex', alignItems: 'center', justifyContent: 'center',
                   fontSize: '0.8rem', fontWeight: 'bold',
                   color: currentStep >= step ? '#fff' : 'var(--text-secondary)'
                 }}>
                   {step}
                 </div>
                 <span style={{ fontSize: '0.85rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                   {step === 1 ? 'Upload' : step === 2 ? 'Verify Data' : '3D Render'}
                 </span>
               </div>
               {step < 3 && (
                 <div style={{ 
                   height: '2px', width: '40px', 
                   backgroundColor: currentStep > step ? 'var(--accent-blue)' : 'var(--bg-hover)' 
                 }}></div>
               )}
             </React.Fragment>
           ))}
        </div>
      </header>

      {/* Main Workspace based on Step */}
      <main style={{ flex: 1, padding: '2rem', display: 'flex', justifyContent: 'center', overflow: 'hidden' }}>
        
        {/* STEP 1: UPLOAD */}
        {currentStep === 1 && (
          <div className="panel animate-fade-in" style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignSelf: 'center' }}>
            <h2 style={{ fontSize: '1rem', marginBottom: '1.5rem', textAlign: 'center' }}>1. Upload Blueprint</h2>
            <div style={{ 
              height: '300px',
              border: '2px dashed var(--border-color)', 
              borderRadius: '6px',
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              backgroundColor: 'rgba(0,0,0,0.2)',
              cursor: 'pointer',
              transition: '0.2s'
            }}
            onClick={() => setCurrentStep(2)}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" style={{ marginBottom: '1rem' }}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
              <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Click or Drag & Drop PDF, PNG, JPEG</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-mono)', marginTop: '1rem' }} className="terminal-font">(Click to simulate successful upload)</p>
            </div>
          </div>
        )}

        {/* STEP 2: VERIFY */}
        {currentStep === 2 && (
          <div className="animate-fade-in" style={{ display: 'flex', width: '100%', maxWidth: '1200px', gap: '2rem' }}>
            <div className="panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Source Blueprint</h2>
              <div style={{ flex: 1, backgroundColor: '#000', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p className="terminal-font" style={{ color: 'var(--text-secondary)' }}>[Original Image Overlay Placeholder]</p>
              </div>
            </div>
            
            <div className="panel" style={{ width: '400px', display: 'flex', flexDirection: 'column' }}>
               <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1rem' }}>AI Extracted Constraints</h2>
               <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                 <p className="terminal-font" style={{ fontSize: '0.8rem', color: 'var(--accent-blue)' }}>
                   Please verify the extracted dimensions below before the engine generates the CAD script.
                 </p>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                   <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Base Length (mm)</label>
                   <input type="text" defaultValue="100.0" style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', color: 'white', padding: '0.6rem', borderRadius: '4px', fontFamily: 'var(--font-mono)' }} />
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                   <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Base Width (mm)</label>
                   <input type="text" defaultValue="50.0" style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', color: 'white', padding: '0.6rem', borderRadius: '4px', fontFamily: 'var(--font-mono)' }} />
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                   <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Hole 1 Diameter (mm)</label>
                   <input type="text" defaultValue="10.0" style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', color: 'white', padding: '0.6rem', borderRadius: '4px', fontFamily: 'var(--font-mono)' }} />
                 </div>
               </div>
               
               <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                 <button className="btn-secondary" onClick={() => setCurrentStep(1)} style={{ flex: 1 }}>Cancel</button>
                 <button className="btn-primary" onClick={() => setCurrentStep(3)} style={{ flex: 2, justifyContent: 'center' }}>Confirm & Generate</button>
               </div>
            </div>
          </div>
        )}

        {/* STEP 3: RENDER & CHAT */}
        {currentStep === 3 && (
          <div className="animate-fade-in" style={{ display: 'flex', width: '100%', maxWidth: '1400px', gap: '2rem' }}>
             <div className="panel" style={{ flex: 2, display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Interactive 3D Render (STEP)</h2>
                <div style={{ flex: 1, backgroundColor: '#010409', border: '1px solid var(--border-color)', borderRadius: '4px', position: 'relative' }}>
                   <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                   <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                     <p className="terminal-font" style={{ color: 'var(--text-secondary)' }}>[Three.js Canvas Render Placeholder]</p>
                   </div>
                </div>
             </div>
             
             <div className="panel" style={{ width: '400px', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1rem' }}>AI Assistant / Telemetry</h2>
                <div style={{ flex: 1, backgroundColor: '#000', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '1rem', overflowY: 'auto', marginBottom: '1rem' }}>
                  <div className="terminal-font">
                    <span style={{ color: 'var(--accent-success)' }}>[SUCCESS]</span> build123d generation complete.<br/>
                    <span style={{ color: 'var(--text-secondary)' }}>[SYSTEM]</span> File saved as part_001.step.<br/>
                    <br/>
                    <span style={{ color: 'var(--accent-blue)' }}>[AI]</span> I've rendered your model. Is there anything you'd like to adjust?
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input type="text" placeholder="E.g. add a 2mm fillet to all edges..." style={{ flex: 1, backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', color: 'white', padding: '0.75rem', borderRadius: '4px', fontSize: '0.9rem' }} />
                  <button className="btn-primary">Send</button>
                </div>
                <div style={{ marginTop: '1rem' }}>
                   <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>Download .STEP File</button>
                </div>
             </div>
          </div>
        )}

      </main>
    </div>
  );
}
