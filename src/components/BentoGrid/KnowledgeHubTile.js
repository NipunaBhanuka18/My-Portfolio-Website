'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Database, Cpu, ExternalLink, GitBranch, ShieldCheck, Activity, FileText } from 'lucide-react';

export default function KnowledgeHubTile() {
  const [logStep, setLogStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'flex-start' }}>
      
      {/* Project Title */}
      <div style={{ width: '100%', textAlign: 'left' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--color-text-primary)', margin: '0 0 5px 0' }}>KnowledgeHub AI</h2>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-neon-accent)', textTransform: 'uppercase', letterSpacing: '2px' }}>AWS Bedrock & S3 Vector Assistant</div>
      </div>

      {/* Cloud Diagnostics Status Bar */}
      <div style={{ 
        width: '100%', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '8px',
        background: 'rgba(255,255,255,0.03)',
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
          <Cloud size={14} color="var(--color-cyber-blue)" />
          <span>Target: <strong style={{color:'#fff'}}>S3 Vectors</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
          <Activity size={14} color="#27c93f" />
          <span>Sync: <strong style={{color:'#27c93f'}}>Active & Online</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
          <Cpu size={14} color="var(--color-neon-accent)" />
          <span>Latency: <strong style={{color:'#fff'}}>~180ms</strong></span>
        </div>
      </div>

      {/* SSE Streaming & Vector Relevance Simulation Box */}
      <div style={{ 
        width: '100%', 
        flexGrow: 1, 
        background: '#0a0d14', 
        borderRadius: '10px', 
        border: '1px solid rgba(0, 240, 255, 0.2)',
        padding: '14px',
        fontFamily: 'monospace',
        fontSize: '0.72rem',
        color: 'var(--color-cyber-blue)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        boxShadow: 'inset 0 0 15px rgba(0,240,255,0.05)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '6px' }}>
          <FileText size={13} color="var(--color-neon-accent)" />
          <span>Sri Lanka Gazette Extraordinary 2481-22 Q&A</span>
        </div>
        <div style={{ opacity: logStep >= 0 ? 1 : 0.4, transition: 'opacity 0.3s' }}>
          &gt; [SSE STREAM] GET /api/chat?message="Clause Compliance Audit"
        </div>
        <div style={{ opacity: logStep >= 1 ? 1 : 0.4, transition: 'opacity 0.3s', color: '#27c93f' }}>
          &gt; [SMART BYPASS] is_greeting: false | Pre-filter check: OK
        </div>
        <div style={{ opacity: logStep >= 2 ? 1 : 0.4, transition: 'opacity 0.3s' }}>
          &gt; [AWS BEDROCK] Titan Embeddings v2 | Score: 0.89 (&gt;= 0.35 threshold)
        </div>
        {logStep >= 3 ? (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            style={{ color: '#fff', background: 'rgba(0, 240, 255, 0.1)', padding: '6px', borderRadius: '4px', borderLeft: '2px solid var(--color-cyber-blue)' }}
          >
            &gt; [SSE TOKEN STREAMING] "Statutory mandate verified: Page 14, Clause 3..."_
          </motion.div>
        ) : (
          <div style={{ color: 'rgba(255,255,255,0.3)' }}>&gt; [AWAITING STREAM CHUNKS...]</div>
        )}
      </div>

      {/* Description Text */}
      <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
        Cloud-native <strong style={{color:'var(--color-text-primary)'}}>Enterprise Document Q&A Assistant</strong> over regulatory PDFs (`Gazette 2481-22`). 
        Leverages <strong style={{color:'var(--color-text-primary)'}}>AWS Bedrock Knowledge Bases & S3 Vectors</strong> (`Titan Embeddings v2`), stateless <strong style={{color:'var(--color-text-primary)'}}>FastAPI SSE streaming</strong>, and intelligent <strong style={{color:'var(--color-text-primary)'}}>Regex & Score Filtering (&lt; 0.35 bypass)</strong> to eliminate hallucinations.
      </div>

      {/* Tech Stack Pills */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {['AWS Bedrock', 'S3 Vectors', 'FastAPI SSE', 'Next.js 14', 'boto3 Async', 'Cloudflare & Render'].map(tech => (
          <span key={tech} style={{ 
            fontSize: '0.7rem', 
            padding: '4px 8px', 
            background: 'rgba(0, 240, 255, 0.1)', 
            color: 'var(--color-cyber-blue)',
            borderRadius: '4px',
            border: '1px solid rgba(0, 240, 255, 0.2)'
          }}>
            {tech}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', width: '100%', marginTop: '5px' }}>
        <a 
          href="https://knowledgehub-ai.pages.dev/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ 
            flex: 1,
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '8px', 
            padding: '12px', 
            background: 'var(--color-neon-accent)', 
            color: '#000',
            fontWeight: 600,
            borderRadius: '8px',
            border: '1px solid var(--color-neon-accent)',
            transition: 'all 0.2s',
            textDecoration: 'none',
            fontSize: '0.85rem'
          }}
          onMouseOver={(e) => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'scale(1.02)'; }}
          onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <ExternalLink size={16} />
          <span>Live Demo</span>
        </a>

        <a 
          href="https://github.com/NipunaBhanuka18/knowledgehub-ai" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ 
            flex: 1,
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '8px', 
            padding: '12px', 
            background: 'var(--color-deep-navy)', 
            color: 'var(--color-text-primary)',
            borderRadius: '8px',
            border: '1px solid var(--color-glass-border)',
            transition: 'all 0.2s',
            textDecoration: 'none',
            fontSize: '0.85rem'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--color-cyber-blue)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'var(--color-deep-navy)'}
        >
          <GitBranch size={16} />
          <span>Repository</span>
        </a>
      </div>

    </div>
  );
}
