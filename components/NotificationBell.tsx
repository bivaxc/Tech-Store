'use client';
import React,{useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {FaBell} from 'react-icons/fa6';
import {useUnreadCount} from '@/hooks/useNotifications';
import {useSession} from 'next-auth/react';
const NotificationBell:React.FC<{className?:string}>=({className=''})=>{
 const {data:session}=useSession(); const {unreadCount}=useUnreadCount(); const [open,setOpen]=useState(false); const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const close=(event:MouseEvent)=>{if(ref.current&&!ref.current.contains(event.target as Node))setOpen(false)};document.addEventListener('mousedown',close);return()=>document.removeEventListener('mousedown',close)},[]);
 if(!session?.user)return null;
 return <div className={`relative ${className}`} ref={ref}>
 <button type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={`Notifications, ${unreadCount} unread`} className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"><FaBell className="h-5 w-5"/>{unreadCount>0&&<span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">{unreadCount>99?'99+':unreadCount}</span>}</button>
 {open&&<div className="absolute right-0 top-12 z-[80] w-72 overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xl"><div className="border-b border-emerald-100 px-4 py-3"><p className="font-bold text-slate-900">Notifications</p><p className="text-xs text-slate-500">{unreadCount} unread</p></div><div className="p-5 text-center"><FaBell className="mx-auto mb-2 h-8 w-8 text-emerald-600"/><p className="text-sm font-semibold text-slate-800">{unreadCount===0?'You are all caught up':'You have new notifications'}</p><p className="mt-1 text-xs text-slate-500">Open the notification centre to view updates.</p><Link href="/notifications" onClick={()=>setOpen(false)} className="mt-4 inline-flex rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700">View notifications</Link></div></div>}
 </div>;
};
export default NotificationBell;
