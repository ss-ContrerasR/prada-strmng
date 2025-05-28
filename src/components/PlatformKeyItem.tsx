// 'use client'

// import { useState } from "react";
// import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import {
//   SettingsIcon,
//   UserIcon,
//   KeyIcon,
//   ChartIcon,
//   ShieldIcon,
//   PlusIcon,
//   PanelIcon,
// } from "@/components/icons";
// import { motion } from "framer-motion";
// import { ResellersSection } from "@/components/ResellersSection";

// // Contenido de asuntos y cuerpos por plataforma
// const platformContent = {
//   Netflix: {
//     asunto: [
//       "Codigo de viaje: Tu código de acceso temporal, acceso temporal",
//       "Actualizar Hogar: Importante: Cómo actualizar tu Hogar con Netflix...",
//       "Restablecimiento de contraseña: Completa tu solicitud...",
//       "Codigo de inicio de sesión: Ingresa este código para iniciar sesión",
//       "Solicitud de inicio TV: Nueva solicitud de inicio de sesión"
//     ],
//     cuerpo: [
//       "Codigo de viaje: Tu código de acceso temporal de Netflix",
//       "Actualizar Hogar: Instrucciones para cambiar tu hogar Netflix",
//       "Restablecimiento de contraseña: Detalles de tu solicitud",
//       "Codigo de inicio de sesión: Usa este código para acceder",
//       "Solicitud de inicio TV: Detalles de la solicitud"
//     ]
//   },
//   'Disney+': {
//     asunto: [
//       "Codigo de acceso temporal: Verifica tu correo con este código válido por 15 minutos"
//     ],
//     cuerpo: [
//       "Codigo de acceso temporal: Tu código de acceso único para Disney+, válido por 15 minutos"
//     ]
//   }
// };

// // Item que muestra clave y detalla asunto/cuerpo
// const PlatformKeyItem = ({ platform }: { platform: keyof typeof platformContent }) => {
//   const [showDetails, setShowDetails] = useState(false);
//   const { asunto, cuerpo } = platformContent[platform];

//   return (
//     <motion.div whileHover={{ x: 5 }}>
//       <div className="p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-slate-200/30 shadow-sm">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className={`p-2 rounded-lg ${platform === 'Netflix' ? 'bg-red-100' : 'bg-blue-100'}`}>
//               <KeyIcon className="h-5 w-5 text-slate-700" />
//             </div>
//             <span className="font-semibold text-slate-700">{platform}</span>
//           </div>
//           <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100/50" onClick={() => setShowDetails(!showDetails)}>
//             {showDetails ? 'Ocultar' : 'Mostrar'}
//           </Button>
//         </div>

//         {showDetails && (
//           <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
//             <section>
//               <h4 className="text-sm font-semibold text-purple-600">Asunto</h4>
//               <ul className="list-disc list-inside">
//                 {asunto.map((line, i) => <li key={i} className="text-sm text-slate-600">{line}</li>)}
//               </ul>
//             </section>
//             <section>
//               <h4 className="text-sm font-semibold text-purple-600">Cuerpo</h4>
//               <ul className="list-disc list-inside">
//                 {cuerpo.map((line, i) => <li key={i} className="text-sm text-slate-600">{line}</li>)}
//               </ul>
//             </section>
//           </div>
//         )}
//       </div>
//     </motion.div>
//   );
// };

// // Tarjeta de estadística
// const StatCard = ({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) => (
//   <motion.div whileHover={{ scale: 1.02 }}>
//     <Card className="bg-gradient-to-br from-white/80 to-white/20 backdrop-blur-sm border border-slate-200/30 shadow-xl hover:shadow-2xl transition-all">
//       <CardHeader className="flex justify-between pb-3">
//         <CardTitle className="text-sm font-medium text-slate-600">{title}</CardTitle>
//         {icon}
//       </CardHeader>
//       <CardContent>
//         <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-purple-600">
//           {value}
//         </div>
//       </CardContent>
//     </Card>
//   </motion.div>
// );

// // Sección de gestión de usuarios
// const UserManagementSection = () => {
//   const [users] = useState([{ id: 1, name: "Ana Pérez", telegram: "@ana_telegram", phone: "+1234567890", emails: ["ana@empresa.com"] }]);

//   return (
//     <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl">
//       <CardHeader>
//         <div className="flex items-center gap-3">
//           <UserIcon className="h-7 w-7 text-purple-600" />
//           <CardTitle className="text-2xl">Gestión de Usuarios</CardTitle>
//         </div>
//         <CardDescription>Administra y organiza los usuarios</CardDescription>
//       </CardHeader>
//       <CardContent className="space-y-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
//           <Input placeholder="Nombre completo" />
//           <Input placeholder="ID Telegram" />
//           <Input placeholder="Número telefónico" type="tel" />
//           <Input placeholder="Correos" className="lg:col-span-3" />
//           <Button className="lg:col-span-2"><PlusIcon className="mr-2" />Agregar</Button>
//         </div>
//         <div className="flex gap-4">
//           <Input className="flex-1 pl-10" placeholder="Buscar..." />
//           <Button variant="outline"><PanelIcon className="mr-2" />Ver Paneles</Button>
//         </div>
//         <div className="space-y-4">
//           {users.map(u => (
//             <div key={u.id} className="p-4 bg-white rounded-lg shadow-sm">
//               <p className="font-semibold">{u.name}</p>
//               <p>{u.telegram} · {u.phone}</p>
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// // Dashboard principal
// export default function Dashboard() {
//   return (
//     <div className="min-h-screen p-8 bg-gradient-to-br from-slate-50 to-purple-50">
//       <div className="max-w-7xl mx-auto space-y-8">
//         <header className="flex justify-between items-center">
//           <div>
//             <h1 className="text-3xl font-bold">Bienvenido, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">sergio_wXeREI</span></h1>
//             <p className="text-slate-500">Panel premium</p>
//           </div>
//           <Button variant="outline"><SettingsIcon className="mr-2" />Configuración</Button>
//         </header>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           <StatCard title="Clientes con Panel" value="24" icon={<ShieldIcon />} />
//           <StatCard title="Cuentas en el Sistema" value="210" icon={<ChartIcon />} />
//         </div>

//         <div className="grid lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2 space-y-6">
//             <UserManagementSection />
//             <ResellersSection />
//           </div>
//           <div className="space-y-6">
//             <Card>
//               <CardHeader><CardTitle>Palabras Clave por Plataforma</CardTitle></CardHeader>
//               <CardContent className="space-y-3">
//                 <PlatformKeyItem platform="Netflix" />
//                 <PlatformKeyItem platform="Disney+" />
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
