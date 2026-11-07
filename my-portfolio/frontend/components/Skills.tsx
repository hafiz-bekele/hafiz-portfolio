'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, ReactNode } from 'react'
import { Code2, Server, Cpu } from 'lucide-react'

// Authentic SVG Logos for Technologies
const TechLogos: Record<string, ReactNode> = {
  React: (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-5 h-5 drop-shadow-sm" fill="#61DAFB">
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  'Next.js': (
    <svg viewBox="0 0 180 180" className="w-5 h-5 fill-current text-black dark:text-white">
      <mask height="180" id="mask-next" maskUnits="userSpaceOnUse" width="180" x="0" y="0">
        <circle cx="90" cy="90" fill="black" r="90" />
      </mask>
      <g mask="url(#mask-next)">
        <circle cx="90" cy="90" fill="currentColor" r="90" />
        <path
          d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
          className="fill-white dark:fill-black"
        />
        <rect className="fill-white dark:fill-black" height="72" width="12" x="115" y="54" />
      </g>
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.71-.246 5.82 5.82 0 0 0-.837-.162 6.096 6.096 0 0 0-.97-.07c-.502 0-.903.07-1.203.21-.3.141-.519.34-.657.596-.138.257-.207.568-.207.934 0 .312.053.58.158.804.106.225.25.417.433.576.183.159.394.293.633.402.24.11.493.208.76.296.382.127.766.264 1.153.41.386.147.74.329 1.061.545.322.217.588.487.799.81.21.324.316.738.316 1.242 0 .616-.142 1.152-.426 1.609-.283.457-.68.815-1.192 1.074-.511.26-1.129.39-1.854.39-.757 0-1.442-.083-2.054-.25a6.438 6.438 0 0 1-1.636-.665v-2.617c.563.364 1.154.636 1.774.815.62.18 1.217.27 1.79.27.483 0 .867-.066 1.152-.198.285-.132.493-.32.624-.564.13-.244.196-.53.196-.86 0-.317-.058-.59-.175-.82-.117-.23-.277-.426-.48-.588-.203-.162-.439-.3-.708-.415-.269-.115-.55-.22-.843-.315-.382-.127-.756-.263-1.122-.408a4.914 4.914 0 0 1-1.025-.536 3.096 3.096 0 0 1-.774-.787 2.872 2.872 0 0 1-.309-1.22c0-.585.143-1.096.428-1.533.286-.437.683-.78 1.192-1.03.509-.25 1.116-.375 1.821-.375zM5.719 9.89h8.204v2.404h-2.825v9.294H8.54v-9.294H5.719V9.89z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M6.5 17c0 1.2.7 1.9 1.9 1.9 1.1 0 1.7-.6 1.7-1.5V11H8.5v6.2c0 .4-.2.6-.5.6s-.5-.2-.5-.6V13H6.5v4zm6.3-3.8c.4-.3 1-.5 1.6-.5 1.1 0 1.9.6 1.9 1.6 0 1-.7 1.4-1.5 1.8-.7.3-.9.4-.9.8 0 .3.3.6.8.6.5 0 1-.2 1.4-.6l.7 1c-.5.5-1.3.8-2.1.8-1.4 0-2.2-.8-2.2-1.9 0-1 .6-1.5 1.5-1.9.7-.3.9-.4.9-.7 0-.3-.3-.5-.7-.5-.5 0-.9.2-1.3.5l-.8-1z"
        fill="#000000"
      />
    </svg>
  ),
  'Tailwind CSS': (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#06B6D4">
      <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
    </svg>
  ),
  'HTML5 & CSS3': (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#E34F26">
      <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm17.9 4.2H4.6l.4 4.5h13.9l-.4 4.6-4 1.1-4-1.1-.3-2.6H6.1l.5 4.7 5.4 1.5 5.4-1.5 1-11.2z" />
    </svg>
  ),
  'Framer Motion': (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-blue-500">
      <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#5FA04E">
      <path d="M12 0l10.4 6v12L12 24 1.6 18V6L12 0zm0 2.3L3.6 7.1v9.8L12 21.7l8.4-4.8V7.1L12 2.3z" />
    </svg>
  ),
  'Express.js': (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-gray-800 dark:text-gray-200">
      <path d="M11.9 0C5.3 0 0 5.3 0 11.9c0 6.6 5.3 11.9 11.9 11.9 6.6 0 11.9-5.3 11.9-11.9C23.8 5.3 18.5 0 11.9 0zm-1.4 17.5H7.7l3-5.2-2.8-5h2.8l1.4 2.7 1.4-2.7h2.8l-2.8 5 3 5.2h-2.8l-1.6-3-1.6 3z" />
    </svg>
  ),
  SQLite: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#003B57">
      <path d="M12 2C6.5 2 2 4.2 2 7v10c0 2.8 4.5 5 10 5s10-2.2 10-5V7c0-2.8-4.5-5-10-5zm0 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zm8 12c0 1.7-3.6 3-8 3s-8-1.3-8-3v-2.3c2.1 1.4 5 2.3 8 2.3s5.9-.9 8-2.3V17zm0-4.5c0 1.7-3.6 3-8 3s-8-1.3-8-3v-2.3c2.1 1.4 5 2.3 8 2.3s5.9-.9 8-2.3v2.3z" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 128 128" className="w-5 h-5" fill="#00618A">
      <path d="M117.688 98.242c-6.973-.191-12.297.461-16.852 2.379-1.293.547-3.355.559-3.566 2.18.711.746.82 1.859 1.387 2.777 1.086 1.754 2.922 4.113 4.559 5.352 1.789 1.348 3.633 2.793 5.551 3.961 3.414 2.082 7.223 3.27 10.504 5.352 1.938 1.23 3.859 2.777 5.75 4.164.934.684 1.563 1.75 2.773 2.18v-.195c-.637-.812-.801-1.93-1.387-2.777l-2.578-2.578c-2.52-3.344-5.719-6.281-9.117-8.719-2.711-1.949-8.781-4.578-9.91-7.73l-.199-.199c1.922-.219 4.172-.914 5.949-1.391 2.98-.797 5.645-.59 8.719-1.387l4.164-1.187v-.793c-1.555-1.594-2.664-3.707-4.359-5.152-4.441-3.781-9.285-7.555-14.273-10.703-2.766-1.746-6.184-2.883-9.117-4.363-.988-.496-2.719-.758-3.371-1.586-1.539-1.961-2.379-4.449-3.566-6.738-2.488-4.793-4.93-10.023-7.137-15.066-1.504-3.437-2.484-6.828-4.359-9.91-9-14.797-18.687-23.73-33.695-32.508-3.195-1.867-7.039-2.605-11.102-3.57l-6.543-.395c-1.332-.555-2.715-2.184-3.965-2.977C16.977 3.52 4.223-3.312.539 5.672-1.785 11.34 4.016 16.871 6.09 19.746c1.457 2.012 3.32 4.273 4.359 6.539.688 1.492.805 2.984 1.391 4.559 1.438 3.883 2.695 8.109 4.559 11.695.941 1.816 1.98 3.727 3.172 5.352.727.996 1.98 1.438 2.18 2.973-1.227 1.715-1.297 4.375-1.984 6.543-3.098 9.77-1.926 21.91 2.578 29.137 1.383 2.223 4.641 6.98 9.117 5.156 3.918-1.598 3.043-6.539 4.164-10.902.254-.988.098-1.715.594-2.379v.199l3.57 7.133c2.641 4.254 7.324 8.699 11.297 11.699 2.059 1.555 3.68 4.242 6.344 5.152v-.199h-.199c-.516-.805-1.324-1.137-1.98-1.781-1.551-1.523-3.277-3.414-4.559-5.156-3.613-4.902-6.805-10.27-9.711-15.855-1.391-2.668-2.598-5.609-3.77-8.324-.453-1.047-.445-2.633-1.387-3.172-1.281 1.988-3.172 3.598-4.164 5.945-1.582 3.754-1.789 8.336-2.375 13.082-.348.125-.195.039-.398.199-2.762-.668-3.73-3.508-4.758-5.949-2.594-6.164-3.078-16.09-.793-23.191.59-1.836 3.262-7.617 2.18-9.316-.516-1.691-2.219-2.672-3.172-3.965-1.18-1.598-2.355-3.703-3.172-5.551-2.125-4.805-3.113-10.203-5.352-15.062-1.07-2.324-2.875-4.676-4.359-6.738-1.645-2.289-3.484-3.977-4.758-6.742-.453-.984-1.066-2.559-.398-3.566.215-.684.516-.969 1.191-1.191 1.148-.887 4.352.297 5.547.793 3.18 1.32 5.832 2.578 8.527 4.363 1.289.855 2.598 2.512 4.16 2.973h1.785c2.789.641 5.914.195 8.523.988 4.609 1.402 8.738 3.582 12.488 5.949 11.422 7.215 20.766 17.48 27.156 29.734 1.027 1.973 1.473 3.852 2.379 5.945 1.824 4.219 4.125 8.559 5.941 12.688 1.816 4.113 3.582 8.27 6.148 11.695 1.348 1.801 6.551 2.766 8.918 3.766 1.66.699 4.379 1.43 5.949 2.379 3 1.809 5.906 3.965 8.723 5.945 1.402.992 5.73 3.168 5.945 4.957zm-88.605-75.52c-1.453-.027-2.48.156-3.566.395v.199h.195c.695 1.422 1.918 2.34 2.777 3.566l1.98 4.164.199-.195c1.227-.867 1.789-2.25 1.781-4.363-.492-.52-.562-1.164-.992-1.785-.562-.824-1.66-1.289-2.375-1.98zm0 0" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#47A248">
      <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
    </svg>
  ),
  'RESTful APIs': (
    <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current text-primary fill-none" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M6 12h12M14 8l4 4-4 4" />
    </svg>
  ),
  'Data Validation': (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-500 fill-none stroke-current" strokeWidth="2">
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Nodemailer: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-500 fill-none stroke-current" strokeWidth="2">
      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  'Security & Helmet': (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-amber-500 fill-none stroke-current" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#F05032">
      <path d="M23.546 10.93L13.067.452a1.505 1.505 0 0 0-2.128 0L8.81 2.58l3.14 3.14a1.782 1.782 0 0 1 2.257 2.257l3.02 3.02a1.782 1.782 0 1 1-1.06 1.06l-2.82-2.82v5.64a1.782 1.782 0 1 1-1.5 0V9.176a1.782 1.782 0 0 1-.958-2.336L7.75 3.7 0.454 10.996a1.505 1.505 0 0 0 0 2.128l10.48 10.48a1.505 1.505 0 0 0 2.128 0l10.484-10.546a1.505 1.505 0 0 0 0-2.128z" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-gray-900 dark:text-white">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  Figma: (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" fill="#0ACF83" />
      <path d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#A259FF" />
      <path d="M4 4c0-2.2 1.8-4 4-4h4v8H8C5.8 8 4 6.2 4 4z" fill="#F24E1E" />
      <path d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" fill="#FF7262" />
      <path d="M20 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z" fill="#1ABCFE" />
    </svg>
  ),
  'VS Code': (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#007ACC">
      <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .32 8.65l3.528 3.35-3.528 3.35a1 1 0 0 0 .007 1.389l1.322 1.202c.373.339.933.363 1.333.057l4.063-3.128 9.46 8.63c.477.435 1.155.556 1.758.312l4.89-2.355A1.5 1.5 0 0 0 24 20.09V3.91a1.5 1.5 0 0 0-.85-1.323zM18.5 16.5l-6.5-4.5 6.5-4.5v9z" />
    </svg>
  ),
  Postman: (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <circle cx="12" cy="12" r="12" fill="#FF6C37" />
      <path d="M14.5 6l-5.5 3.5 1.5 1.5 4-5zM9 13.5l1.5 1.5 5.5-3.5-7 2zm-1-2.5l2 2 4.5-2.5L9 9l-1 2z" fill="#FFFFFF" />
    </svg>
  ),
  Vercel: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-black dark:text-white">
      <path d="M12 1L24 22H0L12 1z" />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#2496ED">
      <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.186.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .103.082.186.185.186m-2.93 2.714h2.12a.186.186 0 00.184-.185V9.006a.185.185 0 00-.185-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m0-2.714h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185h-2.119a.185.185 0 00-.185.185v1.887c0 .103.083.186.185.186m-2.955 5.428h2.118a.185.185 0 00.186-.185V11.72a.185.185 0 00-.186-.185H5.144a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m0-2.714h2.118a.187.187 0 00.186-.186V9.006a.186.186 0 00-.186-.186H5.144a.185.185 0 00-.185.185v1.888c0 .102.083.186.185.186m5.885-8.142h2.118a.185.185 0 00.186-.185V.86a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.186v1.887c0 .103.082.185.185.185m-8.815 8.142h2.12a.186.186 0 00.184-.186V9.006a.185.185 0 00-.185-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.186.185.186m19.261 1.777c-.482-.338-1.558-.508-2.614-.153-.356-.632-.892-1.12-1.528-1.408-.07-.03-.14-.06-.211-.086a.14.14 0 00-.05-.011.144.144 0 00-.064.015c-.417.18-.759.458-1.026.815-.12.16-.217.34-.294.53-.13-.035-.262-.063-.396-.083a9.8 9.8 0 00-1.892-.095H.794a.794.794 0 00-.794.794c0 1.634.339 3.238 1.01 4.708.826 1.81 2.053 3.328 3.654 4.394 1.724 1.148 3.738 1.758 5.82 1.758 7.378 0 13.064-5.26 13.516-12.72v-.03c0-.012 0-.022-.002-.034-.007-.06-.02-.12-.04-.176a.797.797 0 00-.437-.478"/>
    </svg>
  ),
}

export type SkillRank = 'Beginner' | 'Intermediate' | 'Advanced'

interface SkillItem {
  name: string
  level: SkillRank
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedRank, setSelectedRank] = useState<string>('All')

  const skillCategories: {
    title: string
    icon: ReactNode
    description: string
    color: string
    skills: SkillItem[]
  }[] = [
    {
      title: 'Frontend Development',
      icon: <Code2 size={26} />,
      description: 'Building interactive, accessible, and responsive user interfaces.',
      color: 'from-blue-600 to-primary',
      skills: [
        { name: 'React', level: 'Advanced' },
        { name: 'JavaScript', level: 'Advanced' },
        { name: 'Tailwind CSS', level: 'Advanced' },
        { name: 'HTML5 & CSS3', level: 'Advanced' },
        { name: 'Next.js', level: 'Intermediate' },
        { name: 'TypeScript', level: 'Intermediate' },
        { name: 'Framer Motion', level: 'Beginner' },
      ],
    },
    {
      title: 'Backend Engineering',
      icon: <Server size={26} />,
      description: 'Architecting robust server-side APIs, databases, and authentication.',
      color: 'from-primary to-secondary',
      skills: [
        { name: 'Node.js', level: 'Advanced' },
        { name: 'Express.js', level: 'Advanced' },
        { name: 'SQLite', level: 'Advanced' },
        { name: 'MySQL', level: 'Intermediate' },
        { name: 'MongoDB', level: 'Intermediate' },
        { name: 'RESTful APIs', level: 'Advanced' },
        { name: 'Data Validation', level: 'Intermediate' },
        { name: 'Nodemailer', level: 'Intermediate' },
        { name: 'Security & Helmet', level: 'Beginner' },
      ],
    },
    {
      title: 'Tools & Ecosystem',
      icon: <Cpu size={26} />,
      description: 'Developer workflows, version control, and cloud platforms.',
      color: 'from-secondary to-purple-600',
      skills: [
        { name: 'Git', level: 'Advanced' },
        { name: 'GitHub', level: 'Advanced' },
        { name: 'VS Code', level: 'Advanced' },
        { name: 'Figma', level: 'Intermediate' },
        { name: 'Postman', level: 'Intermediate' },
        { name: 'Vercel', level: 'Intermediate' },
        { name: 'Docker', level: 'Beginner' },
      ],
    },
  ]

  const rankBadgeStyles: Record<SkillRank, { badge: string; indicator: string }> = {
    Advanced: {
      badge: 'border-emerald-300 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300',
      indicator: '●●●',
    },
    Intermediate: {
      badge: 'border-blue-300 dark:border-blue-700/60 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300',
      indicator: '●●○',
    },
    Beginner: {
      badge: 'border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300',
      indicator: '●○○',
    },
  }

  const rankFilters = [
    { label: 'All Levels', value: 'All' },
    { label: 'Advanced', value: 'Advanced', dot: 'bg-emerald-500' },
    { label: 'Intermediate', value: 'Intermediate', dot: 'bg-blue-500' },
    { label: 'Beginner', value: 'Beginner', dot: 'bg-amber-500' },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3">
            Technical <span className="text-gradient">Skills</span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '80px' } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6 rounded-full"
          />

          <p className="text-center text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
            Proficiency levels across frontend interfaces, backend systems, and modern developer tooling.
          </p>

          {/* Proficiency Rank Filter & Legend Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {rankFilters.map((filter) => {
              const isActive = selectedRank === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setSelectedRank(filter.value)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200/80 dark:border-gray-700 shadow-xs'
                  }`}
                >
                  {filter.dot && <span className={`w-2 h-2 rounded-full ${filter.dot}`} />}
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const visibleSkills = category.skills.filter(
                (s) => selectedRank === 'All' || s.level === selectedRank
              )

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 * index, duration: 0.6 }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group h-full"
                >
                  <div className="relative h-full p-6 sm:p-7 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700/80 flex flex-col">
                    {/* Subtle hover gradient glow */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none`}
                    />

                    <div className="flex items-center gap-3.5 mb-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-md`}>
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Skills List with Rank Indicators */}
                    <div className="mt-5 space-y-2 flex-grow">
                      {visibleSkills.length === 0 ? (
                        <p className="text-xs text-gray-400 dark:text-gray-500 py-6 text-center italic">
                          No {selectedRank} skills in this category.
                        </p>
                      ) : (
                        visibleSkills.map((skill) => {
                          const rankStyle = rankBadgeStyles[skill.level]
                          return (
                            <motion.div
                              key={skill.name}
                              whileHover={{ scale: 1.015, x: 2 }}
                              className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/40 hover:bg-gray-100 dark:hover:bg-gray-700/80 border border-gray-200/60 dark:border-gray-600/50 shadow-xs transition-all"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="shrink-0 flex items-center justify-center w-5 h-5">
                                  {TechLogos[skill.name] || (
                                    <span className="w-2 h-2 rounded-full bg-primary" />
                                  )}
                                </div>
                                <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
                                  {skill.name}
                                </span>
                              </div>

                              <span
                                className={`text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1 shrink-0 ${rankStyle.badge}`}
                              >
                                <span className="tracking-tighter font-mono text-[9px]">
                                  {rankStyle.indicator}
                                </span>
                                {skill.level}
                              </span>
                            </motion.div>
                          )
                        })
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
