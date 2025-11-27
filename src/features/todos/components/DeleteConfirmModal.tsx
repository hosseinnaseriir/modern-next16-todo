'use client';

import { useTranslations } from 'next-intl';
import { ConfirmDialog } from '@/components/ui/molecules/ConfirmDialog';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  isPending: boolean;
  todoTitle: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  isOpen,
  isPending,
  todoTitle,
  onClose,
  onConfirm,
}: DeleteConfirmModalProps) {
  const T_TODOS = useTranslations('TODOS');
  const T_COMMON = useTranslations('COMMON');

  return (
    <ConfirmDialog
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      title={T_TODOS('DELETE_TITLE')}
      description={T_TODOS('DELETE_DESCRIPTION', { title: todoTitle })}
      confirmLabel={T_COMMON('DELETE')}
      cancelLabel={T_COMMON('CANCEL')}
      onConfirm={onConfirm}
      isLoading={isPending}
      variant="destructive"
    />
  );
}
