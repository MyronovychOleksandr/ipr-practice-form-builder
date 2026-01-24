import { defineStore } from 'pinia';

export const useFormStore = defineStore('forms', {
  state: () => ({
    forms: [] as any[],
    selectedForm: null as any | null,
  }),
  actions: {
    addForm(form: any) {
      this.forms.push(form);
    },
    selectForm(formId: string) {
      this.selectedForm = this.forms.find(f => f.id === formId) || null;
    },
  },
});
