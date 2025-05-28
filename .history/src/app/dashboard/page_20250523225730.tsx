'use client'

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SearchIcon, SettingsIcon, UserIcon, KeyIcon, PlusIcon, TrashIcon, MailIcon, PhoneIcon, PanelIcon, EyeIcon, XIcon } from "@/components/icons"
import { motion } from "framer-motion"
import { ResellersSection } from "@/components/ResellersSection";
import { CircleUserRound, LayoutPanelLeft, LogOut } from "lucide-react";
// import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
// import { redirect } from "next/navigation";

// const { isAuthenticated, getUser } = getKindeServerSession();

// if (!isAuthenticated) {
//   redirect("/");
// }

// const user = await getUser();

// if (user?.email !== "tuusuario@tudominio.com") {
//   redirect("/");
// }

const StatCard = ({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) => (


  <motion.div whileHover={{ scale: 1.02 }}>
    <Card className="bg-gradient-to-br from-white/80 to-white/20 backdrop-blur-sm border border-slate-200/30 shadow-xl hover:shadow-2xl transition-all">
      <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0">
        <CardTitle className="text-sm font-medium text-slate-600">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-purple-600 bg-clip-text text-transparent">
          {value}
        </div>
      </CardContent>
    </Card>
  </motion.div>
)

const platformContent = {
  Netflix: {
    asunto: [
      "Codigo de viaje: Tu código de acceso temporal, acceso temporal",
      "Actualizar Hogar: Importante: Cómo actualizar tu Hogar con Netflix...",
      "Restablecimiento de contraseña: Completa tu solicitud...",
      "Codigo de inicio de sesión: Ingresa este código para iniciar sesión",
      "Solicitud de inicio TV: Nueva solicitud de inicio de sesión"
    ],
    cuerpo: [
      "Codigo de viaje: Tu código de acceso temporal de Netflix",
      "Actualizar Hogar: Instrucciones para cambiar tu hogar Netflix",
      "Restablecimiento de contraseña: Detalles de tu solicitud",
      "Codigo de inicio de sesión: Usa este código para acceder",
      "Solicitud de inicio TV: Detalles de la solicitud"
    ]
  },
  'Disney+': {
    asunto: [
      "Codigo de acceso temporal: Verifica tu correo con este código válido por 15 minutos"
    ],
    cuerpo: [
      "Codigo de acceso temporal: Tu código de acceso único para Disney+, válido por 15 minutos"
    ]
  }
};

const UserManagementSection = () => {
  const [users] = useState([
    {
      id: 1,
      name: "Ana Pérez",
      telegram: "@ana_telegram",
      phone: "+1234567890",
      emails: ["ana@empresa.com", "ana.personal@mail.com"]
    }
  ])

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <UserIcon className="h-7 w-7 text-purple-600" />
              Gestión de Usuarios
            </CardTitle>
            <CardDescription className="text-slate-500 pl-10">
              Administra y organiza los usuarios del sistema
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-8">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <Input
                placeholder="Nombre completo"
                className="h-11 text-base focus:ring-2 focus:ring-purple-500/30"
              />
            </div>
            <Input
              placeholder="ID Telegram"
              className="h-11 text-base focus:ring-2 focus:ring-purple-500/30"
            />
            <Input
              placeholder="Número telefónico"
              type="tel"
              className="h-11 text-base focus:ring-2 focus:ring-purple-500/30"
            />
            <div className="lg:col-span-3">
              <Input
                placeholder="Correos (separados por espacios)"
                className="h-11 text-base focus:ring-2 focus:ring-purple-500/30"
              />
            </div>
            <Button className="h-11 bg-purple-600 hover:bg-purple-700 text-white text-base lg:col-span-2">
              <PlusIcon className="mr-2 h-5 w-5" />
              Agregar Usuario
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="relative flex-1 w-full group">
            <SearchIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
            <Input
              placeholder="Buscar por correo o nombre..."
              className="pl-10 border-slate-300 bg-white shadow-sm h-11 text-base focus:ring-2 focus:ring-purple-500/30 w-full"
            />
          </div>
          <Button variant="outline" className="h-11 text-slate-600">
            <PanelIcon className="mr-2 h-5 w-5" />
            Ver Paneles
          </Button>
        </div>

        <div className="space-y-5">
          {users.map((user) => (
            <motion.div
              key={user.id}
              whileHover={{ scale: 1.005 }}
              className="group p-5 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200/40 shadow-sm hover:border-purple-200/60 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-5">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <p className="text-lg font-semibold text-slate-800">{user.name}</p>
                    <div className="flex items-center gap-2 text-slate-500">
                      <UserIcon className="h-4 w-4" />
                      <span className="text-sm">{user.telegram}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <PhoneIcon className="h-5 w-5 text-slate-500 flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{user.phone}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MailIcon className="h-5 w-5 text-slate-500 flex-shrink-0" />
                    <span className="text-slate-700 font-medium">
                      {user.emails.length} {user.emails.length === 1 ? 'correo' : 'correos'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 min-w-[240px]">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-700 hover:bg-slate-50/80"
                    title="Mostrar detalles"
                  >
                    <EyeIcon className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-green-600 hover:bg-green-50/80"
                    title="Agregar correos"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-purple-600 hover:bg-purple-50/80"
                    title="Gestionar panel"
                  >
                    <PanelIcon className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-blue-600 hover:bg-blue-50/80"
                    title="Actualizar datos"
                  >
                    <PhoneIcon className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:bg-red-50/80"
                    title="Eliminar usuario"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  {user.emails.map((email) => (
                    <div
                      key={email}
                      className="pl-2.5 pr-1.5 py-1 bg-slate-100/80 hover:bg-slate-200/50 rounded-full flex items-center gap-1.5 transition-colors"
                    >
                      <span className="text-sm text-slate-600">{email}</span>
                      <button
                        className="text-slate-400 hover:text-red-500 p-1 rounded-full"
                        title="Eliminar correo"
                      >
                        <XIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

const ProfileTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');

  const sampleData = [
    { email: 'admin@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'ventas@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'soporte@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'marketing@netflix.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
    { email: 'dev@disney.com', perfiles: ['Juan', 'Pepito', 'Alfonso', 'Sofía', 'Rafael'] },
  ];

  const filteredData = sampleData.filter(item =>
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <UserIcon className="h-7 w-7 text-purple-600" />
          Perfiles Asociados
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="relative flex-1 w-full group">
            <SearchIcon className="absolute left-3 top-3.5 h-6 w-6 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
            <Input
              placeholder="Buscar..."
              className="pl-12 border-slate-300 bg-white shadow-sm h-12 text-base focus:ring-2 focus:ring-purple-500/30 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-slate-600">Mostrar:</span>
            <select
              className="h-12 px-4 rounded-lg border border-slate-300 bg-white"
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
            >
              {[5, 10, 15, 20].map(size => (
                <option key={size} value={size}>{size} registros</option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200/40 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="px-6 py-4 text-left text-slate-600 font-semibold">Correo Electrónico</th>
                <th className="px-6 py-4 text-left text-slate-600 font-semibold">Perfiles Asociados</th>
                {/* <th className="px-6 py-4 text-left text-slate-600 font-semibold">Acciones</th> */}
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item, index) => (
                <motion.tr
                  key={index}
                  whileHover={{ backgroundColor: '#f8fafc' }}
                  className="border-t border-slate-100/60"
                >
                  <td className="px-6 py-4 font-medium text-slate-700">{item.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {item.perfiles.map((perfil, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-purple-100/80 text-purple-700 rounded-full text-sm"
                        >
                          {perfil}
                        </span>
                      ))}
                    </div>
                  </td>
                  {/* <td className="px-6 py-4">
                    <Button variant="ghost" size="sm" className="text-purple-600 hover:bg-purple-50/80">
                      <LinkIcon className="h-5 w-5 mr-2" />
                      Asociar Perfiles
                    </Button>
                  </td> */}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-600">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredData.length)} de {filteredData.length}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Anterior
            </Button>
            <Button
              variant="outline"
              disabled={indexOfLastItem >= filteredData.length}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Siguiente
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// const ProfileAssociationSection = () => {
//   const [selectedProfiles, setSelectedProfiles] = useState<string[]>([]);

//   const availableProfiles = [
//     'Administrador',
//     'Ventas',
//     'Soporte Técnico',
//     'Marketing',
//     'Desarrollador'
//   ];

//   return (
//     <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
//       <CardHeader className="pb-4">
//         <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
//           <LinkIcon className="h-7 w-7 text-purple-600" />
//           Asociar Perfiles
//         </CardTitle>
//       </CardHeader>

//       <CardContent className="space-y-6">
//         <div className="relative group">
//           <SearchIcon className="absolute left-3 top-3.5 h-6 w-6 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
//           <Input
//             placeholder="Buscar usuario..."
//             className="pl-12 border-slate-300 bg-white shadow-sm h-12 text-base focus:ring-2 focus:ring-purple-500/30 w-full"
//           />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="space-y-4">
//             <h3 className="text-lg font-semibold text-slate-700">Usuarios</h3>
//             <div className="space-y-3">
//               {['admin@empresa.com', 'ventas@empresa.com'].map((user) => (
//                 <div key={user} className="flex items-center p-3 bg-white/90 rounded-lg border border-slate-200/40">
//                   <Checkbox className="h-5 w-5 mr-3 border-2 border-slate-300" />
//                   <span className="text-slate-700">{user}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="space-y-4">
//             <h3 className="text-lg font-semibold text-slate-700">Perfiles Disponibles</h3>
//             <div className="space-y-3">
//               {availableProfiles.map((profile) => (
//                 <div 
//                   key={profile}
//                   className="flex items-center p-3 bg-white/90 rounded-lg border border-slate-200/40 cursor-pointer hover:border-purple-200/60 transition-colors"
//                   onClick={() => setSelectedProfiles(prev => 
//                     prev.includes(profile) 
//                       ? prev.filter(p => p !== profile) 
//                       : [...prev, profile]
//                   )}
//                 >
//                   <Checkbox 
//                     checked={selectedProfiles.includes(profile)}
//                     className="h-5 w-5 mr-3 border-2 border-slate-300 data-[state=checked]:border-purple-600 data-[state=checked]:bg-purple-600"
//                   />
//                   <span className="text-slate-700">{profile}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white text-lg">
//           <LinkIcon className="h-5 w-5 mr-2" />
//           Asociar Perfiles Seleccionados
//         </Button>
//       </CardContent>
//     </Card>
//   )
// }

const UserEditSection = () => {
  const [userData, setUserData] = useState({
    name: 'Ana Pérez',
    telegram: '@ana_telegram',
    whatsapp: '+1234567890'
  });

  const handleSave = () => {
    // Lógica para guardar los cambios
  };

  return (
    
    <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <SettingsIcon className="h-7 w-7 text-purple-600" />
          Editar Usuario
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
            <Input
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              className="h-12 text-base focus:ring-2 focus:ring-purple-500/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">ID Telegram</label>
            <Input
              value={userData.telegram}
              onChange={(e) => setUserData({ ...userData, telegram: e.target.value })}
              className="h-12 text-base focus:ring-2 focus:ring-purple-500/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Número de WhatsApp</label>
            <Input
              value={userData.whatsapp}
              onChange={(e) => setUserData({ ...userData, whatsapp: e.target.value })}
              className="h-12 text-base focus:ring-2 focus:ring-purple-500/30"
            />
          </div>
        </div>

        <Button
          onClick={handleSave}
          className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white text-lg"
        >
          Guardar Cambios
        </Button>
      </CardContent>
    </Card>
  )
}

const PlatformKeyItem = ({ platform }: { platform: keyof typeof platformContent }) => {
  const [showDetails, setShowDetails] = useState(false);
  const { asunto, cuerpo } = platformContent[platform];

  return (
    <motion.div whileHover={{ x: 5 }}>
      <div className="p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-slate-200/30 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${platform === 'Netflix' ? 'bg-red-100' : 'bg-blue-100'}`}>
              <KeyIcon className="h-5 w-5 text-slate-700" />
            </div>
            <span className="font-semibold text-slate-700">{platform}</span>
          </div>
          <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100/50" onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? 'Ocultar' : 'Mostrar'}
          </Button>
        </div>

        {showDetails && (
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
            <section>
              <h4 className="text-sm font-semibold text-purple-600">Asunto</h4>
              <ul className="list-disc list-inside">
                {asunto.map((line, i) => <li key={i} className="text-sm text-slate-600">{line}</li>)}
              </ul>
            </section>
            <section>
              <h4 className="text-sm font-semibold text-purple-600">Cuerpo</h4>
              <ul className="list-disc list-inside">
                {cuerpo.map((line, i) => <li key={i} className="text-sm text-slate-600">{line}</li>)}
              </ul>
            </section>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div initial={{ y: -20 }} animate={{ y: 0 }} className="flex justify-between items-center">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-slate-800">
              Bienvenido, <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">sergio_wXeREI</span>
            </h1>
            <p className="text-slate-500">Panel de gestión premium</p>
          </div>
          <Button variant="outline" className="rounded-full px-6 shadow-sm border-slate-300 bg-white/50 backdrop-blur-sm">
            <LogOut className="mr-2 h-4 w-4 text-purple-600" />
            Cerrar sesión
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Clientes con Panel"
            value="24"
            icon={<LayoutPanelLeft className="h-8 w-8 text-purple-600" />}
          />
          <StatCard
            title="Cuentas en el Sistema"
            value="210"
            icon={<CircleUserRound className="h-8 w-8 text-blue-600" />}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <UserManagementSection />
            <ProfileTable />
            <ResellersSection />
          </div>

          <div className="space-y-6">
            {/* <ProfileAssociationSection /> */}
            <UserEditSection />

            <Card className="bg-white/70 backdrop-blur-sm border border-slate-200/30 shadow-xl">
              <CardHeader>
                <CardTitle className="text-slate-700">Buscador</CardTitle>
                <CardDescription className="text-slate-500">Búsqueda y eliminación rápida</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    placeholder="Buscar..."
                    className="pl-10 border-slate-300 bg-white shadow-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <Button className=" bg-purple-600 hover:bg-purple-700 shadow-sm">
                    Buscar
                  </Button>
                  <Button variant="destructive" className="bg-red-600 hover:bg-red-700 shadow-sm">
                    Eliminar seleccionados
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Palabras Clave por Plataforma</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <PlatformKeyItem platform="Netflix" />
                <PlatformKeyItem platform="Disney+" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}