import React, { useEffect } from 'react';

const BosRoamPage: React.FC = () => {
  useEffect(() => { document.title = 'BosRoam | Boston events in three languages · MyLogix Studio'; }, []);
  return <div className="bosroam-page">
    <section className="page-hero bosroam-page-hero" aria-labelledby="bosroam-title"><div className="site-shell bosroam-page-grid"><div><p className="eyebrow">BosRoam · A MyLogix Studio product</p><h1 id="bosroam-title">Find your next Boston plan in your language.</h1><p>BosRoam helps people discover public events across Greater Boston in English, Spanish, and Simplified Chinese. Search by date, place, category, or price, explore the map, and check the original organizer before you go.</p><a className="button button-ink" href="https://bosroam.mylogicstudio.com/">Explore BosRoam <span aria-hidden="true">↗</span></a></div><div className="bosroam-page-visual" aria-hidden="true"><span>EN / ES / 中文</span><div className="bosroam-page-route"><i /><i /><i /></div><strong>One city.<br />More ways in.</strong></div></div></section>
    <section className="section bosroam-page-details"><div className="site-shell"><p className="eyebrow">What you can do</p><div className="bosroam-detail-grid"><article><h2>Find what fits</h2><p>Browse upcoming markets, shows, family activities, and local gatherings by time and town.</p></article><article><h2>See it on a map</h2><p>Use the event list and map together to see where plans are happening around Greater Boston.</p></article><article><h2>Check the source</h2><p>Open the original listing to confirm current times, tickets, and registration details.</p></article></div><div className="bosroam-language-links" aria-label="Explore BosRoam by language"><a href="https://bosroam.mylogicstudio.com/en">Explore in English ↗</a><a href="https://bosroam.mylogicstudio.com/es" lang="es">Explorar en español ↗</a><a href="https://bosroam.mylogicstudio.com/zh-CN" lang="zh-CN">用中文探索 ↗</a></div></div></section>
  </div>;
};

export default BosRoamPage;
