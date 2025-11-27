'use client';

import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Controller } from 'react-hook-form';
import { FormInput } from '@/components/ui/molecules/FormInput';
import { FormSwitch } from '@/components/ui/molecules/FormSwitch';
import { LoadingButton } from '@/components/ui/molecules/LoadingButton';
import { useTodoForm } from '../hooks/useTodoForm';

export function TodoForm() {
  const T_TODOS = useTranslations('TODOS');
  const T_VALIDATION = useTranslations('VALIDATION');
  const { form, isPending, onSubmit } = useTodoForm();

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <FormInput
        {...form.register('todo')}
        label={T_TODOS('INPUT_LABEL')}
        placeholder={T_TODOS('ADD_PLACEHOLDER')}
        error={form.formState.errors.todo}
        translateError={T_VALIDATION}
        disabled={isPending}
      />
      <Controller
        name="completed"
        control={form.control}
        render={({ field }) => (
          <FormSwitch
            label={T_TODOS('MARK_COMPLETED_LABEL')}
            description={T_TODOS('MARK_COMPLETED_DESCRIPTION')}
            checked={field.value}
            onCheckedChange={field.onChange}
            disabled={isPending}
          />
        )}
      />
      <LoadingButton type="submit" isLoading={isPending} startIcon={Plus} className="w-full">
        {T_TODOS('ADD_BUTTON')}
      </LoadingButton>
    </form>
  );
}
