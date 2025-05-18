'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export const DeleteConfirmationModal = ({
  open,
  onClose,
  onConfirm
}: {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}) => (
  <Dialog open={open} onOpenChange={onClose}>
    <DialogContent className="bg-white/90 backdrop-blur-sm border border-slate-200/40 rounded-xl">
      <DialogHeader>
        <DialogTitle className="text-red-600 flex items-center gap-2">
          Confirmar Eliminación
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-4">
        <p className="text-slate-600">¿Estás seguro de eliminar este revendedor?</p>
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button 
            variant="destructive" 
            className="bg-red-600 hover:bg-red-700"
            onClick={onConfirm}
          >
            Confirmar Eliminación
          </Button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
)