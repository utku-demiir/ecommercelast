import { inject } from 'vue'

export function useSnackbar() {
  const snackbar = inject('snackbar')
  
  const showSnackbar = (message, color = 'info') => {
    if (snackbar) {
      snackbar.showSnackbar(message, color)
    }
  }

  return {
    showSnackbar
  }
}
