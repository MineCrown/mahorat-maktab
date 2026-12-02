import React from 'react';
const paths={
  document:<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></>,
  robot:<><rect x="4" y="7" width="16" height="14" rx="4"/><path d="M12 3v4M1 12v5M23 12v5M9 17h6"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/></>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
  send:<><path d="m22 2-7 20-4-9-9-4Z"/><path d="m22 2-11 11"/></>,
  left:<path d="m14 6-6 6 6 6M8 12h13"/>,
  right:<path d="m10 6 6 6-6 6M16 12H3"/>
};
export default function Icon({name}){return <svg className="ui-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>}
