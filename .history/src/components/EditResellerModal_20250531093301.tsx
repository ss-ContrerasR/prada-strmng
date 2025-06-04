'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export const EditResellerModal = ({ 
  open,
  onClose,
  reseller,
  onSave
}: {
  open: boolean
  onClose: () => void
  reseller: { id: string; name: string }
  onSave: (newData: { name: string; password: string }) => void
}) => {
  const [formData, setFormData] = useState({
    name: reseller.name,
    password: ''
  })

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-white/90 backdrop-blur-sm border border-slate-200/40 rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-slate-800 flex items-center gap-2">
            Editar Administradores
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <Input
            placeholder="Nuevo nombre de usuario"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <Input
            type="password"
            placeholder="Nueva contraseña"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button 
              className="bg-purple-600 hover:bg-purple-700"
              onClick={() => onSave(formData)}
            >
              Guardar Cambios
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}