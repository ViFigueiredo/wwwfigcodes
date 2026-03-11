import React from 'react';
import { Link } from 'react-router-dom';

const FigchatPage = () => {
  return (
    <div className="font-['Plus_Jakarta_Sans',sans-serif] bg-slate-950 text-slate-50 min-h-screen pt-20">
      {/* Custom Styles */}
      <style>{`
        .bg-grid {
          background-image: radial-gradient(#334155 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .glass-card {
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 1.5rem;
        }
        .hero-glow {
          background: radial-gradient(circle, rgba(20, 184, 166, 0.2) 0%, transparent 70%);
        }
        .gradient-bg {
          background: linear-gradient(135deg, #14b8a6 0%, #0d9488 100%);
        }
      `}</style>

      <div className="bg-teal-600 text-white p-3 text-sm text-center shadow-lg font-bold">
        ✨ OFERTA DISPONÍVEL POR TEMPO LIMITADO
      </div>

      {/* SLIDE 1: CAPA */}
      <section className="min-h-[80vh] flex flex-col justify-center relative overflow-hidden py-10">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10"></div>
        <div className="absolute top-0 left-0 w-[500px] h-[500px] hero-glow -z-10"></div>
        
        <div className="text-center z-10 px-8">
          <div className="mb-12 inline-block">
            <img src="/figchat_logo.png" alt="Logo FigChat" className="h-40 w-auto mx-auto drop-shadow-[0_0_25px_rgba(20,184,166,0.3)]" />
          </div>
          
          <h1 className="text-7xl font-extrabold tracking-tighter mb-4">
            Fig<span className="text-teal-500">Chat</span>
          </h1>
          <div className="h-1.5 w-48 bg-teal-500 mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(20,184,166,0.5)]"></div>
          <p className="text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Acelere seu funil de vendas com atendimento inteligente e escala ilimitada.
          </p>
          
          <div className="mt-12 pt-4 border-t border-slate-800 text-slate-500 text-sm tracking-[0.3em] uppercase font-bold">
            Apresentação Comercial • 2026
          </div>
        </div>
      </section>

      {/* SLIDE 2: INTERFACE DO SISTEMA */}
      <section className="px-4 md:px-12 py-16 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10"></div>
        <div className="max-w-7xl mx-auto">
          {/* Título da Seção */}
          <div className="text-center mb-8">
            <span className="text-teal-500 font-extrabold uppercase tracking-widest text-xs">Interface Profissional</span>
            <h2 className="text-2xl font-black mt-1 mb-2 leading-tight italic">Gestão completa em uma única tela.</h2>
          </div>

          {/* Imagem do Sistema - Placeholder */}
          <div className="relative mb-8">
            <div className="glass-card p-2 shadow-xl overflow-hidden border-teal-500/30 border">
              <img 
                src="/conversas.png" 
                alt="Interface do Sistema FigChat" 
                className="w-full aspect-video object-cover rounded shadow-inner"
              />
            </div>
            <div className="absolute -top-1 -right-1 bg-teal-500 text-slate-950 font-black px-2 py-0.5 rounded text-xs uppercase">
              Sistema Real
            </div>
          </div>

          {/* Grid de Funcionalidades */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {/* Dashboard */}
            <div className="glass-card p-4 border-b-2 border-teal-500">
              <div className="text-teal-500 bg-teal-500/10 p-2 rounded mx-auto w-fit mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
              </div>
              <h4 className="font-bold text-sm text-white">Dashboard</h4>
            </div>

            {/* Agentes */}
            <div className="glass-card p-4 border-b-2 border-teal-500">
              <div className="text-teal-500 bg-teal-500/10 p-2 rounded mx-auto w-fit mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
              </div>
              <h4 className="font-bold text-sm text-white">Agentes</h4>
            </div>

            {/* Times */}
            <div className="glass-card p-4 border-b-2 border-teal-500">
              <div className="text-teal-500 bg-teal-500/10 p-2 rounded mx-auto w-fit mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
              </div>
              <h4 className="font-bold text-sm text-white">Times</h4>
            </div>

            {/* Caixas */}
            <div className="glass-card p-4 border-b-2 border-teal-500">
              <div className="text-teal-500 bg-teal-500/10 p-2 rounded mx-auto w-fit mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5"/></svg>
              </div>
              <h4 className="font-bold text-sm text-white">Caixas</h4>
            </div>

            {/* Etiquetas */}
            <div className="glass-card p-4 border-b-2 border-teal-500">
              <div className="text-teal-500 bg-teal-500/10 p-2 rounded mx-auto w-fit mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
              </div>
              <h4 className="font-bold text-sm text-white">Etiquetas</h4>
            </div>

            {/* Automação */}
            <div className="glass-card p-4 border-b-2 border-teal-500">
              <div className="text-teal-500 bg-teal-500/10 p-2 rounded mx-auto w-fit mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <h4 className="font-bold text-sm text-white">Automação</h4>
            </div>
          </div>

          {/* Descrição das Funcionalidades */}
          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm leading-relaxed max-w-5xl mx-auto">
              <span className="text-teal-400 font-semibold">Dashboard</span> com métricas • 
              <span className="text-teal-400 font-semibold"> Gestão de Agentes</span> • 
              <span className="text-teal-400 font-semibold"> Times</span> especializados • 
              <span className="text-teal-400 font-semibold"> Múltiplas Caixas</span> • 
              <span className="text-teal-400 font-semibold"> Etiquetas</span> automáticas • 
              <span className="text-teal-400 font-semibold"> Automação</span> inteligente
            </p>
          </div>
        </div>
      </section>

      {/* SLIDE 3: FUNCIONALIDADES DETALHADAS */}
      <section className="px-4 md:px-12 py-16 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10"></div>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-teal-500 font-extrabold uppercase tracking-widest text-xs">Recursos Avançados</span>
            <h2 className="text-3xl font-black mt-2 mb-4 leading-tight italic">Cada funcionalidade pensada para <span className="text-teal-500">converter mais</span>.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Dashboard Inteligente */}
            <div className="glass-card p-6 border-l-4 border-teal-500">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Dashboard Inteligente</h3>
                  <p className="text-slate-400 text-xs mb-2">Visão completa do seu funil de vendas em tempo real.</p>
                  <ul className="text-slate-500 text-xs space-y-1">
                    <li>• Taxa de conversão por campanha</li>
                    <li>• Tempo médio de resposta</li>
                    <li>• Leads qualificados vs não qualificados</li>
                    <li>• Performance individual dos agentes</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Gestão de Agentes */}
            <div className="glass-card p-6 border-l-4 border-teal-500">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Gestão de Agentes</h3>
                  <p className="text-slate-400 text-xs mb-2">Visão completa do seu funil de vendas em tempo real.</p>
                  <ul className="text-slate-500 text-xs space-y-1">
                    <li>• Status online/offline em tempo real</li>
                    <li>• Distribuição automática de leads</li>
                    <li>• Histórico de atendimentos</li>
                    <li>• Metas e produtividade individual</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Organização por Times */}
            <div className="glass-card p-6 border-l-4 border-teal-500">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Times Especializados</h3>
                  <p className="text-slate-400 text-xs mb-2">Organize sua equipe por especialidade.</p>
                  <ul className="text-slate-500 text-xs space-y-1">
                    <li>• Time de prospecção</li>
                    <li>• Time de fechamento</li>
                    <li>• Time de pós-venda</li>
                    <li>• Roteamento inteligente por expertise</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Múltiplas Caixas de Entrada */}
            <div className="glass-card p-6 border-l-4 border-teal-500">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Múltiplas Caixas</h3>
                  <p className="text-slate-400 text-xs mb-2">Organize conversas por origem e campanha.</p>
                  <ul className="text-slate-500 text-xs space-y-1">
                    <li>• Separação por produto/serviço</li>
                    <li>• Caixas por campanha de marketing</li>
                    <li>• Filtros por origem do lead</li>
                    <li>• Priorização automática</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sistema de Etiquetas */}
            <div className="glass-card p-6 border-l-4 border-teal-500">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Etiquetas Inteligentes</h3>
                  <p className="text-slate-400 text-xs mb-2">Classificação automática que acelera vendas.</p>
                  <ul className="text-slate-500 text-xs space-y-1">
                    <li>• Lead Quente/Frio/Morno</li>
                    <li>• Orçamento Alto/Médio/Baixo</li>
                    <li>• Urgência: Imediato/30 dias/Futuro</li>
                    <li>• Status: Interessado/Negociando/Fechado</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Automação Inteligente */}
            <div className="glass-card p-6 border-l-4 border-teal-500">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Automação Inteligente</h3>
                  <p className="text-slate-400 text-xs mb-2">Fluxos que trabalham 24h por você.</p>
                  <ul className="text-slate-500 text-xs space-y-1">
                    <li>• Qualificação automática de leads</li>
                    <li>• Respostas instantâneas personalizadas</li>
                    <li>• Agendamento automático de reuniões</li>
                    <li>• Follow-up inteligente por interesse</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-8 text-center">
            <div className="glass-card p-4 bg-gradient-to-r from-teal-500/10 to-blue-500/10 border border-teal-500/30 inline-block">
              <h3 className="text-lg font-bold text-white mb-1">Resultado Garantido</h3>
              <p className="text-slate-300 text-xs">Cada funcionalidade foi desenvolvida para aumentar sua taxa de conversão e reduzir o tempo de resposta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 4: O CENÁRIO */}
      <section className="px-4 md:px-12 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10"></div>
        <img src="/figchat_logo.png" alt="" className="absolute -right-[5%] -bottom-[5%] w-[40%] opacity-10 -rotate-15 -z-10 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-teal-500 font-extrabold uppercase tracking-widest text-sm">Oportunidade</span>
            <h2 className="text-5xl font-black mt-4 mb-8 leading-tight italic">Não deixe seu cliente esperando.</h2>
            <p className="text-slate-400 text-lg mb-8">No mercado digital, <b>velocidade é conversão</b>. O FigChat automatiza a triagem inicial para que sua equipe foque apenas no fechamento.</p>
            
            <div className="space-y-6">
              <div className="glass-card p-6 flex items-start gap-4">
                <div className="text-teal-500 bg-teal-500/10 p-2 rounded-lg">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-xl text-white">Triagem Automática</h4>
                  <p className="text-slate-500 text-sm">Qualifique seus leads 24h por dia, sem aumentar sua folha de pagamento.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="glass-card p-2 shadow-2xl overflow-hidden border-teal-500/20 border">
              <img 
                src="/photo-1516321318423-f06f85e504b3.jpg" 
                alt="Equipe de atendimento" 
                className="w-full aspect-square object-cover rounded-xl opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 5: DIFERENCIAIS TÉCNICOS */}
      <section className="px-4 md:px-12 py-16 bg-slate-900 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-2">Estrutura de Alta Performance</h2>
            <p className="text-teal-500 font-bold">Tecnologia proprietária e segura para o seu negócio.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-8 border-b-4 border-teal-500">
              <div className="text-teal-500 mb-4">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Motor de Conexão Estável</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Conexão direta que garante o recebimento e envio de mensagens sem atrasos, mesmo em alto volume.</p>
            </div>
            <div className="glass-card p-8 border-b-4 border-teal-500">
              <div className="text-teal-500 mb-4">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Canal Corporativo Oficial</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Utilizamos os canais oficiais para garantir que sua marca tenha autoridade e segurança contra bloqueios.</p>
            </div>
            <div className="glass-card p-8 border-b-4 border-teal-500">
              <div className="text-teal-500 mb-4">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Fluxos Inteligentes</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Integre seu atendimento com qualquer CRM ou ferramenta de gestão do mercado de forma automática.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 6: PLANOS */}
      <section className="px-4 md:px-12 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10"></div>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-10 italic tracking-tight">Investimento em Crescimento</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Starter */}
            <div className="glass-card p-10 flex flex-col hover:border-teal-500/30 transition-all">
              <div className="text-teal-500 font-black text-sm uppercase mb-4 tracking-widest">Plano Starter</div>
              <div className="text-5xl font-black mb-8 italic">R$ 390<span className="text-lg text-slate-500">/mês</span></div>
              <ul className="space-y-4 text-slate-400 text-sm flex-grow">
                <li className="flex items-center gap-2"><span>✅</span> 01 Conexão Oficial Inclusa</li>
                <li className="flex items-center gap-2"><span>✅</span> 01 Conexão Direta</li>
                <li className="flex items-center gap-2"><span>✅</span> 01 Fluxos de Automações</li>
              </ul>
            </div>

            {/* Pro */}
            <div className="glass-card p-10 flex flex-col border-2 border-teal-500 shadow-[0_0_40px_rgba(20,184,166,0.2)] relative md:scale-105">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-500 text-slate-950 font-black px-6 py-1 rounded-full text-[10px] uppercase">Escolha Inteligente</div>
              <div className="text-teal-500 font-black text-sm uppercase mb-4 tracking-widest">Plano Pro</div>
              <div className="text-5xl font-black mb-8 italic text-white">R$ 890<span className="text-lg text-slate-500">/mês</span></div>
              <ul className="space-y-4 text-slate-200 text-sm flex-grow">
                <li className="flex items-center gap-2 font-bold"><span>✅</span> 01 Conexão Oficial Inclusa</li>
                <li className="flex items-center gap-2"><span>✅</span> 03 Conexões Web</li>
                <li className="flex items-center gap-2 font-bold text-teal-400"><span>✅</span> 05 Fluxos Avançados</li>
                <li className="flex items-center gap-2"><span>✅</span> Suporte Prioritário</li>
              </ul>
            </div>

            {/* Enterprise */}
            <div className="glass-card p-10 flex flex-col">
              <div className="text-teal-500 font-black text-sm uppercase mb-4 tracking-widest">Enterprise</div>
              <div className="text-5xl font-black mb-8 italic">R$ 1.990<span className="text-lg text-slate-500">/mês</span></div>
              <ul className="space-y-4 text-slate-400 text-sm flex-grow">
                <li className="flex items-center gap-2 font-semibold text-slate-200"><span>✅</span> 02 Conexões Oficiais Inclusas</li>
                <li className="flex items-center gap-2"><span>✅</span> 10 Conexões Web</li>
                <li className="flex items-center gap-2"><span>✅</span> Fluxos Avançados Ilimitados</li>
                <li className="flex items-center gap-2"><span>✅</span> IA e Automação Customizada</li>
                <li className="flex items-center gap-2"><span>✅</span> Suporte Prioritário</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 7: BÔNUS IMPLEMENTAÇÃO */}
      <section className="px-4 md:px-12 py-16 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10"></div>
        <div className="max-w-4xl mx-auto">
          <div className="gradient-bg p-8 rounded-[2.5rem] text-white shadow-[0_20px_50px_rgba(20,184,166,0.3)] relative">
            <div className="relative z-10">
              <span className="bg-white/20 text-white text-xs font-bold px-4 py-1 rounded-full uppercase mb-6 inline-block">Bónus Exclusivo</span>
              <h3 className="text-3xl md:text-5xl font-black uppercase mb-4 tracking-tighter italic leading-none">Implementação Grátis</h3>
              <p className="text-teal-50 text-xl opacity-90 leading-relaxed mb-8 max-w-2xl">
                Para acelerar os seus resultados, nós assumimos toda a configuração técnica da sua infraestrutura dedicada <b>sem custo adicional</b>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-bold">
                <div className="flex items-center gap-2"><span>✅</span> Setup de Servidor Dedicado</div>
                <div className="flex items-center gap-2"><span>✅</span> Configuração de Ambientes</div>
                <div className="flex items-center gap-2"><span>✅</span> Treinamento de Equipe</div>
                <div className="flex items-center gap-2"><span>✅</span> Ativação de Primeiro Fluxo</div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 text-center">
              <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Conexão Extra (Oficial)</p>
              <p className="text-2xl font-black text-white italic">R$ 150,00 <span className="text-xs font-normal text-teal-500">/mês</span></p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Conexão Extra (Web)</p>
              <p className="text-2xl font-black text-white italic">R$ 70,00 <span className="text-xs font-normal text-teal-500">/mês</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 8: CONTATO REFORMULADO */}
      <section className="px-4 md:px-12 py-16 relative overflow-hidden flex flex-col justify-center min-h-[50vh]">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] hero-glow -z-10"></div>
        
        <div className="max-w-5xl mx-auto text-center px-8 z-10">
          <img src="/figchat_logo.png" alt="Logo Final" className="h-40 md:h-80 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(20,184,166,0.2)]" />
          <h2 className="text-4xl font-black mb-8 italic tracking-tighter leading-none">A sua empresa no <span className="text-teal-500">próximo nível</span>.</h2>
          
          {/* Grid de Contacto */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Whatsapp */}
            <a href="https://wa.me/5581982180172" target="_blank" rel="noopener noreferrer" className="glass-card p-6 border-teal-500/20 flex flex-col items-center justify-center space-y-3 hover:border-teal-500/40 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-teal-500/10 rounded-full flex items-center justify-center text-teal-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.63 1.438h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">WhatsApp</span>
              <p className="font-bold text-white text-sm">+55 81 8218-0172</p>
            </a>

            {/* Email */}
            <a href="mailto:figchat@figcodes.tech" className="glass-card p-6 border-teal-500/20 flex flex-col items-center justify-center space-y-3 text-center hover:border-teal-500/40 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-teal-500/10 rounded-full flex items-center justify-center text-teal-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">E-mail</span>
              <p className="font-bold text-white text-[11px] break-all">figchat@figcodes.tech</p>
            </a>

            {/* Web */}
            <a href="https://figcodes.tech" target="_blank" rel="noopener noreferrer" className="glass-card p-6 border-teal-500/20 flex flex-col items-center justify-center space-y-3 hover:border-teal-500/40 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-teal-500/10 rounded-full flex items-center justify-center text-teal-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18"/></svg>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Website</span>
              <p className="font-bold text-white text-sm tracking-tight italic">figcodes.tech</p>
            </a>
          </div>

          <div className="mt-12">
            <p className="text-[10px] tracking-[0.4em] text-slate-600 uppercase font-black">FigChat • Tecnologia FigCodes</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FigchatPage;
