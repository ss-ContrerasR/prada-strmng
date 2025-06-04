'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { EditIcon, TrashIcon } from "@/components/icons"
import { EditResellerModal, DeleteConfirmationModal } from "@/components"

export const ResellersSection = () => {
  const [resellers, setResellers] = useState([
    { id: '1', name: 'sergio_wXeRE' },
    { id: '2', name: 'peito_qfoIy' }
  ])
  
  const [selectedReseller, setSelectedReseller] = useState<{ id: string; name: string } | null>(null)
  const [modalType, setModalType] = useState<'edit' | 'delete' | null>(null)

  const handleSave = (newData: { name: string; password: string }) => {
    if (selectedReseller) {
      setResellers(resellers.map(r => 
        r.id === selectedReseller.id ? { ...r, name: newData.name } : r
      ))
    }
    setModalType(null)
  }

  const handleDelete = () => {
    if (selectedReseller) {
      setResellers(resellers.filter(r => r.id !== selectedReseller.id))
    }
    setModalType(null)
  }

  return (
    <>
      <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/40 shadow-xl hover:shadow-2xl transition-shadow">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-3">
            Editar Administradores
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto rounded-lg border border-slate-200/30">
            <table className="w-full">
              <thead className="bg-slate-50/80 border-b border-slate-200/30">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Administrador</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {resellers.map((reseller) => (
                  <motion.tr
                    key={reseller.id}
                    whileHover={{ backgroundColor: 'rgba(241, 245, 249, 0.5)' }}
                    className="border-b border-slate-200/30 last:border-0"
                  >
                    <td className="px-4 py-3 text-slate-700 font-medium">{reseller.name}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-purple-600 hover:bg-purple-50/80"
                          onClick={() => {
                            setSelectedReseller(reseller)
                            setModalType('edit')
                          }}
                        >
                          <EditIcon className="h-4 w-4 mr-2" />
                          Editar
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-50/80"
                          onClick={() => {
                            setSelectedReseller(reseller)
                            setModalType('delete')
                          }}
                        >
                          <TrashIcon className="h-4 w-4 mr-2" />
                          Eliminar
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {modalType === 'edit' && (
        <EditResellerModal
          open={true}
          onClose={() => setModalType(null)}
          reseller={selectedReseller!}
          onSave={handleSave}
        />
      )}

      {modalType === 'delete' && (
        <DeleteConfirmationModal
          open={true}
          onClose={() => setModalType(null)}
          onConfirm={handleDelete}
        />
      )}
    </>
  )
}